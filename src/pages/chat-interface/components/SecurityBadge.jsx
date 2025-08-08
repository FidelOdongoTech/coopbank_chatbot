import React from 'react';
import Icon from '../../../components/AppIcon';

const SecurityBadge = () => {
  return (
    <div className="bg-card border border-border rounded-lg p-3 mb-4">
      <div className="flex items-center space-x-3">
        <div className="w-8 h-8 rounded-full bg-success/20 flex items-center justify-center flex-shrink-0">
          <Icon name="Shield" size={16} color="var(--color-success)" />
        </div>
        <div className="flex-1">
          <div className="flex items-center space-x-2 mb-1">
            <h4 className="text-sm font-semibold text-foreground">Secure Banking Chat</h4>
            <div className="flex items-center space-x-1">
              <Icon name="Lock" size={12} color="var(--color-success)" />
              <span className="text-xs text-success font-medium">SSL Encrypted</span>
            </div>
          </div>
          <p className="text-xs text-muted-foreground leading-relaxed">
            Your conversation is protected with bank-grade encryption. For account-specific queries, you may be redirected to secure channels.
          </p>
        </div>
      </div>
      
      {/* Trust Indicators */}
      <div className="flex items-center justify-between mt-3 pt-3 border-t border-border">
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-1">
            <Icon name="CheckCircle" size={12} color="var(--color-success)" />
            <span className="text-xs text-muted-foreground">FDIC Insured</span>
          </div>
          <div className="flex items-center space-x-1">
            <Icon name="Shield" size={12} color="var(--color-success)" />
            <span className="text-xs text-muted-foreground">256-bit SSL</span>
          </div>
        </div>
        <div className="text-xs text-muted-foreground">
          Co-op Bank Official
        </div>
      </div>
    </div>
  );
};

export default SecurityBadge;