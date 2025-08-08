import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

const FAQSection = () => {
  const [openItems, setOpenItems] = useState(new Set());

  const faqCategories = [
    {
      id: 'accounts',
      title: 'Account Management',
      icon: 'CreditCard',
      questions: [
        {
          id: 'acc-1',
          question: 'How can I check my account balance?',
          answer: `You can check your account balance through multiple channels:\n\n• Use our AI chatbot by asking "What\'s my account balance?"\n• Log into online banking or mobile app\n• Visit any Co-op Bank ATM\n• Call our customer service line\n\nThe chatbot provides instant balance information when you're authenticated.`,chatStarter: "What's my account balance?"
        },
        {
          id: 'acc-2',
          question: 'How do I update my contact information?',
          answer: `To update your contact information:\n\n• Ask our chatbot "How do I update my contact details?"\n• Visit any Co-op Bank branch with valid ID\n• Use online banking profile settings\n• Call customer service for phone assistance\n\nFor security, some changes may require branch verification.`,
          chatStarter: "How do I update my contact details?"
        },
        {
          id: 'acc-3',
          question: 'What should I do if my card is lost or stolen?',
          answer: `If your card is lost or stolen:\n\n• Immediately call our 24/7 emergency line: 1-800-COOP-911\n• Use the chatbot to report "My card is lost"\n• Block your card through online banking\n• Visit a branch to request a replacement\n\nEmergency card blocking is available 24/7 for your security.`,
          chatStarter: "My card is lost"
        }
      ]
    },
    {
      id: 'loans',
      title: 'Loans & Credit',
      icon: 'Banknote',
      questions: [
        {
          id: 'loan-1',
          question: 'What types of loans do you offer?',
          answer: `Co-op Bank offers various loan products:\n\n• Personal loans up to $50,000\n• Home mortgages with competitive rates\n• Auto loans for new and used vehicles\n• Business loans for entrepreneurs\n• Student loans for education\n\nAsk our chatbot "What loan options are available?" for personalized recommendations.`,
          chatStarter: "What loan options are available?"
        },
        {
          id: 'loan-2',
          question: 'How do I apply for a loan?',
          answer: `To apply for a loan:\n\n• Start with our chatbot: "I want to apply for a loan"\n• Complete the online application\n• Schedule an appointment with a loan officer\n• Prepare required documents (income proof, ID, etc.)\n\nOur AI assistant can guide you through the entire process.`,
          chatStarter: "I want to apply for a loan"
        },
        {
          id: 'loan-3',
          question: 'What are current interest rates?',
          answer: `Current interest rates (as of August 2025):\n\n• Personal loans: 6.99% - 18.99% APR\n• Mortgages: 6.25% - 7.50% APR\n• Auto loans: 4.99% - 12.99% APR\n• Business loans: 7.50% - 15.99% APR\n\nRates vary based on credit score and loan terms. Ask our chatbot for personalized rate quotes.`,
          chatStarter: "What are current loan rates?"
        }
      ]
    },
    {
      id: 'services',
      title: 'Banking Services',
      icon: 'Building2',
      questions: [
        {
          id: 'svc-1',
          question: 'What are your branch hours?',
          answer: `Co-op Bank branch hours:\n\n• Monday - Friday: 9:00 AM - 5:00 PM\n• Saturday: 9:00 AM - 2:00 PM\n• Sunday: Closed\n• Drive-thru: Extended hours until 6:00 PM weekdays\n\nHoliday hours may vary. Use our chatbot to find specific branch locations and hours.`,
          chatStarter: "What are your branch hours?"
        },
        {
          id: 'svc-2',
          question: 'Do you offer mobile banking?',
          answer: `Yes! Co-op Bank mobile banking features:\n\n• Account balance and transaction history\n• Mobile check deposit\n• Bill pay and transfers\n• ATM and branch locator\n• Secure messaging\n\nDownload our app from App Store or Google Play. The chatbot can help with mobile banking questions.`,
          chatStarter: "Tell me about mobile banking"
        },
        {
          id: 'svc-3',
          question: 'How do I set up direct deposit?',
          answer: `To set up direct deposit:\n\n• Provide your employer with our routing number: 123456789\n• Include your account number\n• Complete your employer's direct deposit form\n• Allow 1-2 pay cycles for processing\n\nOur chatbot can provide your specific account details when you're signed in.`,
          chatStarter: "How do I set up direct deposit?"
        }
      ]
    },
    {
      id: 'security',
      title: 'Security & Privacy',
      icon: 'Shield',
      questions: [
        {
          id: 'sec-1',
          question: 'How secure is the AI chatbot?',
          answer: `Our AI chatbot security features:\n\n• End-to-end encryption for all conversations\n• Multi-factor authentication required\n• No storage of sensitive data in chat logs\n• Regular security audits and updates\n• Compliance with banking regulations\n\nYour privacy and security are our top priorities.`,
          chatStarter: "Is the chatbot secure?"
        },
        {
          id: 'sec-2',
          question: 'What if I suspect fraudulent activity?',
          answer: `If you suspect fraud:\n\n• Immediately call our fraud hotline: 1-800-COOP-FRAUD\n• Report through the chatbot: "I suspect fraud"\n• Monitor your accounts daily\n• Never share login credentials\n• Report suspicious emails or calls\n\nWe monitor accounts 24/7 for suspicious activity.`,
          chatStarter: "I suspect fraud on my account"
        },
        {
          id: 'sec-3',
          question: 'How do I reset my online banking password?',
          answer: `To reset your password:\n\n• Use "Forgot Password" on the login page\n• Verify your identity with security questions\n• Check your email for reset instructions\n• Create a strong, unique password\n• Enable two-factor authentication\n\nThe chatbot can guide you through the password reset process.`,
          chatStarter: "I need to reset my password"
        }
      ]
    }
  ];

  const toggleItem = (itemId) => {
    const newOpenItems = new Set(openItems);
    if (newOpenItems?.has(itemId)) {
      newOpenItems?.delete(itemId);
    } else {
      newOpenItems?.add(itemId);
    }
    setOpenItems(newOpenItems);
  };

  const startChatConversation = (starter) => {
    // In a real app, this would navigate to chat with pre-filled message
    console.log('Starting chat with:', starter);
    alert(`This would start a chat conversation with: "${starter}"`);
  };

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h2 className="text-2xl font-semibold text-foreground mb-3">
          Frequently Asked Questions
        </h2>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Find quick answers to common banking questions. Click on any question to expand the answer, 
          or use the "Ask Chatbot" button to start a conversation.
        </p>
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        {faqCategories?.map((category) => (
          <div key={category?.id} className="bg-card rounded-lg border border-border shadow-subtle">
            <div className="p-6 border-b border-border">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                  <Icon name={category?.icon} size={20} color="var(--color-primary)" />
                </div>
                <h3 className="text-lg font-semibold text-foreground">{category?.title}</h3>
              </div>
            </div>

            <div className="divide-y divide-border">
              {category?.questions?.map((item) => (
                <div key={item?.id} className="p-6">
                  <button
                    onClick={() => toggleItem(item?.id)}
                    className="w-full flex items-center justify-between text-left group"
                  >
                    <h4 className="text-sm font-medium text-foreground group-hover:text-primary transition-smooth pr-4">
                      {item?.question}
                    </h4>
                    <Icon
                      name={openItems?.has(item?.id) ? 'ChevronUp' : 'ChevronDown'}
                      size={16}
                      className="text-muted-foreground group-hover:text-primary transition-smooth flex-shrink-0"
                    />
                  </button>

                  {openItems?.has(item?.id) && (
                    <div className="mt-4 space-y-4">
                      <div className="text-sm text-muted-foreground whitespace-pre-line leading-relaxed">
                        {item?.answer}
                      </div>
                      <button
                        onClick={() => startChatConversation(item?.chatStarter)}
                        className="inline-flex items-center space-x-2 px-4 py-2 bg-primary/10 text-primary rounded-lg text-sm font-medium hover:bg-primary/20 transition-smooth"
                      >
                        <Icon name="MessageCircle" size={14} />
                        <span>Ask Chatbot</span>
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FAQSection;