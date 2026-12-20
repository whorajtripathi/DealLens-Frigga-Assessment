import { useParams, useNavigate } from 'react-router-dom';

import { useSearch } from '../hooks/useSearch';
import { getSafeListingUrl } from '../utils/urls';

import './Compare.css';

// Configuration for comparison rows
const comparisonCriteria = [
    { key: 'price', label: 'Price' },
    { key: 'rating', label: 'Rating' },
    { key: 'deliveryInfo', label: 'Delivery' },
    { key: 'rank', label: 'AI Rank' },
    { key: 'whyRanked', label: 'Why this rank?' }
];

function Compare() {
    const { searchId } = useParams();
    const navigate = useNavigate();

    const {
        search,
        loading,
        error,
        canRetry,
        retry
    } = useSearch(searchId);

    const backToResults = () => {
        navigate(`/results/${searchId}`);
    };

    // Loading state
    if (loading) {
        return (
            <div className="compare-container">
                <div className="loading-box" role="status">

                    <h2>Loading comparison...</h2>
                    <p>Retrieving available product deals.</p>

                    <button
                        className="back-btn"
                        onClick={backToResults}
                    >
                        ← Back to Results
                    </button>

                </div>
            </div>
        );
    }

    // Error state
    if (error) {
        return (
            <div className="compare-container">
                <div className="error-box" role="alert">

                    <h2>Comparison unavailable</h2>
                    <p>{error}</p>

                    {canRetry && (
                        <button
                            className="back-btn"
                            onClick={retry}
                        >
                            Check Status Again
                        </button>
                    )}

                    <button
                        className="back-btn"
                        onClick={backToResults}
                    >
                        ← Back to Results
                    </button>

                </div>
            </div>
        );
    }

    const results = Array.isArray(search?.results)
        ? search.results
        : [];

    const productData = search?.productData;

    // At least two products are required
    if (results.length < 2) {
        return (
            <div className="compare-container">
                <div className="error-box">

                    <h2>Not enough deals to compare</h2>

                    <p>
                        At least two product listings are required
                        for a comparison.
                    </p>

                    <button
                        className="back-btn"
                        onClick={backToResults}
                    >
                        ← Back to Results
                    </button>

                </div>
            </div>
        );
    }

    // Format comparison values
    const renderValue = (result, key) => {

        if (key === 'price') {
            return (
                <strong className="comparison-price">
                    {result.price || 'Check website'}
                </strong>
            );
        }

        if (key === 'rank') {
            return result.rank
                ? `#${result.rank}`
                : 'N/A';
        }

        return result[key] || 'N/A';
    };

    return (
        <div className="compare-container">

            {/* Page header */}

            <div className="compare-header">

                <div className="compare-title">

                    <h1>Product Comparison</h1>

                    <p>
                        {productData?.productName ||
                            search?.productDescription ||
                            'Product'} · {results.length} deals
                    </p>

                </div>

                <button
                    className="back-btn"
                    onClick={backToResults}
                >
                    ← Back to Results
                </button>

            </div>

            {/* Comparison table */}

            <div
                className="compare-wrapper"
                tabIndex={0}
                role="region"
                aria-label="Scrollable product comparison"
            >

                <table
                    className="compare-table"
                    aria-label="Product deal comparison"
                    style={{
                        minWidth: 160 + results.length * 180
                    }}
                >

                    <thead>

                        <tr>

                            <th scope="col" className="label-cell">
                                Product
                            </th>

                            {results.map((result, index) => (

                                <th
                                    key={result._id || index}
                                    scope="col"
                                    className={`header-cell ${
                                        index === 0 ? 'best' : ''
                                    }`}
                                >

                                    <span className="compare-rank">
                                        {index === 0
                                            ? 'Top Recommendation'
                                            : `Rank #${result.rank || index + 1}`}
                                    </span>

                                    <div className="website-name">
                                        {result.website ||
                                            'Unknown retailer'}
                                    </div>

                                    <div className="product-title-small">
                                        {result.title ||
                                            'Unknown product'}
                                    </div>

                                </th>

                            ))}

                        </tr>

                    </thead>

                    <tbody>

                        {/* Generate comparison rows */}

                        {comparisonCriteria.map((criteria) => (

                            <tr
                                key={criteria.key}
                                className={
                                    criteria.key === 'whyRanked'
                                        ? 'why-row'
                                        : ''
                                }
                            >

                                <th
                                    scope="row"
                                    className="label-cell"
                                >
                                    {criteria.label}
                                </th>

                                {results.map((result, index) => (

                                    <td
                                        key={result._id || index}
                                        className={
                                            index === 0 ? 'best' : ''
                                        }
                                    >
                                        {renderValue(
                                            result,
                                            criteria.key
                                        )}
                                    </td>

                                ))}

                            </tr>

                        ))}

                        {/* Product listing links */}

                        <tr>

                            <th
                                scope="row"
                                className="label-cell"
                            >
                                Listing
                            </th>

                            {results.map((result, index) => {

                                const listingUrl =
                                    getSafeListingUrl(result.url);

                                return (
                                    <td
                                        key={result._id || index}
                                        className={
                                            index === 0 ? 'best' : ''
                                        }
                                    >

                                        {listingUrl ? (

                                            <a
                                                href={listingUrl}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className={`buy-btn ${
                                                    index === 0
                                                        ? 'buy-btn-primary'
                                                        : 'buy-btn-secondary'
                                                }`}
                                            >
                                                View Listing →
                                            </a>

                                        ) : (

                                            <span>Listing unavailable</span>

                                        )}

                                    </td>
                                );
                            })}

                        </tr>

                    </tbody>

                </table>

            </div>

            {/* Disclaimer */}

            <p className="hint">
                Prices and availability may change.
                AI rankings are recommendations based on available data.
            </p>

        </div>
    );
}

export default Compare;