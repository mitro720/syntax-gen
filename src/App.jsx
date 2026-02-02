import React, { useState } from 'react';
import Header from './components/Header';
import IPInput from './components/IPInput';
import ToolSection from './components/ToolSection';
import { toolCategories } from './tools';

function App() {
    const [targetIP, setTargetIP] = useState('');
    const [searchQuery, setSearchQuery] = useState('');

    // Filter categories based on search
    const filteredCategories = searchQuery
        ? toolCategories.map(category => ({
            ...category,
            tools: category.tools.filter(tool =>
                tool.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                tool.description.toLowerCase().includes(searchQuery.toLowerCase())
            )
        })).filter(category => category.tools.length > 0)
        : toolCategories;

    const totalTools = toolCategories.reduce((sum, cat) => sum + cat.tools.length, 0);

    return (
        <div className="min-h-screen pb-20">
            <Header />

            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
                {/* Hero Section with IP Input */}
                <div className="space-y-6">
                    <div className="text-center space-y-3">
                        <h2 className="text-4xl md:text-5xl font-bold gradient-primary">
                            Ready to Enumerate?
                        </h2>
                        <p className="text-slate-400 text-lg max-w-2xl mx-auto">
                            Generate battle-tested enumeration commands for {totalTools}+ tools.
                            Just enter your target and copy the commands you need.
                        </p>
                    </div>
                    <IPInput onIPChange={setTargetIP} />
                </div>

                {/* Stats Section - Redesigned */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="stat-card group">
                        <div className="flex items-center justify-between">
                            <div>
                                <div className="text-sm font-medium text-slate-400 mb-1">Total Tools</div>
                                <div className="text-3xl font-bold gradient-primary">{totalTools}</div>
                            </div>
                        </div>
                    </div>

                    <div className="stat-card group">
                        <div className="flex items-center justify-between">
                            <div>
                                <div className="text-sm font-medium text-slate-400 mb-1">Categories</div>
                                <div className="text-3xl font-bold gradient-secondary">{toolCategories.length}</div>
                            </div>
                        </div>
                    </div>

                    <div className="stat-card group">
                        <div className="flex items-center justify-between">
                            <div>
                                <div className="text-sm font-medium text-slate-400 mb-1">Target Status</div>
                                <div className="text-xl font-bold">
                                    {targetIP ? (
                                        <span className="text-green-400">Active</span>
                                    ) : (
                                        <span className="text-slate-500">None</span>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Search Bar - Redesigned */}
                <div className="card card-hover p-6 rounded-xl">
                    <div className="flex items-center gap-4">
                        <div className="flex-1 relative">
                            <input
                                type="text"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                placeholder="Search for a tool... (e.g., nmap, gobuster, sqlmap)"
                                className="w-full px-5 py-3.5 bg-slate-900/50 border border-slate-700/50 rounded-lg
                                         text-slate-200 placeholder-slate-500
                                         transition-all duration-200 
                                         focus:outline-none focus:ring-2 focus:ring-purple-500/50
                                         focus:border-purple-500/50 focus:bg-slate-900/70"
                            />
                            {searchQuery && (
                                <button
                                    onClick={() => setSearchQuery('')}
                                    className="absolute right-3 top-1/2 -translate-y-1/2
                                             px-3 py-1.5 text-sm font-medium
                                             bg-slate-800 hover:bg-slate-700
                                             border border-slate-600 rounded-md
                                             transition-colors duration-200"
                                >
                                    Clear
                                </button>
                            )}
                        </div>
                    </div>
                </div>

                {/* Divider */}
                <div className="divider"></div>

                {/* Tool Categories */}
                <div className="space-y-16">
                    {filteredCategories.length > 0 ? (
                        filteredCategories.map((category) => (
                            <ToolSection
                                key={category.id}
                                category={category}
                                targetIP={targetIP}
                            />
                        ))
                    ) : (
                        <div className="card p-16 rounded-2xl text-center">
                            <h3 className="text-3xl font-bold mb-3 gradient-primary">No tools found</h3>
                            <p className="text-slate-400 text-lg">
                                Try a different search term or clear the search to see all {totalTools} tools
                            </p>
                            <button
                                onClick={() => setSearchQuery('')}
                                className="mt-6 btn-primary inline-block"
                            >
                                Show All Tools
                            </button>
                        </div>
                    )}
                </div>

                {/* Footer - Redesigned */}
                <footer className="card p-8 rounded-xl text-center space-y-4 mt-16">
                    <div className="flex items-center justify-center gap-3 text-slate-300">
                        <span className="font-semibold text-lg">Built for Security Professionals</span>
                    </div>
                    <div className="divider my-4"></div>
                    <p className="text-sm text-slate-500 max-w-2xl mx-auto">
                        <strong className="text-yellow-500">Authorization Required:</strong> Always ensure you have explicit written permission
                        before running enumeration tools against any target. Unauthorized access is illegal.
                    </p>
                    <div className="flex items-center justify-center gap-6 text-xs text-slate-600 mt-6">
                        <span>Penetration Testing</span>
                        <span>•</span>
                        <span>Bug Bounty</span>
                        <span>•</span>
                        <span>Security Research</span>
                    </div>
                </footer>
            </main>
        </div>
    );
}

export default App;
