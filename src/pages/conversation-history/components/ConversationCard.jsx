import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ConversationCard = ({ 
  conversation, 
  onResume, 
  onExport, 
  onDelete, 
  onViewDetails,
  isSelected,
  onSelect 
}) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const formatDate = (date) => {
    return new Date(date)?.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const formatTime = (date) => {
    return new Date(date)?.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const formatDuration = (minutes) => {
    if (minutes < 60) {
      return `${minutes}m`;
    }
    const hours = Math.floor(minutes / 60);
    const remainingMinutes = minutes % 60;
    return `${hours}h ${remainingMinutes}m`;
  };

  const getTopicIcon = (type) => {
    switch (type) {
      case 'account': return 'CreditCard';
      case 'loan': return 'PiggyBank';
      case 'general': return 'MessageCircle';
      case 'support': return 'HelpCircle';
      default: return 'MessageCircle';
    }
  };

  const getTopicColor = (type) => {
    switch (type) {
      case 'account': return 'text-blue-600 bg-blue-50';
      case 'loan': return 'text-green-600 bg-green-50';
      case 'general': return 'text-purple-600 bg-purple-50';
      case 'support': return 'text-orange-600 bg-orange-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  return (
    <div className={`bg-card border border-border rounded-lg shadow-subtle transition-all duration-200 hover:shadow-elevated ${
      isSelected ? 'ring-2 ring-primary' : ''
    }`}>
      {/* Card Header */}
      <div className="p-4 border-b border-border">
        <div className="flex items-start justify-between">
          <div className="flex items-start space-x-3 flex-1">
            {/* Selection Checkbox */}
            <button
              onClick={() => onSelect(conversation?.id)}
              className={`mt-1 w-4 h-4 rounded border-2 flex items-center justify-center transition-colors ${
                isSelected 
                  ? 'bg-primary border-primary text-primary-foreground' 
                  : 'border-border hover:border-primary'
              }`}
            >
              {isSelected && <Icon name="Check" size={12} />}
            </button>

            {/* Conversation Info */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center space-x-2 mb-2">
                <h3 className="text-sm font-semibold text-foreground truncate">
                  {conversation?.title}
                </h3>
                <div className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getTopicColor(conversation?.type)}`}>
                  <Icon name={getTopicIcon(conversation?.type)} size={12} className="mr-1" />
                  {conversation?.type?.charAt(0)?.toUpperCase() + conversation?.type?.slice(1)}
                </div>
              </div>
              
              <div className="flex items-center space-x-4 text-xs text-muted-foreground mb-2">
                <span className="flex items-center">
                  <Icon name="Calendar" size={12} className="mr-1" />
                  {formatDate(conversation?.date)}
                </span>
                <span className="flex items-center">
                  <Icon name="Clock" size={12} className="mr-1" />
                  {formatTime(conversation?.date)}
                </span>
                <span className="flex items-center">
                  <Icon name="Timer" size={12} className="mr-1" />
                  {formatDuration(conversation?.duration)}
                </span>
              </div>

              <p className="text-sm text-muted-foreground line-clamp-2">
                {conversation?.preview}
              </p>
            </div>
          </div>

          {/* Expand Button */}
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="ml-2 p-1 rounded-lg hover:bg-muted transition-colors"
          >
            <Icon 
              name={isExpanded ? "ChevronUp" : "ChevronDown"} 
              size={16} 
              className="text-muted-foreground" 
            />
          </button>
        </div>
      </div>
      {/* Expanded Content */}
      {isExpanded && (
        <div className="p-4 bg-muted/30">
          {/* Key Topics */}
          <div className="mb-4">
            <h4 className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-2">
              Key Topics Discussed
            </h4>
            <div className="flex flex-wrap gap-2">
              {conversation?.topics?.map((topic, index) => (
                <span
                  key={index}
                  className="inline-flex items-center px-2 py-1 bg-background border border-border rounded-md text-xs text-foreground"
                >
                  {topic}
                </span>
              ))}
            </div>
          </div>

          {/* Message Count */}
          <div className="mb-4">
            <div className="flex items-center text-xs text-muted-foreground">
              <Icon name="MessageSquare" size={12} className="mr-1" />
              <span>{conversation?.messageCount} messages exchanged</span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-2">
            <Button
              variant="default"
              size="sm"
              onClick={() => onResume(conversation?.id)}
              iconName="Play"
              iconPosition="left"
              iconSize={14}
            >
              Resume
            </Button>
            
            <Button
              variant="outline"
              size="sm"
              onClick={() => onViewDetails(conversation)}
              iconName="Eye"
              iconPosition="left"
              iconSize={14}
            >
              View Details
            </Button>
            
            <Button
              variant="outline"
              size="sm"
              onClick={() => onExport(conversation?.id)}
              iconName="Download"
              iconPosition="left"
              iconSize={14}
            >
              Export
            </Button>
            
            <Button
              variant="destructive"
              size="sm"
              onClick={() => onDelete(conversation?.id)}
              iconName="Trash2"
              iconPosition="left"
              iconSize={14}
            >
              Delete
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ConversationCard;