import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Shield, Database, Zap, FileText, Building2, Heart, Scale, Users, ChevronRight, Check, GitBranch, Brain, ArrowRight, Target, CheckCircle2, Calendar, ExternalLink, Newspaper, Linkedin, Twitter } from 'lucide-react';
import { useNews } from '../contexts/NewsContext';
import { useBlog } from '../contexts/BlogContext';
import { LinkedInFeed } from '../components/LinkedInFeed';
import { TwitterFeed } from '../components/TwitterFeed';

const HomePage: React.FC = () => {
  const { getLatestArticles } = useNews();
  const { getPublishedPosts } = useBlog();
  const latestNews = getLatestArticles(3);
  const latestBlogs = getPublishedPosts().slice(0, 3);

  const [activeSlide, setActiveSlide] = useState(0);
  const totalSlides = 3;

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % totalSlides);
    }, 12000);

    return () => clearInterval(interval);
  }, []);

  const goToSlide = (index: number) => {
    setActiveSlide(index);
  };

  return (
    <div>
      {/* Hero Carousel Section */}
      <section className="relative overflow-hidden">
        <div className="relative min-h-[600px]">
          {/* Slide 1 - AsterionDB Platform */}
          <div
            className={`transition-all duration-1000 ${
              activeSlide === 0 ? 'opacity-100' : 'opacity-0 absolute inset-0 pointer-events-none'
            }`}
          >
            <div className="bg-gradient-to-br from-blue-900 via-blue-800 to-blue-700 text-white relative overflow-hidden">
              {/* Animated Background Elements */}
              <div className="absolute inset-0">
                <div className="absolute top-20 left-10 w-32 h-32 bg-blue-600 rounded-full opacity-10 animate-float"></div>
                <div className="absolute top-40 right-20 w-24 h-24 bg-blue-500 rounded-full opacity-20 animate-float" style={{animationDelay: '2s'}}></div>
                <div className="absolute bottom-20 left-1/4 w-16 h-16 bg-blue-400 rounded-full opacity-15 animate-float" style={{animationDelay: '4s'}}></div>
                <div className="absolute bottom-40 right-1/3 w-20 h-20 bg-blue-300 rounded-full opacity-10 animate-float" style={{animationDelay: '1s'}}></div>
              </div>

              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                  <div className="scroll-animate">
                    <h1 className="text-5xl lg:text-6xl font-bold leading-tight mb-6">
                      AsterionDB: The Future of Data is
                      <span className="block text-blue-200">Converged. Secure. Simple.</span>
                    </h1>
                    <p className="text-xl text-blue-100 mb-8 leading-relaxed">
                      We migrate your at-risk unstructured data and business logic from the insecure file system
                      into the Oracle data-layer, fundamentally transforming how you build secure applications.
                      Stop ransomware and hackers by eliminating the file systems they rely on to find your assets.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 mb-8">
                      <a
                        href="mailto:sales@asteriondb.com?subject=Free Trial Request - AsterionDB&body=I am interested in a free trial of AsterionDB.%0D%0A%0D%0AName: %0D%0AOrganization: %0D%0AEmail: %0D%0ATel Number: %0D%0A%0D%0APlease provide details about your use case:"
                        className="bg-white text-blue-900 px-8 py-4 rounded-lg font-semibold hover:bg-blue-50 transition-all duration-300 shadow-lg hover-lift hover-glow text-center"
                      >
                        Contact Sales For a Free Trial
                      </a>
                      <Link
                        to="/resources"
                        className="border-2 border-blue-200 text-white px-8 py-4 rounded-lg font-semibold hover:bg-blue-800 transition-all duration-300 hover-lift text-center"
                      >
                        Read the EMA White Paper
                      </Link>
                    </div>
                    <div className="flex items-center space-x-8 text-sm text-blue-200">
                      <span className="font-semibold">Trusted by:</span>
                      <span className="bg-blue-800 px-3 py-1 rounded hover-glow transition-all duration-300">AI Architects</span>
                      <span className="bg-blue-800 px-3 py-1 rounded hover-glow transition-all duration-300" style={{animationDelay: '0.2s'}}>Data Scientists</span>
                      <span className="bg-blue-800 px-3 py-1 rounded hover-glow transition-all duration-300" style={{animationDelay: '0.4s'}}>Fortune 1000</span>
                    </div>
                  </div>
                  <div className="hidden lg:flex items-center justify-center scroll-animate" style={{animationDelay: '0.3s'}}>
                    <div className="relative">
                      {/* Animated Background Circles */}
                      <div className="w-96 h-96 bg-gradient-to-br from-blue-600 to-blue-500 rounded-full opacity-20 absolute -top-12 -left-12 animate-pulse-glow"></div>
                      <div className="w-72 h-72 bg-gradient-to-br from-blue-500 to-blue-400 rounded-full opacity-30 absolute -top-6 -left-6 animate-rotate-slow"></div>

                      {/* Main Database Icon Container */}
                      <div className="w-80 h-80 bg-white rounded-lg shadow-2xl flex items-center justify-center relative animate-pulse-glow hover-lift">
                        <Database className="w-32 h-32 text-blue-700" />

                        {/* Floating Data Points */}
                        <div className="absolute -top-4 -right-4 w-8 h-8 bg-green-500 rounded-full opacity-80"></div>
                        <div className="absolute -bottom-4 -left-4 w-6 h-6 bg-purple-500 rounded-full opacity-80"></div>
                        <div className="absolute top-1/4 -left-8 w-4 h-4 bg-orange-500 rounded-full opacity-80"></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Slide 2 - Post-Quantum Security */}
          <div
            className={`transition-all duration-1000 ${
              activeSlide === 1 ? 'opacity-100' : 'opacity-0 absolute inset-0 pointer-events-none'
            }`}
          >
            <div className="bg-gradient-to-br from-slate-900 via-red-900 to-slate-800 text-white relative overflow-hidden">
              {/* Animated Background Elements */}
              <div className="absolute inset-0">
                <div className="absolute top-20 left-10 w-32 h-32 bg-red-600 rounded-full opacity-10 animate-float"></div>
                <div className="absolute top-40 right-20 w-24 h-24 bg-red-500 rounded-full opacity-20 animate-float" style={{animationDelay: '2s'}}></div>
                <div className="absolute bottom-20 left-1/4 w-16 h-16 bg-red-400 rounded-full opacity-15 animate-float" style={{animationDelay: '4s'}}></div>
                <div className="absolute bottom-40 right-1/3 w-20 h-20 bg-red-300 rounded-full opacity-10 animate-float" style={{animationDelay: '1s'}}></div>
              </div>

              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                  <div className="scroll-animate">
                    <div className="inline-flex items-center bg-red-900/50 border border-red-600 rounded-full px-4 py-2 mb-4">
                      <span className="text-red-200 font-semibold text-sm">POST-QUANTUM SECURITY</span>
                    </div>
                    <h1 className="text-5xl lg:text-6xl font-bold leading-tight mb-6">
                      Quantum-Resilient by Architecture,
                      <span className="block text-red-200">Not by Algorithm.</span>
                    </h1>
                    <p className="text-xl text-red-100 mb-8 leading-relaxed">
                      Why Quantum Computing and Harvest Now, Decrypt Later attacks cannot compromise data stored in AsterionDB.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 mb-8">
                      <Link
                        to="/security#post-quantum"
                        className="bg-white text-red-900 px-8 py-4 rounded-lg font-semibold hover:bg-red-50 transition-all duration-300 shadow-lg hover-lift hover-glow inline-flex items-center justify-center"
                      >
                        Read the Full Analysis
                        <ArrowRight className="w-5 h-5 ml-2" />
                      </Link>
                      <a
                        href="https://calendly.com/s-guilford/have-a-chat-w-steve" target="_blank"
                        className="border-2 border-red-200 text-white px-8 py-4 rounded-lg font-semibold hover:bg-red-800 transition-all duration-300 hover-lift text-center"
                      >
                        Discuss with an Expert
                      </a>
                    </div>
                    <div className="flex items-center space-x-8 text-sm text-red-200">
                      <span className="font-semibold">Protected against:</span>
                      <span className="bg-red-800 px-3 py-1 rounded hover-glow transition-all duration-300">HNDL Attacks</span>
                      <span className="bg-red-800 px-3 py-1 rounded hover-glow transition-all duration-300" style={{animationDelay: '0.2s'}}>Quantum Decryption</span>
                      <span className="bg-red-800 px-3 py-1 rounded hover-glow transition-all duration-300" style={{animationDelay: '0.4s'}}>Data Exfiltration</span>
                    </div>
                  </div>
                  <div className="hidden lg:flex items-center justify-center scroll-animate" style={{animationDelay: '0.3s'}}>
                    <div className="relative">
                      {/* Animated Background Circles */}
                      <div className="w-96 h-96 bg-gradient-to-br from-red-600 to-red-500 rounded-full opacity-20 absolute -top-12 -left-12 animate-pulse-glow"></div>
                      <div className="w-72 h-72 bg-gradient-to-br from-red-500 to-red-400 rounded-full opacity-30 absolute -top-6 -left-6 animate-rotate-slow"></div>

                      {/* Main Icon Container */}
                      <div className="w-80 h-80 bg-white rounded-lg shadow-2xl flex items-center justify-center relative animate-pulse-glow hover-lift">
                        <Shield className="w-32 h-32 text-red-700" />

                        {/* Floating Data Points */}
                        <div className="absolute -top-4 -right-4 w-8 h-8 bg-red-500 rounded-full opacity-80"></div>
                        <div className="absolute -bottom-4 -left-4 w-6 h-6 bg-red-600 rounded-full opacity-80"></div>
                        <div className="absolute top-1/4 -left-8 w-4 h-4 bg-red-400 rounded-full opacity-80"></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Slide 3 - AI Data Trace by AsterionDB */}
          <div
            className={`transition-all duration-1000 ${
              activeSlide === 2 ? 'opacity-100' : 'opacity-0 absolute inset-0 pointer-events-none'
            }`}
          >
            <div className="bg-gradient-to-br from-emerald-900 via-teal-900 to-emerald-800 text-white relative overflow-hidden">
              {/* Animated Background Elements */}
              <div className="absolute inset-0">
                <div className="absolute top-20 left-10 w-32 h-32 bg-emerald-600 rounded-full opacity-10 animate-float"></div>
                <div className="absolute top-40 right-20 w-24 h-24 bg-teal-500 rounded-full opacity-20 animate-float" style={{animationDelay: '2s'}}></div>
                <div className="absolute bottom-20 left-1/4 w-16 h-16 bg-emerald-400 rounded-full opacity-15 animate-float" style={{animationDelay: '4s'}}></div>
                <div className="absolute bottom-40 right-1/3 w-20 h-20 bg-teal-300 rounded-full opacity-10 animate-float" style={{animationDelay: '1s'}}></div>
              </div>

              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                  <div className="scroll-animate">
                    <div className="inline-flex items-center bg-emerald-800/50 border border-emerald-600 rounded-full px-4 py-2 mb-4">
                      <span className="text-emerald-200 font-semibold text-sm">NEW PRODUCT</span>
                    </div>
                    <h1 className="text-5xl lg:text-6xl font-bold leading-tight mb-6">
                      AI Data Trace by AsterionDB:
                      <span className="block text-emerald-200">LLM Data Provenance</span>
                    </h1>
                    <p className="text-xl text-emerald-100 mb-8 leading-relaxed">
                      The enterprise standard for tracking and auditing unstructured data sources in your LLM training pipelines.
                      Built for Fortune 1000 companies who demand complete transparency and traceability in their AI systems.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 mb-8">
                      <Link
                        to="/trace"
                        className="bg-white text-emerald-900 px-8 py-4 rounded-lg font-semibold hover:bg-emerald-50 transition-all duration-300 shadow-lg hover-lift hover-glow inline-flex items-center justify-center"
                      >
                        Explore Trace
                        <ArrowRight className="w-5 h-5 ml-2" />
                      </Link>
                      <a
                        href="mailto:sales@asteriondb.com?subject=AsterionDB AI Data Trace Demo Request&body=I am interested in booking a demo for AI Data Trace by AsterionDB.%0D%0A%0D%0AName: %0D%0AOrganization: %0D%0AEmail: %0D%0ATel Number: "
                        className="border-2 border-emerald-200 text-white px-8 py-4 rounded-lg font-semibold hover:bg-emerald-800 transition-all duration-300 hover-lift text-center"
                      >
                        Book Demo
                      </a>
                    </div>
                    <div className="flex items-center space-x-8 text-sm text-emerald-200">
                      <span className="font-semibold">Trusted by:</span>
                      <span className="bg-emerald-800 px-3 py-1 rounded hover-glow transition-all duration-300">AI Architects</span>
                      <span className="bg-emerald-800 px-3 py-1 rounded hover-glow transition-all duration-300" style={{animationDelay: '0.2s'}}>Data Scientists</span>
                      <span className="bg-emerald-800 px-3 py-1 rounded hover-glow transition-all duration-300" style={{animationDelay: '0.4s'}}>Fortune 1000</span>
                    </div>
                  </div>
                  <div className="hidden lg:flex items-center justify-center scroll-animate" style={{animationDelay: '0.3s'}}>
                    <div className="relative">
                      {/* Animated Background Circles */}
                      <div className="w-96 h-96 bg-gradient-to-br from-emerald-600 to-teal-500 rounded-full opacity-20 absolute -top-12 -left-12 animate-pulse-glow"></div>
                      <div className="w-72 h-72 bg-gradient-to-br from-teal-500 to-emerald-400 rounded-full opacity-30 absolute -top-6 -left-6 animate-rotate-slow"></div>

                      {/* Main Icon Container */}
                      <div className="w-80 h-80 bg-white rounded-lg shadow-2xl flex items-center justify-center relative animate-pulse-glow hover-lift">
                        <GitBranch className="w-32 h-32 text-emerald-700" />

                        {/* Floating Data Points */}
                        <div className="absolute -top-4 -right-4 w-8 h-8 bg-teal-500 rounded-full opacity-80"></div>
                        <div className="absolute -bottom-4 -left-4 w-6 h-6 bg-emerald-500 rounded-full opacity-80"></div>
                        <div className="absolute top-1/4 -left-8 w-4 h-4 bg-teal-400 rounded-full opacity-80"></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Carousel Indicators */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-3 z-10">
          {[...Array(totalSlides)].map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`transition-all duration-300 ${
                activeSlide === index
                  ? 'w-12 h-3 bg-white'
                  : 'w-3 h-3 bg-white/50 hover:bg-white/75'
              } rounded-full`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </section>

      {/* Problem/Solution Section */}
      <section className="py-20 bg-gray-50 scroll-animate">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div className="scroll-animate">
              <h2 className="text-4xl font-bold text-gray-900 mb-6">The Problem</h2>
              <p className="text-lg text-gray-600 mb-6">
                The legacy file-system paradigm is fundamentally broken, leading to a cybersecurity crisis 
                and unending software complexity.
              </p>
              <ul className="space-y-4">
                <li className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-red-500 rounded-full mt-2 animate-pulse"></div>
                  <span className="text-gray-700">Ransomware attacks targeting exposed file systems</span>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-red-500 rounded-full mt-2 animate-pulse" style={{animationDelay: '0.2s'}}></div>
                  <span className="text-gray-700">Data breaches through fragmented security</span>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-red-500 rounded-full mt-2 animate-pulse" style={{animationDelay: '0.4s'}}></div>
                  <span className="text-gray-700">High maintenance costs from complex architectures</span>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-red-500 rounded-full mt-2 animate-pulse" style={{animationDelay: '0.6s'}}></div>
                  <span className="text-gray-700">Compliance challenges with scattered data</span>
                </li>
              </ul>
            </div>
            <div className="scroll-animate" style={{animationDelay: '0.2s'}}>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">The Solution</h2>
              <p className="text-lg text-gray-600 mb-6">
                AsterionDB introduces a data-layer focused approach that moves critical resources to the database, 
                enhancing security and simplifying architecture.
              </p>
              <ul className="space-y-4">
                <li className="flex items-start space-x-3">
                  <Check className="w-5 h-5 text-green-600 mt-1 animate-pulse" />
                  <span className="text-gray-700">Unified data and logic in Oracle Database</span>
                </li>
                <li className="flex items-start space-x-3">
                  <Check className="w-5 h-5 text-green-600 mt-1 animate-pulse" style={{animationDelay: '0.2s'}} />
                  <span className="text-gray-700">Zero-Trust security architecture</span>
                </li>
                <li className="flex items-start space-x-3">
                  <Check className="w-5 h-5 text-green-600 mt-1 animate-pulse" style={{animationDelay: '0.4s'}} />
                  <span className="text-gray-700">Simplified compliance and governance</span>
                </li>
                <li className="flex items-start space-x-3">
                  <Check className="w-5 h-5 text-green-600 mt-1 animate-pulse" style={{animationDelay: '0.6s'}} />
                  <span className="text-gray-700">Reduced operational complexity and costs</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 bg-white scroll-animate">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 scroll-animate">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">How It Works</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Transform your data architecture with our simple 3-step approach
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center scroll-animate hover-lift" style={{animationDelay: '0.1s'}}>
              <div className="bg-blue-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-6 hover-glow transition-all duration-300 animate-pulse-glow">
                <Database className="w-8 h-8 text-blue-700 animate-float" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">1. Consolidate</h3>
              <p className="text-gray-600">
                Modify existing applications by migrating unstructured data into the Oracle Database.
              </p>
            </div>
            <div className="text-center scroll-animate hover-lift" style={{animationDelay: '0.3s'}}>
              <div className="bg-green-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-6 hover-glow transition-all duration-300 animate-pulse-glow" style={{animationDelay: '1s'}}>
                <Shield className="w-8 h-8 text-green-700 animate-float" style={{animationDelay: '2s'}} />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">2. Secure</h3>
              <p className="text-gray-600">
                Leverage Oracle's inherent security features and AsterionDB's Zero-Trust architecture 
                to protect all assets under granular application control.
              </p>
            </div>
            <div className="text-center scroll-animate hover-lift" style={{animationDelay: '0.5s'}}>
              <div className="bg-purple-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-6 hover-glow transition-all duration-300 animate-pulse-glow" style={{animationDelay: '2s'}}>
                <Zap className="w-8 h-8 text-purple-700 animate-float" style={{animationDelay: '4s'}} />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">3. Integrate</h3>
              <p className="text-gray-600">
                Easily connect to any application with a comprehensive REST API, or build new applications on the platform.
              </p>
            </div>
          </div>
          <div className="text-center mt-12">
            <Link 
              to="/platform"
              className="inline-flex items-center bg-blue-700 text-white px-8 py-4 rounded-lg font-semibold hover:bg-blue-800 transition-all duration-300 hover-lift hover-glow scroll-animate" style={{animationDelay: '0.7s'}}
            >
              Explore the Platform
              <ChevronRight className="w-5 h-5 ml-2 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>

      {/* AsterionDB Trace Product Introduction */}
      <section className="py-20 bg-gradient-to-br from-emerald-50 via-teal-50 to-emerald-50 relative overflow-hidden scroll-animate">
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-20 right-20 w-32 h-32 bg-emerald-200 rounded-full animate-float"></div>
          <div className="absolute bottom-20 left-20 w-24 h-24 bg-teal-200 rounded-full animate-float" style={{animationDelay: '2s'}}></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center mb-12 scroll-animate">
            <div className="inline-flex items-center bg-emerald-100 border border-emerald-300 rounded-full px-4 py-2 mb-4">
              <span className="text-emerald-700 font-semibold text-sm">NEW PRODUCT</span>
            </div>
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Introducing AI Data Trace by AsterionDB</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              The enterprise standard for LLM data provenance and traceability
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="scroll-animate">
              <div className="bg-white rounded-xl shadow-2xl p-8 hover-lift">
                <div className="flex items-center space-x-4 mb-6">
                  <div className="w-14 h-14 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-lg flex items-center justify-center">
                    <GitBranch className="w-7 h-7 text-white" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900">AI Data Trace by AsterionDB</h3>
                    <p className="text-emerald-600 font-medium">AI Data Provenance Platform</p>
                  </div>
                </div>

                <p className="text-gray-700 text-lg mb-6 leading-relaxed">
                  Know the origin of every unstructured data source when training your internal LLMs.
                  Built for Fortune 1000 companies and enterprise AI teams who need auditable,
                  trustworthy generative AI systems.
                </p>

                <div className="space-y-4 mb-8">
                  <div className="flex items-start space-x-3">
                    <Check className="w-6 h-6 text-emerald-600 flex-shrink-0 mt-1" />
                    <div>
                      <span className="font-semibold text-gray-900">API-Driven Traceability:</span>
                      <span className="text-gray-700"> Complete audit trail for all data sources</span>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <Check className="w-6 h-6 text-emerald-600 flex-shrink-0 mt-1" />
                    <div>
                      <span className="font-semibold text-gray-900">Enterprise AI Architecting:</span>
                      <span className="text-gray-700"> Expert guidance for scalable AI solutions</span>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <Check className="w-6 h-6 text-emerald-600 flex-shrink-0 mt-1" />
                    <div>
                      <span className="font-semibold text-gray-900">Streamlined Workflow:</span>
                      <span className="text-gray-700"> Automated data collection and processing</span>
                    </div>
                  </div>
                </div>

                <Link
                  to="/trace"
                  className="inline-flex items-center bg-gradient-to-r from-emerald-600 to-teal-600 text-white px-6 py-3 rounded-lg font-semibold hover:from-emerald-700 hover:to-teal-700 transition-all duration-300 hover-lift hover-glow"
                >
                  Explore AI Data Trace by AsterionDB
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Link>
              </div>
            </div>

            <div className="scroll-animate" style={{animationDelay: '0.2s'}}>
              <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl p-8 text-white shadow-2xl hover-lift">
                <div className="flex items-center space-x-3 mb-6">
                  <Brain className="w-8 h-8 text-emerald-400" />
                  <h3 className="text-2xl font-bold">Built for AI Leaders</h3>
                </div>

                <div className="space-y-6">
                  <div className="border-l-4 border-emerald-500 pl-4">
                    <h4 className="font-bold text-lg mb-2">The Challenge</h4>
                    <p className="text-slate-300">
                      Training proprietary LLMs without precise origin tracking creates vulnerabilities
                      to inaccuracy, bias, and compliance risks.
                    </p>
                  </div>

                  <div className="border-l-4 border-teal-500 pl-4">
                    <h4 className="font-bold text-lg mb-2">The Solution</h4>
                    <p className="text-slate-300">
                      AI Data Trace by AsterionDB provides the necessary APIs to help Generative Data Scientists
                      track lineage across vast, disparate sources.
                    </p>
                  </div>

                  <div className="bg-slate-700/50 rounded-lg p-4 mt-6">
                    <p className="text-sm text-slate-300 mb-3">
                      <strong className="text-white">Trusted by:</strong>
                    </p>
                    <div className="flex flex-wrap gap-2">
                      <span className="bg-emerald-900/50 text-emerald-200 px-3 py-1 rounded-full text-sm">AI Architects</span>
                      <span className="bg-teal-900/50 text-teal-200 px-3 py-1 rounded-full text-sm">Data Scientists</span>
                      <span className="bg-slate-600 text-slate-200 px-3 py-1 rounded-full text-sm">Fortune 1000</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* RAG Security Section - SEO Optimized */}
      <section className="py-20 bg-gradient-to-br from-blue-600 via-teal-600 to-emerald-600 text-white relative overflow-hidden scroll-animate">
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-10 right-10 w-24 h-24 bg-white rounded-full animate-float"></div>
          <div className="absolute bottom-20 left-20 w-32 h-32 bg-white rounded-full animate-float" style={{animationDelay: '2s'}}></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center mb-12 scroll-animate">
            <h2 className="text-4xl font-bold mb-4">Secure Your RAG Pipeline with AI Data Provenance</h2>
            <p className="text-xl text-blue-50 max-w-3xl mx-auto">
              Retrieval-Augmented Generation (RAG) systems need trustworthy data. AI Data Trace by AsterionDB ensures
              every data source in your LLM training pipeline is tracked, auditable, and secure.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <div className="bg-white/10 backdrop-blur rounded-lg p-6 border border-red-300/40 scroll-animate hover-lift">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 bg-red-100/20 rounded-lg flex items-center justify-center">
                  <Target className="w-5 h-5 text-red-100" />
                </div>
                <h3 className="text-xl font-bold text-white">The RAG Challenge</h3>
              </div>
              <p className="text-blue-50">
                Without data provenance tracking, your RAG systems are vulnerable to inaccuracy, bias,
                and compliance risks. Unknown data origins undermine AI trustworthiness.
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur rounded-lg p-6 border border-white/40 scroll-animate hover-lift" style={{animationDelay: '0.1s'}}>
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
                  <Shield className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-xl font-bold text-white">AI Data Trace Solution</h3>
              </div>
              <p className="text-blue-50">
                Complete API-driven data lineage for LLM training. Track every unstructured data source,
                ensure compliance, and build trustworthy generative AI systems.
              </p>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur rounded-lg p-8 border border-white/30 scroll-animate mb-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="flex items-start space-x-3">
                <CheckCircle2 className="w-6 h-6 text-white flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-bold text-white mb-1">Data Origin Tracking</h4>
                  <p className="text-blue-50 text-sm">Know exactly where each training data source originated</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <CheckCircle2 className="w-6 h-6 text-white flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-bold text-white mb-1">Audit-Ready Compliance</h4>
                  <p className="text-blue-50 text-sm">Complete provenance trails for regulatory requirements</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <CheckCircle2 className="w-6 h-6 text-white flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-bold text-white mb-1">Searchable Knowledge Base</h4>
                  <p className="text-blue-50 text-sm">AI-ready infrastructure with advanced tagging</p>
                </div>
              </div>
            </div>
          </div>

          <div className="text-center scroll-animate">
            <Link
              to="/trace"
              className="inline-flex items-center bg-white text-blue-700 px-6 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-all duration-300 hover-lift hover-glow shadow-lg"
            >
              Learn More About RAG Security
              <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
          </div>
        </div>
      </section>

      {/* Product Demo Video Section */}
      <section className="py-20 bg-gradient-to-br from-blue-900 via-blue-800 to-blue-700 text-white relative overflow-hidden animate-gradient">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 right-10 w-24 h-24 bg-blue-400 rounded-full animate-float"></div>
          <div className="absolute bottom-20 left-20 w-32 h-32 bg-blue-300 rounded-full animate-float" style={{animationDelay: '2s'}}></div>
          <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-blue-500 rounded-full animate-float" style={{animationDelay: '4s'}}></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 scroll-animate">
            <h2 className="text-4xl font-bold mb-6">See AsterionDB in Action</h2>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Watch our comprehensive product demonstration to understand how AsterionDB transforms 
              your data architecture and eliminates traditional security vulnerabilities.
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="scroll-animate">
              <a
                href="https://cloud-eval.asteriondb.com/streaming/streamObject?4A9U1JJB1B7AYNAOU9ZGHGA409G68NFH"
                target="_blank"
                rel="noopener noreferrer"
                className="block bg-gray-900 rounded-lg overflow-hidden shadow-2xl aspect-video hover-lift hover-glow transition-all duration-300"
              >
                <div className="w-full h-full bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center">
                  <div className="text-center">
                    <div className="bg-blue-600 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4 cursor-pointer hover:bg-blue-500 transition-all duration-300 animate-pulse-glow hover:scale-110">
                      <svg className="w-8 h-8 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M8 5v14l11-7z"/>
                      </svg>
                    </div>
                    <p className="text-blue-200 font-medium">Using AsterionDB to manage AI/ML Workflows</p>
                    <p className="text-blue-300 text-sm">15 minutes</p>
                  </div>
                </div>
              </a>
            </div>
            
            <div className="scroll-animate" style={{animationDelay: '0.2s'}}>
              <h3 className="text-3xl font-bold mb-6">AI/ML Workflows with AsterionDB</h3>
              <ul className="space-y-4 mb-8">
                <li className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-blue-300 rounded-full mt-2"></div>
                  <span className="text-blue-100">Managing unstructured data for AI/ML pipelines</span>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-blue-300 rounded-full mt-2"></div>
                  <span className="text-blue-100">Secure data preparation and model training workflows</span>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-blue-300 rounded-full mt-2"></div>
                  <span className="text-blue-100">Data provenance and lineage tracking for AI systems</span>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-blue-300 rounded-full mt-2"></div>
                  <span className="text-blue-100">Enterprise-scale AI data management solutions</span>
                </li>
              </ul>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link 
                  to="/videos"
                  className="inline-flex items-center bg-white text-blue-900 px-6 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-all duration-300 hover-lift hover-glow"
                >
                  Watch All Videos
                  <ChevronRight className="w-5 h-5 ml-2" />
                </Link>
                <a href="https://calendly.com/s-guilford/have-a-chat-w-steve" target="_blank"
                  className="border-2 border-blue-200 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-800 transition-all duration-300 hover-lift text-center"
                >
                  Schedule Live Demo
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Industry Verticals Section */}
      <section className="py-20 bg-gray-50 scroll-animate">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 scroll-animate">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Key Industry Verticals</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              AsterionDB serves critical industries with specialized security and compliance requirements
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white rounded-lg shadow-lg p-8 hover:shadow-xl transition-all duration-300 hover-lift scroll-animate" style={{animationDelay: '0.1s'}}>
              <Shield className="w-12 h-12 text-blue-700 mb-4" />
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Government & Defense</h3>
              <p className="text-gray-600 mb-6">
                Secure sensitive and classified information with a zero-trust approach that aligns 
                with federal cybersecurity requirements.
              </p>
              <div className="flex items-center text-blue-700 font-semibold hover:text-blue-800 transition-colors duration-200 cursor-pointer">
                Learn More <ChevronRight className="w-4 h-4 ml-1 transition-transform duration-200 hover:translate-x-1" />
              </div>
            </div>
            <div className="bg-white rounded-lg shadow-lg p-8 hover:shadow-xl transition-all duration-300 hover-lift scroll-animate" style={{animationDelay: '0.2s'}}>
              <Building2 className="w-12 h-12 text-green-700 mb-4" />
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Banking & Finance</h3>
              <p className="text-gray-600 mb-6">
                Protect financial data, secure transactions, and meet regulatory compliance 
                while reducing IT complexity.
              </p>
              <div className="flex items-center text-green-700 font-semibold hover:text-green-800 transition-colors duration-200 cursor-pointer">
                Learn More <ChevronRight className="w-4 h-4 ml-1 transition-transform duration-200 hover:translate-x-1" />
              </div>
            </div>
            <div className="bg-white rounded-lg shadow-lg p-8 hover:shadow-xl transition-all duration-300 hover-lift scroll-animate" style={{animationDelay: '0.3s'}}>
              <Heart className="w-12 h-12 text-red-700 mb-4" />
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Healthcare</h3>
              <p className="text-gray-600 mb-6">
                Safeguard patient information and streamline access to critical medical data 
                while ensuring HIPAA compliance.
              </p>
              <div className="flex items-center text-red-700 font-semibold hover:text-red-800 transition-colors duration-200 cursor-pointer">
                Learn More <ChevronRight className="w-4 h-4 ml-1 transition-transform duration-200 hover:translate-x-1" />
              </div>
            </div>
            <div className="bg-white rounded-lg shadow-lg p-8 hover:shadow-xl transition-all duration-300 hover-lift scroll-animate" style={{animationDelay: '0.4s'}}>
              <Scale className="w-12 h-12 text-purple-700 mb-4" />
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Courts & Law</h3>
              <p className="text-gray-600 mb-6">
                Meet rich tagging, search, and indexing requirements that the legacy 
                file system cannot answer.
              </p>
              <div className="flex items-center text-purple-700 font-semibold hover:text-purple-800 transition-colors duration-200 cursor-pointer">
                Learn More <ChevronRight className="w-4 h-4 ml-1 transition-transform duration-200 hover:translate-x-1" />
              </div>
            </div>
          </div>
          <div className="text-center mt-12 scroll-animate" style={{animationDelay: '0.5s'}}>
            <Link 
              to="/solutions"
              className="inline-flex items-center bg-gray-900 text-white px-8 py-4 rounded-lg font-semibold hover:bg-gray-800 transition-all duration-300 hover-lift hover-glow"
            >
              See Industry Use Cases
              <ChevronRight className="w-5 h-5 ml-2 transition-transform duration-200 hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>

      {/* Post-Quantum Security */}
      <section className="py-20 bg-gradient-to-br from-slate-900 via-gray-900 to-slate-800 text-white relative overflow-hidden scroll-animate">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-32 h-32 bg-blue-400 rounded-full animate-float"></div>
          <div className="absolute bottom-10 right-20 w-24 h-24 bg-blue-300 rounded-full animate-float" style={{animationDelay: '3s'}}></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
            <div className="scroll-animate">
              <p className="text-sm font-semibold tracking-widest uppercase text-blue-400 mb-4">
                Post-Quantum Security
              </p>
              <h2 className="text-4xl font-bold mb-6">
                Quantum-Resilient by Architecture, Not by Algorithm
              </h2>
              <p className="text-lg text-gray-300 mb-6 leading-relaxed">
                Adversaries are harvesting encrypted data today to decrypt it once quantum computers arrive.
                AsterionDB's architecture renders this strategy futile — decrypting our tablespace files returns
                the attacker to exactly the problem they started with.
              </p>
              <Link
                to="/security#post-quantum"
                className="inline-flex items-center bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-all duration-300 hover-lift hover-glow"
              >
                Read the Full Analysis
                <ChevronRight className="w-5 h-5 ml-2" />
              </Link>
            </div>
            <div className="scroll-animate" style={{animationDelay: '0.2s'}}>
              <div className="bg-white/5 backdrop-blur border border-white/10 rounded-xl p-8">
                <h3 className="text-xl font-bold mb-6 text-blue-300">The HNDL Attack Fails Because:</h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center text-sm font-bold flex-shrink-0">1</div>
                    <p className="text-gray-300 text-sm">Tablespace files are OS-locked and impossible to exfiltrate covertly</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center text-sm font-bold flex-shrink-0">2</div>
                    <p className="text-gray-300 text-sm">Decryption yields only raw Oracle page format — no usable files</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center text-sm font-bold flex-shrink-0">3</div>
                    <p className="text-gray-300 text-sm">Running the database reinstates the full AsterionDB security enclave</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center text-sm font-bold flex-shrink-0">4</div>
                    <p className="text-gray-300 text-sm">The attacker still needs DBA credentials — a problem unrelated to quantum</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Founder Quote */}
          <div className="max-w-3xl mx-auto scroll-animate" style={{animationDelay: '0.3s'}}>
            <div className="bg-white/5 backdrop-blur border border-white/10 rounded-2xl p-8 md:p-10 relative">
              <span
                className="absolute top-4 left-6 text-6xl md:text-7xl font-serif text-blue-400/30 leading-none select-none pointer-events-none"
                aria-hidden="true"
              >
                &ldquo;
              </span>
              <blockquote className="relative z-10 mb-6">
                <p className="text-lg md:text-xl text-gray-200 leading-relaxed font-light">
                  A threat actor trying to steal top-secret images doesn't know where they live inside sixteen
                  125-gigabyte tablespace files. The database knows — and to get the data out, you have to run
                  the database, which puts you right back inside our security enclave. You'd be better off
                  cracking the DBA password than using a quantum computer to decrypt the files.
                </p>
              </blockquote>
              <div className="relative z-10 flex items-center gap-4 pt-6 border-t border-white/10">
                <img
                  src="/image.png"
                  alt="Steve Guilford"
                  className="w-14 h-14 rounded-full object-cover border-2 border-blue-400/40"
                />
                <div>
                  <p className="font-bold text-white">Steve Guilford</p>
                  <p className="text-sm text-gray-400 italic">President & Founder, AsterionDB</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Blog Section */}
      <section className="py-20 bg-white scroll-animate">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 scroll-animate">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Latest from AsterionDB</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Stay updated with the latest insights, industry trends, and product updates from our team
            </p>
          </div>

          {latestBlogs.length > 0 ? (
            <>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
                {latestBlogs.map((post, index) => (
                  <article
                    key={post.id}
                    className="bg-white rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 hover-lift scroll-animate"
                    style={{animationDelay: `${index * 0.1}s`}}
                  >
                    <div className="h-48 rounded-t-lg overflow-hidden">
                      <img
                        src={`/images/blog/AsterionDB_background${(index % 3) + 1}.png`}
                        alt={post.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="p-6">
                      <div className="flex items-center text-sm text-gray-500 mb-2">
                        <span>{new Date(post.publishedDate).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
                        <span className="mx-2">•</span>
                        <span>{post.category}</span>
                      </div>
                      <h3 className="text-xl font-bold text-gray-900 mb-2 hover:text-blue-700 transition-colors cursor-pointer">
                        <Link to={`/blog/${post.slug}`}>{post.title}</Link>
                      </h3>
                      <p className="text-gray-600 mb-4 line-clamp-3">
                        {post.excerpt}
                      </p>
                      <Link to={`/blog/${post.slug}`} className="text-blue-700 font-medium hover:text-blue-800 transition-colors flex items-center">
                        Read More <ChevronRight className="w-4 h-4 ml-1" />
                      </Link>
                    </div>
                  </article>
                ))}
              </div>

              <div className="text-center scroll-animate" style={{animationDelay: '0.3s'}}>
                <Link
                  to="/blog"
                  className="inline-flex items-center bg-gray-900 text-white px-8 py-4 rounded-lg font-semibold hover:bg-gray-800 transition-all duration-300 hover-lift hover-glow"
                >
                  View All Articles
                  <ChevronRight className="w-5 h-5 ml-2 transition-transform duration-200 hover:translate-x-1" />
                </Link>
              </div>
            </>
          ) : (
            <div className="text-center py-12">
              <FileText className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600">No blog posts available yet.</p>
            </div>
          )}
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-gray-50 scroll-animate">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 scroll-animate">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h2>
            <p className="text-xl text-gray-600">
              Get quick answers to common questions about AsterionDB
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white rounded-lg p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover-lift scroll-animate">
              <h3 className="text-lg font-bold text-gray-900 mb-3">Is storing files in a database really secure?</h3>
              <p className="text-gray-600">
                Yes! The database is actually more secure than file systems. AsterionDB eliminates the file system vulnerabilities that hackers exploit, providing granular security and eliminating traditional attack vectors.
              </p>
            </div>

            <div className="bg-white rounded-lg p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover-lift scroll-animate" style={{animationDelay: '0.1s'}}>
              <h3 className="text-lg font-bold text-gray-900 mb-3">How does AsterionDB handle large files?</h3>
              <p className="text-gray-600">
                We use Oracle SecureFiles technology for optimal BLOB performance. Modern database storage is specifically designed for large objects and often outperforms traditional file systems.
              </p>
            </div>

            <div className="bg-white rounded-lg p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover-lift scroll-animate" style={{animationDelay: '0.2s'}}>
              <h3 className="text-lg font-bold text-gray-900 mb-3">Can I integrate with existing applications?</h3>
              <p className="text-gray-600">
                Absolutely! AsterionDB provides a comprehensive REST API that allows seamless integration with applications built on any platform while gaining our security benefits.
              </p>
            </div>

            <div className="bg-white rounded-lg p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover-lift scroll-animate" style={{animationDelay: '0.3s'}}>
              <h3 className="text-lg font-bold text-gray-900 mb-3">What about compliance requirements?</h3>
              <p className="text-gray-600">
                AsterionDB simplifies compliance by centralizing all data and logic. This makes it easier to implement and demonstrate compliance with HIPAA, PCI DSS, SOX, and other regulations.
              </p>
            </div>
          </div>

          <div className="text-center mt-12 scroll-animate" style={{animationDelay: '0.4s'}}>
            <Link
              to="/resources"
              className="inline-flex items-center text-blue-700 font-semibold hover:text-blue-800 transition-colors duration-200"
            >
              View All FAQs
              <ChevronRight className="w-5 h-5 ml-2 transition-transform duration-200 hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>

      {/* Latest News Section */}
      <section className="py-20 bg-white scroll-animate">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 scroll-animate">
            <div className="flex items-center justify-center mb-4">
              <Newspaper className="w-8 h-8 text-blue-700 mr-3" />
              <h2 className="text-4xl font-bold text-gray-900">Latest News & Updates</h2>
            </div>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Stay informed with the latest developments in AI, database security, and data governance
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-4 gap-8">
            <div className="lg:col-span-1 xl:col-span-2">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Industry Articles</h3>
              {latestNews.length > 0 ? (
                <div className="space-y-6">
                  {latestNews.map((article, index) => (
                    <div
                      key={article.id}
                      className="bg-gray-50 rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 hover-lift scroll-animate"
                      style={{animationDelay: `${index * 0.1}s`}}
                    >
                      <div className="md:flex">
                        {article.image_url && (
                          <div className="md:w-48 md:flex-shrink-0">
                            <img
                              src={article.image_url}
                              alt={article.title}
                              className="h-48 w-full md:h-full object-cover"
                            />
                          </div>
                        )}
                        <div className="p-6 flex-1">
                          <div className="flex flex-wrap gap-2 mb-3">
                            {article.keywords.slice(0, 2).map(keyword => (
                              <span
                                key={keyword}
                                className="inline-block px-2 py-1 text-xs font-medium bg-blue-100 text-blue-700 rounded"
                              >
                                {keyword}
                              </span>
                            ))}
                          </div>

                          <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2">
                            {article.title}
                          </h3>

                          <p className="text-gray-600 mb-4 line-clamp-2">
                            {article.excerpt}
                          </p>

                          <div className="flex items-center justify-between">
                            <div className="flex items-center text-sm text-gray-500">
                              <Calendar className="w-4 h-4 mr-1" />
                              {new Date(article.published_date).toLocaleDateString('en-US', {
                                year: 'numeric',
                                month: 'short',
                                day: 'numeric'
                              })}
                            </div>

                            {article.external_url && (
                              <a
                                href={article.external_url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center text-blue-700 hover:text-blue-800 font-semibold text-sm"
                              >
                                Read More
                                <ExternalLink className="w-4 h-4 ml-1" />
                              </a>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12 bg-gray-50 rounded-lg">
                  <Newspaper className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600">No news articles available yet.</p>
                </div>
              )}

              <div className="text-center mt-8">
                <Link
                  to="/news"
                  className="inline-flex items-center text-blue-700 hover:text-blue-800 font-semibold"
                >
                  View All News Articles
                  <ChevronRight className="w-5 h-5 ml-1" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-1 xl:col-span-1">
              <div className="flex items-center gap-2 mb-6">
                <Twitter className="w-6 h-6 text-blue-700" />
                <h3 className="text-2xl font-bold text-gray-900">Latest on X</h3>
              </div>
              <div className="bg-gray-50 rounded-lg shadow-lg p-4">
                <TwitterFeed username="dbAsterion" limit={3} />
              </div>
              <div className="text-center mt-4">
                <a
                  href="https://x.com/dbAsterion"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-blue-700 hover:text-blue-800 font-semibold text-sm"
                >
                  Follow us on X
                  <ExternalLink className="w-4 h-4 ml-1" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-1 xl:col-span-1">
              <div className="flex items-center gap-2 mb-6">
                <Linkedin className="w-6 h-6 text-blue-700" />
                <h3 className="text-2xl font-bold text-gray-900">Latest on LinkedIn</h3>
              </div>
              <div className="bg-gray-50 rounded-lg shadow-lg p-4">
                <LinkedInFeed companyName="AsterionDB Inc." limit={4} />
              </div>
              <div className="text-center mt-4">
                <a
                  href="https://www.linkedin.com/company/asterion-db"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-blue-700 hover:text-blue-800 font-semibold text-sm"
                >
                  Follow us on LinkedIn
                  <ExternalLink className="w-4 h-4 ml-1" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;