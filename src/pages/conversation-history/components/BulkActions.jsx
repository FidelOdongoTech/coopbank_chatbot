import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const BulkActions = ({ 
  selectedConversations, 
  totalConversations,
  onSelectAll,
  onDeselectAll,
  onBulkExport,
  onBulkDelete,
  onClearSelection 
}) => {
  const selectedCount = selectedConversations?.length;
  const isAllSelected = selectedCount === totalConversations;
  const hasSelection = selectedCount > 0;

  if (!hasSelection) return null;

  return (
    <div className="bg-primary/5 border border-primary/20 rounded-lg p-4 mb-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          {/* Selection Info */}
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
              <Icon name="CheckSquare" size={16} className="text-primary" />
            </div>
            <div>
              <p className="text-sm font-medium text-foreground">
                {selectedCount} conversation{selectedCount !== 1 ? 's' : ''} selected
              </p>
              <p className="text-xs text-muted-foreground">
                {isAllSelected ? 'All conversations selected' : `${totalConversations - selectedCount} remaining`}
              </p>
            </div>
          </div>

          {/* Select All/None Toggle */}
          <div className="hidden sm:flex items-center space-x-2">
            <button
              onClick={isAllSelected ? onDeselectAll : onSelectAll}
              className="text-sm font-medium text-primary hover:text-primary/80 transition-colors"
            >
              {isAllSelected ? 'Deselect All' : 'Select All'}
            </button>
            <span className="text-muted-foreground">•</span>
            <button
              onClick={onClearSelection}
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              Clear Selection
            </button>
          </div>
        </div>

        {/* Bulk Actions */}
        <div className="flex items-center space-x-2">
          {/* Mobile Actions Dropdown */}
          <div className="sm:hidden">
            <Button
              variant="outline"
              size="sm"
              iconName="MoreVertical"
              iconSize={14}
            >
              Actions
            </Button>
          </div>

          {/* Desktop Actions */}
          <div className="hidden sm:flex items-center space-x-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => onBulkExport(selectedConversations)}
              iconName="Download"
              iconPosition="left"
              iconSize={14}
            >
              Export ({selectedCount})
            </Button>
            
            <Button
              variant="destructive"
              size="sm"
              onClick={() => onBulkDelete(selectedConversations)}
              iconName="Trash2"
              iconPosition="left"
              iconSize={14}
            >
              Delete ({selectedCount})
            </Button>
          </div>

          {/* Clear Selection */}
          <button
            onClick={onClearSelection}
            className="p-2 rounded-lg hover:bg-muted transition-colors"
            title="Clear selection"
          >
            <Icon name="X" size={16} className="text-muted-foreground" />
          </button>
        </div>
      </div>

      {/* Mobile Actions (when dropdown is expanded) */}
      <div className="sm:hidden mt-4 pt-4 border-t border-primary/20">
        <div className="flex flex-col space-y-2">
          <Button
            variant="outline"
            size="sm"
            onClick={isAllSelected ? onDeselectAll : onSelectAll}
            iconName={isAllSelected ? "Square" : "CheckSquare"}
            iconPosition="left"
            iconSize={14}
            fullWidth
          >
            {isAllSelected ? 'Deselect All' : 'Select All'}
          </Button>
          
          <div className="grid grid-cols-2 gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => onBulkExport(selectedConversations)}
              iconName="Download"
              iconPosition="left"
              iconSize={14}
            >
              Export
            </Button>
            
            <Button
              variant="destructive"
              size="sm"
              onClick={() => onBulkDelete(selectedConversations)}
              iconName="Trash2"
              iconPosition="left"
              iconSize={14}
            >
              Delete
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BulkActions;