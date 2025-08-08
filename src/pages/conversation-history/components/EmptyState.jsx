import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const EmptyState = ({ 
  type = 'no-conversations', 
  searchQuery = '',
  onStartNewChat,
  onClearSearch 
}) => {
  const getEmptyStateContent = () => {
    switch (type) {
      case 'no-conversations':
        return {
          icon: 'MessageCircle',
          title: 'No Conversations Yet',
          description: `You haven't started any conversations with our virtual assistant yet. Start chatting to get help with your banking needs.`,
          primaryAction: {
            label: 'Start New Chat',
            onClick: onStartNewChat,
            icon: 'Plus'
          }
        };
      
      case 'no-search-results':
        return {
          icon: 'Search',
          title: 'No Results Found',
          description: `We couldn't find any conversations matching "${searchQuery}". Try adjusting your search terms or filters.`,
          primaryAction: {
            label: 'Clear Search',
            onClick: onClearSearch,
            icon: 'X'
          },
          secondaryAction: {
            label: 'Start New Chat',
            onClick: onStartNewChat,
            icon: 'Plus'
          }
        };
      
      case 'no-filtered-results':
        return {
          icon: 'Filter',
          title: 'No Conversations Match Filters',
          description: 'Try adjusting your filters to see more conversations, or start a new chat with our assistant.',
          primaryAction: {
            label: 'Clear Filters',
            onClick: onClearSearch,
            icon: 'FilterX'
          },
          secondaryAction: {
            label: 'Start New Chat',
            onClick: onStartNewChat,
            icon: 'Plus'
          }
        };
      
      default:
        return {
          icon: 'MessageCircle',
          title: 'No Conversations',
          description: 'Start a new conversation to see your chat history here.',
          primaryAction: {
            label: 'Start New Chat',
            onClick: onStartNewChat,
            icon: 'Plus'
          }
        };
    }
  };

  const content = getEmptyStateContent();

  return (
    <div className="flex flex-col items-center justify-center py-16 px-4">
      {/* Icon */}
      <div className="w-20 h-20 bg-muted rounded-full flex items-center justify-center mb-6">
        <Icon 
          name={content?.icon} 
          size={32} 
          className="text-muted-foreground" 
        />
      </div>
      {/* Content */}
      <div className="text-center max-w-md">
        <h3 className="text-lg font-semibold text-foreground mb-2">
          {content?.title}
        </h3>
        <p className="text-muted-foreground mb-8 leading-relaxed">
          {content?.description}
        </p>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Button
            variant="default"
            onClick={content?.primaryAction?.onClick}
            iconName={content?.primaryAction?.icon}
            iconPosition="left"
            iconSize={16}
          >
            {content?.primaryAction?.label}
          </Button>

          {content?.secondaryAction && (
            <Button
              variant="outline"
              onClick={content?.secondaryAction?.onClick}
              iconName={content?.secondaryAction?.icon}
              iconPosition="left"
              iconSize={16}
            >
              {content?.secondaryAction?.label}
            </Button>
          )}
        </div>
      </div>
      {/* Additional Help */}
      <div className="mt-12 p-6 bg-muted/50 rounded-lg border border-border max-w-lg">
        <div className="flex items-start space-x-3">
          <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
            <Icon name="HelpCircle" size={16} className="text-primary" />
          </div>
          <div>
            <h4 className="text-sm font-medium text-foreground mb-1">
              Need Help Getting Started?
            </h4>
            <p className="text-xs text-muted-foreground mb-3">
              Our virtual assistant can help you with account inquiries, loan information, banking services, and general questions.
            </p>
            <div className="flex flex-wrap gap-2">
              <span className="inline-flex items-center px-2 py-1 bg-background border border-border rounded-md text-xs text-foreground">
                Account Balance
              </span>
              <span className="inline-flex items-center px-2 py-1 bg-background border border-border rounded-md text-xs text-foreground">
                Loan Options
              </span>
              <span className="inline-flex items-center px-2 py-1 bg-background border border-border rounded-md text-xs text-foreground">
                Branch Locations
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmptyState;