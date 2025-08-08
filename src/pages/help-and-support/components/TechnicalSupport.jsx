import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const TechnicalSupport = () => {
  const [expandedIssue, setExpandedIssue] = useState(null);

  const commonIssues = [
    {
      id: 'browser-compatibility',
      title: 'Browser Compatibility Issues',
      icon: 'Globe',
      severity: 'medium',
      description: 'Chatbot not loading or working properly in your browser',
      symptoms: [
        'Chatbot interface not appearing',
        'Messages not sending or receiving',
        'Page loading slowly or freezing',
        'Error messages in browser console'
      ],
      solutions: [
        {
          step: 'Check Browser Support',
          details: 'Ensure you\'re using a supported browser:\n• Chrome 90+\n• Firefox 88+\n• Safari 14+\n• Edge 90+'
        },
        {
          step: 'Clear Browser Cache',
          details: 'Clear your browser cache and cookies:\n• Press Ctrl+Shift+Delete (Windows) or Cmd+Shift+Delete (Mac)\n• Select "All time" as time range\n• Check "Cookies" and "Cached images and files"\n• Click "Clear data"'
        },
        {
          step: 'Disable Extensions',
          details: 'Temporarily disable browser extensions:\n• Ad blockers may interfere with chatbot\n• Privacy extensions might block necessary scripts\n• Try browsing in incognito/private mode'
        },
        {
          step: 'Update Browser',
          details: 'Ensure your browser is up to date:\n• Check for browser updates in settings\n• Restart browser after updating\n• Try refreshing the page'
        }
      ]
    },
    {
      id: 'connection-problems',
      title: 'Connection Problems',
      icon: 'Wifi',
      severity: 'high',
      description: 'Unable to connect to the chatbot service',
      symptoms: [
        'Connection timeout errors',
        'Messages showing as "failed to send"',
        'Chatbot appears offline',
        'Intermittent connectivity issues'
      ],
      solutions: [
        {
          step: 'Check Internet Connection',
          details: 'Verify your internet connection:\n• Test other websites to confirm connectivity\n• Try switching between WiFi and mobile data\n• Restart your router if using WiFi\n• Contact your ISP if issues persist'
        },
        {
          step: 'Check Firewall Settings',
          details: 'Ensure firewall isn\'t blocking the connection:\n• Temporarily disable firewall to test\n• Add coopbank.com to firewall exceptions\n• Check corporate firewall settings if at work\n• Contact IT department for assistance'
        },
        {
          step: 'Try Different Network',
          details: 'Test on a different network:\n• Switch to mobile hotspot\n• Try from a different location\n• Use public WiFi to test\n• This helps identify network-specific issues'
        }
      ]
    },
    {
      id: 'authentication-issues',
      title: 'Authentication Problems',
      icon: 'Lock',
      severity: 'high',
      description: 'Unable to sign in or authenticate with the chatbot',
      symptoms: [
        'Login credentials not accepted',
        'Two-factor authentication not working',
        'Account locked messages',
        'Session timeout errors'
      ],
      solutions: [
        {
          step: 'Verify Credentials',
          details: 'Double-check your login information:\n• Ensure username/email is correct\n• Check for caps lock when entering password\n• Try typing password in a text editor first\n• Use "Forgot Password" if unsure'
        },
        {
          step: 'Clear Authentication Data',
          details: 'Clear stored authentication data:\n• Log out completely from all devices\n• Clear browser cookies for coopbank.com\n• Close all browser tabs and restart\n• Try logging in again'
        },
        {
          step: 'Check Account Status',
          details: 'Verify your account status:\n• Account may be temporarily locked\n• Check email for security notifications\n• Contact customer service if locked\n• Ensure account is in good standing'
        },
        {
          step: 'Two-Factor Authentication',
          details: 'Troubleshoot 2FA issues:\n• Ensure phone has signal for SMS codes\n• Check authenticator app time sync\n• Try backup authentication methods\n• Contact support for 2FA reset if needed'
        }
      ]
    },
    {
      id: 'performance-issues',
      title: 'Performance & Speed Issues',
      icon: 'Zap',
      severity: 'low',
      description: 'Chatbot responding slowly or interface lagging',
      symptoms: [
        'Slow response times from chatbot',
        'Interface feels sluggish',
        'Long loading times',
        'Delayed message delivery'
      ],
      solutions: [
        {
          step: 'Check System Resources',
          details: 'Monitor your device performance:\n• Close unnecessary browser tabs\n• End resource-heavy applications\n• Check available RAM and CPU usage\n• Restart your device if needed'
        },
        {
          step: 'Optimize Browser',
          details: 'Improve browser performance:\n• Clear browser cache and cookies\n• Disable unnecessary extensions\n• Update browser to latest version\n• Try using a different browser'
        },
        {
          step: 'Network Optimization',
          details: 'Improve network performance:\n• Test internet speed (minimum 5 Mbps recommended)\n• Move closer to WiFi router\n• Avoid peak usage times\n• Consider upgrading internet plan'
        }
      ]
    },
    {
      id: 'mobile-issues',
      title: 'Mobile Device Issues',
      icon: 'Smartphone',
      severity: 'medium',
      description: 'Problems using chatbot on mobile devices',
      symptoms: [
        'Touch interactions not working',
        'Text input problems',
        'Display issues on small screens',
        'App crashes or freezes'
      ],
      solutions: [
        {
          step: 'Update Mobile Browser',
          details: 'Ensure mobile browser is current:\n• Update Chrome, Safari, or Firefox\n• Clear mobile browser cache\n• Restart browser application\n• Try alternative mobile browsers'
        },
        {
          step: 'Check Mobile Settings',
          details: 'Verify mobile device settings:\n• Ensure JavaScript is enabled\n• Check if cookies are allowed\n• Disable data saver mode\n• Allow location access if needed'
        },
        {
          step: 'Optimize Mobile Experience',
          details: 'Improve mobile performance:\n• Close other apps to free memory\n• Ensure stable internet connection\n• Try both portrait and landscape modes\n• Restart device if issues persist'
        }
      ]
    }
  ];

  const systemRequirements = {
    browsers: [
      { name: 'Google Chrome', version: '90+', recommended: true },
      { name: 'Mozilla Firefox', version: '88+', recommended: true },
      { name: 'Safari', version: '14+', recommended: false },
      { name: 'Microsoft Edge', version: '90+', recommended: true },
      { name: 'Opera', version: '76+', recommended: false }
    ],
    technical: [
      { requirement: 'JavaScript', status: 'Required', description: 'Must be enabled for chatbot functionality' },
      { requirement: 'Cookies', status: 'Required', description: 'Needed for authentication and session management' },
      { requirement: 'Internet Speed', status: '5+ Mbps', description: 'Minimum recommended for optimal performance' },
      { requirement: 'Screen Resolution', status: '1024x768+', description: 'Minimum resolution for full functionality' }
    ]
  };

  const toggleIssue = (issueId) => {
    setExpandedIssue(expandedIssue === issueId ? null : issueId);
  };

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'high': return 'text-destructive bg-destructive/10 border-destructive/30';
      case 'medium': return 'text-warning bg-warning/10 border-warning/30';
      case 'low': return 'text-success bg-success/10 border-success/30';
      default: return 'text-muted-foreground bg-muted border-border';
    }
  };

  const getSeverityIcon = (severity) => {
    switch (severity) {
      case 'high': return 'AlertTriangle';
      case 'medium': return 'AlertCircle';
      case 'low': return 'Info';
      default: return 'HelpCircle';
    }
  };

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h2 className="text-2xl font-semibold text-foreground mb-3">
          Technical Support
        </h2>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Resolve technical issues and optimize your chatbot experience. 
          Find solutions to common problems and system requirements.
        </p>
      </div>
      {/* System Requirements */}
      <div className="bg-card rounded-lg border border-border shadow-subtle p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center space-x-2">
          <Icon name="Settings" size={20} />
          <span>System Requirements</span>
        </h3>

        <div className="grid gap-6 md:grid-cols-2">
          <div>
            <h4 className="font-medium text-foreground mb-3">Supported Browsers</h4>
            <div className="space-y-2">
              {systemRequirements?.browsers?.map((browser, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                  <div className="flex items-center space-x-3">
                    <Icon name="Globe" size={16} />
                    <span className="text-sm font-medium">{browser?.name}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-sm text-muted-foreground">{browser?.version}</span>
                    {browser?.recommended && (
                      <span className="px-2 py-1 bg-success/20 text-success rounded text-xs font-medium">
                        Recommended
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-medium text-foreground mb-3">Technical Requirements</h4>
            <div className="space-y-2">
              {systemRequirements?.technical?.map((req, index) => (
                <div key={index} className="p-3 bg-muted rounded-lg">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-medium">{req?.requirement}</span>
                    <span className="text-sm text-primary font-medium">{req?.status}</span>
                  </div>
                  <p className="text-xs text-muted-foreground">{req?.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      {/* Common Issues */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-foreground">Common Issues & Solutions</h3>
        
        {commonIssues?.map((issue) => (
          <div key={issue?.id} className="bg-card rounded-lg border border-border shadow-subtle overflow-hidden">
            <button
              onClick={() => toggleIssue(issue?.id)}
              className="w-full p-6 text-left hover:bg-muted/50 transition-smooth"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 bg-muted rounded-lg flex items-center justify-center">
                    <Icon name={issue?.icon} size={20} />
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-foreground">{issue?.title}</h4>
                    <p className="text-sm text-muted-foreground">{issue?.description}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getSeverityColor(issue?.severity)}`}>
                    <Icon name={getSeverityIcon(issue?.severity)} size={12} className="inline mr-1" />
                    {issue?.severity?.charAt(0)?.toUpperCase() + issue?.severity?.slice(1)}
                  </span>
                  <Icon
                    name={expandedIssue === issue?.id ? 'ChevronUp' : 'ChevronDown'}
                    size={20}
                    className="text-muted-foreground"
                  />
                </div>
              </div>
            </button>

            {expandedIssue === issue?.id && (
              <div className="px-6 pb-6 border-t border-border">
                <div className="grid gap-6 lg:grid-cols-2 mt-6">
                  <div>
                    <h5 className="font-medium text-foreground mb-3">Common Symptoms</h5>
                    <ul className="space-y-2">
                      {issue?.symptoms?.map((symptom, index) => (
                        <li key={index} className="flex items-start space-x-2 text-sm">
                          <Icon name="AlertCircle" size={14} className="text-warning mt-0.5 flex-shrink-0" />
                          <span className="text-muted-foreground">{symptom}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h5 className="font-medium text-foreground mb-3">Step-by-Step Solutions</h5>
                    <div className="space-y-4">
                      {issue?.solutions?.map((solution, index) => (
                        <div key={index} className="border border-border rounded-lg p-4">
                          <div className="flex items-start space-x-3">
                            <div className="w-6 h-6 bg-primary/20 text-primary rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0">
                              {index + 1}
                            </div>
                            <div className="flex-1">
                              <h6 className="font-medium text-foreground mb-2">{solution?.step}</h6>
                              <p className="text-sm text-muted-foreground whitespace-pre-line">
                                {solution?.details}
                              </p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-6 p-4 bg-muted/50 rounded-lg">
                  <div className="flex items-start space-x-3">
                    <Icon name="Info" size={16} className="text-primary mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="text-sm text-foreground font-medium mb-1">Still Need Help?</p>
                      <p className="text-sm text-muted-foreground mb-3">
                        If these solutions don't resolve your issue, our technical support team is here to help.
                      </p>
                      <div className="flex flex-wrap gap-2">
                        <Button variant="outline" size="sm" iconName="Phone" iconPosition="left">
                          Call Support
                        </Button>
                        <Button variant="outline" size="sm" iconName="Mail" iconPosition="left">
                          Email Support
                        </Button>
                        <Button variant="outline" size="sm" iconName="MessageCircle" iconPosition="left">
                          Live Chat
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default TechnicalSupport;