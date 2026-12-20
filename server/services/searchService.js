// // searchService.js — Searches Google Custom Search API
// // Takes a search query and returns product results from
// // Amazon, Flipkart, Meesho and other shopping sites

import { getJson } from 'serpapi';

const SEARCH_TIMEOUT = 15000;
const MAX_RESULTS = 10;

const isValidUrl = (value) => {
  try {
    const url = new URL(value);
    return ['http:', 'https:'].includes(url.protocol);
  } catch {
    return false;
  }
};

const executeSearch = async (params) => {
  const response = await getJson({
    ...params,
    api_key: process.env.SERPAPI_KEY,
    timeout: SEARCH_TIMEOUT
  });

  if (!response || typeof response !== 'object' || response.error) {
    throw new Error('Product search provider returned an error');
  }

  return response;
};

export const searchProducts = async (searchQuery) => {
  if (typeof searchQuery !== 'string' || !searchQuery.trim()) {
    throw new Error('Invalid product search query');
  }

  try {
    const response = await executeSearch({
      engine: 'google_shopping',
      q: searchQuery,
      location: 'India',
      hl: 'en',
      gl: 'in',
      num: MAX_RESULTS
    });

    const items = Array.isArray(response.shopping_results)
      ? response.shopping_results
      : [];

    const shoppingResults = items
      .filter(item =>
        typeof item.title === 'string' &&
        isValidUrl(item.link || item.product_link)
      )
      .slice(0, MAX_RESULTS)
      .map((item, index) => ({
        position: index + 1,
        title: item.title,
        url: item.link || item.product_link,
        displayUrl: item.source || '',
        description: item.snippet || '',
        price: item.price || 'Check website',
        rating: item.rating != null
          ? `${item.rating}/5`
          : 'N/A',
        deliveryInfo: item.delivery || 'N/A',
        website: extractWebsiteName(item.source || '')
      }));

    if (shoppingResults.length > 0) {
      return shoppingResults;
    }

    // Fall back to a regular search if shopping results are unavailable
    const fallback = await executeSearch({
      engine: 'google',
      q: `${searchQuery} buy online India`,
      hl: 'en',
      gl: 'in',
      num: MAX_RESULTS
    });

    const organicResults = Array.isArray(fallback.organic_results)
      ? fallback.organic_results
      : [];

    return organicResults
      .filter(item =>
        typeof item.title === 'string' &&
        isValidUrl(item.link)
      )
      .slice(0, MAX_RESULTS)
      .map((item, index) => ({
        position: index + 1,
        title: item.title,
        url: item.link,
        displayUrl: item.displayed_link || '',
        description: item.snippet || '',
        price: 'Check website',
        rating: 'N/A',
        deliveryInfo: 'N/A',
        website: extractWebsiteName(
          item.displayed_link || ''
        )
      }));

  } catch (error) {
    const serviceError = new Error('Product search failed', {
      cause: error
    });

    serviceError.name = 'ProductSearchError';
    throw serviceError;
  }
};

const extractWebsiteName = (source) => {
  if (!source) return 'Unknown';

  const websites = {
    amazon: 'Amazon',
    flipkart: 'Flipkart',
    meesho: 'Meesho',
    myntra: 'Myntra',
    ajio: 'Ajio',
    snapdeal: 'Snapdeal',
    nykaa: 'Nykaa',
    croma: 'Croma',
    tatacliq: 'Tata Cliq'
  };

  const lowerSource = source.toLowerCase();

  for (const [key, name] of Object.entries(websites)) {
    if (lowerSource.includes(key)) {
      return name;
    }
  }

  return source.charAt(0).toUpperCase() + source.slice(1);
};