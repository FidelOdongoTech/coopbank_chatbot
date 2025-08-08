import React from 'react';
import Button from '../../../components/ui/Button';

const QuickReplyButtons = ({ onQuickReply, disabled = false }) => {
  const quickReplies = [
    { id: 'balance', text: 'Check Balance', icon: 'CreditCard' },
    { id: 'loans', text: 'Loan Information', icon: 'PiggyBank' },
    { id: 'services', text: 'Banking Services', icon: 'Building2' },
    { id: 'branches', text: 'Find Branch', icon: 'MapPin' },
    { id: 'support', text: 'Customer Support', icon: 'Headphones' },
    { id: 'hours', text: 'Service Hours', icon: 'Clock' }
  ];

  return (
    <div className="flex flex-wrap gap-2 p-4 bg-muted/30 border-t border-border">
      <div className="w-full mb-2">
        <p className="text-xs text-muted-foreground font-medium">Quick Actions:</p>
      </div>
      {quickReplies?.map((reply) => (
        <Button
          key={reply?.id}
          variant="outline"
          size="sm"
          onClick={() => onQuickReply(reply?.text)}
          disabled={disabled}
          iconName={reply?.icon}
          iconPosition="left"
          iconSize={14}
          className="text-xs"
        >
          {reply?.text}
        </Button>
      ))}
    </div>
  );
};

export default QuickReplyButtons;