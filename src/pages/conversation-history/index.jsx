import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/ui/Header';
import ConversationCard from './components/ConversationCard';
import SearchAndFilters from './components/SearchAndFilters';
import ConversationModal from './components/ConversationModal';
import BulkActions from './components/BulkActions';
import EmptyState from './components/EmptyState';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';

const ConversationHistory = () => {
  const navigate = useNavigate();
  const [isAuthenticated, setIsAuthenticated] = useState(true);
  const [userName, setUserName] = useState("Sarah Johnson");
  
  // Search and filter state
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState({
    type: 'all',
    dateRange: 'all',
    sortBy: 'newest',
    startDate: '',
    endDate: ''
  });

  // Selection and modal state
  const [selectedConversations, setSelectedConversations] = useState([]);
  const [selectedConversation, setSelectedConversation] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Mock conversation data
  const [conversations] = useState([
    {
      id: 1,
      title: "Account Balance Inquiry",
      type: "account",
      date: new Date(2025, 7, 7, 14, 30),
      duration: 8,
      messageCount: 12,
      preview: "I need to check my current account balance and recent transactions for my savings account ending in 4567.",
      topics: ["Account Balance", "Transaction History", "Savings Account"],
      messages: [
        {
          id: 1,
          sender: "user",
          content: "Hi, I need to check my account balance for my savings account.",
          timestamp: new Date(2025, 7, 7, 14, 30),
          actions: []
        },
        {
          id: 2,
          sender: "assistant",
          content: "Hello! I'd be happy to help you check your account balance. For security purposes, I'll need to verify your identity first. Can you please provide your account number or the last 4 digits of your account?",
          timestamp: new Date(2025, 7, 7, 14, 31),
          actions: ["Account Verification", "Security Check"]
        },
        {
          id: 3,
          sender: "user",
          content: "My account ends in 4567.",
          timestamp: new Date(2025, 7, 7, 14, 32),
          actions: []
        },
        {
          id: 4,
          sender: "assistant",
          content: "Thank you for providing that information. I can see your savings account ending in 4567. Your current balance is $2,847.32. Your last transaction was a deposit of $500.00 on August 5th, 2025.\n\nWould you like me to show you more recent transaction details?",
          timestamp: new Date(2025, 7, 7, 14, 33),
          actions: ["Balance Check", "Transaction History"]
        }
      ]
    },
    {
      id: 2,
      title: "Home Loan Application Inquiry",
      type: "loan",
      date: new Date(2025, 7, 6, 10, 15),
      duration: 25,
      messageCount: 18,
      preview: "I'm interested in applying for a home loan and would like to know about interest rates and eligibility criteria.",
      topics: ["Home Loan", "Interest Rates", "Eligibility", "Application Process"],
      messages: [
        {
          id: 1,
          sender: "user",
          content: "I'm interested in applying for a home loan. Can you tell me about the current interest rates?",
          timestamp: new Date(2025, 7, 6, 10, 15),
          actions: []
        },
        {
          id: 2,
          sender: "assistant",
          content: "I'd be happy to help you with information about our home loan products! Our current home loan interest rates start from 6.75% per annum for eligible customers.\n\nHere are our current offerings:\n• Fixed Rate: 6.75% - 7.25% per annum\n• Variable Rate: 6.50% - 7.00% per annum\n• First Home Buyer: 6.50% per annum (special rate)\n\nWould you like to know about eligibility criteria or the application process?",
          timestamp: new Date(2025, 7, 6, 10, 16),
          actions: ["Interest Rates", "Loan Products", "First Home Buyer"]
        }
      ]
    },
    {
      id: 3,
      title: "Branch Location and Hours",
      type: "general",
      date: new Date(2025, 7, 5, 16, 45),
      duration: 5,
      messageCount: 8,
      preview: "Looking for the nearest branch location and operating hours for weekend banking services.",
      topics: ["Branch Locations", "Operating Hours", "Weekend Banking"],
      messages: [
        {
          id: 1,
          sender: "user",
          content: "What are your branch hours on weekends?",
          timestamp: new Date(2025, 7, 5, 16, 45),
          actions: []
        },
        {
          id: 2,
          sender: "assistant",
          content: "Our weekend banking hours vary by location:\n\nSaturday: 9:00 AM - 1:00 PM (most branches)\nSunday: Closed (except select locations)\n\nSome of our major branches offer extended Saturday hours until 3:00 PM. Would you like me to help you find the nearest branch and its specific hours?",
          timestamp: new Date(2025, 7, 5, 16, 46),
          actions: ["Branch Hours", "Location Finder"]
        }
      ]
    },
    {
      id: 4,
      title: "Credit Card Application Status",
      type: "account",
      date: new Date(2025, 7, 4, 11, 20),
      duration: 12,
      messageCount: 15,
      preview: "Checking the status of my credit card application submitted last week and required documentation.",
      topics: ["Credit Card", "Application Status", "Documentation"],
      messages: [
        {
          id: 1,
          sender: "user",
          content: "I applied for a credit card last week. Can you check the status of my application?",
          timestamp: new Date(2025, 7, 4, 11, 20),
          actions: []
        },
        {
          id: 2,
          sender: "assistant",
          content: "I'd be happy to help you check your credit card application status. For security purposes, I'll need to verify some details first.\n\nCould you please provide:\n• Your application reference number, or\n• The email address used for the application\n\nThis will help me locate your application in our system.",
          timestamp: new Date(2025, 7, 4, 11, 21),
          actions: ["Application Status", "Identity Verification"]
        }
      ]
    },
    {
      id: 5,
      title: "Online Banking Technical Support",
      type: "support",
      date: new Date(2025, 7, 3, 9, 30),
      duration: 18,
      messageCount: 22,
      preview: "Having trouble logging into online banking platform and need assistance with password reset procedure.",
      topics: ["Online Banking", "Login Issues", "Password Reset", "Technical Support"],
      messages: [
        {
          id: 1,
          sender: "user",
          content: "I'm having trouble logging into my online banking account. It says my password is incorrect.",
          timestamp: new Date(2025, 7, 3, 9, 30),
          actions: []
        },
        {
          id: 2,
          sender: "assistant",
          content: "I understand how frustrating login issues can be. Let me help you resolve this.\n\nFirst, let's try a few quick steps:\n1. Make sure Caps Lock is off\n2. Check if you're using the correct username\n3. Clear your browser cache and cookies\n\nIf these don't work, I can guide you through our secure password reset process. Have you tried these steps already?",
          timestamp: new Date(2025, 7, 3, 9, 31),
          actions: ["Login Troubleshooting", "Password Reset", "Technical Support"]
        }
      ]
    }
  ]);

  // Filter conversations based on search and filters
  const filteredConversations = conversations?.filter(conversation => {
    // Search filter
    if (searchQuery) {
      const searchLower = searchQuery?.toLowerCase();
      const matchesSearch = 
        conversation?.title?.toLowerCase()?.includes(searchLower) ||
        conversation?.preview?.toLowerCase()?.includes(searchLower) ||
        conversation?.topics?.some(topic => topic?.toLowerCase()?.includes(searchLower));
      
      if (!matchesSearch) return false;
    }

    // Type filter
    if (filters?.type !== 'all' && conversation?.type !== filters?.type) {
      return false;
    }

    // Date range filter
    if (filters?.dateRange !== 'all') {
      const conversationDate = new Date(conversation.date);
      const now = new Date();
      
      switch (filters?.dateRange) {
        case 'today':
          if (conversationDate?.toDateString() !== now?.toDateString()) return false;
          break;
        case 'week':
          const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
          if (conversationDate < weekAgo) return false;
          break;
        case 'month':
          const monthAgo = new Date(now.getFullYear(), now.getMonth() - 1, now.getDate());
          if (conversationDate < monthAgo) return false;
          break;
        case 'quarter':
          const quarterAgo = new Date(now.getFullYear(), now.getMonth() - 3, now.getDate());
          if (conversationDate < quarterAgo) return false;
          break;
        case 'year':
          if (conversationDate?.getFullYear() !== now?.getFullYear()) return false;
          break;
        case 'custom':
          if (filters?.startDate && conversationDate < new Date(filters.startDate)) return false;
          if (filters?.endDate && conversationDate > new Date(filters.endDate)) return false;
          break;
      }
    }

    return true;
  })?.sort((a, b) => {
    // Sort conversations
    switch (filters?.sortBy) {
      case 'oldest':
        return new Date(a.date) - new Date(b.date);
      case 'duration':
        return b?.duration - a?.duration;
      case 'messages':
        return b?.messageCount - a?.messageCount;
      case 'newest':
      default:
        return new Date(b.date) - new Date(a.date);
    }
  });

  // Handle conversation selection
  const handleSelectConversation = (conversationId) => {
    setSelectedConversations(prev => 
      prev?.includes(conversationId)
        ? prev?.filter(id => id !== conversationId)
        : [...prev, conversationId]
    );
  };

  const handleSelectAll = () => {
    setSelectedConversations(filteredConversations?.map(conv => conv?.id));
  };

  const handleDeselectAll = () => {
    setSelectedConversations([]);
  };

  const handleClearSelection = () => {
    setSelectedConversations([]);
  };

  // Handle conversation actions
  const handleResumeConversation = (conversationId) => {
    navigate('/chat-interface', { state: { resumeConversationId: conversationId } });
  };

  const handleViewDetails = (conversation) => {
    setSelectedConversation(conversation);
    setIsModalOpen(true);
  };

  const handleExportConversation = (conversationId) => {
    // Mock export functionality
    const conversation = conversations?.find(conv => conv?.id === conversationId);
    if (conversation) {
      // In a real app, this would generate and download a PDF
      alert(`Exporting conversation: "${conversation?.title}"\n\nThis would generate a PDF with Co-op Bank branding and security watermarks.`);
    }
  };

  const handleDeleteConversation = (conversationId) => {
    if (window.confirm('Are you sure you want to delete this conversation? This action cannot be undone.')) {
      // In a real app, this would delete the conversation
      alert(`Conversation deleted successfully.`);
    }
  };

  const handleBulkExport = (conversationIds) => {
    alert(`Exporting ${conversationIds?.length} conversations...\n\nThis would generate a combined PDF report with all selected conversations.`);
  };

  const handleBulkDelete = (conversationIds) => {
    if (window.confirm(`Are you sure you want to delete ${conversationIds?.length} conversations? This action cannot be undone.`)) {
      alert(`${conversationIds?.length} conversations deleted successfully.`);
      setSelectedConversations([]);
    }
  };

  // Handle search and filter changes
  const handleSearchChange = (query) => {
    setSearchQuery(query);
    setSelectedConversations([]); // Clear selection when searching
  };

  const handleFiltersChange = (newFilters) => {
    setFilters(newFilters);
    setSelectedConversations([]); // Clear selection when filtering
  };

  const handleClearFilters = () => {
    setSearchQuery('');
    setFilters({
      type: 'all',
      dateRange: 'all',
      sortBy: 'newest',
      startDate: '',
      endDate: ''
    });
    setSelectedConversations([]);
  };

  const handleStartNewChat = () => {
    navigate('/chat-interface');
  };

  const handleSignOut = () => {
    setIsAuthenticated(false);
    setUserName(null);
  };

  // Determine empty state type
  const getEmptyStateType = () => {
    if (conversations?.length === 0) return 'no-conversations';
    if (searchQuery && filteredConversations?.length === 0) return 'no-search-results';
    if ((filters?.type !== 'all' || filters?.dateRange !== 'all') && filteredConversations?.length === 0) {
      return 'no-filtered-results';
    }
    return 'no-conversations';
  };

  return (
    <div className="min-h-screen bg-background">
      <Header 
        isAuthenticated={isAuthenticated}
        userName={userName}
        onSignOut={handleSignOut}
      />
      <main className="pt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Page Header */}
          <div className="mb-8">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-semibold text-foreground mb-2">
                  Conversation History
                </h1>
                <p className="text-muted-foreground">
                  Review and manage your previous conversations with our virtual assistant
                </p>
              </div>
              
              <div className="hidden sm:block">
                <Button
                  variant="default"
                  onClick={handleStartNewChat}
                  iconName="Plus"
                  iconPosition="left"
                  iconSize={16}
                >
                  New Chat
                </Button>
              </div>
            </div>

            {/* Stats */}
            {conversations?.length > 0 && (
              <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div className="bg-card border border-border rounded-lg p-4">
                  <div className="flex items-center space-x-2">
                    <Icon name="MessageCircle" size={16} className="text-primary" />
                    <span className="text-sm text-muted-foreground">Total</span>
                  </div>
                  <p className="text-2xl font-semibold text-foreground mt-1">
                    {conversations?.length}
                  </p>
                </div>
                
                <div className="bg-card border border-border rounded-lg p-4">
                  <div className="flex items-center space-x-2">
                    <Icon name="Calendar" size={16} className="text-accent" />
                    <span className="text-sm text-muted-foreground">This Week</span>
                  </div>
                  <p className="text-2xl font-semibold text-foreground mt-1">
                    {conversations?.filter(conv => {
                      const weekAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
                      return new Date(conv.date) >= weekAgo;
                    })?.length}
                  </p>
                </div>
                
                <div className="bg-card border border-border rounded-lg p-4">
                  <div className="flex items-center space-x-2">
                    <Icon name="Clock" size={16} className="text-warning" />
                    <span className="text-sm text-muted-foreground">Avg Duration</span>
                  </div>
                  <p className="text-2xl font-semibold text-foreground mt-1">
                    {Math.round(conversations?.reduce((acc, conv) => acc + conv?.duration, 0) / conversations?.length)}m
                  </p>
                </div>
                
                <div className="bg-card border border-border rounded-lg p-4">
                  <div className="flex items-center space-x-2">
                    <Icon name="TrendingUp" size={16} className="text-success" />
                    <span className="text-sm text-muted-foreground">Resolved</span>
                  </div>
                  <p className="text-2xl font-semibold text-foreground mt-1">
                    {Math.round(conversations?.length * 0.92)}
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Search and Filters */}
          {conversations?.length > 0 && (
            <div className="mb-6">
              <SearchAndFilters
                searchQuery={searchQuery}
                onSearchChange={handleSearchChange}
                filters={filters}
                onFiltersChange={handleFiltersChange}
                onClearFilters={handleClearFilters}
              />
            </div>
          )}

          {/* Bulk Actions */}
          <BulkActions
            selectedConversations={selectedConversations}
            totalConversations={filteredConversations?.length}
            onSelectAll={handleSelectAll}
            onDeselectAll={handleDeselectAll}
            onBulkExport={handleBulkExport}
            onBulkDelete={handleBulkDelete}
            onClearSelection={handleClearSelection}
          />

          {/* Conversations List or Empty State */}
          {filteredConversations?.length > 0 ? (
            <div className="space-y-4">
              {filteredConversations?.map((conversation) => (
                <ConversationCard
                  key={conversation?.id}
                  conversation={conversation}
                  onResume={handleResumeConversation}
                  onExport={handleExportConversation}
                  onDelete={handleDeleteConversation}
                  onViewDetails={handleViewDetails}
                  isSelected={selectedConversations?.includes(conversation?.id)}
                  onSelect={handleSelectConversation}
                />
              ))}
            </div>
          ) : (
            <EmptyState
              type={getEmptyStateType()}
              searchQuery={searchQuery}
              onStartNewChat={handleStartNewChat}
              onClearSearch={handleClearFilters}
            />
          )}

          {/* Mobile New Chat Button */}
          <div className="sm:hidden fixed bottom-6 right-6">
            <Button
              variant="default"
              size="lg"
              onClick={handleStartNewChat}
              iconName="Plus"
              iconSize={20}
              className="rounded-full w-14 h-14 shadow-elevated"
            />
          </div>
        </div>
      </main>
      {/* Conversation Details Modal */}
      <ConversationModal
        conversation={selectedConversation}
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setSelectedConversation(null);
        }}
        onExport={handleExportConversation}
      />
    </div>
  );
};

export default ConversationHistory;