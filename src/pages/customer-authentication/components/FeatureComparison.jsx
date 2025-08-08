import React from 'react';
import Icon from '../../../components/AppIcon';

const FeatureComparison = () => {
  const features = [
    {
      name: "General Banking Information",
      guest: true,
      authenticated: true,
      description: "Product details, rates, and branch locations"
    },
    {
      name: "Account Balance Inquiry",
      guest: false,
      authenticated: true,
      description: "Real-time balance and account status"
    },
    {
      name: "Transaction History",
      guest: false,
      authenticated: true,
      description: "Detailed transaction records and analysis"
    },
    {
      name: "Loan Applications",
      guest: false,
      authenticated: true,
      description: "Apply for loans and check application status"
    },
    {
      name: "Personalized Advice",
      guest: false,
      authenticated: true,
      description: "Financial recommendations based on your profile"
    },
    {
      name: "Account Management",
      guest: false,
      authenticated: true,
      description: "Update preferences and manage settings"
    }
  ];

  const FeatureIcon = ({ available }) => (
    <div className={`w-5 h-5 rounded-full flex items-center justify-center ${
      available ? 'bg-success/20' : 'bg-muted'
    }`}>
      <Icon 
        name={available ? "Check" : "X"} 
        size={12} 
        color={available ? "var(--color-success)" : "var(--color-muted-foreground)"} 
      />
    </div>
  );

  return (
    <div className="bg-card rounded-xl border border-border p-6 shadow-subtle">
      <div className="text-center mb-6">
        <h3 className="text-lg font-semibold text-foreground mb-2">Feature Comparison</h3>
        <p className="text-sm text-muted-foreground">
          See what's available with each access level
        </p>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left py-3 px-2 text-sm font-medium text-foreground">Feature</th>
              <th className="text-center py-3 px-2 text-sm font-medium text-foreground">Guest</th>
              <th className="text-center py-3 px-2 text-sm font-medium text-foreground">Signed In</th>
            </tr>
          </thead>
          <tbody>
            {features?.map((feature, index) => (
              <tr key={index} className="border-b border-border/50 last:border-b-0">
                <td className="py-4 px-2">
                  <div>
                    <p className="text-sm font-medium text-foreground mb-1">{feature?.name}</p>
                    <p className="text-xs text-muted-foreground">{feature?.description}</p>
                  </div>
                </td>
                <td className="py-4 px-2 text-center">
                  <FeatureIcon available={feature?.guest} />
                </td>
                <td className="py-4 px-2 text-center">
                  <FeatureIcon available={feature?.authenticated} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mt-6 pt-4 border-t border-border">
        <div className="flex items-center space-x-2 text-xs text-muted-foreground">
          <Icon name="Info" size={12} />
          <span>All features are available 24/7 through our secure chat interface</span>
        </div>
      </div>
    </div>
  );
};

export default FeatureComparison;