import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/ui/Header';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import FAQSection from './components/FAQSection';
import ContactSection from './components/ContactSection';
import VideoTutorials from './components/VideoTutorials';
import FeedbackSection from './components/FeedbackSection';
import TechnicalSupport from './components/TechnicalSupport';

const HelpAndSupport = () => {
  const navigate = useNavigate();
  const [activeSection, setActiveSection] = useState('faq');

  // Mock authentication state - in real app this would come from context/redux
  const [isAuthenticated] = useState(false);
  const [userName] = useState(null);

  const sections = [
    { id: 'faq', label: 'FAQ', icon: 'HelpCircle', component: FAQSection },
    { id: 'contact', label: 'Contact Support', icon: 'Phone', component: ContactSection },
    { id: 'tutorials', label: 'Video Tutorials', icon: 'Play', component: VideoTutorials },
    { id: 'feedback', label: 'Feedback', icon: 'MessageSquare', component: FeedbackSection },
    { id: 'technical', label: 'Technical Support', icon: 'Settings', component: TechnicalSupport }
  ];

  const quickActions = [
    {
      id: 'start-chat',
      title: 'Start New Chat',
      description: 'Begin a conversation with our AI assistant',
      icon: 'MessageCircle',
      color: 'primary',
      action: () => navigate('/chat-interface')
    },
    {
      id: 'view-history',
      title: 'View Chat History',
      description: 'Review your previous conversations',
      icon: 'Clock',
      color: 'secondary',
      action: () => navigate('/conversation-history'),
      authRequired: true
    },
    {
      id: 'emergency-contact',
      title: 'Emergency Contact',
      description: 'Urgent banking assistance available 24/7',
      icon: 'AlertTriangle',
      color: 'destructive',
      action: () => window.open('tel:1-800-266-7911', '_self')
    },
    {
      id: 'branch-locator',
      title: 'Find Branch',
      description: 'Locate nearest Co-op Bank branch',
      icon: 'MapPin',
      color: 'success',
      action: () => alert('Branch locator would open here')
    }
  ];

  const handleSignOut = () => {
    // Handle sign out logic
    navigate('/welcome-screen');
  };

  const ActiveComponent = sections?.find(section => section?.id === activeSection)?.component || FAQSection;

  return (
    <div className="min-h-screen bg-background">
      <Header 
        isAuthenticated={isAuthenticated}
        userName={userName}
        onSignOut={handleSignOut}
      />
      <main className="pt-16">
        {/* Hero Section */}
        <div className="bg-gradient-to-br from-primary/10 via-background to-accent/5 border-b border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <Icon name="HelpCircle" size={32} color="var(--color-primary)" />
              </div>
              <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
                Help & Support Center
              </h1>
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto mb-8">
                Get comprehensive assistance with our AI banking chatbot. Find answers to common questions, 
                watch tutorials, contact human support, and provide feedback to improve your experience.
              </p>

              {/* Quick Actions */}
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 max-w-4xl mx-auto">
                {quickActions?.map((action) => {
                  if (action?.authRequired && !isAuthenticated) return null;
                  
                  return (
                    <button
                      key={action?.id}
                      onClick={action?.action}
                      className={`p-4 rounded-lg border transition-smooth text-left hover:shadow-elevated ${
                        action?.color === 'primary' ? 'border-primary/30 bg-primary/10 hover:bg-primary/20' :
                        action?.color === 'destructive' ? 'border-destructive/30 bg-destructive/10 hover:bg-destructive/20' :
                        action?.color === 'success'? 'border-success/30 bg-success/10 hover:bg-success/20' : 'border-border bg-card hover:bg-muted/50'
                      }`}
                    >
                      <div className="flex items-center space-x-3 mb-2">
                        <Icon 
                          name={action?.icon} 
                          size={20} 
                          color={`var(--color-${action?.color})`}
                        />
                        <h3 className="font-semibold text-foreground">{action?.title}</h3>
                      </div>
                      <p className="text-sm text-muted-foreground">{action?.description}</p>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="bg-card border-b border-border sticky top-16 z-40">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex space-x-1 overflow-x-auto py-4">
              {sections?.map((section) => (
                <button
                  key={section?.id}
                  onClick={() => setActiveSection(section?.id)}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-smooth whitespace-nowrap ${
                    activeSection === section?.id
                      ? 'bg-primary text-primary-foreground'
                      : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                  }`}
                >
                  <Icon name={section?.icon} size={16} />
                  <span>{section?.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Content Section */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <ActiveComponent />
        </div>

        {/* Additional Resources */}
        <div className="bg-muted/30 border-t border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-semibold text-foreground mb-3">
                Additional Resources
              </h2>
              <p className="text-muted-foreground">
                Explore more ways to get help and stay informed about Co-op Bank services.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              <div className="bg-card rounded-lg border border-border shadow-subtle p-6 text-center">
                <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Icon name="BookOpen" size={24} color="var(--color-primary)" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  Banking Guide
                </h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Comprehensive guide to Co-op Bank products and services
                </p>
                <Button variant="outline" size="sm">
                  View Guide
                </Button>
              </div>

              <div className="bg-card rounded-lg border border-border shadow-subtle p-6 text-center">
                <div className="w-12 h-12 bg-success/20 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Icon name="Shield" size={24} color="var(--color-success)" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  Security Center
                </h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Learn about banking security and protect your accounts
                </p>
                <Button variant="outline" size="sm">
                  Learn More
                </Button>
              </div>

              <div className="bg-card rounded-lg border border-border shadow-subtle p-6 text-center">
                <div className="w-12 h-12 bg-warning/20 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Icon name="Bell" size={24} color="var(--color-warning)" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  Service Updates
                </h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Stay informed about system maintenance and new features
                </p>
                <Button variant="outline" size="sm">
                  View Updates
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="bg-card border-t border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="flex flex-col md:flex-row items-center justify-between">
              <div className="flex items-center space-x-3 mb-4 md:mb-0">
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                  <Icon name="Building2" size={20} color="white" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">Co-op Bank</h3>
                  <p className="text-xs text-muted-foreground">Virtual Assistant Support</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-6 text-sm text-muted-foreground">
                <button className="hover:text-foreground transition-smooth">
                  Privacy Policy
                </button>
                <button className="hover:text-foreground transition-smooth">
                  Terms of Service
                </button>
                <button className="hover:text-foreground transition-smooth">
                  Accessibility
                </button>
                <span>© {new Date()?.getFullYear()} Co-op Bank</span>
              </div>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
};

export default HelpAndSupport;