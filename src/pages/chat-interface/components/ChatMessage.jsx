import React from 'react';
import Icon from '../../../components/AppIcon';


const ChatMessage = ({ message, isBot = false }) => {
  const formatTime = (timestamp) => {
    return new Date(timestamp)?.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    });
  };

  return (
    <div className={`flex ${isBot ? 'justify-start' : 'justify-end'} mb-4`}>
      <div className={`flex max-w-xs sm:max-w-md lg:max-w-lg ${isBot ? 'flex-row' : 'flex-row-reverse'} items-end space-x-2`}>
        {/* Avatar */}
        {isBot && (
          <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center flex-shrink-0 mb-1">
            <Icon name="Building2" size={16} color="white" />
          </div>
        )}
        
        {/* Message Bubble */}
        <div className={`relative px-4 py-3 rounded-2xl ${
          isBot 
            ? 'bg-card border border-border text-foreground rounded-bl-sm' 
            : 'bg-primary text-primary-foreground rounded-br-sm'
        } shadow-conversation`}>
          {/* Message Content */}
          <div className="text-sm leading-relaxed whitespace-pre-wrap">
            {message?.content}
          </div>
          
          {/* Timestamp */}
          <div className={`text-xs mt-2 ${
            isBot ? 'text-muted-foreground' : 'text-primary-foreground/70'
          }`}>
            {formatTime(message?.timestamp)}
          </div>
          
          {/* Delivery Status for User Messages */}
          {!isBot && (
            <div className="absolute -bottom-1 -right-1">
              <Icon 
                name={message?.status === 'delivered' ? 'CheckCheck' : 'Check'} 
                size={12} 
                color="var(--color-primary-foreground)" 
                className="opacity-70"
              />
            </div>
          )}
        </div>
        
        {/* User Avatar Placeholder */}
        {!isBot && (
          <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center flex-shrink-0 mb-1">
            <Icon name="User" size={16} color="white" />
          </div>
        )}
      </div>
    </div>
  );
};

export default ChatMessage;