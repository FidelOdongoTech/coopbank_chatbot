import React from 'react';
import Icon from '../../../components/AppIcon';

const QuickActions = ({ onActionClick }) => {
  const quickActions = [
    {
      id: 'balance',
      icon: 'CreditCard',
      title: 'Check Balance',
      description: 'View your account balance and recent transactions',
      color: 'text-blue-600',
      bgColor: 'bg-blue-50'
    },
    {
      id: 'loans',
      icon: 'PiggyBank',
      title: 'Loan Information',
      description: 'Explore personal loans, mortgages, and credit options',
      color: 'text-green-600',
      bgColor: 'bg-green-50'
    },
    {
      id: 'locations',
      icon: 'MapPin',
      title: 'Find Branches',
      description: 'Locate nearby branches and ATM locations',
      color: 'text-purple-600',
      bgColor: 'bg-purple-50'
    },
    {
      id: 'services',
      icon: 'Briefcase',
      title: 'Banking Services',
      description: 'Learn about savings accounts, investments, and more',
      color: 'text-orange-600',
      bgColor: 'bg-orange-50'
    }
  ];

  return (
    <div className="space-y-4">
      <div className="text-center">
        <h3 className="text-lg font-semibold text-foreground mb-2">
          What can I help you with today?
        </h3>
        <p className="text-sm text-muted-foreground">
          Choose a topic below or start a conversation about anything banking-related
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {quickActions?.map((action) => (
          <button
            key={action?.id}
            onClick={() => onActionClick(action)}
            className="group p-4 rounded-xl border border-border hover:border-primary/50 bg-card hover:bg-muted/30 transition-all duration-300 text-left hover:shadow-elevated transform hover:scale-105"
          >
            <div className="flex items-start space-x-4">
              <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${action?.bgColor} group-hover:scale-110 transition-transform`}>
                <Icon name={action?.icon} size={24} className={action?.color} />
              </div>
              
              <div className="flex-1 space-y-2">
                <h4 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                  {action?.title}
                </h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {action?.description}
                </p>
              </div>
              
              <Icon 
                name="ArrowRight" 
                size={16} 
                className="text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all opacity-0 group-hover:opacity-100" 
              />
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

export default QuickActions;