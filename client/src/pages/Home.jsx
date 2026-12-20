// Home.jsx — The main upload page
// User can either upload an image OR type a description
// Then hit Search to submit it to the backend

import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import {
    submitSearch,
    getApiErrorMessage
} from '../services/api';

import './Home.css';

const MAX_IMAGE_SIZE = 5 * 1024 * 1024;
const MAX_DESCRIPTION_LENGTH = 1000;

const ALLOWED_IMAGE_TYPES = [
    'image/jpeg',
    'image/png',
    'image/webp'
];

function Home() {
    const [activeTab, setActiveTab] = useState('image');
    const [selectedImage, setSelectedImage] = useState(null);
    const [preview, setPreview] = useState(null);
    const [productText, setProductText] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const fileInputRef = useRef(null);
    const previewUrlRef = useRef(null);
    const requestRef = useRef(null);

    const navigate = useNavigate();

    // Release resources when the component unmounts
    useEffect(() => {
        return () => {
            if (previewUrlRef.current) {
                URL.revokeObjectURL(previewUrlRef.current);
            }

            requestRef.current?.abort();
        };
    }, []);

    // Centralized image validation
    const validateImage = (file) => {
        if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
            return 'Please select a JPG, PNG or WEBP image.';
        }

        if (file.size === 0) {
            return 'The selected image is empty.';
        }

        if (file.size > MAX_IMAGE_SIZE) {
            return 'Image size must not exceed 5 MB.';
        }

        return null;
    };

    // Clear the selected image and release its preview URL
    const removeImage = () => {
        if (previewUrlRef.current) {
            URL.revokeObjectURL(previewUrlRef.current);
            previewUrlRef.current = null;
        }

        setSelectedImage(null);
        setPreview(null);
    };

    // Shared image selection logic
    const selectImage = (file) => {
        if (!file || requestRef.current) return;

        const validationError = validateImage(file);

        if (validationError) {
            removeImage();
            setError(validationError);
            return;
        }

        removeImage();

        const previewUrl = URL.createObjectURL(file);

        previewUrlRef.current = previewUrl;

        setSelectedImage(file);
        setPreview(previewUrl);
        setError('');
    };

    const handleImageChange = (event) => {
        const file = event.target.files?.[0];

        selectImage(file);

        // Allow the same file to be selected again
        event.target.value = '';
    };

    const handleDrop = (event) => {
        event.preventDefault();

        if (requestRef.current) return;

        const file = event.dataTransfer.files?.[0];

        selectImage(file);
    };

    const handleSubmit = async (event) => {
        event.preventDefault();

        // Prevent duplicate submissions
        if (requestRef.current) return;

        const description = productText.trim();

        if (activeTab === 'image' && !selectedImage) {
            setError('Please select an image first.');
            return;
        }

        if (activeTab === 'text' && !description) {
            setError('Please describe the product.');
            return;
        }

        if (description.length > MAX_DESCRIPTION_LENGTH) {
            setError('Description must not exceed 1000 characters.');
            return;
        }

        const controller = new AbortController();

        requestRef.current = controller;

        setLoading(true);
        setError('');

        try {
            const formData = new FormData();

            if (activeTab === 'image' && selectedImage) {
                formData.append('image', selectedImage);
            }

            if (description) {
                formData.append('productText', description);
            }

            const response = await submitSearch(formData, {
                signal: controller.signal
            });

            if (controller.signal.aborted) return;

            if (!response.success || !response.searchId) {
                setError(
                    response.message || 'Unable to start product search.'
                );

                return;
            }

            navigate(`/results/${response.searchId}`);

        } catch (err) {
            if (!controller.signal.aborted) {
                setError(getApiErrorMessage(err));
            }

        } finally {
            if (requestRef.current === controller) {
                requestRef.current = null;
            }

            if (!controller.signal.aborted) {
                setLoading(false);
            }
        }
    };

    return (
        <div className="home">

            <div className="hero">
                <h1 className="logo">
                    Find the right product.
                    <span>Compare the best deals.</span>
                </h1>

                <p className="tagline">
                    Upload a photo or describe a product to discover
                    and compare deals from different online retailers.
                </p>
            </div>

            <form
                className="card"
                onSubmit={handleSubmit}
                aria-busy={loading}
            >
                <div className="tabs">

                    <button
                        type="button"
                        className={
                            activeTab === 'image'
                                ? 'tab active'
                                : 'tab'
                        }
                        onClick={() => {
                            setActiveTab('image');
                            setError('');
                        }}
                        disabled={loading}
                    >
                        Upload Image
                    </button>

                    <button
                        type="button"
                        className={
                            activeTab === 'text'
                                ? 'tab active'
                                : 'tab'
                        }
                        onClick={() => {
                            setActiveTab('text');
                            setError('');
                        }}
                        disabled={loading}
                    >
                        Describe Product
                    </button>

                </div>

                {activeTab === 'image' && (
                    <>
                        <div
                            className="dropzone"
                            role="button"
                            tabIndex={loading ? -1 : 0}
                            aria-label="Upload a product image"
                            aria-disabled={loading}
                            onDrop={handleDrop}
                            onDragOver={(event) =>
                                event.preventDefault()
                            }
                            onClick={() => {
                                if (!loading) {
                                    fileInputRef.current?.click();
                                }
                            }}
                            onKeyDown={(event) => {
                                if (
                                    !loading &&
                                    (event.key === 'Enter' ||
                                        event.key === ' ')
                                ) {
                                    event.preventDefault();
                                    fileInputRef.current?.click();
                                }
                            }}
                        >
                            {preview ? (
                                <img
                                    src={preview}
                                    alt="Selected product preview"
                                    className="preview-img"
                                />
                            ) : (
                                <div className="dropzone-placeholder">
                                    <span className="upload-icon">
                                        📷
                                    </span>

                                    <p>
                                        Click to upload or drag and drop
                                    </p>

                                    <p className="hint">
                                        JPG, PNG, WEBP up to 5 MB
                                    </p>
                                </div>
                            )}
                        </div>

                        <input
                            ref={fileInputRef}
                            type="file"
                            accept="image/jpeg,image/png,image/webp"
                            onChange={handleImageChange}
                            disabled={loading}
                            hidden
                        />

                        {selectedImage && (
                            <button
                                type="button"
                                className="tab"
                                onClick={() => {
                                    removeImage();
                                    setError('');
                                }}
                                disabled={loading}
                            >
                                Remove image
                            </button>
                        )}
                    </>
                )}

                {activeTab === 'text' && (
                    <textarea
                        className="text-input"
                        aria-label="Product description"
                        placeholder="Describe the product you want...
Example: Blue Nike running shoes, men's size 9, lightweight"
                        value={productText}
                        onChange={(event) => {
                            setProductText(event.target.value);
                            setError('');
                        }}
                        maxLength={MAX_DESCRIPTION_LENGTH}
                        disabled={loading}
                        rows={6}
                    />
                )}

                {activeTab === 'image' && (
                    <input
                        type="text"
                        className="extra-input"
                        aria-label="Additional product details"
                        placeholder="Add details (optional): color, size, brand..."
                        value={productText}
                        onChange={(event) => {
                            setProductText(event.target.value);
                            setError('');
                        }}
                        maxLength={MAX_DESCRIPTION_LENGTH}
                        disabled={loading}
                    />
                )}

                {error && (
                    <p className="error" role="alert">
                        {error}
                    </p>
                )}

                <button
                    type="submit"
                    className="search-btn"
                    disabled={loading}
                >
                    {loading
                        ? 'Starting search...'
                        : 'Find Best Deals 🔍'}
                </button>

            </form>
        </div>
    );
}

export default Home;