import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { GitBranch, Target, Shield, Layers, CheckCircle2, ArrowRight, TrendingUp, Users, Building2, Brain, ChevronDown } from 'lucide-react';

const TracePage: React.FC = () => {
  const [openFAQ, setOpenFAQ] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenFAQ(openFAQ === index ? null : index);
  };

  const faqs = [
    {
      role: 'Generative Data Scientists',
      color: 'emerald',
      question: 'How does AI Data Trace by AsterionDB help me track data lineage during LLM training?',
      answer: 'AI Data Trace by AsterionDB provides comprehensive API-driven traceability that automatically logs and tracks every data source used in your training pipelines. You get real-time visibility into data provenance, making it easy to audit which sources contributed to specific model behaviors and outputs.'
    },
    {
      role: 'Generative Data Scientists',
      color: 'emerald',
      question: 'Can I integrate Trace with my existing ML workflows and tools?',
      answer: 'Yes. AI Data Trace by AsterionDB is designed with API-first architecture that seamlessly integrates with popular ML frameworks, data pipelines, and orchestration tools. Our SDKs support Python, R, and other common data science languages, allowing you to add traceability without disrupting your existing workflows.'
    },
    {
      role: 'AI Lead Architects',
      color: 'blue',
      question: 'How does Trace scale across multiple AI projects and teams?',
      answer: 'Trace is built for enterprise scale with multi-tenant architecture, role-based access controls, and centralized governance. You can manage data lineage across hundreds of projects, teams, and models from a single platform, with consistent policies and audit trails organization-wide.'
    },
    {
      role: 'AI Lead Architects',
      color: 'blue',
      question: 'What architectural guidance does AsterionDB provide for implementing AI Data Trace?',
      answer: 'Our expert AI architects provide comprehensive guidance on implementing AI Data Trace within your enterprise AI infrastructure. This includes best practices for data pipeline design, integration patterns, governance frameworks, and scalability planning tailored to your specific use cases and technology stack.'
    },
    {
      role: 'CTOs & VPs',
      color: 'teal',
      question: 'How does AI Data Trace help with AI compliance and regulatory requirements?',
      answer: 'AI Data Trace provides complete audit trails showing exactly what data was used to train each model, when it was accessed, and by whom. This documentation is crucial for regulatory compliance (GDPR, CCPA, industry-specific regulations) and enables you to quickly respond to audits or data provenance inquiries.'
    },
    {
      role: 'CTOs & VPs',
      color: 'teal',
      question: 'What ROI can we expect from implementing AI Data Trace by AsterionDB?',
      answer: 'Organizations typically see ROI through: reduced time spent on manual data tracking (60-80% reduction), faster audit responses (90% faster), improved model reliability through better data quality visibility, and reduced risk of regulatory penalties. Most enterprises achieve positive ROI within 6-9 months.'
    },
    {
      role: 'Directors',
      color: 'slate',
      question: 'How long does it take to implement AI Data Trace in our organization?',
      answer: 'Initial implementation typically takes 2-4 weeks for a pilot project, with full enterprise rollout in 2-3 months depending on complexity. Our team provides hands-on support including architecture review, integration assistance, and team training to ensure smooth adoption.'
    },
    {
      role: 'Directors',
      color: 'slate',
      question: 'What level of technical expertise is needed to manage AI Data Trace?',
      answer: 'While initial setup benefits from AI/data engineering expertise, day-to-day management is designed to be straightforward with an intuitive UI and comprehensive documentation. We provide training for your teams and ongoing support. Most organizations find that data engineers and ML engineers can manage AI Data Trace effectively after initial onboarding.'
    }
  ];

  const getRoleColor = (color: string) => {
    const colors: { [key: string]: { bg: string; border: string; text: string; icon: string } } = {
      emerald: { bg: 'bg-emerald-50', border: 'border-emerald-200', text: 'text-emerald-700', icon: 'bg-emerald-100' },
      blue: { bg: 'bg-blue-50', border: 'border-blue-200', text: 'text-blue-700', icon: 'bg-blue-100' },
      teal: { bg: 'bg-teal-50', border: 'border-teal-200', text: 'text-teal-700', icon: 'bg-teal-100' },
      slate: { bg: 'bg-slate-50', border: 'border-slate-200', text: 'text-slate-700', icon: 'bg-slate-100' }
    };
    return colors[color] || colors.emerald;
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-700 text-white relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-32 h-32 bg-emerald-600 rounded-full opacity-10 animate-float"></div>
          <div className="absolute top-40 right-20 w-24 h-24 bg-emerald-500 rounded-full opacity-20 animate-float" style={{animationDelay: '2s'}}></div>
          <div className="absolute bottom-20 left-1/4 w-16 h-16 bg-emerald-400 rounded-full opacity-15 animate-float" style={{animationDelay: '4s'}}></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="max-w-4xl scroll-animate">
            <div className="inline-flex items-center bg-emerald-900/30 border border-emerald-500/30 rounded-full px-4 py-2 mb-6">
              <span className="text-emerald-300 font-medium">Introducing AI Data Trace by AsterionDB</span>
            </div>
            <h1 className="text-5xl lg:text-6xl font-bold leading-tight mb-6">
              Achieve True Trust in Generative AI.
              <span className="block text-emerald-300 mt-2">Know the Origin of Every Unstructured Data Source.</span>
            </h1>
            <p className="text-xl text-slate-200 mb-10 leading-relaxed max-w-3xl">
              AsterionDB Trace delivers the API-driven provenance solutions necessary for <strong>enterprise-level growth</strong> and auditable LLM training across your organization.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="mailto:sales@asteriondb.com?subject=AI Data Trace - Secure LLM Data Foundation&body=I am interested in securing my LLM data foundation with AI Data Trace by AsterionDB.%0D%0A%0D%0AName: %0D%0AOrganization: %0D%0AEmail: %0D%0ATel Number: "
                className="bg-emerald-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-emerald-500 transition-all duration-300 shadow-lg hover-lift hover-glow inline-flex items-center justify-center"
              >
                Secure Your LLM Data Foundation
                <ArrowRight className="w-5 h-5 ml-2" />
              </a>
              <a
                href="https://calendly.com/s-guilford/have-a-chat-w-steve" target="_blank"
                className="border-2 border-slate-300 text-white px-8 py-4 rounded-lg font-semibold hover:bg-slate-800 transition-all duration-300 hover-lift text-center"
              >
                Schedule an Architectural Review
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Problem Statement Section */}
      <section className="py-20 bg-white scroll-animate">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 scroll-animate">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">The Lineage Gap: Why Unstructured Data is Risking Your AI Investment</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Without precise origin tracking, your LLMs are vulnerable to inaccuracy, bias, and compliance risks
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <div className="bg-gradient-to-br from-red-50 to-red-100 rounded-lg p-8 scroll-animate hover-lift">
              <div className="w-12 h-12 bg-red-200 rounded-lg flex items-center justify-center mb-4">
                <Target className="w-6 h-6 text-red-700" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Unreliable Training Data</h3>
              <p className="text-gray-700">
                Training proprietary internal LLMs requires <strong>reliable, traceable data</strong>. Without it, model accuracy and trustworthiness are compromised.
              </p>
            </div>

            <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-lg p-8 scroll-animate hover-lift" style={{animationDelay: '0.1s'}}>
              <div className="w-12 h-12 bg-orange-200 rounded-lg flex items-center justify-center mb-4">
                <Shield className="w-6 h-6 text-orange-700" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Compliance Vulnerabilities</h3>
              <p className="text-gray-700">
                Without precise origin tracking (provenance), models are vulnerable to <strong>inaccuracy, bias, and compliance risks</strong> that threaten your business.
              </p>
            </div>

            <div className="bg-gradient-to-br from-yellow-50 to-yellow-100 rounded-lg p-8 scroll-animate hover-lift" style={{animationDelay: '0.2s'}}>
              <div className="w-12 h-12 bg-yellow-200 rounded-lg flex items-center justify-center mb-4">
                <Layers className="w-6 h-6 text-yellow-700" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Data Lineage Complexity</h3>
              <p className="text-gray-700">
                Generative Data Scientists face the complex challenge of <strong>managing data lineage across vast, disparate sources</strong> without proper tooling.
              </p>
            </div>
          </div>

          <div className="bg-slate-100 rounded-lg p-8 scroll-animate">
            <div className="flex items-start space-x-4">
              <div className="w-12 h-12 bg-slate-300 rounded-lg flex items-center justify-center flex-shrink-0">
                <GitBranch className="w-6 h-6 text-slate-700" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">Chaotic, Untracked Data Flows</h3>
                <p className="text-gray-700">
                  Today's LLM training pipelines ingest data from countless sources without maintaining clear lineage.
                  This creates a black box that makes it impossible to validate model outputs, troubleshoot errors,
                  or demonstrate compliance to auditors and stakeholders.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Value Proposition Section */}
      <section className="py-20 bg-gradient-to-br from-emerald-50 to-teal-50 scroll-animate">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="scroll-animate">
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                AI Data Trace by AsterionDB: Architectural Excellence Meets Data Accountability
              </h2>
              <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                AsterionDB is the go-to tool, built with a <strong>deep understanding of Large Language Models</strong> and
                effective use of AI/ML technologies for product development.
              </p>
              <p className="text-lg text-gray-700 mb-8 leading-relaxed">
                We provide the necessary APIs to help Generative Data Scientists <strong>know where each unstructured
                data source originated from</strong> when training their internal LLMs.
              </p>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <CheckCircle2 className="w-6 h-6 text-emerald-600 flex-shrink-0 mt-1" />
                  <span className="text-gray-700">Complete data provenance tracking for every training input</span>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle2 className="w-6 h-6 text-emerald-600 flex-shrink-0 mt-1" />
                  <span className="text-gray-700">API-first architecture designed for AI/ML workflows</span>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle2 className="w-6 h-6 text-emerald-600 flex-shrink-0 mt-1" />
                  <span className="text-gray-700">Enterprise-grade security and compliance built-in</span>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle2 className="w-6 h-6 text-emerald-600 flex-shrink-0 mt-1" />
                  <span className="text-gray-700">Scalable infrastructure that grows with your AI initiatives</span>
                </div>
              </div>
            </div>

            <div className="hidden lg:flex items-center justify-center scroll-animate" style={{animationDelay: '0.2s'}}>
              <div className="relative">
                <div className="w-96 h-96 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-lg opacity-20 absolute -top-6 -left-6 animate-pulse-glow"></div>
                <div className="w-96 h-96 bg-white rounded-lg shadow-2xl p-8 relative hover-lift">
                  <div className="space-y-6">
                    <div className="flex items-center space-x-3 bg-emerald-50 rounded-lg p-4">
                      <GitBranch className="w-8 h-8 text-emerald-600" />
                      <div className="flex-1">
                        <div className="h-3 bg-emerald-200 rounded w-3/4 mb-2"></div>
                        <div className="h-2 bg-emerald-100 rounded w-1/2"></div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3 bg-teal-50 rounded-lg p-4">
                      <Brain className="w-8 h-8 text-teal-600" />
                      <div className="flex-1">
                        <div className="h-3 bg-teal-200 rounded w-2/3 mb-2"></div>
                        <div className="h-2 bg-teal-100 rounded w-1/3"></div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3 bg-slate-50 rounded-lg p-4">
                      <Shield className="w-8 h-8 text-slate-600" />
                      <div className="flex-1">
                        <div className="h-3 bg-slate-200 rounded w-4/5 mb-2"></div>
                        <div className="h-2 bg-slate-100 rounded w-2/5"></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* RAG Showcase Section */}
      <section className="py-20 bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800 text-white scroll-animate">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 scroll-animate">
            <h2 className="text-4xl font-bold mb-4">AI Data Trace: Securing Retrieval-Augmented Generation (RAG)</h2>
            <p className="text-xl text-slate-200 max-w-3xl mx-auto">
              Your LLMs rely on Retrieval-Augmented Generation (RAG) to provide accurate, contextual answers.
              If the underlying data is untracked, your entire AI investment is at risk.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start mb-12">
            <div className="bg-slate-800/50 backdrop-blur rounded-lg p-8 border border-red-500/30 scroll-animate">
              <div className="w-12 h-12 bg-red-900/50 rounded-lg flex items-center justify-center mb-6">
                <Target className="w-6 h-6 text-red-400" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-red-300">Challenge</h3>
              <p className="text-slate-200 leading-relaxed">
                Training proprietary internal LLMs requires reliable, traceable data. Without precise origin
                tracking (provenance), your RAG context is vulnerable to inaccuracy, bias, and critical compliance risks.
              </p>
            </div>

            <div className="bg-slate-800/50 backdrop-blur rounded-lg p-8 border border-emerald-500/30 scroll-animate" style={{animationDelay: '0.1s'}}>
              <div className="w-12 h-12 bg-emerald-900/50 rounded-lg flex items-center justify-center mb-6">
                <Shield className="w-6 h-6 text-emerald-400" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-emerald-300">Solution: AI Data Trace</h3>
              <p className="text-slate-200 leading-relaxed mb-4">
                AI Data Trace closes the critical "Lineage Gap" by providing the API-driven provenance
                solutions necessary for auditable LLM training.
              </p>
            </div>
          </div>

          <div className="bg-gradient-to-br from-emerald-900/30 to-teal-900/30 backdrop-blur rounded-lg p-8 border border-emerald-500/30 scroll-animate">
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 bg-emerald-500/20 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                  <CheckCircle2 className="w-6 h-6 text-emerald-400" />
                </div>
                <div>
                  <h4 className="text-xl font-bold mb-2 text-emerald-300">Know the Origin</h4>
                  <p className="text-slate-200 leading-relaxed">
                    We empower Generative Data Scientists to know where each unstructured data source originated from.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 bg-teal-500/20 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                  <CheckCircle2 className="w-6 h-6 text-teal-400" />
                </div>
                <div>
                  <h4 className="text-xl font-bold mb-2 text-teal-300">Ensure Trust</h4>
                  <p className="text-slate-200 leading-relaxed">
                    We deliver complete data provenance tracking for every training input, guaranteeing the context
                    retrieved for your RAG model is trustworthy and secure.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 bg-blue-500/20 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                  <CheckCircle2 className="w-6 h-6 text-blue-400" />
                </div>
                <div>
                  <h4 className="text-xl font-bold mb-2 text-blue-300">Build the Knowledge Base</h4>
                  <p className="text-slate-200 leading-relaxed">
                    Our platform provides the AI-Ready Multi-Modal Data Infrastructure and keyword/tagging mechanisms
                    required to create a robust and searchable knowledge base for high-accuracy retrieval.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="text-center mt-12 scroll-animate">
            <p className="text-2xl font-bold text-emerald-300 mb-6">Achieve True Trust in Generative AI: Secure your RAG pipeline today.</p>
            <a
              href="mailto:sales@asteriondb.com?subject=AI Data Trace - Secure RAG Pipeline&body=I am interested in securing my RAG pipeline with AI Data Trace by AsterionDB.%0D%0A%0D%0AName: %0D%0AOrganization: %0D%0AEmail: %0D%0ATel Number: "
              className="bg-emerald-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-emerald-500 transition-all duration-300 shadow-lg hover-lift hover-glow inline-flex items-center justify-center"
            >
              Secure Your RAG Pipeline
              <ArrowRight className="w-5 h-5 ml-2" />
            </a>
          </div>
        </div>
      </section>

      {/* Core Features Section */}
      <section className="py-20 bg-white scroll-animate">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 scroll-animate">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Features Designed for the AI Architect</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Built by AI architects for AI architects. Every feature is designed to solve real-world LLM challenges.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white border-2 border-emerald-200 rounded-lg p-8 hover:border-emerald-400 transition-all duration-300 hover-lift scroll-animate">
              <div className="w-14 h-14 bg-emerald-100 rounded-lg flex items-center justify-center mb-6">
                <GitBranch className="w-7 h-7 text-emerald-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">API-Driven Traceability</h3>
              <p className="text-gray-700 mb-4 leading-relaxed">
                Provides the foundational insight necessary to deliver client success in achieving their business
                objectives by centralizing and documenting the lineage of every data input.
              </p>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-start space-x-2">
                  <span className="text-emerald-600 mt-1">•</span>
                  <span>Complete audit trail for all data sources</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-emerald-600 mt-1">•</span>
                  <span>Real-time lineage tracking via REST API</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-emerald-600 mt-1">•</span>
                  <span>Automated metadata capture and indexing</span>
                </li>
              </ul>
            </div>

            <div className="bg-white border-2 border-blue-200 rounded-lg p-8 hover:border-blue-400 transition-all duration-300 hover-lift scroll-animate" style={{animationDelay: '0.1s'}}>
              <div className="w-14 h-14 bg-blue-100 rounded-lg flex items-center justify-center mb-6">
                <Building2 className="w-7 h-7 text-blue-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Enterprise AI Architecting</h3>
              <p className="text-gray-700 mb-4 leading-relaxed">
                Leverage an <strong>AI Architect's perspective</strong> to identify key architectural considerations
                for building truly <strong>scalable and robust AI solutions</strong>. We provide expert technical
                guidance and AI solution architecting.
              </p>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-start space-x-2">
                  <span className="text-blue-600 mt-1">•</span>
                  <span>Architecture review and recommendations</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-blue-600 mt-1">•</span>
                  <span>Scalability planning for enterprise AI</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-blue-600 mt-1">•</span>
                  <span>Best practices for LLM deployment</span>
                </li>
              </ul>
            </div>

            <div className="bg-white border-2 border-teal-200 rounded-lg p-8 hover:border-teal-400 transition-all duration-300 hover-lift scroll-animate" style={{animationDelay: '0.2s'}}>
              <div className="w-14 h-14 bg-teal-100 rounded-lg flex items-center justify-center mb-6">
                <TrendingUp className="w-7 h-7 text-teal-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Streamlined Data Workflow</h3>
              <p className="text-gray-700 mb-4 leading-relaxed">
                Efficiently addresses core data challenges by <strong>streamlining the data workflow</strong>—including
                collection, processing, and storage—to support the development and deployment of high-accuracy AI/ML models.
              </p>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-start space-x-2">
                  <span className="text-teal-600 mt-1">•</span>
                  <span>Automated data ingestion pipelines</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-teal-600 mt-1">•</span>
                  <span>Quality validation and enrichment</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-teal-600 mt-1">•</span>
                  <span>Optimized storage for ML workloads</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Strategic Benefits Section */}
      <section className="py-20 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-700 text-white scroll-animate">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 scroll-animate">
            <h2 className="text-4xl font-bold mb-4">Position Your Enterprise as an AI Thought Leader</h2>
            <p className="text-xl text-slate-300 max-w-3xl mx-auto">
              Transform your organization from AI adopter to AI innovator
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="bg-slate-800/50 backdrop-blur rounded-lg p-8 border border-slate-700 hover:border-emerald-500 transition-all duration-300 hover-lift scroll-animate">
              <div className="w-12 h-12 bg-emerald-900/50 rounded-lg flex items-center justify-center mb-6">
                <Brain className="w-6 h-6 text-emerald-400" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Focus on Strategic AI Development</h3>
              <p className="text-slate-300 leading-relaxed">
                Move beyond data chaos and focus on the <strong>strategic development of AI-driven solutions</strong> for
                specific business challenges, such as knowledge management, customer churn, and building advanced AI agents.
              </p>
            </div>

            <div className="bg-slate-800/50 backdrop-blur rounded-lg p-8 border border-slate-700 hover:border-emerald-500 transition-all duration-300 hover-lift scroll-animate" style={{animationDelay: '0.1s'}}>
              <div className="w-12 h-12 bg-emerald-900/50 rounded-lg flex items-center justify-center mb-6">
                <TrendingUp className="w-6 h-6 text-emerald-400" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Expand Growth Potential</h3>
              <p className="text-slate-300 leading-relaxed">
                By implementing AI Data Trace by AsterionDB, you are strategically <strong>leveraging ecosystems to expand growth
                potential</strong> and deliver solutions across diverse industry verticals.
              </p>
            </div>

            <div className="bg-slate-800/50 backdrop-blur rounded-lg p-8 border border-slate-700 hover:border-emerald-500 transition-all duration-300 hover-lift scroll-animate" style={{animationDelay: '0.2s'}}>
              <div className="w-12 h-12 bg-emerald-900/50 rounded-lg flex items-center justify-center mb-6">
                <Users className="w-6 h-6 text-emerald-400" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Empower Your Teams</h3>
              <p className="text-slate-300 leading-relaxed">
                Empower your teams with the <strong>cutting-edge AI architecture</strong> required for predictable,
                repeatable success across your organization's AI initiatives.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Target Audience Section */}
      <section className="py-20 bg-white scroll-animate">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 scroll-animate">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Built for Enterprise AI Leaders</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Trusted by Fortune 1000 companies and AI teams driving transformational change
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-gradient-to-br from-emerald-50 to-emerald-100 rounded-lg p-6 text-center hover-lift scroll-animate">
              <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-md">
                <Users className="w-8 h-8 text-emerald-600" />
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Generative Data Scientists</h3>
              <p className="text-sm text-gray-700">Building and training custom LLMs</p>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-6 text-center hover-lift scroll-animate" style={{animationDelay: '0.1s'}}>
              <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-md">
                <Building2 className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="font-bold text-gray-900 mb-2">AI Lead Architects</h3>
              <p className="text-sm text-gray-700">Designing enterprise AI systems</p>
            </div>

            <div className="bg-gradient-to-br from-teal-50 to-teal-100 rounded-lg p-6 text-center hover-lift scroll-animate" style={{animationDelay: '0.2s'}}>
              <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-md">
                <Brain className="w-8 h-8 text-teal-600" />
              </div>
              <h3 className="font-bold text-gray-900 mb-2">CTOs & VPs</h3>
              <p className="text-sm text-gray-700">Driving AI strategy and innovation</p>
            </div>

            <div className="bg-gradient-to-br from-slate-50 to-slate-100 rounded-lg p-6 text-center hover-lift scroll-animate" style={{animationDelay: '0.3s'}}>
              <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-md">
                <Shield className="w-8 h-8 text-slate-600" />
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Directors</h3>
              <p className="text-sm text-gray-700">Overseeing AI implementation</p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-gray-100 scroll-animate">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 scroll-animate">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Answers tailored to different roles in your organization
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => {
              const colorScheme = getRoleColor(faq.color);
              const isOpen = openFAQ === index;

              return (
                <div
                  key={index}
                  className={`bg-white rounded-lg border-2 ${colorScheme.border} overflow-hidden transition-all duration-300 hover-lift scroll-animate`}
                  style={{animationDelay: `${index * 0.05}s`}}
                >
                  <button
                    onClick={() => toggleFAQ(index)}
                    className="w-full px-6 py-5 flex items-start justify-between text-left hover:bg-gray-50 transition-colors duration-200"
                  >
                    <div className="flex-1 pr-4">
                      <div className={`inline-flex items-center ${colorScheme.icon} ${colorScheme.text} px-3 py-1 rounded-full text-xs font-semibold mb-2`}>
                        {faq.role}
                      </div>
                      <h3 className="text-lg font-semibold text-gray-900">{faq.question}</h3>
                    </div>
                    <ChevronDown
                      className={`w-5 h-5 ${colorScheme.text} flex-shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
                    />
                  </button>

                  <div
                    className={`overflow-hidden transition-all duration-300 ${isOpen ? 'max-h-96' : 'max-h-0'}`}
                  >
                    <div className={`px-6 pb-5 ${colorScheme.bg}`}>
                      <p className="text-gray-700 leading-relaxed">{faq.answer}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-12 text-center scroll-animate">
            <p className="text-gray-600 mb-4">Have more questions?</p>
            <a
              href="mailto:sales@asteriondb.com"
              className="inline-flex items-center bg-gradient-to-r from-emerald-600 to-teal-600 text-white px-6 py-3 rounded-lg font-semibold hover:from-emerald-700 hover:to-teal-700 transition-all duration-300 hover-lift hover-glow"
            >
              Contact Our Team
              <ArrowRight className="w-5 h-5 ml-2" />
            </a>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-20 bg-gradient-to-br from-emerald-600 via-teal-600 to-emerald-700 text-white relative overflow-hidden animate-gradient scroll-animate">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 right-10 w-32 h-32 bg-white rounded-full animate-float"></div>
          <div className="absolute bottom-20 left-20 w-24 h-24 bg-white rounded-full animate-float" style={{animationDelay: '2s'}}></div>
        </div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
          <h2 className="text-4xl font-bold mb-6 scroll-animate">Ready to Architect the Future of Your LLM?</h2>
          <p className="text-xl text-emerald-100 mb-8 leading-relaxed scroll-animate">
            Connect with us today. Our expertise includes providing the necessary architectural advice and
            AI solution architecting to drive client success.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center scroll-animate">
            <a
              href="https://calendly.com/s-guilford/have-a-chat-w-steve" target="_blank"
              className="bg-white text-emerald-700 px-8 py-4 rounded-lg font-semibold hover:bg-emerald-50 transition-all duration-300 shadow-lg hover-lift hover-glow inline-flex items-center justify-center"
            >
              Schedule an Architectural Review and Demo
              <ArrowRight className="w-5 h-5 ml-2" />
            </a>
            <Link
              to="/platform"
              className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-emerald-700 transition-all duration-300 hover-lift inline-flex items-center justify-center"
            >
              Explore the Platform
            </Link>
          </div>
          <div className="mt-12 pt-8 border-t border-emerald-400/30 scroll-animate">
            <p className="text-emerald-100 mb-4">Trusted by Fortune 1000 Companies</p>
            <div className="flex flex-wrap justify-center gap-8 text-sm">
              <span className="bg-emerald-800/50 px-4 py-2 rounded">Enterprise AI Teams</span>
              <span className="bg-emerald-800/50 px-4 py-2 rounded">Data Science Leaders</span>
              <span className="bg-emerald-800/50 px-4 py-2 rounded">AI Architects</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default TracePage;
