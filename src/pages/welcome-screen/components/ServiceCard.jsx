import React from 'react';
import Icon from '../../../components/AppIcon';

const ServiceCard = ({ icon, title, description, onClick, gradient = false }) => {
  return (
    <button
      onClick={onClick}
      className={`group w-full p-6 rounded-xl border border-border hover:border-primary/50 transition-all duration-300 text-left hover:shadow-elevated transform hover:scale-105 ${
        gradient 
          ? 'bg-gradient-to-br from-primary/5 to-accent/5 hover:from-primary/10 hover:to-accent/10' :'bg-card hover:bg-muted/50'
      }`}
    >
      <div className="flex items-start space-x-4">
        <div className={`w-12 h-12 rounded-lg flex items-center justify-center transition-colors ${
          gradient 
            ? 'bg-primary/20 group-hover:bg-primary/30' :'bg-primary/10 group-hover:bg-primary/20'
        }`}>
          <Icon 
            name={icon} 
            size={24} 
            color={gradient ? 'var(--color-primary)' : 'var(--color-primary)'} 
          />
        </div>
        
        <div className="flex-1 space-y-2">
          <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
            {title}
          </h3>
          <p className="text-sm text-muted-foreground leading-relaxed">
            {description}
          </p>
        </div>
        
        <Icon 
          name="ArrowRight" 
          size={16} 
          className="text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all opacity-0 group-hover:opacity-100" 
        />
      </div>
    </button>
  );
};

export default ServiceCard;