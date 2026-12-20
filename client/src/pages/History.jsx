// History.jsx — Shows all past searches
// User can click any search to see its results again

import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

import {
    getSearchHistory,
    getApiErrorMessage
} from '../services/api';

import './History.css';

const formatDate = (value) => {
    const date = new Date(value);

    if (Number.isNaN(date.getTime())) {
        return 'Date unavailable';
    }

    return date.toLocaleString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
};

function History() {
    const navigate = useNavigate();

    const [attempt, setAttempt] = useState(0);
    const [snapshot, setSnapshot] = useState(null);

    useEffect(() => {
        const controller = new AbortController();

        const fetchHistory = async () => {
            try {
                const response = await getSearchHistory({
                    signal: controller.signal
                });

                if (controller.signal.aborted) return;

                if (
                    !response.success ||
                    !Array.isArray(response.searches)
                ) {
                    throw new Error('Invalid history response');
                }

                setSnapshot({
                    attempt,
                    searches: response.searches,
                    error: ''
                });

            } catch (err) {
                if (controller.signal.aborted) return;

                setSnapshot({
                    attempt,
                    searches: [],
                    error: getApiErrorMessage(
                        err,
                        'Unable to retrieve search history.'
                    )
                });
            }
        };

        void fetchHistory();

        return () => {
            controller.abort();
        };

    }, [attempt]);

    const loading = snapshot?.attempt !== attempt;

    const searches = loading
        ? []
        : snapshot?.searches || [];

    const error = loading
        ? ''
        : snapshot?.error || '';

    return (
        <div className="history-container">

            <div className="history-header">
                <h1>🕐 Search History</h1>

                <p>Recent product searches</p>
            </div>

            {/* Loading state */}
            {loading && (
                <div className="empty-state" role="status">
                    <p>Loading search history...</p>
                </div>
            )}

            {/* API failure state */}
            {!loading && error && (
                <div className="empty-state" role="alert">

                    <p>{error}</p>

                    <button
                        onClick={() =>
                            setAttempt(previous => previous + 1)
                        }
                    >
                        Try Again
                    </button>

                </div>
            )}

            {/* Empty history */}
            {!loading && !error && searches.length === 0 && (
                <div className="empty-state">
                    <p>No searches yet!</p>

                    <button onClick={() => navigate('/')}>
                        Start Searching
                    </button>
                </div>
            )}

            {/* Search history cards */}
            {!loading && !error && searches.length > 0 && (
                <div className="history-list">

                    {searches.map(search => {
                        const productName =
                            search.productData?.productName ||
                            search.productDescription ||
                            'Unknown product';

                        const openSearch = () => {
                            navigate(`/results/${search._id}`);
                        };

                        return (
                            <div
                                key={search._id}
                                className="history-card"
                                role="button"
                                tabIndex={0}
                                aria-label={`View search for ${productName}`}
                                onClick={openSearch}
                                onKeyDown={(event) => {
                                    if (
                                        event.key === 'Enter' ||
                                        event.key === ' '
                                    ) {
                                        event.preventDefault();
                                        openSearch();
                                    }
                                }}
                            >
                                <div className="history-left">

                                    {search.imageUrl ? (
                                        <img
                                            src={search.imageUrl}
                                            alt={productName}
                                            className="history-image"
                                            loading="lazy"
                                        />
                                    ) : (
                                        <div className="history-icon">
                                            📝
                                        </div>
                                    )}

                                    <div className="history-info">

                                        <h3>{productName}</h3>

                                        <p>
                                            {[
                                                search.productData?.category,
                                                search.productData?.brand
                                            ]
                                                .filter(Boolean)
                                                .join(' · ')}
                                        </p>

                                        <p className="history-date">
                                            {formatDate(search.createdAt)}
                                        </p>

                                    </div>

                                </div>

                                <div className="history-right">

                                    <span className={`status-badge ${search.status || 'unknown'}`}>
                                        {search.status || 'Unknown'}
                                    </span>

                                    <span className="results-count">
                                        {Array.isArray(search.results)
                                            ? search.results.length
                                            : 0}{' '}
                                        deals found
                                    </span>

                                    <span className="view-btn">
                                        View →
                                    </span>

                                </div>

                            </div>
                        );
                    })}

                </div>
            )}

        </div>
    );
}

export default History;