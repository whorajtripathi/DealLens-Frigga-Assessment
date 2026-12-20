import { useEffect, useState } from 'react';

import {
    getSearchById,
    getApiErrorMessage
} from '../services/api';

const POLL_INTERVAL = 2000;
const MAX_WAIT_TIME = 150000;

export const useSearch = (searchId) => {
    const [attempt, setAttempt] = useState(0);
    const [snapshot, setSnapshot] = useState(null);

    useEffect(() => {
        const controller = new AbortController();

        let stopped = false;
        let pollTimer;
        let latestSearch = null;

        const updateState = (values) => {
            if (stopped) return;

            setSnapshot({
                searchId,
                attempt,
                search: latestSearch,
                ...values
            });
        };

        const finish = (values) => {
            if (stopped) return;

            updateState({
                loading: false,
                ...values
            });

            stopped = true;

            clearTimeout(pollTimer);
            clearTimeout(deadline);

            controller.abort();
        };

        const deadline = setTimeout(() => {
            finish({
                error: 'The search is taking longer than expected. Check the status again.',
                canRetry: true
            });
        }, MAX_WAIT_TIME);

        const poll = async () => {
            try {
                const response = await getSearchById(searchId, {
                    signal: controller.signal
                });

                if (stopped) return;

                const data = response.search;

                if (!response.success || !data) {
                    throw new Error('Invalid search response');
                }

                latestSearch = data;

                if (data.status === 'completed') {
                    finish({
                        error: '',
                        canRetry: false
                    });

                    return;
                }

                if (data.status === 'failed') {
                    const message =
                        data.error === 'No products found'
                            ? 'No matching products found. Try another product.'
                            : 'Unable to complete the search. Please try again.';

                    finish({
                        error: message,
                        canRetry: false
                    });

                    return;
                }

                if (!['pending', 'processing', 'analyzed'].includes(data.status)) {
                    throw new Error('Invalid search status');
                }

                updateState({
                    loading: true,
                    error: '',
                    canRetry: false
                });

                // Schedule the next request only after
                // the current request has completed
                pollTimer = setTimeout(poll, POLL_INTERVAL);

            } catch (err) {
                if (stopped) return;

                finish({
                    error: getApiErrorMessage(
                        err,
                        'Could not retrieve search results.'
                    ),
                    canRetry: ![400, 404].includes(err.response?.status)
                });
            }
        };

        // Fetch immediately
        void poll();

        return () => {
            stopped = true;

            clearTimeout(pollTimer);
            clearTimeout(deadline);

            controller.abort();
        };

    }, [searchId, attempt]);

    const current =
        snapshot?.searchId === searchId &&
        snapshot?.attempt === attempt
            ? snapshot
            : {
                search: null,
                loading: true,
                error: '',
                canRetry: false
            };

    return {
        ...current,
        status: current.search?.status || 'pending',

        retry: () => {
            setAttempt(previous => previous + 1);
        }
    };
};