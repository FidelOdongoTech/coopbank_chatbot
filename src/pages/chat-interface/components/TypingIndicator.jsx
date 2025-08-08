import React from 'react';
import Icon from '../../../components/AppIcon';

const TypingIndicator = () => {
  return (
    <div className="flex justify-start mb-4">
      <div className="flex items-end space-x-2">
        {/* Bot Avatar */}
        <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center flex-shrink-0 mb-1">
          <Icon name="Building2" size={16} color="white" />
        </div>
        
        {/* Typing Bubble */}
        <div className="bg-card border border-border px-4 py-3 rounded-2xl rounded-bl-sm shadow-conversation">
          <div className="flex items-center space-x-1">
            <div className="flex space-x-1">
              <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
              <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
              <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
            </div>
            <span className="text-xs text-muted-foreground ml-2">Co-op Bank Assistant is typing...</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TypingIndicator;