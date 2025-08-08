import React from 'react';
import Icon from '../../../components/AppIcon';

const FooterLinks = () => {
  const currentYear = new Date()?.getFullYear();

  const footerLinks = [
    { label: 'Privacy Policy', icon: 'Shield', href: '#' },
    { label: 'Terms of Service', icon: 'FileText', href: '#' },
    { label: 'Contact Us', icon: 'Phone', href: '#' },
    { label: 'Main Website', icon: 'ExternalLink', href: '#' }
  ];

  return (
    <div className="space-y-6">
      {/* Disclaimer */}
      <div className="bg-muted/30 border border-border/50 rounded-lg p-4">
        <div className="flex items-start space-x-3">
          <Icon name="Info" size={16} className="text-primary mt-0.5 flex-shrink-0" />
          <div className="text-xs text-muted-foreground leading-relaxed">
            <p className="font-medium text-foreground mb-1">Important Notice:</p>
            <p>
              This AI assistant provides general banking information and guidance. For account-specific transactions, 
              sensitive operations, or complex financial advice, please contact our human banking specialists or visit a branch.
            </p>
          </div>
        </div>
      </div>
      {/* Quick Links */}
      <div className="flex flex-wrap items-center justify-center gap-4 text-sm">
        {footerLinks?.map((link, index) => (
          <React.Fragment key={link?.label}>
            <button className="flex items-center space-x-1 text-muted-foreground hover:text-primary transition-colors">
              <Icon name={link?.icon} size={14} />
              <span>{link?.label}</span>
            </button>
            {index < footerLinks?.length - 1 && (
              <div className="w-1 h-1 bg-border rounded-full"></div>
            )}
          </React.Fragment>
        ))}
      </div>
      {/* Alternative Access */}
      <div className="text-center space-y-3">
        <p className="text-sm text-muted-foreground">
          Need more assistance? Try our other channels:
        </p>
        
        <div className="flex items-center justify-center space-x-4">
          <button className="flex items-center space-x-2 px-4 py-2 bg-card border border-border rounded-lg hover:bg-muted/50 transition-colors text-sm">
            <Icon name="Smartphone" size={16} />
            <span>Mobile App</span>
          </button>
          
          <button className="flex items-center space-x-2 px-4 py-2 bg-card border border-border rounded-lg hover:bg-muted/50 transition-colors text-sm">
            <Icon name="Phone" size={16} />
            <span>Call Center</span>
          </button>
        </div>
      </div>
      {/* Copyright */}
      <div className="text-center pt-4 border-t border-border/50">
        <p className="text-xs text-muted-foreground">
          © {currentYear} Co-op Bank. All rights reserved. | Virtual Assistant powered by AI
        </p>
      </div>
    </div>
  );
};

export default FooterLinks;