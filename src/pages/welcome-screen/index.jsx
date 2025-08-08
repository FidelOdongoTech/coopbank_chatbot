import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/ui/Header';
import HeroSection from './components/HeroSection';
import ServiceCard from './components/ServiceCard';
import TrustIndicators from './components/TrustIndicators';
import QuickActions from './components/QuickActions';
import FooterLinks from './components/FooterLinks';
import Icon from '../../components/AppIcon';

const WelcomeScreen = () => {
  const navigate = useNavigate();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userName, setUserName] = useState(null);

  useEffect(() => {
    // Check authentication status from localStorage
    const authStatus = localStorage.getItem('isAuthenticated');
    const storedUserName = localStorage.getItem('userName');
    
    if (authStatus === 'true') {
      setIsAuthenticated(true);
      setUserName(storedUserName);
    }
  }, []);

  const handleStartChat = () => {
    navigate('/chat-interface');
  };

  const handleActionClick = (action) => {
    // Navigate to chat with pre-filled message based on action
    const messageMap = {
      'balance': 'I would like to check my account balance',
      'loans': 'Can you tell me about loan options available?',
      'locations': 'Help me find nearby branches and ATMs',
      'services': 'What banking services do you offer?'
    };
    
    const message = messageMap?.[action?.id] || '';
    navigate('/chat-interface', { state: { initialMessage: message } });
  };

  const handleSignOut = () => {
    localStorage.removeItem('isAuthenticated');
    localStorage.removeItem('userName');
    setIsAuthenticated(false);
    setUserName(null);
  };

  const bankingServices = [
    {
      icon: 'CreditCard',
      title: 'Account Management',
      description: 'Check balances, view transactions, and manage your accounts with ease',
      gradient: true
    },
    {
      icon: 'TrendingUp',
      title: 'Investment Guidance',
      description: 'Get information about investment options, savings plans, and financial growth',
      gradient: false
    },
    {
      icon: 'Home',
      title: 'Mortgage & Loans',
      description: 'Explore home loans, personal loans, and credit facilities tailored for you',
      gradient: true
    },
    {
      icon: 'Shield',
      title: 'Security & Support',
      description: 'Learn about account security, fraud protection, and get technical support',
      gradient: false
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header 
        isAuthenticated={isAuthenticated}
        userName={userName}
        onSignOut={handleSignOut}
      />
      <main className="pt-16">
        {/* Hero Section */}
        <section className="px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <div className="max-w-4xl mx-auto">
            <HeroSection onStartChat={handleStartChat} />
          </div>
        </section>

        {/* Quick Actions Section */}
        <section className="px-4 sm:px-6 lg:px-8 py-8 bg-muted/20">
          <div className="max-w-4xl mx-auto">
            <QuickActions onActionClick={handleActionClick} />
          </div>
        </section>

        {/* Banking Services Grid */}
        <section className="px-4 sm:px-6 lg:px-8 py-12">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-8">
              <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
                Comprehensive Banking Assistance
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Our AI assistant is trained to help you with all aspects of banking. 
                From simple queries to complex financial guidance, we're here to assist.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {bankingServices?.map((service, index) => (
                <ServiceCard
                  key={index}
                  icon={service?.icon}
                  title={service?.title}
                  description={service?.description}
                  gradient={service?.gradient}
                  onClick={() => handleActionClick({ id: service?.title?.toLowerCase()?.replace(/\s+/g, '-') })}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Trust Indicators Section */}
        <section className="px-4 sm:px-6 lg:px-8 py-12 bg-card border-y border-border">
          <div className="max-w-4xl mx-auto">
            <TrustIndicators />
          </div>
        </section>

        {/* Call to Action Section */}
        <section className="px-4 sm:px-6 lg:px-8 py-12">
          <div className="max-w-4xl mx-auto text-center">
            <div className="bg-gradient-to-r from-primary/10 to-accent/10 rounded-2xl p-8 md:p-12 border border-primary/20">
              <div className="space-y-6">
                <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center mx-auto">
                  <Icon name="Sparkles" size={32} color="white" />
                </div>
                
                <div className="space-y-4">
                  <h2 className="text-2xl md:text-3xl font-bold text-foreground">
                    Ready to Get Started?
                  </h2>
                  <p className="text-muted-foreground max-w-2xl mx-auto">
                    Join thousands of satisfied customers who trust our AI assistant for their banking needs. 
                    Experience the future of customer service today.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                  <button
                    onClick={handleStartChat}
                    className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 rounded-xl font-semibold transition-all duration-300 shadow-elevated hover:shadow-lg transform hover:scale-105 flex items-center space-x-3"
                  >
                    <Icon name="MessageCircle" size={20} />
                    <span>Start Your Conversation</span>
                  </button>
                  
                  {!isAuthenticated && (
                    <button
                      onClick={() => navigate('/customer-authentication')}
                      className="bg-card hover:bg-muted border border-border text-foreground px-8 py-4 rounded-xl font-semibold transition-all duration-300 hover:shadow-elevated flex items-center space-x-3"
                    >
                      <Icon name="LogIn" size={20} />
                      <span>Sign In for Personalized Help</span>
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Footer Links Section */}
        <footer className="px-4 sm:px-6 lg:px-8 py-12 bg-muted/20 border-t border-border">
          <div className="max-w-4xl mx-auto">
            <FooterLinks />
          </div>
        </footer>
      </main>
    </div>
  );
};

export default WelcomeScreen;