import React from 'react';

const Header = () => {
    return (
        <header className="card border-b border-slate-700/50 sticky top-0 z-50 backdrop-blur-xl">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
                <div className="flex items-center justify-between flex-wrap gap-4">
                    <div className="flex items-center gap-4">
                        <div className="text-5xl animate-float">🛠️</div>
                        <div>
                            <h1 className="text-2xl md:text-3xl font-bold gradient-primary">
                                Enumeration Command Generator
                            </h1>
                            <p className="text-slate-400 text-sm mt-1">
                                180+ ready-to-use commands for penetration testing
                            </p>
                        </div>
                    </div>
                    <div className="flex items-center gap-3">
                        <a
                            href="https://github.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-2 px-4 py-2 rounded-lg 
                                     bg-slate-800/50 hover:bg-slate-700/50 
                                     border border-slate-700/50 hover:border-slate-600
                                     text-sm font-medium transition-all duration-200
                                     hover:shadow-lg hover:shadow-purple-500/20"
                        >
                            <span className="hidden sm:inline">Star on GitHub</span>
                        </a>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;
