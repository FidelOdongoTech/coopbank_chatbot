import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import Button from '../../../components/ui/Button';

const SearchAndFilters = ({ 
  searchQuery, 
  onSearchChange, 
  filters, 
  onFiltersChange,
  onClearFilters 
}) => {
  const [isFiltersExpanded, setIsFiltersExpanded] = useState(false);

  const conversationTypeOptions = [
    { value: 'all', label: 'All Types' },
    { value: 'account', label: 'Account Inquiries' },
    { value: 'loan', label: 'Loan Questions' },
    { value: 'general', label: 'General Banking' },
    { value: 'support', label: 'Support' }
  ];

  const dateRangeOptions = [
    { value: 'all', label: 'All Time' },
    { value: 'today', label: 'Today' },
    { value: 'week', label: 'This Week' },
    { value: 'month', label: 'This Month' },
    { value: 'quarter', label: 'Last 3 Months' },
    { value: 'year', label: 'This Year' },
    { value: 'custom', label: 'Custom Range' }
  ];

  const sortOptions = [
    { value: 'newest', label: 'Newest First' },
    { value: 'oldest', label: 'Oldest First' },
    { value: 'duration', label: 'Longest Duration' },
    { value: 'messages', label: 'Most Messages' }
  ];

  const handleFilterChange = (key, value) => {
    onFiltersChange({
      ...filters,
      [key]: value
    });
  };

  const hasActiveFilters = () => {
    return filters?.type !== 'all' || 
           filters?.dateRange !== 'all' || 
           filters?.sortBy !== 'newest' ||
           filters?.startDate ||
           filters?.endDate;
  };

  return (
    <div className="bg-card border border-border rounded-lg shadow-subtle">
      {/* Search Bar */}
      <div className="p-4 border-b border-border">
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Icon name="Search" size={16} className="text-muted-foreground" />
          </div>
          <Input
            type="search"
            placeholder="Search conversations by keywords, topics, or banking terms..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e?.target?.value)}
            className="pl-10 pr-4"
          />
        </div>
      </div>
      {/* Filter Toggle */}
      <div className="px-4 py-3 border-b border-border">
        <div className="flex items-center justify-between">
          <button
            onClick={() => setIsFiltersExpanded(!isFiltersExpanded)}
            className="flex items-center space-x-2 text-sm font-medium text-foreground hover:text-primary transition-colors"
          >
            <Icon name="Filter" size={16} />
            <span>Advanced Filters</span>
            <Icon 
              name={isFiltersExpanded ? "ChevronUp" : "ChevronDown"} 
              size={16} 
            />
            {hasActiveFilters() && (
              <div className="w-2 h-2 bg-primary rounded-full"></div>
            )}
          </button>

          {hasActiveFilters() && (
            <Button
              variant="ghost"
              size="sm"
              onClick={onClearFilters}
              iconName="X"
              iconPosition="left"
              iconSize={14}
            >
              Clear All
            </Button>
          )}
        </div>
      </div>
      {/* Expanded Filters */}
      {isFiltersExpanded && (
        <div className="p-4 bg-muted/30 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Conversation Type Filter */}
            <div>
              <Select
                label="Conversation Type"
                options={conversationTypeOptions}
                value={filters?.type}
                onChange={(value) => handleFilterChange('type', value)}
              />
            </div>

            {/* Date Range Filter */}
            <div>
              <Select
                label="Date Range"
                options={dateRangeOptions}
                value={filters?.dateRange}
                onChange={(value) => handleFilterChange('dateRange', value)}
              />
            </div>

            {/* Sort By Filter */}
            <div>
              <Select
                label="Sort By"
                options={sortOptions}
                value={filters?.sortBy}
                onChange={(value) => handleFilterChange('sortBy', value)}
              />
            </div>
          </div>

          {/* Custom Date Range */}
          {filters?.dateRange === 'custom' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-border">
              <Input
                type="date"
                label="Start Date"
                value={filters?.startDate}
                onChange={(e) => handleFilterChange('startDate', e?.target?.value)}
              />
              <Input
                type="date"
                label="End Date"
                value={filters?.endDate}
                onChange={(e) => handleFilterChange('endDate', e?.target?.value)}
              />
            </div>
          )}

          {/* Filter Summary */}
          {hasActiveFilters() && (
            <div className="pt-4 border-t border-border">
              <div className="flex flex-wrap gap-2">
                <span className="text-xs text-muted-foreground">Active filters:</span>
                {filters?.type !== 'all' && (
                  <span className="inline-flex items-center px-2 py-1 bg-primary/10 text-primary rounded-md text-xs">
                    Type: {conversationTypeOptions?.find(opt => opt?.value === filters?.type)?.label}
                  </span>
                )}
                {filters?.dateRange !== 'all' && (
                  <span className="inline-flex items-center px-2 py-1 bg-primary/10 text-primary rounded-md text-xs">
                    Date: {dateRangeOptions?.find(opt => opt?.value === filters?.dateRange)?.label}
                  </span>
                )}
                {filters?.sortBy !== 'newest' && (
                  <span className="inline-flex items-center px-2 py-1 bg-primary/10 text-primary rounded-md text-xs">
                    Sort: {sortOptions?.find(opt => opt?.value === filters?.sortBy)?.label}
                  </span>
                )}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default SearchAndFilters;