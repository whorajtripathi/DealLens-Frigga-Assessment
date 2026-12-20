import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

import { useSearch } from '../hooks/useSearch';
import { getSafeListingUrl } from '../utils/urls';

import './Results.css';



function Results() {
    const { searchId } = useParams();
    const navigate = useNavigate();

    const [expandedCard, setExpandedCard] = useState(null);

    const {
        search,
        status,
        loading,
        error,
        canRetry,
        retry
    } = useSearch(searchId);

    // Loading screen
    if (loading) {
        return (
            <div className="results-container">
                <div
                    className="loading-box"
                    role="status"
                    aria-live="polite"
                >
                    <div className="spinner">🔍</div>

                    <h2>
                        {status === 'analyzed'
                            ? 'Finding and ranking deals...'
                            : 'Analyzing your product...'}
                    </h2>

                    <p>
                        Please wait while DealLens processes your search.
                    </p>

                    <div className="steps">
                        <p>
                            {search ? '✅' : '⏳'} Search request received
                        </p>

                        {search?.inputType === 'image' && (
                            <p>✅ Product image uploaded</p>
                        )}

                        <p>
                            {status === 'analyzed' ? '✅' : '⏳'}
                            {' '}AI product identification
                        </p>

                        <p>
                            ⏳ Discovering and ranking relevant deals
                        </p>
                    </div>

                    <button
                        className="new-search-btn"
                        onClick={() => navigate('/')}
                    >
                        Back to Search
                    </button>
                </div>
            </div>
        );
    }

    // Error screen
    if (error) {
        return (
            <div className="results-container">
                <div className="error-box" role="alert">

                    <h2>Search unavailable</h2>

                    <p>{error}</p>

                    {canRetry && (
                        <button onClick={retry}>
                            Check Status Again
                        </button>
                    )}

                    <button onClick={() => navigate('/')}>
                        Start New Search
                    </button>

                </div>
            </div>
        );
    }

    const productData = search?.productData;

    const results = Array.isArray(search?.results)
        ? search.results
        : [];

    return (
        <div className="results-container results-layout">

            {/* LEFT SECTION — Product Information */}

            <aside className="results-sidebar" aria-label="Product details">

                <div className="product-summary">

                    <div className="summary-left">

                        {search?.imageUrl && (
                            <img
                                src={search.imageUrl}
                                alt="Searched product"
                                className="summary-image"
                            />
                        )}

                        <div className="summary-info">

                            <h2>
                                {productData?.productName ||
                                    search?.productDescription ||
                                    'Product'}
                            </h2>

                            <p>
                                {[
                                    productData?.brand,
                                    productData?.category,
                                    productData?.color
                                ]
                                    .filter(Boolean)
                                    .join(' · ')}
                            </p>

                            <span className="price-range">
                                Estimated market price:{' '}
                                {productData?.estimatedPriceRange ||
                                    'Unavailable'}
                            </span>

                        </div>
                    </div>

                    <button
                        className="new-search-btn"
                        onClick={() => navigate('/')}
                    >
                        New Search
                    </button>

                </div>

                {/* Product features */}

                {Array.isArray(productData?.keyFeatures) &&
                    productData.keyFeatures.length > 0 && (

                        <div className="features-bar">

                            {productData.keyFeatures.map((feature, index) => (

                                <span
                                    key={index}
                                    className="feature-tag"
                                >
                                    {feature}
                                </span>

                            ))}

                        </div>
                    )}

            </aside>

            {/* RIGHT SECTION — Ranked Deals */}

            <section className="results-main" aria-label="Ranked deals">

                {/* Search results heading */}

                <div className="results-heading">

                    <div>
                        <h3>
                            {results.length} {results.length === 1
                                ? 'Deal Found'
                                : 'Deals Found'}
                        </h3>

                        <p>
                            AI-assisted ranking based on relevance, price,
                            ratings and available delivery information.
                        </p>
                    </div>

                    {results.length > 1 && (

                        <button
                            className="compare-all-btn"
                            onClick={() =>
                                navigate(`/compare/${searchId}`)
                            }
                        >
                            Compare All
                        </button>

                    )}

                </div>

                {/* Empty-result state */}

                {results.length === 0 && (

                    <div className="error-box">

                        <h2>No deals available</h2>

                        <p>Try searching for another product.</p>

                        <button onClick={() => navigate('/')}>
                            New Search
                        </button>

                    </div>
                )}

                {/* Product cards */}

                <div className="deals-list">

                    {results.map((result, index) => {

                        const cardId =
                            `${searchId}:${result._id || result.rank || index}`;

                        const listingUrl =
                            getSafeListingUrl(result.url);

                        const isExpanded =
                            expandedCard === cardId;

                        return (
                            <div
                                key={cardId}
                                className={`deal-card ${index === 0 ? 'best-deal' : ''
                                    }`}
                            >

                                {/* Rank badge */}

                                <div className="rank-badge">
                                    {index === 0
                                        ? 'Top Recommendation'
                                        : `Rank #${result.rank || index + 1}`}
                                </div>

                                <div className="deal-content">

                                    {/* Product information */}

                                    <div className="deal-left">

                                        <span className="website-badge">
                                            {result.website ||
                                                'Unknown retailer'}
                                        </span>

                                        <h4 className="deal-title">
                                            {result.title}
                                        </h4>

                                        <div className="deal-meta">

                                            {result.rating &&
                                                result.rating !== 'N/A' && (

                                                    <span className="rating">
                                                        ⭐ {result.rating}
                                                    </span>

                                                )}

                                            {result.deliveryInfo &&
                                                result.deliveryInfo !== 'N/A' && (

                                                    <span className="delivery">
                                                        🚚 {result.deliveryInfo}
                                                    </span>

                                                )}

                                        </div>

                                    </div>

                                    {/* Price and listing button */}

                                    <div className="deal-right">

                                        <div className="deal-price">
                                            {result.price || 'Check website'}
                                        </div>

                                        {listingUrl ? (

                                            <a
                                                href={listingUrl}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="buy-btn"
                                            >
                                                View Listing →
                                            </a>

                                        ) : (

                                            <span>Listing unavailable</span>

                                        )}

                                    </div>

                                </div>

                                {/* Ranking explanation */}

                                {result.whyRanked && (

                                    <div className="why-section">

                                        <button
                                            className="why-btn"
                                            aria-expanded={isExpanded}
                                            onClick={() =>
                                                setExpandedCard(
                                                    isExpanded ? null : cardId
                                                )
                                            }
                                        >
                                            {isExpanded
                                                ? '▲ Hide'
                                                : '▼ Why this rank?'}
                                        </button>

                                        {isExpanded && (

                                            <p className="why-text">
                                                {result.whyRanked}
                                            </p>

                                        )}

                                    </div>

                                )}

                            </div>
                        );
                    })}

                </div>

                {/* Disclaimer */}

                {results.length > 0 && (

                    <p className="hint">
                        Prices and availability may change.
                        Verify current details before purchasing.
                    </p>

                )}

            </section>

        </div>
    );
}

export default Results;