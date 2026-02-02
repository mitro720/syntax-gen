import React, { useState } from 'react';
import CopyButton from './CopyButton';

const ToolCard = ({ tool, targetIP }) => {
    const [selectedVariant, setSelectedVariant] = useState(0);

    const getCommand = () => {
        if (!targetIP) return tool.generateCommand('[IP]');

        if (tool.variants && selectedVariant > 0) {
            return tool.variants[selectedVariant - 1].cmd(targetIP);
        }
        return tool.generateCommand(targetIP);
    };

    const command = getCommand();

    return (
        <div className="card card-hover accent-border p-6 rounded-xl group">
            <div className="space-y-5">
                {/* Tool Header */}
                <div className="flex items-start justify-between">
                    <div className="flex-1">
                        <h3 className="text-xl font-bold text-slate-100 mb-2 group-hover:text-white transition-colors">
                            {tool.name}
                        </h3>
                        <p className="text-slate-400 text-sm leading-relaxed">
                            {tool.description}
                        </p>
                    </div>
                </div>

                {/* Variant Selector */}
                {tool.variants && tool.variants.length > 0 && (
                    <div className="border-t border-slate-700/50 pt-4">
                        <div className="flex items-center gap-2 mb-3">
                            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wide">
                                Command Variants
                            </span>
                            <span className="text-xs text-slate-600">
                                ({tool.variants.length + 1} options)
                            </span>
                        </div>
                        <div className="flex flex-wrap gap-2">
                            <button
                                onClick={() => setSelectedVariant(0)}
                                className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-all duration-200 ${selectedVariant === 0
                                    ? 'bg-gradient-to-r from-blue-500/70 to-purple-600/70 text-white shadow-md'
                                    : 'bg-slate-800/50 text-slate-400 hover:bg-slate-700/50 hover:text-slate-300 border border-slate-700/50'
                                    }`}
                            >
                                Default
                            </button>
                            {tool.variants.map((variant, index) => (
                                <button
                                    key={index}
                                    onClick={() => setSelectedVariant(index + 1)}
                                    className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-all duration-200 ${selectedVariant === index + 1
                                        ? 'bg-gradient-to-r from-blue-500/70 to-purple-600/70 text-white shadow-md'
                                        : 'bg-slate-800/50 text-slate-400 hover:bg-slate-700/50 hover:text-slate-300 border border-slate-700/50'
                                        }`}
                                >
                                    {variant.name}
                                </button>
                            ))}
                        </div>
                    </div>
                )}

                {/* Command Display */}
                <div className="space-y-2">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wide">
                                Command
                            </span>
                            {selectedVariant > 0 && (
                                <span className="text-xs text-purple-400">
                                    • {tool.variants[selectedVariant - 1].name}
                                </span>
                            )}
                        </div>
                        <CopyButton text={command} label="Copy" />
                    </div>
                    <div className="code-display select-all">
                        <span className="text-blue-300">{command}</span>
                    </div>
                </div>

                {/* Warning for placeholder IP */}
                {!targetIP && (
                    <div className="flex items-center gap-2 p-3 bg-yellow-500/10 border border-yellow-500/20 rounded-lg">
                        <span className="text-yellow-400/90 text-xs">
                            Enter a target IP/domain above to generate working commands
                        </span>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ToolCard;
