import React, { useState } from 'react';

const CopyButton = ({ text, label = "Copy" }) => {
    const [copied, setCopied] = useState(false);

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(text);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch (err) {
            console.error('Failed to copy:', err);
        }
    };

    return (
        <button
            onClick={handleCopy}
            className={`px-4 py-2 rounded-lg font-medium transition-all duration-200
        ${copied
                    ? 'bg-green-500 text-white'
                    : 'glass glass-hover text-gray-300 hover:text-white'
                }`}
        >
            {copied ? (
                <span className="flex items-center space-x-2">
                    <span>✓</span>
                    <span>Copied!</span>
                </span>
            ) : (
                <span className="flex items-center space-x-2">
                    <span>📋</span>
                    <span>{label}</span>
                </span>
            )}
        </button>
    );
};

export default CopyButton;
