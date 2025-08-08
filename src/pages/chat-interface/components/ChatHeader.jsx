import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const ChatHeader = ({ onClearChat, onExportChat, messageCount = 0 }) => {
  const [showMenu, setShowMenu] = useState(false);
  const navigate = useNavigate();

  const handleClearChat = () => {
    if (window.confirm('Are you sure you want to clear this conversation? This action cannot be undone.')) {
      onClearChat();
      setShowMenu(false);
    }
  };

  const handleExportChat = () => {
    onExportChat();
    setShowMenu(false);
  };

  return (
    <div className="bg-card border-b border-border px-4 py-3 flex items-center justify-between">
      {/* Chat Info */}
      <div className="flex items-center space-x-3">
        <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center">
          <Icon name="Building2" size={20} color="white" />
        </div>
        <div>
          <h2 className="font-semibold text-foreground">Co-op Bank Assistant</h2>
          <div className="flex items-center space-x-2 text-xs text-muted-foreground">
            <div className="flex items-center space-x-1">
              <div className="w-2 h-2 bg-success rounded-full"></div>
              <span>Online</span>
            </div>
            {messageCount > 0 && (
              <>
                <span>•</span>
                <span>{messageCount} messages</span>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Chat Actions */}
      <div className="flex items-center space-x-2">
        {/* History Button */}
        <Button
          variant="ghost"
          size="icon"
          onClick={() => navigate('/conversation-history')}
          className="hidden sm:flex"
        >
          <Icon name="Clock" size={18} />
        </Button>

        {/* Help Button */}
        <Button
          variant="ghost"
          size="icon"
          onClick={() => navigate('/help-and-support')}
          className="hidden sm:flex"
        >
          <Icon name="HelpCircle" size={18} />
        </Button>

        {/* Menu Button */}
        <div className="relative">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setShowMenu(!showMenu)}
          >
            <Icon name="MoreVertical" size={18} />
          </Button>

          {/* Dropdown Menu */}
          {showMenu && (
            <div className="absolute right-0 top-full mt-2 w-48 bg-card border border-border rounded-lg shadow-elevated z-50">
              <div className="py-2">
                <button
                  onClick={() => navigate('/conversation-history')}
                  className="w-full px-4 py-2 text-left text-sm text-foreground hover:bg-muted flex items-center space-x-2 sm:hidden"
                >
                  <Icon name="Clock" size={16} />
                  <span>View History</span>
                </button>
                
                <button
                  onClick={() => navigate('/help-and-support')}
                  className="w-full px-4 py-2 text-left text-sm text-foreground hover:bg-muted flex items-center space-x-2 sm:hidden"
                >
                  <Icon name="HelpCircle" size={16} />
                  <span>Help & Support</span>
                </button>
                
                <button
                  onClick={handleExportChat}
                  className="w-full px-4 py-2 text-left text-sm text-foreground hover:bg-muted flex items-center space-x-2"
                  disabled={messageCount === 0}
                >
                  <Icon name="Download" size={16} />
                  <span>Export Chat</span>
                </button>
                
                <div className="border-t border-border my-1"></div>
                
                <button
                  onClick={handleClearChat}
                  className="w-full px-4 py-2 text-left text-sm text-destructive hover:bg-destructive/10 flex items-center space-x-2"
                  disabled={messageCount === 0}
                >
                  <Icon name="Trash2" size={16} />
                  <span>Clear Chat</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Click outside to close menu */}
      {showMenu && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => setShowMenu(false)}
        ></div>
      )}
    </div>
  );
};

export default ChatHeader;