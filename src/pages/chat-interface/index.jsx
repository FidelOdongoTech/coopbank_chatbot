import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/ui/Header';
import ChatMessage from './components/ChatMessage';
import ChatInput from './components/ChatInput';
import QuickReplyButtons from './components/QuickReplyButtons';
import TypingIndicator from './components/TypingIndicator';
import ChatHeader from './components/ChatHeader';
import SecurityBadge from './components/SecurityBadge';
import { generateCoopBankResponse, generateWelcomeMessage, handleQuickReply } from '../../utils/coopBankAssistant';

const ChatInterface = () => {
  const [messages, setMessages] = useState([]);
  const [isTyping, setIsTyping] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userName, setUserName] = useState(null);
  const messagesEndRef = useRef(null);
  const navigate = useNavigate();

  // Initialize with welcome message
  useEffect(() => {
    // Check authentication status
    const authStatus = localStorage.getItem('coopbank_auth');
    const storedUserName = localStorage.getItem('coopbank_username');
    const authenticated = authStatus === 'true';
    const name = authenticated ? storedUserName : null;
    
    setIsAuthenticated(authenticated);
    setUserName(name);

    const welcomeMessage = {
      id: 1,
      content: generateWelcomeMessage(authenticated, name),
      timestamp: new Date(),
      isBot: true,
      status: 'delivered'
    };
    setMessages([welcomeMessage]);
  }, []);

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const scrollToBottom = () => {
    messagesEndRef?.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSendMessage = async (messageText) => {
    // Add user message
    const userMessage = {
      id: Date.now(),
      content: messageText,
      timestamp: new Date(),
      isBot: false,
      status: 'delivered'
    };
    
    setMessages(prev => [...prev, userMessage]);
    setIsTyping(true);

    try {
      // Generate AI response using OpenAI
      const conversationHistory = messages?.map(msg => ({
        content: msg?.content,
        isBot: msg?.isBot
      }));
      
      const botResponse = await generateCoopBankResponse(messageText, conversationHistory);
      
      const botMessage = {
        id: Date.now() + 1,
        content: botResponse,
        timestamp: new Date(),
        isBot: true,
        status: 'delivered'
      };
      
      setMessages(prev => [...prev, botMessage]);
    } catch (error) {
      console.error('Error generating response:', error);
      
      // Fallback error message
      const errorMessage = {
        id: Date.now() + 1,
        content: `I apologize, but I'm having trouble connecting right now. Please try again in a moment, or contact our customer service at 1-800-COOP-BANK for immediate assistance.`,
        timestamp: new Date(),
        isBot: true,
        status: 'delivered'
      };
      
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleQuickReplyClick = async (replyType) => {
    setIsTyping(true);
    
    try {
      const response = await handleQuickReply(replyType);
      
      const quickReplyMessage = {
        id: Date.now(),
        content: response,
        timestamp: new Date(),
        isBot: true,
        status: 'delivered'
      };
      
      setMessages(prev => [...prev, quickReplyMessage]);
    } catch (error) {
      console.error('Error handling quick reply:', error);
      
      const errorMessage = {
        id: Date.now(),
        content: `I apologize, but I'm having trouble processing your request. Please try again or contact 1-800-COOP-BANK.`,timestamp: new Date(),isBot: true,status: 'delivered'
      };
      
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleClearChat = () => {
    const welcomeMessage = {
      id: Date.now(),
      content: generateWelcomeMessage(isAuthenticated, userName),
      timestamp: new Date(),
      isBot: true,
      status: 'delivered'
    };
    setMessages([welcomeMessage]);
  };

  const handleExportChat = () => {
    const chatData = messages?.map(msg => ({
      timestamp: msg?.timestamp?.toISOString(),
      sender: msg?.isBot ? 'Co-op Bank Assistant' : 'Customer',
      message: msg?.content
    }));
    
    const dataStr = JSON.stringify(chatData, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `coopbank-chat-${new Date()?.toISOString()?.split('T')?.[0]}.json`;
    link?.click();
    URL.revokeObjectURL(url);
  };

  const handleSignOut = () => {
    localStorage.removeItem('coopbank_auth');
    localStorage.removeItem('coopbank_username');
    setIsAuthenticated(false);
    setUserName(null);
    
    // Refresh welcome message for non-authenticated state
    const welcomeMessage = {
      id: Date.now(),
      content: generateWelcomeMessage(false, null),
      timestamp: new Date(),
      isBot: true,
      status: 'delivered'
    };
    setMessages([welcomeMessage]);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <Header 
        isAuthenticated={isAuthenticated}
        userName={userName}
        onSignOut={handleSignOut}
      />
      
      {/* Main Chat Container */}
      <div className="pt-16 h-screen flex flex-col">
        {/* Chat Header */}
        <ChatHeader 
          onClearChat={handleClearChat}
          onExportChat={handleExportChat}
          messageCount={messages?.length}
        />

        {/* Messages Container */}
        <div className="flex-1 overflow-y-auto">
          <div className="max-w-4xl mx-auto px-4 py-6">
            {/* Security Badge */}
            <SecurityBadge />

            {/* Messages */}
            <div className="space-y-1">
              {messages?.map((message) => (
                <ChatMessage 
                  key={message?.id}
                  message={message}
                  isBot={message?.isBot}
                />
              ))}
              
              {/* Typing Indicator */}
              {isTyping && <TypingIndicator />}
              
              {/* Scroll anchor */}
              <div ref={messagesEndRef} />
            </div>
          </div>
        </div>

        {/* Quick Reply Buttons */}
        <QuickReplyButtons 
          onQuickReply={handleQuickReplyClick}
          disabled={isTyping}
        />

        {/* Chat Input */}
        <ChatInput 
          onSendMessage={handleSendMessage}
          disabled={isTyping}
          isTyping={isTyping}
        />
      </div>
    </div>
  );
};

export default ChatInterface;