import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/ui/Header';
import GuestAccessCard from './components/GuestAccessCard';
import SignInCard from './components/SignInCard';
import SecurityBadges from './components/SecurityBadges';
import FeatureComparison from './components/FeatureComparison';
import Icon from '../../components/AppIcon';

const CustomerAuthentication = () => {
  const navigate = useNavigate();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userName, setUserName] = useState(null);

  useEffect(() => {
    // Check if user is already authenticated
    const authStatus = localStorage.getItem('isAuthenticated') === 'true';
    const storedUserName = localStorage.getItem('userName');
    
    setIsAuthenticated(authStatus);
    setUserName(storedUserName);

    // If already authenticated, redirect to chat
    if (authStatus) {
      navigate('/chat-interface');
    }
  }, [navigate]);

  const handleSignOut = () => {
    localStorage.removeItem('isAuthenticated');
    localStorage.removeItem('userName');
    localStorage.removeItem('userEmail');
    localStorage.removeItem('rememberMe');
    setIsAuthenticated(false);
    setUserName(null);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header 
        isAuthenticated={isAuthenticated}
        userName={userName}
        onSignOut={handleSignOut}
      />
      <main className="pt-16">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-primary/5 to-accent/5 py-12 lg:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-8">
              <div className="w-20 h-20 bg-primary rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Icon name="Building2" size={40} color="white" />
              </div>
              <h1 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
                Welcome to Co-op Bank Virtual Assistant
              </h1>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Choose how you'd like to access our banking services. Get instant help with general questions or sign in for personalized account assistance.
              </p>
            </div>

            {/* Current Time Display */}
            <div className="text-center mb-8">
              <div className="inline-flex items-center space-x-2 bg-card rounded-full px-4 py-2 border border-border shadow-subtle">
                <Icon name="Clock" size={16} color="var(--color-muted-foreground)" />
                <span className="text-sm text-muted-foreground">
                  Available 24/7 • Current time: {new Date()?.toLocaleString()}
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Authentication Options */}
        <section className="py-12 lg:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
              {/* Guest Access */}
              <div className="order-2 lg:order-1">
                <GuestAccessCard />
              </div>

              {/* Sign In */}
              <div className="order-1 lg:order-2">
                <SignInCard />
              </div>
            </div>
          </div>
        </section>

        {/* Security Information */}
        <section className="py-12 bg-muted/30">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <SecurityBadges />
          </div>
        </section>

        {/* Feature Comparison */}
        <section className="py-12 lg:py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <FeatureComparison />
          </div>
        </section>

        {/* Help Section */}
        <section className="py-12 bg-card border-t border-border">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="mb-6">
              <Icon name="HelpCircle" size={32} color="var(--color-primary)" className="mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-foreground mb-2">Need Help?</h3>
              <p className="text-muted-foreground mb-6">
                Our support team is here to assist you with any questions about accessing your account or using our services.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <button
                onClick={() => navigate('/help-and-support')}
                className="flex items-center justify-center space-x-2 p-4 bg-muted/50 rounded-lg hover:bg-muted transition-smooth"
              >
                <Icon name="MessageSquare" size={16} color="var(--color-primary)" />
                <span className="text-sm font-medium text-foreground">Help Center</span>
              </button>
              
              <div className="flex items-center justify-center space-x-2 p-4 bg-muted/50 rounded-lg">
                <Icon name="Phone" size={16} color="var(--color-primary)" />
                <span className="text-sm font-medium text-foreground">1-800-COOP-BANK</span>
              </div>
              
              <div className="flex items-center justify-center space-x-2 p-4 bg-muted/50 rounded-lg">
                <Icon name="Mail" size={16} color="var(--color-primary)" />
                <span className="text-sm font-medium text-foreground">support@coopbank.com</span>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-foreground text-background py-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row items-center justify-between">
              <div className="flex items-center space-x-3 mb-4 md:mb-0">
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                  <Icon name="Building2" size={20} color="white" />
                </div>
                <div>
                  <h4 className="font-semibold">Co-op Bank</h4>
                  <p className="text-xs opacity-80">Virtual Assistant</p>
                </div>
              </div>
              
              <div className="text-center md:text-right">
                <p className="text-sm opacity-80">
                  © {new Date()?.getFullYear()} Co-op Bank. All rights reserved.
                </p>
                <div className="flex items-center justify-center md:justify-end space-x-4 mt-2 text-xs opacity-60">
                  <span>Privacy Policy</span>
                  <span>•</span>
                  <span>Terms of Service</span>
                  <span>•</span>
                  <span>Security</span>
                </div>
              </div>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
};

export default CustomerAuthentication;