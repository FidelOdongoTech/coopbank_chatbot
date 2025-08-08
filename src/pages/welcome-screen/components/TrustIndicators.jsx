import React from 'react';
import Icon from '../../../components/AppIcon';

const TrustIndicators = () => {
  const trustFeatures = [
    {
      icon: 'Shield',
      title: 'Bank-Grade Security',
      description: 'Your data is protected with enterprise-level encryption'
    },
    {
      icon: 'Clock',
      title: '24/7 Availability',
      description: 'Get banking assistance anytime, anywhere'
    },
    {
      icon: 'Users',
      title: 'Human Backup',
      description: 'Connect with our banking experts when needed'
    },
    {
      icon: 'CheckCircle',
      title: 'Regulated & Compliant',
      description: 'Fully compliant with banking regulations and standards'
    }
  ];

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h3 className="text-lg font-semibold text-foreground mb-2">
          Why Trust Our Virtual Assistant?
        </h3>
        <p className="text-sm text-muted-foreground">
          Built with the highest standards of security and reliability
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {trustFeatures?.map((feature, index) => (
          <div 
            key={index}
            className="flex items-start space-x-3 p-4 rounded-lg bg-muted/30 border border-border/50"
          >
            <div className="w-8 h-8 bg-success/20 rounded-lg flex items-center justify-center flex-shrink-0">
              <Icon name={feature?.icon} size={16} color="var(--color-success)" />
            </div>
            <div className="space-y-1">
              <h4 className="text-sm font-medium text-foreground">
                {feature?.title}
              </h4>
              <p className="text-xs text-muted-foreground leading-relaxed">
                {feature?.description}
              </p>
            </div>
          </div>
        ))}
      </div>
      {/* Security Badges */}
      <div className="flex items-center justify-center space-x-6 pt-4 border-t border-border/50">
        <div className="flex items-center space-x-2 text-xs text-muted-foreground">
          <Icon name="Lock" size={14} />
          <span>SSL Encrypted</span>
        </div>
        <div className="flex items-center space-x-2 text-xs text-muted-foreground">
          <Icon name="Shield" size={14} />
          <span>FDIC Insured</span>
        </div>
        <div className="flex items-center space-x-2 text-xs text-muted-foreground">
          <Icon name="CheckCircle" size={14} />
          <span>SOC 2 Compliant</span>
        </div>
      </div>
    </div>
  );
};

export default TrustIndicators;