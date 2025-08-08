import React from 'react';
import Icon from '../../../components/AppIcon';

const ContactSection = () => {
  const contactMethods = [
    {
      id: 'phone',
      title: 'Phone Support',
      description: 'Speak with our banking specialists',
      icon: 'Phone',
      primary: true,
      details: [
        { label: 'General Support', value: '1-800-COOP-BANK (1-800-266-7226)', hours: 'Mon-Fri 8AM-8PM, Sat 9AM-5PM' },
        { label: 'Loan Department', value: '1-800-COOP-LOAN (1-800-266-7562)', hours: 'Mon-Fri 9AM-6PM' },
        { label: 'Credit Cards', value: '1-800-COOP-CARD (1-800-266-7227)', hours: '24/7 Available' }
      ]
    },
    {
      id: 'emergency',
      title: 'Emergency Contacts',
      description: '24/7 urgent banking assistance',
      icon: 'AlertTriangle',
      emergency: true,
      details: [
        { label: 'Lost/Stolen Cards', value: '1-800-COOP-911', hours: '24/7 Available', urgent: true },
        { label: 'Fraud Reporting', value: '1-800-COOP-FRAUD', hours: '24/7 Available', urgent: true },
        { label: 'Account Lockout', value: '1-800-COOP-HELP', hours: '24/7 Available', urgent: true }
      ]
    },
    {
      id: 'digital',
      title: 'Digital Support',
      description: 'Online and chat assistance',
      icon: 'MessageSquare',
      details: [
        { label: 'Live Chat', value: 'Available in banking app', hours: 'Mon-Fri 8AM-8PM' },
        { label: 'Email Support', value: 'support@coopbank.com', hours: 'Response within 24 hours' },
        { label: 'Video Call', value: 'Schedule through app', hours: 'Mon-Fri 9AM-5PM' }
      ]
    },
    {
      id: 'branch',
      title: 'Branch Locations',
      description: 'Visit us in person',
      icon: 'MapPin',
      details: [
        { label: 'Main Branch', value: '123 Banking Street, Downtown', hours: 'Mon-Fri 9AM-5PM, Sat 9AM-2PM' },
        { label: 'North Branch', value: '456 Commerce Ave, Northside', hours: 'Mon-Fri 9AM-5PM, Sat 9AM-2PM' },
        { label: 'South Branch', value: '789 Financial Blvd, Southside', hours: 'Mon-Fri 9AM-5PM' }
      ]
    }
  ];

  const handleCall = (phoneNumber) => {
    window.open(`tel:${phoneNumber?.replace(/[^0-9]/g, '')}`, '_self');
  };

  const handleEmail = (email) => {
    window.open(`mailto:${email}`, '_blank');
  };

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h2 className="text-2xl font-semibold text-foreground mb-3">
          Contact Human Support
        </h2>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          When our AI chatbot can't fully assist you, our human banking specialists are here to help. 
          Choose the contact method that works best for your needs.
        </p>
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        {contactMethods?.map((method) => (
          <div
            key={method?.id}
            className={`bg-card rounded-lg border shadow-subtle overflow-hidden ${
              method?.emergency 
                ? 'border-destructive/30 bg-destructive/5' 
                : method?.primary 
                ? 'border-primary/30 bg-primary/5' :'border-border'
            }`}
          >
            <div className="p-6 border-b border-border">
              <div className="flex items-center space-x-3 mb-2">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                  method?.emergency 
                    ? 'bg-destructive/20' 
                    : method?.primary 
                    ? 'bg-primary/20' :'bg-muted'
                }`}>
                  <Icon 
                    name={method?.icon} 
                    size={20} 
                    color={
                      method?.emergency 
                        ? 'var(--color-destructive)' 
                        : method?.primary 
                        ? 'var(--color-primary)' 
                        : 'var(--color-muted-foreground)'
                    } 
                  />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-foreground">{method?.title}</h3>
                  {method?.emergency && (
                    <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-destructive/20 text-destructive">
                      Emergency
                    </span>
                  )}
                </div>
              </div>
              <p className="text-sm text-muted-foreground">{method?.description}</p>
            </div>

            <div className="p-6 space-y-4">
              {method?.details?.map((detail, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <p className="text-sm font-medium text-foreground">{detail?.label}</p>
                      <p className={`text-sm ${detail?.urgent ? 'text-destructive font-medium' : 'text-muted-foreground'}`}>
                        {detail?.value}
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">{detail?.hours}</p>
                    </div>
                    
                    {detail?.value?.includes('@') ? (
                      <button
                        onClick={() => handleEmail(detail?.value)}
                        className="ml-3 p-2 rounded-lg bg-muted hover:bg-muted/80 transition-smooth"
                        title="Send Email"
                      >
                        <Icon name="Mail" size={16} />
                      </button>
                    ) : detail?.value?.includes('-') && !detail?.value?.includes('Street') && !detail?.value?.includes('Ave') && !detail?.value?.includes('Blvd') ? (
                      <button
                        onClick={() => handleCall(detail?.value)}
                        className={`ml-3 p-2 rounded-lg transition-smooth ${
                          detail?.urgent 
                            ? 'bg-destructive/20 hover:bg-destructive/30 text-destructive' :'bg-primary/20 hover:bg-primary/30 text-primary'
                        }`}
                        title="Call Now"
                      >
                        <Icon name="Phone" size={16} />
                      </button>
                    ) : detail?.value?.includes('app') ? (
                      <button
                        className="ml-3 p-2 rounded-lg bg-muted hover:bg-muted/80 transition-smooth"
                        title="Open App"
                      >
                        <Icon name="Smartphone" size={16} />
                      </button>
                    ) : (
                      <button
                        className="ml-3 p-2 rounded-lg bg-muted hover:bg-muted/80 transition-smooth"
                        title="Get Directions"
                      >
                        <Icon name="Navigation" size={16} />
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      {/* Quick Actions */}
      <div className="bg-card rounded-lg border border-border shadow-subtle p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4">Quick Actions</h3>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <button
            onClick={() => handleCall('1-800-266-7226')}
            className="flex items-center space-x-3 p-4 rounded-lg bg-primary/10 hover:bg-primary/20 text-primary transition-smooth"
          >
            <Icon name="Phone" size={18} />
            <span className="text-sm font-medium">Call Support</span>
          </button>
          
          <button
            onClick={() => handleCall('1-800-266-7911')}
            className="flex items-center space-x-3 p-4 rounded-lg bg-destructive/10 hover:bg-destructive/20 text-destructive transition-smooth"
          >
            <Icon name="AlertTriangle" size={18} />
            <span className="text-sm font-medium">Report Emergency</span>
          </button>
          
          <button
            onClick={() => handleEmail('support@coopbank.com')}
            className="flex items-center space-x-3 p-4 rounded-lg bg-muted hover:bg-muted/80 transition-smooth"
          >
            <Icon name="Mail" size={18} />
            <span className="text-sm font-medium">Send Email</span>
          </button>
          
          <button className="flex items-center space-x-3 p-4 rounded-lg bg-muted hover:bg-muted/80 transition-smooth">
            <Icon name="MapPin" size={18} />
            <span className="text-sm font-medium">Find Branch</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ContactSection;