import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
import NotFound from "pages/NotFound";
import WelcomeScreen from './pages/welcome-screen';
import ChatInterface from './pages/chat-interface';
import CustomerAuthentication from './pages/customer-authentication';
import ConversationHistory from './pages/conversation-history';
import HelpAndSupport from './pages/help-and-support';

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
      <ScrollToTop />
      <RouterRoutes>
        {/* Define your route here */}
        <Route path="/" element={<ChatInterface />} />
        <Route path="/welcome-screen" element={<WelcomeScreen />} />
        <Route path="/chat-interface" element={<ChatInterface />} />
        <Route path="/customer-authentication" element={<CustomerAuthentication />} />
        <Route path="/conversation-history" element={<ConversationHistory />} />
        <Route path="/help-and-support" element={<HelpAndSupport />} />
        <Route path="*" element={<NotFound />} />
      </RouterRoutes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;
