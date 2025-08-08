import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';

const Header = ({ isAuthenticated = false, userName = null, onSignOut = () => {} }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const navigationItems = [
    { label: 'Chat', path: '/chat-interface', icon: 'MessageCircle' },
    { label: 'History', path: '/conversation-history', icon: 'Clock', authRequired: true },
    { label: 'Help', path: '/help-and-support', icon: 'HelpCircle' },
  ];

  const handleNavigation = (path) => {
    navigate(path);
    setIsMobileMenuOpen(false);
  };

  const handleSignOut = () => {
    onSignOut();
    setIsMobileMenuOpen(false);
    navigate('/welcome-screen');
  };

  const handleAuthAction = () => {
    if (isAuthenticated) {
      handleSignOut();
    } else {
      navigate('/customer-authentication');
      setIsMobileMenuOpen(false);
    }
  };

  const isActivePath = (path) => location?.pathname === path;

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-card border-b border-border shadow-subtle">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Co-op Bank Logo */}
          <div className="flex items-center">
            <button
              onClick={() => handleNavigation('/chat-interface')}
              className="flex items-center space-x-3 transition-smooth hover:opacity-80"
            >
              <div className="w-8 h-8 coop-bank-logo-bg rounded-lg flex items-center justify-center shadow-sm">
                <Icon name="Building2" size={20} color="white" />
              </div>
              <div className="hidden sm:block">
                <h1 className="text-lg font-semibold text-foreground">Co-op Bank</h1>
                <p className="text-xs text-muted-foreground -mt-1">Virtual Assistant</p>
              </div>
            </button>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-1">
            {navigationItems?.map((item) => {
              if (item?.authRequired && !isAuthenticated) return null;
              
              return (
                <button
                  key={item?.path}
                  onClick={() => handleNavigation(item?.path)}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-smooth ${
                    isActivePath(item?.path)
                      ? 'bg-primary text-primary-foreground shadow-sm'
                      : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                  }`}
                >
                  <Icon name={item?.icon} size={16} />
                  <span>{item?.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Desktop Auth Status */}
          <div className="hidden md:flex items-center space-x-4">
            {isAuthenticated ? (
              <div className="flex items-center space-x-3">
                <div className="flex items-center space-x-2 px-3 py-1.5 bg-success/10 rounded-full">
                  <div className="w-2 h-2 bg-success rounded-full animate-pulse-gentle"></div>
                  <span className="text-sm font-medium text-success">
                    {userName || 'Authenticated'}
                  </span>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleSignOut}
                  iconName="LogOut"
                  iconPosition="left"
                  iconSize={14}
                >
                  Sign Out
                </Button>
              </div>
            ) : (
              <Button
                variant="default"
                size="sm"
                onClick={() => navigate('/customer-authentication')}
                iconName="LogIn"
                iconPosition="left"
                iconSize={14}
              >
                Sign In
              </Button>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition-smooth"
            >
              <Icon name={isMobileMenuOpen ? 'X' : 'Menu'} size={20} />
            </button>
          </div>
        </div>
      </div>
      
      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-card border-t border-border shadow-elevated animate-slide-in">
          <div className="px-4 py-4 space-y-2">
            {/* Mobile Navigation Items */}
            {navigationItems?.map((item) => {
              if (item?.authRequired && !isAuthenticated) return null;
              
              return (
                <button
                  key={item?.path}
                  onClick={() => handleNavigation(item?.path)}
                  className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left transition-smooth ${
                    isActivePath(item?.path)
                      ? 'bg-primary text-primary-foreground'
                      : 'text-foreground hover:bg-muted'
                  }`}
                >
                  <Icon name={item?.icon} size={18} />
                  <span className="font-medium">{item?.label}</span>
                </button>
              );
            })}

            {/* Mobile Auth Section */}
            <div className="pt-4 border-t border-border">
              {isAuthenticated ? (
                <div className="space-y-3">
                  <div className="flex items-center space-x-3 px-4 py-2">
                    <div className="w-8 h-8 bg-success/20 rounded-full flex items-center justify-center">
                      <Icon name="User" size={16} color="var(--color-success)" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-foreground">
                        {userName || 'Authenticated User'}
                      </p>
                      <p className="text-xs text-success">Signed In</p>
                    </div>
                  </div>
                  <button
                    onClick={handleSignOut}
                    className="w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left text-destructive hover:bg-destructive/10 transition-smooth"
                  >
                    <Icon name="LogOut" size={18} />
                    <span className="font-medium">Sign Out</span>
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => navigate('/customer-authentication')}
                  className="w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left bg-primary text-primary-foreground transition-smooth"
                >
                  <Icon name="LogIn" size={18} />
                  <span className="font-medium">Sign In</span>
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;