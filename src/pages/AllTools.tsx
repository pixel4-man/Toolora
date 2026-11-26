import React, { useState } from 'react';
import { TOOLS_REGISTRY, ToolDefinition } from '../data/toolsRegistry';
import { ToolCard } from '../components/ToolCard';
import { Search, SlidersHorizontal, ArrowUpDown } from 'lucide-react';

export const AllTools: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'image' | 'pdf' | 'ai' | 'utility'>('all');
  const [filterType, setFilterType] = useState<'all' | 'free' | 'premium' | 'popular' | 'recently_added'>('all');
  const [sortOption, setSortOption] = useState<'az' | 'za' | 'popular' | 'new'>('az');

  // Filter & Search logic
  const filteredTools = TOOLS_REGISTRY.filter(tool => {
    // Category match
    if (selectedCategory !== 'all' && tool.category !== selectedCategory) return false;

    // Filter match
    if (filterType === 'free' && tool.badge !== 'Free') return false;
    if (filterType === 'premium' && tool.badge !== 'Premium') return false;
    if (filterType === 'popular' && tool.badge !== 'Popular') return false;
    if (filterType === 'recently_added' && tool.status !== 'implemented') return false;

    // Search query match
    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase();
      const matchName = tool.name.toLowerCase().includes(q);
      const matchDesc = tool.description.toLowerCase().includes(q);
      const matchCat = tool.categoryLabel.toLowerCase().includes(q);
      const matchKeywords = tool.keywords.some(k => k.toLowerCase().includes(q));
      if (!matchName && !matchDesc && !matchCat && !matchKeywords) return false;
    }

    return true;
  });

  // Sort logic
  const sortedTools = [...filteredTools].sort((a, b) => {
    if (sortOption === 'az') return a.name.localeCompare(b.name);
    if (sortOption === 'za') return b.name.localeCompare(a.name);
    if (sortOption === 'popular') return (a.badge === 'Popular' ? -1 : 1);
    if (sortOption === 'new') return (a.status === 'implemented' ? -1 : 1);
    return 0;
  });

  return (
    <div className="py-12 bg-[#F4EDE4] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h1 className="text-3xl sm:text-5xl font-extrabold text-[#171717] tracking-tight mb-4">
            Explore All Tools
          </h1>
          <p className="text-[#68615B] text-base sm:text-lg font-medium">
            Everything you need to create, convert, edit, and improve. Access over 40+ professional utilities instantly.
          </p>

          {/* Large Search Bar */}
          <div className="mt-8 relative max-w-2xl mx-auto">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#68615B]" />
            <input 
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search tools by name, keyword, or feature (e.g., PDF compressor, background remover)..."
              className="w-full pl-12 pr-4 py-4 rounded-2xl bg-[#FFF9F1] border border-[#E8DCCF] text-base font-semibold text-[#171717] shadow-sm focus:outline-none focus:border-[#E76F51]"
            />
            {searchQuery && (
              <button 
                onClick={() => setSearchQuery('')}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-bold text-[#68615B] hover:text-[#171717]"
              >
                Clear
              </button>
            )}
          </div>
        </div>

        {/* Category Navigation Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-8 p-1.5 bg-[#FFF9F1] rounded-2xl border border-[#E8DCCF] max-w-2xl mx-auto shadow-sm">
          <button
            onClick={() => setSelectedCategory('all')}
            className={`px-4 py-2 text-xs sm:text-sm font-bold rounded-xl transition-all ${
              selectedCategory === 'all' 
                ? 'bg-[#171717] text-white shadow-sm' 
                : 'text-[#68615B] hover:text-[#171717]'
            }`}
          >
            All Categories
          </button>
          <button
            onClick={() => setSelectedCategory('image')}
            className={`px-4 py-2 text-xs sm:text-sm font-bold rounded-xl transition-all ${
              selectedCategory === 'image' 
                ? 'bg-[#171717] text-white shadow-sm' 
                : 'text-[#68615B] hover:text-[#171717]'
            }`}
          >
            Image Tools
          </button>
          <button
            onClick={() => setSelectedCategory('pdf')}
            className={`px-4 py-2 text-xs sm:text-sm font-bold rounded-xl transition-all ${
              selectedCategory === 'pdf' 
                ? 'bg-[#171717] text-white shadow-sm' 
                : 'text-[#68615B] hover:text-[#171717]'
            }`}
          >
            PDF Tools
          </button>
          <button
            onClick={() => setSelectedCategory('ai')}
            className={`px-4 py-2 text-xs sm:text-sm font-bold rounded-xl transition-all ${
              selectedCategory === 'ai' 
                ? 'bg-[#171717] text-white shadow-sm' 
                : 'text-[#68615B] hover:text-[#171717]'
            }`}
          >
            AI Tools
          </button>
          <button
            onClick={() => setSelectedCategory('utility')}
            className={`px-4 py-2 text-xs sm:text-sm font-bold rounded-xl transition-all ${
              selectedCategory === 'utility' 
                ? 'bg-[#171717] text-white shadow-sm' 
                : 'text-[#68615B] hover:text-[#171717]'
            }`}
          >
            Utilities
          </button>
        </div>

        {/* Filters and Sorting Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8 bg-[#FFF9F1] p-4 rounded-2xl border border-[#E8DCCF]">
          
          {/* Filters */}
          <div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto pb-2 sm:pb-0">
            <SlidersHorizontal className="w-4 h-4 text-[#68615B] shrink-0" />
            <span className="text-xs font-bold text-[#68615B] shrink-0">Filter:</span>
            {(['all', 'free', 'premium', 'popular', 'recently_added'] as const).map((f) => (
              <button
                key={f}
                onClick={() => setFilterType(f)}
                className={`px-3 py-1.5 text-xs font-bold rounded-xl border transition-all whitespace-nowrap ${
                  filterType === f 
                    ? 'bg-[#E76F51] text-white border-[#E76F51]' 
                    : 'bg-[#F4EDE4] text-[#68615B] border-[#E8DCCF] hover:border-[#E76F51]'
                }`}
              >
                {f === 'all' ? 'All' : f === 'free' ? 'Free' : f === 'premium' ? 'Premium' : f === 'popular' ? 'Popular' : 'Active'}
              </button>
            ))}
          </div>

          {/* Sort */}
          <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
            <ArrowUpDown className="w-4 h-4 text-[#68615B] shrink-0" />
            <span className="text-xs font-bold text-[#68615B] shrink-0">Sort by:</span>
            <select
              value={sortOption}
              onChange={(e) => setSortOption(e.target.value as any)}
              className="px-3 py-1.5 text-xs font-bold rounded-xl bg-[#F4EDE4] border border-[#E8DCCF] text-[#171717] focus:outline-none focus:border-[#E76F51]"
            >
              <option value="az">A to Z</option>
              <option value="za">Z to A</option>
              <option value="popular">Popularity</option>
              <option value="new">Recently Added</option>
            </select>
          </div>

        </div>

        {/* Results Grid */}
        {sortedTools.length === 0 ? (
          <div className="text-center py-20 bg-[#FFF9F1] rounded-3xl border border-[#E8DCCF]">
            <h3 className="text-xl font-bold text-[#171717] mb-2">No tools found</h3>
            <p className="text-sm text-[#68615B] mb-6">Try adjusting your search query or filters.</p>
            <button 
              onClick={() => { setSearchQuery(''); setSelectedCategory('all'); setFilterType('all'); }}
              className="px-6 py-2.5 text-xs font-bold text-white bg-[#E76F51] rounded-xl shadow-md"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {sortedTools.map((tool) => (
              <ToolCard key={tool.id} tool={tool} />
            ))}
          </div>
        )}

      </div>
    </div>
  );
};
