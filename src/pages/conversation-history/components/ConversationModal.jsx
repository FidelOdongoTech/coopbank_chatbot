import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ConversationModal = ({ conversation, isOpen, onClose, onExport }) => {
  const [selectedMessages, setSelectedMessages] = useState([]);

  if (!isOpen || !conversation) return null;

  const formatTimestamp = (timestamp) => {
    return new Date(timestamp)?.toLocaleString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const handleSelectMessage = (messageId) => {
    setSelectedMessages(prev => 
      prev?.includes(messageId) 
        ? prev?.filter(id => id !== messageId)
        : [...prev, messageId]
    );
  };

  const handleSelectAll = () => {
    if (selectedMessages?.length === conversation?.messages?.length) {
      setSelectedMessages([]);
    } else {
      setSelectedMessages(conversation?.messages?.map(msg => msg?.id));
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />
      {/* Modal */}
      <div className="relative flex items-center justify-center min-h-screen p-4">
        <div className="bg-card border border-border rounded-lg shadow-elevated w-full max-w-4xl max-h-[90vh] flex flex-col">
          {/* Modal Header */}
          <div className="flex items-center justify-between p-6 border-b border-border">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                <Icon name="MessageSquare" size={20} className="text-primary" />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-foreground">
                  {conversation?.title}
                </h2>
                <p className="text-sm text-muted-foreground">
                  {formatTimestamp(conversation?.date)} • {conversation?.messageCount} messages
                </p>
              </div>
            </div>
            
            <div className="flex items-center space-x-2">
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
              
              <button
                onClick={onClose}
                className="p-2 rounded-lg hover:bg-muted transition-colors"
              >
                <Icon name="X" size={20} className="text-muted-foreground" />
              </button>
            </div>
          </div>

          {/* Message Selection Controls */}
          <div className="px-6 py-3 border-b border-border bg-muted/30">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <button
                  onClick={handleSelectAll}
                  className="flex items-center space-x-2 text-sm font-medium text-foreground hover:text-primary transition-colors"
                >
                  <div className={`w-4 h-4 rounded border-2 flex items-center justify-center ${
                    selectedMessages?.length === conversation?.messages?.length
                      ? 'bg-primary border-primary text-primary-foreground'
                      : selectedMessages?.length > 0
                      ? 'bg-primary/20 border-primary' :'border-border'
                  }`}>
                    {selectedMessages?.length === conversation?.messages?.length && (
                      <Icon name="Check" size={12} />
                    )}
                    {selectedMessages?.length > 0 && selectedMessages?.length < conversation?.messages?.length && (
                      <Icon name="Minus" size={12} className="text-primary" />
                    )}
                  </div>
                  <span>
                    {selectedMessages?.length === 0 
                      ? 'Select All' 
                      : selectedMessages?.length === conversation?.messages?.length
                      ? 'Deselect All'
                      : `${selectedMessages?.length} Selected`
                    }
                  </span>
                </button>
              </div>
              
              {selectedMessages?.length > 0 && (
                <Button
                  variant="outline"
                  size="sm"
                  iconName="Copy"
                  iconPosition="left"
                  iconSize={14}
                >
                  Copy Selected
                </Button>
              )}
            </div>
          </div>

          {/* Messages List */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {conversation?.messages?.map((message) => (
              <div
                key={message?.id}
                className={`flex items-start space-x-3 p-4 rounded-lg border transition-all ${
                  selectedMessages?.includes(message?.id)
                    ? 'bg-primary/5 border-primary/20' :'bg-background border-border hover:bg-muted/30'
                }`}
              >
                {/* Selection Checkbox */}
                <button
                  onClick={() => handleSelectMessage(message?.id)}
                  className={`mt-1 w-4 h-4 rounded border-2 flex items-center justify-center transition-colors ${
                    selectedMessages?.includes(message?.id)
                      ? 'bg-primary border-primary text-primary-foreground'
                      : 'border-border hover:border-primary'
                  }`}
                >
                  {selectedMessages?.includes(message?.id) && (
                    <Icon name="Check" size={12} />
                  )}
                </button>

                {/* Message Avatar */}
                <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                  message?.sender === 'user' ?'bg-primary text-primary-foreground' :'bg-accent text-accent-foreground'
                }`}>
                  <Icon 
                    name={message?.sender === 'user' ? 'User' : 'Bot'} 
                    size={16} 
                  />
                </div>

                {/* Message Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center space-x-2 mb-1">
                    <span className="text-sm font-medium text-foreground">
                      {message?.sender === 'user' ? 'You' : 'Co-op Assistant'}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      {formatTimestamp(message?.timestamp)}
                    </span>
                  </div>
                  
                  <div className="text-sm text-foreground whitespace-pre-wrap">
                    {message?.content}
                  </div>

                  {/* Message Actions */}
                  {message?.actions && message?.actions?.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-2">
                      {message?.actions?.map((action, index) => (
                        <span
                          key={index}
                          className="inline-flex items-center px-2 py-1 bg-muted border border-border rounded-md text-xs text-muted-foreground"
                        >
                          {action}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Modal Footer */}
          <div className="px-6 py-4 border-t border-border bg-muted/30">
            <div className="flex items-center justify-between">
              <div className="text-sm text-muted-foreground">
                Conversation from {formatTimestamp(conversation?.date)}
              </div>
              
              <div className="flex items-center space-x-2">
                <Button
                  variant="outline"
                  onClick={onClose}
                >
                  Close
                </Button>
                
                <Button
                  variant="default"
                  onClick={() => onExport(conversation?.id)}
                  iconName="Download"
                  iconPosition="left"
                  iconSize={14}
                >
                  Export Conversation
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ConversationModal;