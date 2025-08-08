import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const FeedbackSection = () => {
  const [feedbackType, setFeedbackType] = useState('general');
  const [rating, setRating] = useState(0);
  const [hoveredRating, setHoveredRating] = useState(0);
  const [feedback, setFeedback] = useState('');
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const feedbackTypes = [
    { id: 'general', label: 'General Feedback', icon: 'MessageSquare' },
    { id: 'bug', label: 'Report Bug', icon: 'Bug' },
    { id: 'feature', label: 'Feature Request', icon: 'Lightbulb' },
    { id: 'chatbot', label: 'Chatbot Experience', icon: 'Bot' }
  ];

  const ratingLabels = {
    1: 'Very Poor',
    2: 'Poor',
    3: 'Average',
    4: 'Good',
    5: 'Excellent'
  };

  const handleSubmit = (e) => {
    e?.preventDefault();
    if (rating === 0 || !feedback?.trim()) {
      alert('Please provide a rating and feedback message.');
      return;
    }

    // Simulate submission
    console.log('Feedback submitted:', {
      type: feedbackType,
      rating,
      feedback,
      email
    });

    setIsSubmitted(true);
    
    // Reset form after 3 seconds
    setTimeout(() => {
      setIsSubmitted(false);
      setRating(0);
      setFeedback('');
      setEmail('');
      setFeedbackType('general');
    }, 3000);
  };

  const quickFeedbackOptions = [
    { id: 'helpful', label: 'Chatbot was helpful', icon: 'ThumbsUp', color: 'success' },
    { id: 'fast', label: 'Quick responses', icon: 'Zap', color: 'primary' },
    { id: 'accurate', label: 'Accurate information', icon: 'CheckCircle', color: 'success' },
    { id: 'confusing', label: 'Sometimes confusing', icon: 'HelpCircle', color: 'warning' },
    { id: 'slow', label: 'Slow responses', icon: 'Clock', color: 'warning' },
    { id: 'unhelpful', label: 'Not helpful', icon: 'ThumbsDown', color: 'destructive' }
  ];

  const [selectedQuickFeedback, setSelectedQuickFeedback] = useState(new Set());

  const toggleQuickFeedback = (optionId) => {
    const newSelected = new Set(selectedQuickFeedback);
    if (newSelected?.has(optionId)) {
      newSelected?.delete(optionId);
    } else {
      newSelected?.add(optionId);
    }
    setSelectedQuickFeedback(newSelected);
  };

  if (isSubmitted) {
    return (
      <div className="space-y-8">
        <div className="text-center">
          <h2 className="text-2xl font-semibold text-foreground mb-3">
            Feedback & Suggestions
          </h2>
        </div>

        <div className="max-w-2xl mx-auto">
          <div className="bg-success/10 border border-success/30 rounded-lg p-8 text-center">
            <div className="w-16 h-16 bg-success/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Icon name="CheckCircle" size={32} color="var(--color-success)" />
            </div>
            <h3 className="text-xl font-semibold text-success mb-2">
              Thank You for Your Feedback!
            </h3>
            <p className="text-success/80">
              Your feedback helps us improve our AI banking assistant. 
              We appreciate you taking the time to share your experience.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h2 className="text-2xl font-semibold text-foreground mb-3">
          Feedback & Suggestions
        </h2>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Help us improve our AI banking assistant by sharing your experience. 
          Your feedback is valuable and helps us serve you better.
        </p>
      </div>
      <div className="max-w-4xl mx-auto grid gap-8 lg:grid-cols-3">
        {/* Quick Feedback */}
        <div className="lg:col-span-1">
          <div className="bg-card rounded-lg border border-border shadow-subtle p-6">
            <h3 className="text-lg font-semibold text-foreground mb-4">
              Quick Feedback
            </h3>
            <p className="text-sm text-muted-foreground mb-4">
              Select all that apply to your recent chatbot experience:
            </p>
            
            <div className="space-y-2">
              {quickFeedbackOptions?.map((option) => (
                <button
                  key={option?.id}
                  onClick={() => toggleQuickFeedback(option?.id)}
                  className={`w-full flex items-center space-x-3 p-3 rounded-lg text-left transition-smooth border ${
                    selectedQuickFeedback?.has(option?.id)
                      ? `border-${option?.color} bg-${option?.color}/10 text-${option?.color}`
                      : 'border-border hover:bg-muted'
                  }`}
                >
                  <Icon 
                    name={option?.icon} 
                    size={16} 
                    color={selectedQuickFeedback?.has(option?.id) ? `var(--color-${option?.color})` : 'currentColor'}
                  />
                  <span className="text-sm font-medium">{option?.label}</span>
                  {selectedQuickFeedback?.has(option?.id) && (
                    <Icon name="Check" size={14} className="ml-auto" />
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Detailed Feedback Form */}
        <div className="lg:col-span-2">
          <div className="bg-card rounded-lg border border-border shadow-subtle p-6">
            <h3 className="text-lg font-semibold text-foreground mb-6">
              Detailed Feedback
            </h3>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Feedback Type */}
              <div>
                <label className="block text-sm font-medium text-foreground mb-3">
                  Feedback Type
                </label>
                <div className="grid grid-cols-2 gap-3">
                  {feedbackTypes?.map((type) => (
                    <button
                      key={type?.id}
                      type="button"
                      onClick={() => setFeedbackType(type?.id)}
                      className={`flex items-center space-x-3 p-3 rounded-lg text-left transition-smooth border ${
                        feedbackType === type?.id
                          ? 'border-primary bg-primary/10 text-primary' :'border-border hover:bg-muted'
                      }`}
                    >
                      <Icon 
                        name={type?.icon} 
                        size={16} 
                        color={feedbackType === type?.id ? 'var(--color-primary)' : 'currentColor'}
                      />
                      <span className="text-sm font-medium">{type?.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Rating */}
              <div>
                <label className="block text-sm font-medium text-foreground mb-3">
                  Overall Rating
                </label>
                <div className="flex items-center space-x-2">
                  {[1, 2, 3, 4, 5]?.map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setRating(star)}
                      onMouseEnter={() => setHoveredRating(star)}
                      onMouseLeave={() => setHoveredRating(0)}
                      className="p-1 transition-smooth"
                    >
                      <Icon
                        name="Star"
                        size={24}
                        className={`${
                          star <= (hoveredRating || rating)
                            ? 'text-yellow-400 fill-current' :'text-muted-foreground'
                        } transition-smooth`}
                      />
                    </button>
                  ))}
                  {(hoveredRating || rating) > 0 && (
                    <span className="ml-3 text-sm text-muted-foreground">
                      {ratingLabels?.[hoveredRating || rating]}
                    </span>
                  )}
                </div>
              </div>

              {/* Feedback Message */}
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Your Feedback
                </label>
                <textarea
                  value={feedback}
                  onChange={(e) => setFeedback(e?.target?.value)}
                  placeholder="Please share your experience, suggestions, or report any issues..."
                  rows={4}
                  className="w-full px-3 py-2 border border-border rounded-lg bg-input text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent resize-none"
                  required
                />
                <p className="text-xs text-muted-foreground mt-1">
                  {feedback?.length}/500 characters
                </p>
              </div>

              {/* Email (Optional) */}
              <Input
                type="email"
                label="Email Address (Optional)"
                description="Provide your email if you'd like us to follow up on your feedback"
                placeholder="your.email@example.com"
                value={email}
                onChange={(e) => setEmail(e?.target?.value)}
              />

              {/* Submit Button */}
              <div className="flex justify-end">
                <Button
                  type="submit"
                  variant="default"
                  iconName="Send"
                  iconPosition="right"
                  disabled={rating === 0 || !feedback?.trim()}
                >
                  Submit Feedback
                </Button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FeedbackSection;