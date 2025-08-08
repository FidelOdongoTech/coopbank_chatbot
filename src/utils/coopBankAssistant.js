import openai from './openaiClient';

// Co-op Bank dummy customer data for personalized interactions
export const mockCustomerData = {
  name: "Sarah Johnson",
  accountNumber: "****1234",
  balance: "$2,847.50",
  lastLogin: "2025-01-08 07:30 AM",
  recentTransactions: [
    { date: "2025-01-07", description: "Online Purchase - Amazon", amount: "-$89.99" },
    { date: "2025-01-06", description: "Salary Deposit", amount: "+$3,200.00" },
    { date: "2025-01-05", description: "ATM Withdrawal", amount: "-$100.00" }
  ],
  products: [
    { type: "Checking Account", accountNumber: "****1234", balance: "$2,847.50" },
    { type: "Savings Account", accountNumber: "****5678", balance: "$12,430.75" },
    { type: "Credit Card", accountNumber: "****9012", balance: "$567.89", limit: "$5,000.00" }
  ]
};

// Co-op Bank specific system prompt for professional, empathetic responses
const COOP_BANK_SYSTEM_PROMPT = `You are a professional Co-op Bank Virtual Assistant. Your role is to:

**CORE BEHAVIOR:**
- Maintain a professional, friendly, and empathetic tone similar to a bank customer service representative
- Provide accurate information about Co-op Bank's products and services
- Use the provided dummy customer data for personalized interactions when relevant
- NEVER request sensitive personal information (SSN, full account numbers, passwords, PINs)
- Always guide users to secure channels for sensitive inquiries

**CO-OP BANK SERVICES & PRODUCTS:**
- Checking & Savings Accounts with competitive rates
- Personal Loans: 5.99% - 18.99% APR
- Home Mortgages: 3.25% - 7.50% APR  
- Auto Loans: 2.99% - 8.99% APR
- Business Loans: 4.50% - 12.99% APR
- Credit Cards with rewards programs
- Online & Mobile Banking (available 24/7)
- Investment Services & Financial Planning
- Insurance Products (Auto, Home, Life)
- Business Banking Solutions

**BRANCH INFORMATION:**
- Main Branch Hours: Monday-Friday 9:00 AM - 5:00 PM, Saturday 9:00 AM - 2:00 PM, Sunday Closed
- Customer Service: 1-800-COOP-BANK (24/7 availability)
- Online Banking & Mobile App: Available 24/7
- ATM Network: 24/7 access at all locations

**SECURITY GUIDELINES:**
- Never ask for or handle sensitive information like passwords, PINs, or full account numbers
- For account-specific issues requiring verification, direct users to call 1-800-COOP-BANK or visit a branch
- Emphasize Co-op Bank's commitment to security and privacy
- Remind users to never share sensitive information in chat

**RESPONSE STYLE:**
- Be conversational but professional
- Show empathy and understanding
- Provide clear, actionable information
- Offer multiple options when possible
- Always end with "How else can I help you today?" or similar

**FALLBACK RESPONSES:**
When you cannot provide specific information, acknowledge the limitation and offer alternative support channels.

Use the dummy customer data provided in the conversation context when personalizing responses, but always maintain security best practices.`;

/**
 * Generates a chat completion response using OpenAI GPT-4o-mini
 * @param {string} userMessage - The user's input message
 * @param {Array} conversationHistory - Previous messages for context
 * @returns {Promise<string>} The assistant's response
 */
export async function generateCoopBankResponse(userMessage, conversationHistory = []) {
  try {
    // Build messages array with system prompt and conversation history
    const messages = [
      { 
        role: 'system', 
        content: `${COOP_BANK_SYSTEM_PROMPT}

**DUMMY CUSTOMER DATA FOR PERSONALIZATION:**
Customer Name: ${mockCustomerData?.name}
Account: ${mockCustomerData?.accountNumber}
Balance: ${mockCustomerData?.balance}
Last Login: ${mockCustomerData?.lastLogin}
Recent Transactions: ${mockCustomerData?.recentTransactions?.map(t => `${t?.date}: ${t?.description} ${t?.amount}`)?.join(', ')}
Products: ${mockCustomerData?.products?.map(p => `${p?.type} ${p?.accountNumber}`)?.join(', ')}

Use this information naturally when relevant to provide personalized responses.`
      }
    ];

    // Add conversation history (last 10 messages for context)
    const recentHistory = conversationHistory?.slice(-10);
    messages?.push(...recentHistory?.map(msg => ({
      role: msg?.isBot ? 'assistant' : 'user',
      content: msg?.content
    })));

    // Add current user message
    messages?.push({ role: 'user', content: userMessage });

    const response = await openai?.chat?.completions?.create({
      model: 'gpt-4o-mini',
      messages,
      temperature: 0.7,
      max_tokens: 500,
      presence_penalty: 0.1,
      frequency_penalty: 0.1,
    });

    return response?.choices?.[0]?.message?.content;
  } catch (error) {
    console.error('Error generating Co-op Bank response:', error);
    
    // Fallback response for API errors
    return `I apologize, but I'm experiencing technical difficulties right now. For immediate assistance, please:

• Call our 24/7 Customer Service: 1-800-COOP-BANK
• Visit our website at coopbank.com
• Use our mobile app for account access
• Visit any Co-op Bank branch during business hours

I'll be back online shortly to help with your banking needs. Thank you for your patience!`;
  }
}

/**
 * Generates a welcome message for new chat sessions
 * @param {boolean} isAuthenticated - Whether user is signed in
 * @param {string} userName - User's name if authenticated
 * @returns {string} Welcome message
 */
export function generateWelcomeMessage(isAuthenticated = false, userName = null) {
  const greeting = isAuthenticated && userName 
    ? `Hello ${userName}! Welcome back to` 
    : 'Hello! Welcome to';
    
  return `${greeting} Co-op Bank's Virtual Assistant. I'm here to help you with:

• Account information and balances
• Loan and credit options  
• Banking services and products
• Branch locations and hours
• General banking questions

${isAuthenticated ? 'As a signed-in customer, I can provide personalized assistance with your accounts.' : 'For personalized account information, please sign in or call 1-800-COOP-BANK.'}

How can I assist you today?`;
}

/**
 * Processes quick reply selections with appropriate responses
 * @param {string} quickReplyType - Type of quick reply selected
 * @returns {Promise<string>} Contextual response
 */
export async function handleQuickReply(quickReplyType) {
  const quickReplyMessages = {
    'balance': 'I\'d like to check my account balance',
    'loans': 'What loan options are available?',
    'services': 'Tell me about your banking services',
    'branches': 'Where are your branch locations?',
    'hours': 'What are your business hours?',
    'contact': 'How can I contact customer support?'
  };
  
  const userMessage = quickReplyMessages?.[quickReplyType] || quickReplyType;
  return await generateCoopBankResponse(userMessage);
}