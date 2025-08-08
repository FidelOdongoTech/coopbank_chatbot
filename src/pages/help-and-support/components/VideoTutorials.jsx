import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

const VideoTutorials = () => {
  const [selectedVideo, setSelectedVideo] = useState(null);

  const tutorials = [
    {
      id: 'getting-started',
      title: 'Getting Started with AI Chatbot',
      description: 'Learn how to interact with our AI banking assistant for the first time',
      duration: '3:45',
      thumbnail: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=225&fit=crop',
      category: 'Basics',
      views: '12.5K',
      topics: ['First conversation', 'Authentication', 'Basic commands']
    },
    {
      id: 'account-queries',
      title: 'Checking Account Information',
      description: 'How to ask about balances, transactions, and account details',
      duration: '4:20',
      thumbnail: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=400&h=225&fit=crop',
      category: 'Account Management',
      views: '8.9K',
      topics: ['Balance inquiries', 'Transaction history', 'Account statements']
    },
    {
      id: 'loan-assistance',
      title: 'Getting Loan Information',
      description: 'Learn how to inquire about loan products and application processes',
      duration: '5:15',
      thumbnail: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=400&h=225&fit=crop',
      category: 'Loans & Credit',
      views: '6.2K',
      topics: ['Loan types', 'Interest rates', 'Application process']
    },
    {
      id: 'security-features',
      title: 'Security and Privacy Features',
      description: 'Understanding how your data is protected during chatbot interactions',
      duration: '3:30',
      thumbnail: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=400&h=225&fit=crop',
      category: 'Security',
      views: '15.1K',
      topics: ['Data encryption', 'Authentication', 'Privacy controls']
    },
    {
      id: 'troubleshooting',
      title: 'Common Issues and Solutions',
      description: 'Resolve typical problems when using the AI chatbot',
      duration: '6:10',
      thumbnail: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&h=225&fit=crop',
      category: 'Troubleshooting',
      views: '4.7K',
      topics: ['Connection issues', 'Authentication problems', 'Error messages']
    },
    {
      id: 'advanced-features',
      title: 'Advanced Chatbot Features',
      description: 'Discover powerful features for experienced users',
      duration: '7:25',
      thumbnail: 'https://images.unsplash.com/photo-1551434678-e076c223a692?w=400&h=225&fit=crop',
      category: 'Advanced',
      views: '3.8K',
      topics: ['Complex queries', 'Multi-step processes', 'Integration features']
    }
  ];

  const categories = ['All', 'Basics', 'Account Management', 'Loans & Credit', 'Security', 'Troubleshooting', 'Advanced'];
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredTutorials = selectedCategory === 'All' 
    ? tutorials 
    : tutorials?.filter(tutorial => tutorial?.category === selectedCategory);

  const openVideoModal = (tutorial) => {
    setSelectedVideo(tutorial);
  };

  const closeVideoModal = () => {
    setSelectedVideo(null);
  };

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h2 className="text-2xl font-semibold text-foreground mb-3">
          Video Tutorials
        </h2>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Watch step-by-step guides to make the most of our AI banking assistant. 
          Learn tips and tricks to get faster, more accurate responses.
        </p>
      </div>
      {/* Category Filter */}
      <div className="flex flex-wrap gap-2 justify-center">
        {categories?.map((category) => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-smooth ${
              selectedCategory === category
                ? 'bg-primary text-primary-foreground'
                : 'bg-muted text-muted-foreground hover:bg-muted/80 hover:text-foreground'
            }`}
          >
            {category}
          </button>
        ))}
      </div>
      {/* Video Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredTutorials?.map((tutorial) => (
          <div
            key={tutorial?.id}
            className="bg-card rounded-lg border border-border shadow-subtle overflow-hidden hover:shadow-elevated transition-smooth cursor-pointer"
            onClick={() => openVideoModal(tutorial)}
          >
            <div className="relative">
              <img
                src={tutorial?.thumbnail}
                alt={tutorial?.title}
                className="w-full h-48 object-cover"
              />
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 hover:opacity-100 transition-smooth">
                <div className="w-16 h-16 bg-white/90 rounded-full flex items-center justify-center">
                  <Icon name="Play" size={24} className="text-black ml-1" />
                </div>
              </div>
              <div className="absolute bottom-2 right-2 bg-black/80 text-white px-2 py-1 rounded text-xs font-medium">
                {tutorial?.duration}
              </div>
              <div className="absolute top-2 left-2 bg-primary/90 text-primary-foreground px-2 py-1 rounded text-xs font-medium">
                {tutorial?.category}
              </div>
            </div>

            <div className="p-6">
              <h3 className="text-lg font-semibold text-foreground mb-2 line-clamp-2">
                {tutorial?.title}
              </h3>
              <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                {tutorial?.description}
              </p>

              <div className="flex items-center justify-between text-xs text-muted-foreground mb-3">
                <div className="flex items-center space-x-1">
                  <Icon name="Eye" size={12} />
                  <span>{tutorial?.views} views</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Icon name="Clock" size={12} />
                  <span>{tutorial?.duration}</span>
                </div>
              </div>

              <div className="flex flex-wrap gap-1">
                {tutorial?.topics?.slice(0, 2)?.map((topic, index) => (
                  <span
                    key={index}
                    className="px-2 py-1 bg-muted text-muted-foreground rounded text-xs"
                  >
                    {topic}
                  </span>
                ))}
                {tutorial?.topics?.length > 2 && (
                  <span className="px-2 py-1 bg-muted text-muted-foreground rounded text-xs">
                    +{tutorial?.topics?.length - 2} more
                  </span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
      {/* Video Modal */}
      {selectedVideo && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80">
          <div className="bg-card rounded-lg shadow-elevated max-w-4xl w-full max-h-[90vh] overflow-hidden">
            <div className="flex items-center justify-between p-6 border-b border-border">
              <h3 className="text-xl font-semibold text-foreground">
                {selectedVideo?.title}
              </h3>
              <button
                onClick={closeVideoModal}
                className="p-2 rounded-lg hover:bg-muted transition-smooth"
              >
                <Icon name="X" size={20} />
              </button>
            </div>

            <div className="p-6">
              <div className="aspect-video bg-muted rounded-lg flex items-center justify-center mb-6">
                <div className="text-center">
                  <div className="w-20 h-20 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Icon name="Play" size={32} color="var(--color-primary)" />
                  </div>
                  <p className="text-muted-foreground">
                    Video player would be embedded here
                  </p>
                  <p className="text-sm text-muted-foreground mt-2">
                    Duration: {selectedVideo?.duration}
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold text-foreground mb-2">Description</h4>
                  <p className="text-muted-foreground">{selectedVideo?.description}</p>
                </div>

                <div>
                  <h4 className="font-semibold text-foreground mb-2">Topics Covered</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedVideo?.topics?.map((topic, index) => (
                      <span
                        key={index}
                        className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm"
                      >
                        {topic}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                  <div className="flex items-center space-x-1">
                    <Icon name="Eye" size={14} />
                    <span>{selectedVideo?.views} views</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Icon name="Tag" size={14} />
                    <span>{selectedVideo?.category}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default VideoTutorials;