import React from 'react';
import ToolCard from './ToolCard';

const ToolSection = ({ category, targetIP }) => {
    return (
        <div className="space-y-6">
            {/* Category Header */}
            <div className="flex items-center gap-4 pb-4">
                <div className="flex items-center gap-3 flex-1">
                    <div>
                        <h2 className="text-3xl font-bold gradient-primary mb-1">
                            {category.name}
                        </h2>
                        <p className="text-slate-400 text-sm">
                            {category.tools.length} powerful tool{category.tools.length !== 1 ? 's' : ''}
                            {' '}• Ready to copy and execute
                        </p>
                    </div>
                </div>
            </div>

            {/* Subtle Divider */}
            <div className="divider"></div>

            {/* Tool Grid - Responsive columns */}
            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-5">
                {category.tools.map((tool) => (
                    <ToolCard
                        key={tool.id}
                        tool={tool}
                        targetIP={targetIP}
                    />
                ))}
            </div>
        </div>
    );
};

export default ToolSection;
