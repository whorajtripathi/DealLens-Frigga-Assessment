export const createSearchProcessor = ({
    searchModel,
    analyzeProduct,
    searchProducts,
    rankResults
}) => {

    return async (searchId, imageUrl, productText) => {
        let stage = 'analysis';

        try {
            const productData = await analyzeProduct(
                imageUrl,
                productText
            );

            await searchModel.findByIdAndUpdate(searchId, {
                productDescription: productData.productName,
                productData,
                status: 'analyzed'
            });

            stage = 'product discovery';

            const searchResults = await searchProducts(
                productData.searchQuery
            );

            if (!searchResults.length) {
                await searchModel.findByIdAndUpdate(searchId, {
                    status: 'failed',
                    error: 'No products found'
                });

                return;
            }

            stage = 'ranking';

            const rankedResults = await rankResults(
                searchResults,
                productData
            );

            if (!rankedResults.length) {
                await searchModel.findByIdAndUpdate(searchId, {
                    status: 'failed',
                    error: 'No valid ranked products found'
                });

                return;
            }

            await searchModel.findByIdAndUpdate(searchId, {
                results: rankedResults,
                status: 'completed'
            });

        } catch (error) {
            console.error(
                `Search processing failed during ${stage}:`,
                error.name
            );

            try {
                await searchModel.findByIdAndUpdate(searchId, {
                    status: 'failed',
                    error: 'Unable to complete product search'
                });

            } catch (dbError) {
                console.error(
                    'Failed to update search status:',
                    dbError.name
                );
            }
        }
    };
};