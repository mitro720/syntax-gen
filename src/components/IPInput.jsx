import React, { useState } from 'react';

const IPInput = ({ onIPChange }) => {
    const [ip, setIP] = useState('');
    const [isValid, setIsValid] = useState(true);

    const validateIP = (value) => {
        if (!value) {
            setIsValid(true);
            return true;
        }

        // IPv4 regex
        const ipv4Regex = /^(\d{1,3}\.){3}\d{1,3}$/;
        // Domain regex (simple)
        const domainRegex = /^([a-zA-Z0-9-]+\.)+[a-zA-Z]{2,}$/;
        // IPv6 regex (basic)
        const ipv6Regex = /^([0-9a-fA-F]{0,4}:){7}[0-9a-fA-F]{0,4}$/;

        const valid = ipv4Regex.test(value) || domainRegex.test(value) || ipv6Regex.test(value);
        setIsValid(valid);
        return valid;
    };

    const handleChange = (e) => {
        const value = e.target.value;
        setIP(value);
        if (validateIP(value)) {
            onIPChange(value);
        }
    };

    return (
        <div className="glass p-8 rounded-2xl">
            <div className="mb-4">
                <h2 className="text-2xl font-bold">Target Input</h2>
            </div>

            <div className="space-y-2">
                <label htmlFor="ip-input" className="text-sm text-gray-400">
                    Enter IP Address or Domain
                </label>
                <input
                    id="ip-input"
                    type="text"
                    value={ip}
                    onChange={handleChange}
                    placeholder="192.168.1.1 or example.com"
                    className={`w-full px-6 py-4 bg-black/30 border rounded-lg text-lg font-mono
            transition-all duration-200 focus:outline-none focus:ring-2
            ${isValid
                            ? 'border-white/20 focus:ring-primary-500/50 focus:border-primary-500'
                            : 'border-red-500 focus:ring-red-500/50'
                        }`}
                />
                {!isValid && (
                    <p className="text-red-400 text-sm mt-2">
                        Please enter a valid IP address or domain
                    </p>
                )}
                {ip && isValid && (
                    <p className="text-green-400 text-sm mt-2">
                        Target set: {ip}
                    </p>
                )}
            </div>

            <div className="mt-6 p-4 bg-primary-500/10 border border-primary-500/30 rounded-lg">
                <p className="text-sm text-gray-300">
                    <strong>Tip:</strong> Enter your target IP, domain, or hostname.
                    All commands will be generated automatically for your target.
                </p>
            </div>
        </div>
    );
};

export default IPInput;
