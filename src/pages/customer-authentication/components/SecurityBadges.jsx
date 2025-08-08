import React from 'react';
import Icon from '../../../components/AppIcon';

const SecurityBadges = () => {
  const securityFeatures = [
    {
      icon: "Shield",
      title: "Bank-Grade Security",
      description: "256-bit SSL encryption protects your data"
    },
    {
      icon: "Lock",
      title: "Secure Authentication",
      description: "Multi-factor authentication available"
    },
    {
      icon: "Eye",
      title: "Privacy Protected",
      description: "Your conversations remain confidential"
    },
    {
      icon: "Clock",
      title: "Session Timeout",
      description: "Automatic logout for your security"
    }
  ];

  return (
    <div className="bg-muted/50 rounded-xl p-6">
      <div className="text-center mb-6">
        <h3 className="text-lg font-semibold text-foreground mb-2">Your Security is Our Priority</h3>
        <p className="text-sm text-muted-foreground">
          Co-op Bank uses industry-leading security measures to protect your information
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {securityFeatures?.map((feature, index) => (
          <div key={index} className="flex items-start space-x-3">
            <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
              <Icon name={feature?.icon} size={16} color="var(--color-primary)" />
            </div>
            <div>
              <h4 className="text-sm font-medium text-foreground mb-1">{feature?.title}</h4>
              <p className="text-xs text-muted-foreground">{feature?.description}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-6 pt-4 border-t border-border/50">
        <div className="flex items-center justify-center space-x-6 text-xs text-muted-foreground">
          <div className="flex items-center space-x-1">
            <Icon name="CheckCircle" size={12} color="var(--color-success)" />
            <span>FDIC Insured</span>
          </div>
          <div className="flex items-center space-x-1">
            <Icon name="CheckCircle" size={12} color="var(--color-success)" />
            <span>SOC 2 Compliant</span>
          </div>
          <div className="flex items-center space-x-1">
            <Icon name="CheckCircle" size={12} color="var(--color-success)" />
            <span>PCI DSS Certified</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SecurityBadges;