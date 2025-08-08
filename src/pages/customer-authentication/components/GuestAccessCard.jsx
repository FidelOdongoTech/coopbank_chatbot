import React from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const GuestAccessCard = () => {
  const navigate = useNavigate();

  const guestFeatures = [
    "General banking information",
    "Product and service details",
    "Branch locations and hours",
    "Interest rates and fees",
    "Banking terminology help"
  ];

  const handleContinueAsGuest = () => {
    navigate('/chat-interface');
  };

  return (
    <div className="bg-card rounded-xl border border-border p-6 shadow-subtle">
      <div className="text-center mb-6">
        <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
          <Icon name="MessageCircle" size={32} color="var(--color-primary)" />
        </div>
        <h3 className="text-xl font-semibold text-foreground mb-2">Continue as Guest</h3>
        <p className="text-muted-foreground">
          Get instant answers to general banking questions without signing in
        </p>
      </div>
      <div className="space-y-3 mb-6">
        <h4 className="font-medium text-foreground text-sm">What you can access:</h4>
        {guestFeatures?.map((feature, index) => (
          <div key={index} className="flex items-center space-x-3">
            <div className="w-5 h-5 bg-success/20 rounded-full flex items-center justify-center flex-shrink-0">
              <Icon name="Check" size={12} color="var(--color-success)" />
            </div>
            <span className="text-sm text-muted-foreground">{feature}</span>
          </div>
        ))}
      </div>
      <div className="bg-warning/10 border border-warning/20 rounded-lg p-4 mb-6">
        <div className="flex items-start space-x-3">
          <Icon name="Info" size={16} color="var(--color-warning)" className="mt-0.5 flex-shrink-0" />
          <div>
            <p className="text-sm text-warning font-medium mb-1">Limited Access</p>
            <p className="text-xs text-muted-foreground">
              Account-specific information requires authentication for security
            </p>
          </div>
        </div>
      </div>
      <Button
        variant="outline"
        fullWidth
        onClick={handleContinueAsGuest}
        iconName="ArrowRight"
        iconPosition="right"
        iconSize={16}
      >
        Start Chatting as Guest
      </Button>
    </div>
  );
};

export default GuestAccessCard;