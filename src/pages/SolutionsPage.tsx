import React from 'react';
import { Shield, Building2, Heart, Scale, CheckCircle, ArrowRight, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const SolutionsPage: React.FC = () => {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-slate-900 via-blue-900 to-slate-700 text-white relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-32 h-32 bg-blue-600 rounded-full opacity-10 animate-float"></div>
          <div className="absolute top-40 right-20 w-24 h-24 bg-blue-500 rounded-full opacity-20 animate-float" style={{animationDelay: '2s'}}></div>
          <div className="absolute bottom-20 left-1/4 w-16 h-16 bg-blue-400 rounded-full opacity-15 animate-float" style={{animationDelay: '4s'}}></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="max-w-4xl scroll-animate">
            <div className="inline-flex items-center bg-blue-900/30 border border-blue-500/30 rounded-full px-4 py-2 mb-6">
              <span className="text-blue-300 font-medium">Industry Solutions</span>
            </div>
            <h1 className="text-5xl lg:text-6xl font-bold leading-tight mb-6">
              Purpose-Built for Critical Industries.
              <span className="block text-blue-300 mt-2">Security and Compliance, Solved.</span>
            </h1>
            <p className="text-xl text-slate-200 mb-10 leading-relaxed max-w-3xl">
              Tailored AsterionDB implementations for critical industries with specialized security and compliance requirements — from healthcare to government to finance.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="mailto:sales@asteriondb.com?subject=AsterionDB Industry Solution Inquiry&body=I am interested in learning about AsterionDB solutions for my industry.%0D%0A%0D%0AName: %0D%0AOrganization: %0D%0AIndustry: %0D%0AEmail: %0D%0ATel Number: "
                className="bg-blue-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-blue-500 transition-all duration-300 shadow-lg hover-lift hover-glow inline-flex items-center justify-center"
              >
                Explore Your Industry Solution
                <ArrowRight className="w-5 h-5 ml-2" />
              </a>
              <a
                href="https://calendly.com/s-guilford/have-a-chat-w-steve" target="_blank"
                className="border-2 border-slate-300 text-white px-8 py-4 rounded-lg font-semibold hover:bg-slate-800 transition-all duration-300 hover-lift text-center"
              >
                Schedule a Consultation
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Healthcare */}
      <section id="healthcare" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="flex items-center mb-6">
                <Heart className="w-12 h-12 text-red-700 mr-4" />
                <h2 className="text-4xl font-bold text-gray-900">Healthcare</h2>
              </div>
              <p className="text-xl text-gray-600 mb-8">
                Simplifying HIPAA Compliance for Healthcare: Safeguarding patient information while streamlining access to critical medical data.
              </p>

              <div className="mb-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Industry Challenges</h3>
                <ul className="space-y-3">
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-red-500 rounded-full mt-2"></div>
                    <span className="text-gray-700">HIPAA compliance and potential fines</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-red-500 rounded-full mt-2"></div>
                    <span className="text-gray-700">Managing medical images (DICOM, X-rays, MRIs)</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-red-500 rounded-full mt-2"></div>
                    <span className="text-gray-700">Patient data scattered across systems</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-red-500 rounded-full mt-2"></div>
                    <span className="text-gray-700">Ransomware targeting healthcare systems</span>
                  </li>
                </ul>
              </div>

              <div className="mb-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">AsterionDB's Solution</h3>
                <ul className="space-y-3">
                  <li className="flex items-start space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-600 mt-1" />
                    <span className="text-gray-700">Medical records (DICOM, X-rays, MRIs) in database</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-600 mt-1" />
                    <span className="text-gray-700">Simplified HIPAA compliance through centralization</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-600 mt-1" />
                    <span className="text-gray-700">Patient data never detached from images</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-600 mt-1" />
                    <span className="text-gray-700">Prevents file system discovery by hackers</span>
                  </li>
                </ul>
              </div>

              <Link
                to="/contact"
                className="bg-red-700 text-white px-8 py-4 rounded-lg font-semibold hover:bg-red-800 transition-colors duration-200 flex items-center"
              >
                Request a Demo for Healthcare
                <ArrowRight className="w-5 h-5 ml-2" />
              </Link>
            </div>

            <div className="bg-red-50 rounded-lg p-8">
              <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
                <h4 className="font-bold text-red-900 mb-3">Medical Data Types Supported</h4>
                <ul className="space-y-2 text-sm">
                  <li>• DICOM medical imaging</li>
                  <li>• X-rays and MRI scans</li>
                  <li>• Patient records and documents</li>
                  <li>• Laboratory results</li>
                  <li>• Prescription data</li>
                </ul>
              </div>
              <div className="bg-white rounded-lg shadow-lg p-6">
                <h4 className="font-bold text-gray-900 mb-3">Compliance Benefits</h4>
                <ul className="space-y-2 text-sm">
                  <li>• Simplified HIPAA audit trails</li>
                  <li>• Reduced breach risk</li>
                  <li>• Centralized access controls</li>
                  <li>• Automatic encryption</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Courts & Law */}
      <section id="courts-law" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="bg-purple-50 rounded-lg p-8 order-2 lg:order-1">
              <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
                <h4 className="font-bold text-purple-900 mb-3">Legal Document Management</h4>
                <ul className="space-y-2 text-sm">
                  <li>• Evidence curation and organization</li>
                  <li>• Document de-duplication</li>
                  <li>• Rich keyword and tag search</li>
                  <li>• Real-time courtroom queries</li>
                </ul>
              </div>
              <div className="bg-white rounded-lg shadow-lg p-6">
                <h4 className="font-bold text-gray-900 mb-3">Advanced Capabilities</h4>
                <ul className="space-y-2 text-sm">
                  <li>• Dynamic query generation</li>
                  <li>• Multi-format document support</li>
                  <li>• Chain of custody tracking</li>
                  <li>• Courtroom integration</li>
                </ul>
              </div>
            </div>

            <div className="order-1 lg:order-2">
              <div className="flex items-center mb-6">
                <Scale className="w-12 h-12 text-purple-700 mr-4" />
                <h2 className="text-4xl font-bold text-gray-900">Courts & Law</h2>
              </div>
              <p className="text-xl text-gray-600 mb-8">
                Advanced Evidence Management: Meeting rich tagging, search, and indexing requirements that legacy file systems cannot handle.
              </p>

              <div className="mb-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Industry Challenges</h3>
                <ul className="space-y-3">
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-red-500 rounded-full mt-2"></div>
                    <span className="text-gray-700">Complex evidence curation requirements</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-red-500 rounded-full mt-2"></div>
                    <span className="text-gray-700">Document de-duplication across cases</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-red-500 rounded-full mt-2"></div>
                    <span className="text-gray-700">Live courtroom proceedings support</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-red-500 rounded-full mt-2"></div>
                    <span className="text-gray-700">Rich keyword and tagging mechanisms</span>
                  </li>
                </ul>
              </div>

              <div className="mb-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">AsterionDB's Solution</h3>
                <ul className="space-y-3">
                  <li className="flex items-start space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-600 mt-1" />
                    <span className="text-gray-700">Rich keyword/tagging mechanism for evidence</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-600 mt-1" />
                    <span className="text-gray-700">Advanced document de-duplication</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-600 mt-1" />
                    <span className="text-gray-700">Dynamic querying for live courtroom proceedings</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-600 mt-1" />
                    <span className="text-gray-700">Capabilities that file systems cannot provide</span>
                  </li>
                </ul>
              </div>

              <Link
                to="/contact"
                className="bg-purple-700 text-white px-8 py-4 rounded-lg font-semibold hover:bg-purple-800 transition-colors duration-200 flex items-center"
              >
                Request a Demo for Legal
                <ArrowRight className="w-5 h-5 ml-2" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Banking & Finance */}
      <section id="banking-finance" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="flex items-center mb-6">
                <Building2 className="w-12 h-12 text-green-700 mr-4" />
                <h2 className="text-4xl font-bold text-gray-900">Banking & Finance</h2>
              </div>
              <p className="text-xl text-gray-600 mb-8">
                Protecting financial data and securing transactions while meeting regulatory compliance and reducing IT complexity.
              </p>

              <div className="mb-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Industry Challenges</h3>
                <ul className="space-y-3">
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-red-500 rounded-full mt-2"></div>
                    <span className="text-gray-700">Managing check images and financial documents</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-red-500 rounded-full mt-2"></div>
                    <span className="text-gray-700">PCI DSS and regulatory compliance</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-red-500 rounded-full mt-2"></div>
                    <span className="text-gray-700">Fraud detection and prevention</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-red-500 rounded-full mt-2"></div>
                    <span className="text-gray-700">High-value target for cybercriminals</span>
                  </li>
                </ul>
              </div>

              <div className="mb-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">AsterionDB's Solution</h3>
                <ul className="space-y-3">
                  <li className="flex items-start space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-600 mt-1" />
                    <span className="text-gray-700">Secure ATM video storage with facial recognition</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-600 mt-1" />
                    <span className="text-gray-700">OCR processing on check images within the database</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-600 mt-1" />
                    <span className="text-gray-700">Unified transaction and document storage</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-600 mt-1" />
                    <span className="text-gray-700">Enhanced fraud detection through data convergence</span>
                  </li>
                </ul>
              </div>

              <Link
                to="/contact"
                className="bg-green-700 text-white px-8 py-4 rounded-lg font-semibold hover:bg-green-800 transition-colors duration-200 flex items-center"
              >
                Request a Demo for Banking
                <ArrowRight className="w-5 h-5 ml-2" />
              </Link>
            </div>

            <div className="bg-green-50 rounded-lg p-8">
              <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
                <h4 className="font-bold text-green-900 mb-3">Financial Data Use Cases</h4>
                <ul className="space-y-2 text-sm">
                  <li>• ATM video surveillance with facial recognition</li>
                  <li>• Check image processing with OCR</li>
                  <li>• Transaction document management</li>
                  <li>• Customer identity verification</li>
                </ul>
              </div>
              <div className="bg-white rounded-lg shadow-lg p-6">
                <h4 className="font-bold text-gray-900 mb-3">Compliance Features</h4>
                <ul className="space-y-2 text-sm">
                  <li>• PCI DSS compliance support</li>
                  <li>• SOX audit trail capabilities</li>
                  <li>• GDPR data protection</li>
                  <li>• Risk management reporting</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Government & Defense */}
      <section id="government-defense" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="bg-blue-50 rounded-lg p-8 order-2 lg:order-1">
              <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
                <h4 className="font-bold text-blue-900 mb-3">Assisting Defense Organizations</h4>
                <div className="flex flex-wrap gap-2">
                  <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">U.S. DoN</span>
                  <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">DISA</span>
                  <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">DoD CyberSecurity</span>
                </div>
              </div>
              <div className="bg-white rounded-lg shadow-lg p-6">
                <h4 className="font-bold text-gray-900 mb-3">Key Benefits</h4>
                <ul className="space-y-2 text-sm">
                  <li>• FedRAMP compliance pathway</li>
                  <li>• NIST cybersecurity framework alignment</li>
                  <li>• Secure cloud and on-premise deployment</li>
                  <li>• Classified data protection</li>
                </ul>
              </div>
            </div>

            <div className="order-1 lg:order-2">
              <div className="flex items-center mb-6">
                <Shield className="w-12 h-12 text-blue-700 mr-4" />
                <h2 className="text-4xl font-bold text-gray-900">Government & Defense</h2>
              </div>
              <p className="text-xl text-gray-600 mb-8">
                Zero-Trust Security for Government & Defense: Protecting classified data with enterprise-grade security that aligns with federal requirements.
              </p>

              <div className="mb-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Industry Challenges</h3>
                <ul className="space-y-3">
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-red-500 rounded-full mt-2"></div>
                    <span className="text-gray-700">Protecting classified and sensitive information</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-red-500 rounded-full mt-2"></div>
                    <span className="text-gray-700">Meeting stringent cybersecurity frameworks</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-red-500 rounded-full mt-2"></div>
                    <span className="text-gray-700">Preventing nation-state cyber attacks</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-red-500 rounded-full mt-2"></div>
                    <span className="text-gray-700">Complex approval processes for new technology</span>
                  </li>
                </ul>
              </div>

              <div className="mb-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">AsterionDB's Solution</h3>
                <ul className="space-y-3">
                  <li className="flex items-start space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-600 mt-1" />
                    <span className="text-gray-700">Aligns with DoD CyberSecurity Reference Architecture</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-600 mt-1" />
                    <span className="text-gray-700">Briefed to DISA and U.S. Department of the Navy</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-600 mt-1" />
                    <span className="text-gray-700">Zero-Trust architecture eliminates file system vulnerabilities</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-600 mt-1" />
                    <span className="text-gray-700">Granular access controls for classified data</span>
                  </li>
                </ul>
              </div>

              <Link
                to="/contact"
                className="bg-blue-700 text-white px-8 py-4 rounded-lg font-semibold hover:bg-blue-800 transition-colors duration-200 flex items-center"
              >
                Request a Demo for Government
                <ArrowRight className="w-5 h-5 ml-2" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Industry Solution Videos 
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">Industry Solution Videos</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Watch real-world implementations of AsterionDB across different industries and use cases
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <div className="bg-blue-50 rounded-lg overflow-hidden">
              <div className="bg-gray-900 aspect-video relative">
                <div className="w-full h-full bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center">
                  <div className="text-center">
                    <div className="bg-blue-600 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-3 cursor-pointer hover:bg-blue-500 transition-colors">
                      <svg className="w-6 h-6 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M8 5v14l11-7z"/>
                      </svg>
                    </div>
                    <p className="text-blue-200 font-medium text-sm">Government & Defense</p>
                  </div>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">Zero-Trust for Classified Data</h3>
                <p className="text-gray-600 text-sm mb-4">See how AsterionDB aligns with DoD cybersecurity frameworks to protect sensitive government information.</p>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-500">12 minutes</span>
                  <button className="bg-blue-700 text-white px-4 py-2 rounded text-sm font-medium hover:bg-blue-800 transition-colors">
                    Watch Now
                  </button>
                </div>
              </div>
            </div>
            
            <div className="bg-green-50 rounded-lg overflow-hidden">
              <div className="bg-gray-900 aspect-video relative">
                <div className="w-full h-full bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center">
                  <div className="text-center">
                    <div className="bg-green-600 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-3 cursor-pointer hover:bg-green-500 transition-colors">
                      <svg className="w-6 h-6 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M8 5v14l11-7z"/>
                      </svg>
                    </div>
                    <p className="text-green-200 font-medium text-sm">Healthcare HIPAA</p>
                  </div>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">DICOM & Medical Records</h3>
                <p className="text-gray-600 text-sm mb-4">Learn how medical imaging and patient data are secured within the database for HIPAA compliance.</p>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-500">10 minutes</span>
                  <button className="bg-green-700 text-white px-4 py-2 rounded text-sm font-medium hover:bg-green-800 transition-colors">
                    Watch Now
                  </button>
                </div>
              </div>
            </div>
            
            <div className="bg-purple-50 rounded-lg overflow-hidden">
              <div className="bg-gray-900 aspect-video relative">
                <div className="w-full h-full bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center">
                  <div className="text-center">
                    <div className="bg-purple-600 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-3 cursor-pointer hover:bg-purple-500 transition-colors">
                      <svg className="w-6 h-6 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M8 5v14l11-7z"/>
                      </svg>
                    </div>
                    <p className="text-purple-200 font-medium text-sm">Banking & Finance</p>
                  </div>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">ATM Security & Check Processing</h3>
                <p className="text-gray-600 text-sm mb-4">Discover how banks process check images with OCR and secure ATM footage using facial recognition.</p>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-500">14 minutes</span>
                  <button className="bg-purple-700 text-white px-4 py-2 rounded text-sm font-medium hover:bg-purple-800 transition-colors">
                    Watch Now
                  </button>
                </div>
              </div>
            </div>
            
            <div className="bg-orange-50 rounded-lg overflow-hidden">
              <div className="bg-gray-900 aspect-video relative">
                <div className="w-full h-full bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center">
                  <div className="text-center">
                    <div className="bg-orange-600 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-3 cursor-pointer hover:bg-orange-500 transition-colors">
                      <svg className="w-6 h-6 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M8 5v14l11-7z"/>
                      </svg>
                    </div>
                    <p className="text-orange-200 font-medium text-sm">Courts & Legal</p>
                  </div>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">Evidence Management System</h3>
                <p className="text-gray-600 text-sm mb-4">See advanced document tagging, de-duplication, and live courtroom query capabilities in action.</p>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-500">16 minutes</span>
                  <button className="bg-orange-700 text-white px-4 py-2 rounded text-sm font-medium hover:bg-orange-800 transition-colors">
                    Watch Now
                  </button>
                </div>
              </div>
            </div>
          </div>
          
          <div className="text-center">
            <Link 
              to="/videos"
              className="inline-flex items-center bg-gray-900 text-white px-8 py-4 rounded-lg font-semibold hover:bg-gray-800 transition-colors duration-200"
            >
              View Complete Video Library
              <ChevronRight className="w-5 h-5 ml-2" />
            </Link>
          </div>
        </div>
      </section>
*/}
      {/* CTA Section */}
      <section className="py-20 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Transform Your Industry?</h2>
          <p className="text-xl text-gray-100 mb-8 max-w-3xl mx-auto">
            See how AsterionDB can address your industry's unique challenges with a tailored demonstration. 
            Contact our specialists to explore solutions designed for your specific requirements.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="https://calendly.com/s-guilford/have-a-chat-w-steve" target="_blank"
              className="bg-white text-gray-900 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-200 inline-block"
            >
              Schedule Industry Demo
            </a>
            <Link
              to="/contact"
              className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-gray-800 transition-colors duration-200 inline-block"
            >
              Contact Specialist
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default SolutionsPage;