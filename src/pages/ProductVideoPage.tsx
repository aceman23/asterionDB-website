import React, { useState } from 'react';
import { Play, Clock, Users, Download, ChevronRight, Filter } from 'lucide-react';

const ProductVideoPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedVideo, setSelectedVideo] = useState<any>(null);

  const categories = [
    { id: 'all', name: 'All Videos', count: 12 },
    { id: 'overview', name: 'Platform Overview', count: 3 },
    { id: 'technical', name: 'Technical Deep Dives', count: 4 },
    { id: 'industry', name: 'Industry Solutions', count: 4 },
    { id: 'case-study', name: 'Case Studies', count: 1 }
  ];

  const videos = [
    {
      id: 1,
      title: 'AsterionDB Platform Overview',
      description: 'Complete introduction to AsterionDB\'s converged computing architecture and core benefits.',
      duration: '15:23',
      category: 'overview',
      thumbnail: 'platform-overview',
      audience: 'Executive & Technical',
      topics: ['Platform Introduction', 'Security Benefits', 'ROI Analysis'],
      featured: true
    },
    {
      id: 2,
      title: 'Zero-Trust Security Architecture',
      description: 'Deep dive into how AsterionDB eliminates traditional attack vectors through data convergence.',
      duration: '18:47',
      category: 'technical',
      thumbnail: 'security-architecture',
      audience: 'CISOs & Security Teams',
      topics: ['Zero-Trust Design', 'Attack Surface Reduction', 'Intrusion Detection']
    },
    {
      id: 3,
      title: 'Government & Defense Implementation',
      description: 'Real-world deployment for classified data protection aligning with DoD frameworks.',
      duration: '12:15',
      category: 'industry',
      thumbnail: 'government-defense',
      audience: 'Government IT',
      topics: ['DoD Compliance', 'Classified Data', 'Federal Security']
    },
    {
      id: 4,
      title: 'Healthcare HIPAA Compliance',
      description: 'How medical imaging (DICOM) and patient records are secured for HIPAA compliance.',
      duration: '10:32',
      category: 'industry',
      thumbnail: 'healthcare-hipaa',
      audience: 'Healthcare IT',
      topics: ['DICOM Support', 'Patient Privacy', 'Medical Records']
    },
    {
      id: 5,
      title: 'Banking ATM & Check Processing',
      description: 'Securing ATM footage and processing check images with OCR within the database.',
      duration: '14:08',
      category: 'industry',
      thumbnail: 'banking-finance',
      audience: 'Financial Services',
      topics: ['ATM Security', 'Check Processing', 'OCR Integration']
    },
    {
      id: 6,
      title: 'Courts Evidence Management',
      description: 'Advanced document tagging, de-duplication, and live courtroom queries.',
      duration: '16:25',
      category: 'industry',
      thumbnail: 'courts-legal',
      audience: 'Legal Systems',
      topics: ['Evidence Tagging', 'Document Search', 'Courtroom Integration']
    },
    {
      id: 7,
      title: 'Technical Architecture Deep Dive',
      description: 'Comprehensive explanation of DbTwig, DbPluginServer, DbObscura, and DbStreamer components.',
      duration: '25:13',
      category: 'technical',
      thumbnail: 'technical-architecture',
      audience: 'Architects & Developers',
      topics: ['Component Architecture', 'API Design', 'Integration Patterns']
    },
    {
      id: 8,
      title: 'Installation & Configuration',
      description: 'Step-by-step guide to installing and configuring AsterionDB in your environment.',
      duration: '22:45',
      category: 'technical',
      thumbnail: 'installation-config',
      audience: 'System Administrators',
      topics: ['Installation Process', 'Configuration', 'Best Practices']
    },
    {
      id: 9,
      title: 'REST API Integration Guide',
      description: 'How to integrate existing applications with AsterionDB using our comprehensive REST API.',
      duration: '19:37',
      category: 'technical',
      thumbnail: 'rest-api-guide',
      audience: 'Developers',
      topics: ['API Endpoints', 'Authentication', 'Code Examples']
    },
    {
      id: 10,
      title: 'Migration Strategy Workshop',
      description: 'Best practices for migrating from legacy file systems to AsterionDB step-by-step.',
      duration: '28:15',
      category: 'technical',
      thumbnail: 'migration-strategy',
      audience: 'IT Leadership',
      topics: ['Migration Planning', 'Risk Mitigation', 'Rollout Strategy']
    },
    {
      id: 11,
      title: 'ROI & Business Case Development',
      description: 'Building the business case for AsterionDB with cost-benefit analysis and ROI calculations.',
      duration: '13:42',
      category: 'overview',
      thumbnail: 'roi-business-case',
      audience: 'Executives & Finance',
      topics: ['Cost Analysis', 'ROI Calculation', 'Business Benefits']
    },
    {
      id: 12,
      title: 'Customer Success Story: Fortune 500',
      description: 'Real customer case study showing implementation results and lessons learned.',
      duration: '20:18',
      category: 'case-study',
      thumbnail: 'customer-success',
      audience: 'All Audiences',
      topics: ['Implementation Journey', 'Results Achieved', 'Lessons Learned']
    }
  ];

  const filteredVideos = selectedCategory === 'all' 
    ? videos 
    : videos.filter(video => video.category === selectedCategory);

  const featuredVideo = videos.find(video => video.featured);

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-purple-900 to-blue-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl font-bold mb-6">Product Videos & Demonstrations</h1>
            <p className="text-xl text-purple-100 max-w-3xl mx-auto">
              Comprehensive video library covering platform overviews, technical deep dives, 
              industry solutions, and real-world implementations
            </p>
          </div>
        </div>
      </section>

      {/* Featured Video */}
      {featuredVideo && (
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">Featured Video</h2>
              <p className="text-xl text-gray-600">Start here for a comprehensive introduction to AsterionDB</p>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
              <div className="lg:col-span-2">
                <div className="bg-gray-900 rounded-lg overflow-hidden shadow-2xl aspect-video relative">
                  <div className="w-full h-full bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center">
                    <div className="text-center">
                      <div 
                        className="bg-purple-600 rounded-full w-24 h-24 flex items-center justify-center mx-auto mb-6 cursor-pointer hover:bg-purple-500 transition-colors transform hover:scale-105"
                        onClick={() => setSelectedVideo(featuredVideo)}
                      >
                        <Play className="w-10 h-10 text-white ml-1" />
                      </div>
                      <p className="text-purple-200 font-medium text-lg">{featuredVideo.title}</p>
                      <p className="text-purple-300">{featuredVideo.duration}</p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="bg-gray-50 rounded-lg p-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">{featuredVideo.title}</h3>
                <p className="text-gray-600 mb-6">{featuredVideo.description}</p>
                
                <div className="space-y-4 mb-6">
                  <div className="flex items-center space-x-3">
                    <Clock className="w-5 h-5 text-purple-600" />
                    <span className="text-gray-700">{featuredVideo.duration}</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Users className="w-5 h-5 text-purple-600" />
                    <span className="text-gray-700">{featuredVideo.audience}</span>
                  </div>
                </div>
                
                <div className="mb-6">
                  <h4 className="font-semibold text-gray-900 mb-3">Topics Covered:</h4>
                  <div className="flex flex-wrap gap-2">
                    {featuredVideo.topics.map((topic, index) => (
                      <span key={index} className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-sm font-medium">
                        {topic}
                      </span>
                    ))}
                  </div>
                </div>
                
                <a
                  href="mailto:sales@asteriondb.com?subject=AsterionDB Slides Download Request&body=I am interested in downloading the AsterionDB presentation slides.%0D%0A%0D%0AName: %0D%0AOrganization: %0D%0AEmail: %0D%0ATel Number: "
                  className="block w-full bg-purple-700 text-white py-3 rounded-lg font-semibold hover:bg-purple-800 transition-colors duration-200 flex items-center justify-center"
                >
                  <Download className="w-5 h-5 mr-2" />
                  Download Slides
                </a>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Video Library */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Complete Video Library</h2>
            <p className="text-xl text-gray-600">Browse our comprehensive collection of product demonstrations and technical content</p>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            <div className="flex items-center space-x-2 text-gray-600">
              <Filter className="w-5 h-5" />
              <span className="font-medium">Filter by category:</span>
            </div>
            {categories.map(category => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-4 py-2 rounded-lg font-medium transition-colors duration-200 ${
                  selectedCategory === category.id
                    ? 'bg-purple-700 text-white'
                    : 'bg-white text-gray-700 hover:bg-purple-50 hover:text-purple-700'
                }`}
              >
                {category.name} ({category.count})
              </button>
            ))}
          </div>

          {/* Video Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredVideos.map(video => (
              <div key={video.id} className="bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
                <div className="bg-gray-900 aspect-video relative">
                  <div className="w-full h-full bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center">
                    <div className="text-center">
                      <div 
                        className="bg-purple-600 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-3 cursor-pointer hover:bg-purple-500 transition-colors"
                        onClick={() => setSelectedVideo(video)}
                      >
                        <Play className="w-6 h-6 text-white ml-1" />
                      </div>
                      <p className="text-purple-200 font-medium text-sm">{video.duration}</p>
                    </div>
                  </div>
                  {video.featured && (
                    <div className="absolute top-4 left-4 bg-purple-600 text-white px-3 py-1 rounded-full text-xs font-medium">
                      Featured
                    </div>
                  )}
                </div>
                
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{video.title}</h3>
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">{video.description}</p>
                  
                  <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                    <div className="flex items-center space-x-2">
                      <Clock className="w-4 h-4" />
                      <span>{video.duration}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Users className="w-4 h-4" />
                      <span className="text-xs">{video.audience}</span>
                    </div>
                  </div>
                  
                  <div className="flex flex-wrap gap-1 mb-4">
                    {video.topics.slice(0, 2).map((topic, index) => (
                      <span key={index} className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs">
                        {topic}
                      </span>
                    ))}
                    {video.topics.length > 2 && (
                      <span className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs">
                        +{video.topics.length - 2} more
                      </span>
                    )}
                  </div>
                  
                  <button 
                    className="w-full bg-purple-700 text-white py-2 rounded-lg font-medium hover:bg-purple-800 transition-colors duration-200"
                    onClick={() => setSelectedVideo(video)}
                  >
                    Watch Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">Ready for a Personalized Demo?</h2>
          <p className="text-xl text-gray-100 mb-8 max-w-3xl mx-auto">
            Schedule a live demonstration tailored to your specific use case and technical requirements. 
            Our experts will walk through AsterionDB's capabilities with your data and scenarios.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="mailto:sales@asteriondb.com?subject=AsterionDB Live Demo Request&body=I am interested in scheduling a live demo of AsterionDB.%0D%0A%0D%0AName: %0D%0AOrganization: %0D%0AEmail: %0D%0ATel Number: "
              className="bg-white text-gray-900 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-200 flex items-center justify-center"
            >
              Schedule Live Demo
              <ChevronRight className="w-5 h-5 ml-2" />
            </a>
            <a
              href="mailto:sales@asteriondb.com?subject=AsterionDB Sales Inquiry&body=I am interested in contacting the sales team about AsterionDB.%0D%0A%0D%0AName: %0D%0AOrganization: %0D%0AEmail: %0D%0ATel Number: "
              className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-gray-800 transition-colors duration-200 text-center"
            >
              Contact Sales Team
            </a>
          </div>
        </div>
      </section>

      {/* Video Modal - Simple placeholder for video playback */}
      {selectedVideo && (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-2xl font-bold text-gray-900">{selectedVideo.title}</h3>
                <button 
                  onClick={() => setSelectedVideo(null)}
                  className="text-gray-400 hover:text-gray-600 text-2xl"
                >
                  ×
                </button>
              </div>
              <div className="bg-gray-900 aspect-video rounded-lg mb-4 flex items-center justify-center">
                <div className="text-center text-white">
                  <Play className="w-16 h-16 mx-auto mb-4" />
                  <p>Video Player Placeholder</p>
                  <p className="text-sm text-gray-300 mt-2">{selectedVideo.duration}</p>
                </div>
              </div>
              <p className="text-gray-600 mb-4">{selectedVideo.description}</p>
              <div className="flex flex-wrap gap-2">
                {selectedVideo.topics.map((topic, index) => (
                  <span key={index} className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-sm">
                    {topic}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductVideoPage;