import React from 'react';
import Icon from '../../../components/AppIcon';


const HeroSection = ({ onStartChat }) => {
  return (
    <div className="text-center space-y-6">
      {/* Co-op Bank Logo and Branding */}
      <div className="flex flex-col items-center space-y-4">
        <div className="relative">
          <div className="w-20 h-20 bg-primary rounded-2xl flex items-center justify-center shadow-elevated">
            <Icon name="Building2" size={40} color="white" />
          </div>
          <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-accent rounded-full flex items-center justify-center border-4 border-background">
            <Icon name="Bot" size={16} color="white" />
          </div>
        </div>
        
        <div className="space-y-2">
          <h1 className="text-3xl md:text-4xl font-bold text-foreground">
            Welcome to Co-op Bank
          </h1>
          <h2 className="text-xl md:text-2xl font-semibold text-primary">
            Virtual Assistant
          </h2>
        </div>
      </div>

      {/* Welcome Message */}
      <div className="max-w-2xl mx-auto space-y-4">
        <p className="text-lg text-muted-foreground leading-relaxed">
          Your intelligent banking companion is here to help 24/7. Get instant answers to your banking questions, 
          explore our services, and manage your financial needs with confidence.
        </p>
        
        <div className="flex items-center justify-center space-x-2 text-sm text-success">
          <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
          <span className="font-medium">AI-Powered • Secure • Available 24/7</span>
        </div>
      </div>

      {/* Start Chat Button */}
      <div className="pt-4">
        <button
          onClick={onStartChat}
          className="group bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-300 shadow-elevated hover:shadow-lg transform hover:scale-105 flex items-center space-x-3 mx-auto"
        >
          <Icon name="MessageCircle" size={24} />
          <span>Start Chatting</span>
          <Icon name="ArrowRight" size={20} className="group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
    </div>
  );
};

export default HeroSection;