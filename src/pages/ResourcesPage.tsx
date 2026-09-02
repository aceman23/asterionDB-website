import React, { useState } from 'react';
import { FileText, Play, Download, ExternalLink, HelpCircle, ChevronDown, ChevronRight, ShieldCheck } from 'lucide-react';

const whitepapers = [
  {
    title: 'Why Quantum Computing and Harvest Now, Decrypt Later Attacks Cannot Compromise Data Stored in AsterionDB',
    description: 'An architectural analysis of Oracle Tablespaces, Oracle Securefiles, and the AsterionDB API-first data enclave. This paper explains how AsterionDB\'s No File System (NoFS) architecture structurally neutralizes the quantum computing / HNDL threat, independent of encryption algorithm selection.',
    tags: ['Post-Quantum Cryptography', 'HNDL', 'Zero-Trust', 'Oracle Securefiles', 'Data Security'],
    href: '/whitepapers/20260625_-_AsterionDB_PQC_HNDL_WhitePaper.docx.pdf',
    date: 'June 2026',
    gradient: 'from-gray-900 to-blue-900',
  },
  {
    title: 'AsterionDB Oracle Customer ROI Brief',
    description: 'A concise ROI analysis for Oracle customers evaluating AsterionDB. This brief quantifies the security, operational, and compliance value delivered by consolidating unstructured data into Oracle with the AsterionDB platform.',
    tags: ['ROI', 'Oracle', 'Business Value', 'Cost Analysis'],
    href: '/whitepapers/20260625_AsterionDB_Oracle_Customer_ROI_Brief_v1.pdf',
    date: 'June 2026',
    gradient: 'from-blue-900 to-teal-800',
  },
  {
    title: 'Volt Typhoon and Critical Infrastructure: How AsterionDB Eliminates the File System Attack Surface',
    description: 'An analysis of the Volt Typhoon campaign targeting U.S. critical infrastructure and how AsterionDB\'s No File System architecture eliminates the attack vectors exploited by nation-state actors to compromise energy, water, and transportation systems.',
    tags: ['Volt Typhoon', 'Critical Infrastructure', 'Nation-State Threats', 'NERC CIP'],
    href: '/whitepapers/20260620_-_asteriondb-volt-typhoon.pdf',
    date: 'June 2026',
    gradient: 'from-gray-900 to-red-900',
  },
  {
    title: 'FortiBleed Vulnerability Response: AsterionDB Architectural Immunity',
    description: 'AsterionDB\'s response to the FortiBleed vulnerability, demonstrating how the NoFS architecture and API-first data enclave provide structural immunity to file-system-based exploits that compromise network security appliances.',
    tags: ['FortiBleed', 'Vulnerability Response', 'Network Security', 'Zero-Trust'],
    href: '/whitepapers/20260618_-_FortiBleed_-_AsterionDB_Response_draft_v1.pdf',
    date: 'June 2026',
    gradient: 'from-gray-900 to-orange-900',
  },
  {
    title: 'AsterionDB, Oracle OCI, and AI: Securing the Data Foundation for Enterprise AI',
    description: 'How AsterionDB and Oracle Cloud Infrastructure (OCI) combine to deliver a secure, governed data foundation for enterprise AI initiatives including RAG pipelines, data labeling, and model training with full provenance and access control.',
    tags: ['AI', 'Oracle OCI', 'RAG', 'Data Provenance', 'Machine Learning'],
    href: '/whitepapers/20260605_-_AsterionDB_Oracle_OCI_AI_WhitePaper_v2.pdf',
    date: 'June 2026',
    gradient: 'from-blue-900 to-green-900',
  },
];

const ResourcesPage: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const resources = [
    {
      title: 'EMA White Paper',
      description: 'Independent analysis of AsterionDB\'s converged computing approach and security benefits',
      type: 'PDF Document',
      icon: FileText,
      action: 'Download PDF',
      link: 'https://cloud-eval.asteriondb.com/streaming/streamObject?D1CCZFMQINV3ST679CWD2PNCUU6P300I'
    },
    {
      title: 'U.S. Department of Navy Presentation',
      description: 'Executive briefing on AsterionDB\'s security architecture for government applications',
      type: 'Video Presentation',
      icon: Play,
      action: 'Watch Video',
      link: 'https://support.asteriondb.com/don-presentation/'
    },
    {
      title: 'DISA Technical Briefing',
      description: 'Technical deep dive into AsterionDB\'s alignment with DoD cybersecurity frameworks',
      type: 'Video Presentation',
      icon: Play,
      action: 'Watch Video',
      link: 'https://support.asteriondb.com/asteriondb-presentation-to-disa/'
    },
    {
      title: 'Installation Guide',
      description: 'Complete step-by-step guide for installing and configuring AsterionDB',
      type: 'Technical Documentation',
      icon: FileText,
      action: 'View Guide'
    }
  ];

  const faqs = [
    {
      question: "Moving my files into a database seems scary, is it?",
      answer: "The file system is already a database, just an archaic one we help you move beyond. AsterionDB provides a modern, secure alternative that eliminates the vulnerabilities inherent in traditional file systems. Your data is actually safer in a purpose-built database with granular security controls than scattered across file systems that hackers can easily discover and compromise."
    },
    {
      question: "I've heard storing BLOBs is slow, is it?",
      answer: "Not anymore. We use highly refined systems and Oracle SecureFiles technology for maximum efficiency. Modern database technologies, especially Oracle's SecureFiles, are specifically designed for optimal BLOB performance. Combined with AsterionDB's streaming capabilities and intelligent caching, you'll often see better performance than traditional file systems while gaining significant security advantages."
    },
    {
      question: "Is this a huge leap or can I go step-by-step?",
      answer: "You can start step-by-step by migrating unstructured data first. AsterionDB is designed for gradual adoption. Begin with your most critical unstructured data, see the immediate security and management benefits, then expand the implementation. This phased approach minimizes risk and allows you to validate the benefits before full deployment."
    },
    {
      question: "Is AsterionDB only available for Oracle?",
      answer: "Yes, for the full platform, but you can integrate with other environments via our REST API. AsterionDB is built specifically for Oracle Database to leverage its advanced security, performance, and reliability features. However, applications built on other platforms can easily integrate through our comprehensive REST API, allowing you to maintain existing investments while gaining AsterionDB's benefits."
    },
    {
      question: "How does AsterionDB handle backup and disaster recovery?",
      answer: "AsterionDB leverages Oracle's proven backup and disaster recovery capabilities, including RMAN, Data Guard, and GoldenGate. Since all your data and logic is consolidated in the database, you have a single, consistent backup strategy rather than managing separate systems for different data types."
    },
    {
      question: "What about compliance with industry regulations?",
      answer: "AsterionDB simplifies compliance by centralizing all data and business logic in a single, auditable system. This makes it easier to implement and demonstrate compliance with HIPAA, PCI DSS, SOX, and other regulations. The granular access controls and comprehensive audit trails provide the evidence auditors require."
    },
    {
      question: "How does licensing work for development and testing?",
      answer: "Development and evaluation is completely free when used with Oracle's Always Free tier. For testing with production-like workloads, our Proof-of-Concept license provides 6 months of unrestricted access for $25,000, including training and consulting support."
    },
    {
      question: "What kind of support is included?",
      answer: "All paid tiers include full phone and email support. Enterprise licenses include 40 hours of training and on-boarding, architectural guidance, and a dedicated customer success manager. We provide comprehensive documentation, installation assistance, and ongoing technical support."
    }
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-green-900 to-blue-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl font-bold mb-6">Resources & FAQ</h1>
            <p className="text-xl text-green-100 max-w-3xl mx-auto">
              Access comprehensive resources and get answers to common questions about AsterionDB
            </p>
          </div>
        </div>
      </section>

      {/* Resources Library */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">Resources Library</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive documentation, presentations, and technical resources to help you understand and implement AsterionDB
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {resources.map((resource, index) => {
              const IconComponent = resource.icon;
              return (
                <div key={index} className="bg-gray-50 rounded-lg border border-gray-200 p-8 hover:shadow-lg transition-shadow duration-300">
                  <div className="flex items-start space-x-4">
                    <div className="bg-blue-100 rounded-lg p-3">
                      <IconComponent className="w-8 h-8 text-blue-700" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-2xl font-bold text-gray-900 mb-2">{resource.title}</h3>
                      <p className="text-gray-600 mb-4">{resource.description}</p>
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-gray-500 bg-gray-200 px-3 py-1 rounded-full">
                          {resource.type}
                        </span>
                        {resource.link ? (
                          <a
                            href={resource.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="bg-blue-700 text-white px-6 py-2 rounded-lg font-semibold hover:bg-blue-800 transition-colors duration-200 flex items-center"
                          >
                            {resource.action}
                            <ExternalLink className="w-4 h-4 ml-2" />
                          </a>
                        ) : (
                          <button className="bg-blue-700 text-white px-6 py-2 rounded-lg font-semibold hover:bg-blue-800 transition-colors duration-200 flex items-center">
                            {resource.action}
                            <ExternalLink className="w-4 h-4 ml-2" />
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Whitepapers Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">Whitepapers</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              In-depth technical analysis and research from the AsterionDB team
            </p>
          </div>

          <div className="space-y-8 max-w-5xl mx-auto">
            {whitepapers.map((wp, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden hover:shadow-xl transition-shadow duration-300">
                <div className={`bg-gradient-to-r ${wp.gradient} p-6 sm:p-8 text-white`}>
                  <div className="flex items-center gap-3 mb-3">
                    <ShieldCheck className="w-5 h-5 text-blue-300 flex-shrink-0" />
                    <span className="text-sm font-semibold uppercase tracking-wider text-blue-300">White Paper</span>
                    <span className="text-sm text-blue-200 ml-auto">{wp.date}</span>
                  </div>
                  <h3 className="text-xl lg:text-2xl font-bold leading-tight">
                    {wp.title}
                  </h3>
                </div>
                <div className="p-6 sm:p-8">
                  <p className="text-gray-600 mb-4 leading-relaxed">
                    {wp.description}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {wp.tags.map(tag => (
                      <span key={tag} className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-sm font-medium">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center justify-between flex-wrap gap-4">
                    <span className="text-sm text-gray-500">
                      Prepared by: Asterion Database Technology Group, LLC
                    </span>
                    <a
                      href={wp.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-800 transition-colors duration-200"
                    >
                      <Download className="w-4 h-4 mr-2" />
                      Download PDF
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">Frequently Asked Questions</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We proactively address common objections and concerns about moving to a converged data architecture
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-white rounded-lg shadow-sm border border-gray-200">
                <button
                  className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-gray-50 transition-colors duration-200"
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                >
                  <div className="flex items-center space-x-3">
                    <HelpCircle className="w-6 h-6 text-blue-700 flex-shrink-0" />
                    <h3 className="text-lg font-semibold text-gray-900">{faq.question}</h3>
                  </div>
                  {openFaq === index ? (
                    <ChevronDown className="w-5 h-5 text-gray-500" />
                  ) : (
                    <ChevronRight className="w-5 h-5 text-gray-500" />
                  )}
                </button>
                
                {openFaq === index && (
                  <div className="px-6 pb-4">
                    <div className="pl-9">
                      <p className="text-gray-700 leading-relaxed">{faq.answer}</p>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Resources */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">Need More Information?</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Can't find what you're looking for? Our team is ready to provide personalized assistance and detailed technical information.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-8 bg-blue-50 rounded-lg">
              <div className="bg-blue-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <FileText className="w-8 h-8 text-blue-700" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Technical Documentation</h3>
              <p className="text-gray-600 mb-6">
                Comprehensive technical guides, API documentation, and implementation best practices.
              </p>
              <a
                href="https://support.asteriondb.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-800 transition-colors duration-200"
              >
                Access Documentation
              </a>
            </div>

            <div className="text-center p-8 bg-green-50 rounded-lg">
              <div className="bg-green-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Play className="w-8 h-8 text-green-700" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Video Tutorials</h3>
              <p className="text-gray-600 mb-6">
                Step-by-step video guides for installation, configuration, and advanced use cases.
              </p>
              <button className="bg-green-700 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-800 transition-colors duration-200">
                Watch Tutorials
              </button>
            </div>

            <div className="text-center p-8 bg-purple-50 rounded-lg">
              <div className="bg-purple-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <HelpCircle className="w-8 h-8 text-purple-700" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Expert Consultation</h3>
              <p className="text-gray-600 mb-6">
                Schedule a one-on-one session with our technical experts for personalized guidance.
              </p>
              <a href="https://calendly.com/s-guilford/have-a-chat-w-steve" target="_blank"
                 className="bg-purple-700 text-white px-6 py-3 rounded-lg font-semibold hover:bg-purple-800 transition-colors duration-200">
                Schedule Consultation
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">Still Have Questions?</h2>
          <p className="text-xl text-gray-100 mb-8 max-w-3xl mx-auto">
            Our team of experts is standing by to provide detailed answers and personalized guidance. 
            Contact us directly for immediate assistance with your specific use case.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="mailto:sales@asteriondb.com?subject=Technical Support Request&body=I need technical assistance with AsterionDB.%0D%0A%0D%0AName: %0D%0AOrganization: %0D%0AEmail: %0D%0ATel Number: %0D%0A%0D%0APlease describe your issue:"
              className="bg-white text-gray-900 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-200 text-center"
            >
              Contact Technical Support
            </a>
            <a
              href="https://calendly.com/s-guilford/have-a-chat-w-steve" target="_blank"
              className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-gray-800 transition-colors duration-200 text-center"
            >
              Schedule Demo
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ResourcesPage;