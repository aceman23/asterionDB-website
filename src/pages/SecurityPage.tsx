import React, { useState, useEffect } from 'react';
import { Shield, Lock, Eye, AlertTriangle, Database, Network, FileX, Users, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import QuantumThreats from '../components/QuantumThreats';
import FounderStatements from '../components/FounderStatements';

const SecurityPage: React.FC = () => {
  const [activeSlide, setActiveSlide] = useState(0);
  const totalSlides = 2;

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
          {/* Slide 1 - Beyond Zero-Trust */}
          <div
            className={`transition-all duration-1000 ${
              activeSlide === 0 ? 'opacity-100' : 'opacity-0 absolute inset-0 pointer-events-none'
            }`}
          >
            <div className="bg-gradient-to-br from-red-900 via-red-800 to-slate-700 text-white relative overflow-hidden">
              <div className="absolute inset-0">
                <div className="absolute top-20 left-10 w-32 h-32 bg-red-600 rounded-full opacity-10 animate-float"></div>
                <div className="absolute top-40 right-20 w-24 h-24 bg-red-500 rounded-full opacity-20 animate-float" style={{animationDelay: '2s'}}></div>
                <div className="absolute bottom-20 left-1/4 w-16 h-16 bg-red-400 rounded-full opacity-15 animate-float" style={{animationDelay: '4s'}}></div>
              </div>

              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
                <div className="max-w-4xl scroll-animate">
                  <div className="inline-flex items-center bg-red-900/30 border border-red-500/30 rounded-full px-4 py-2 mb-6">
                    <span className="text-red-300 font-medium">Enterprise Security</span>
                  </div>
                  <h1 className="text-5xl lg:text-6xl font-bold leading-tight mb-6">
                    Beyond Zero-Trust.
                    <span className="block text-red-300 mt-2">A New Paradigm in Data Security.</span>
                  </h1>
                  <p className="text-xl text-slate-200 mb-10 leading-relaxed max-w-3xl">
                    AsterionDB doesn't just implement Zero-Trust — we eliminate the attack vectors that traditional 
                    approaches try to protect. By moving all user data files out of the file system and into the 
                    database, we remove what hackers are looking for.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4">
                    <a
                      href="mailto:sales@asteriondb.com?subject=AsterionDB Security Assessment&body=I am interested in learning about AsterionDB's security architecture.%0D%0A%0D%0AName: %0D%0AOrganization: %0D%0AEmail: %0D%0ATel Number: "
                      className="bg-red-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-red-500 transition-all duration-300 shadow-lg hover-lift hover-glow inline-flex items-center justify-center"
                    >
                      Request Security Assessment
                      <ArrowRight className="w-5 h-5 ml-2" />
                    </a>
                    <a
                      href="https://calendly.com/s-guilford/have-a-chat-w-steve" target="_blank"
                      className="border-2 border-slate-300 text-white px-8 py-4 rounded-lg font-semibold hover:bg-slate-800 transition-all duration-300 hover-lift text-center"
                    >
                      Schedule a Demo
                    </a>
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
              <div className="absolute inset-0">
                <div className="absolute top-20 left-10 w-32 h-32 bg-red-600 rounded-full opacity-10 animate-float"></div>
                <div className="absolute top-40 right-20 w-24 h-24 bg-red-500 rounded-full opacity-20 animate-float" style={{animationDelay: '2s'}}></div>
                <div className="absolute bottom-20 left-1/4 w-16 h-16 bg-red-400 rounded-full opacity-15 animate-float" style={{animationDelay: '4s'}}></div>
                <div className="absolute bottom-40 right-1/3 w-20 h-20 bg-red-300 rounded-full opacity-10 animate-float" style={{animationDelay: '1s'}}></div>
              </div>

              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 relative">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                  <div className="scroll-animate">
                    <div className="inline-flex items-center bg-red-900/50 border border-red-600 rounded-full px-4 py-2 mb-6">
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
                      <a
                        href="#post-quantum"
                        onClick={(e) => { e.preventDefault(); document.getElementById('post-quantum')?.scrollIntoView({ behavior: 'smooth' }); }}
                        className="bg-white text-red-900 px-8 py-4 rounded-lg font-semibold hover:bg-red-50 transition-all duration-300 shadow-lg hover-lift hover-glow inline-flex items-center justify-center"
                      >
                        Read the Full Analysis
                        <ArrowRight className="w-5 h-5 ml-2" />
                      </a>
                      <a
                        href="https://calendly.com/s-guilford/have-a-chat-w-steve" target="_blank"
                        className="border-2 border-red-200 text-white px-8 py-4 rounded-lg font-semibold hover:bg-red-800 transition-all duration-300 hover-lift text-center"
                      >
                        Discuss with an Expert
                      </a>
                    </div>
                    <div className="flex items-center flex-wrap gap-3 text-sm text-red-200">
                      <span className="font-semibold">Protected against:</span>
                      <span className="bg-red-800 px-3 py-1 rounded">HNDL Attacks</span>
                      <span className="bg-red-800 px-3 py-1 rounded">Quantum Decryption</span>
                      <span className="bg-red-800 px-3 py-1 rounded">Data Exfiltration</span>
                    </div>
                  </div>
                  <div className="hidden lg:flex items-center justify-center scroll-animate" style={{animationDelay: '0.3s'}}>
                    <div className="relative">
                      <div className="w-96 h-96 bg-gradient-to-br from-red-600 to-red-500 rounded-full opacity-20 absolute -top-12 -left-12 animate-pulse-glow"></div>
                      <div className="w-72 h-72 bg-gradient-to-br from-red-500 to-red-400 rounded-full opacity-30 absolute -top-6 -left-6 animate-rotate-slow"></div>
                      <div className="w-80 h-80 bg-white rounded-lg shadow-2xl flex items-center justify-center relative animate-pulse-glow hover-lift">
                        <Shield className="w-32 h-32 text-red-700" />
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

      {/* How We Stop Ransomware & Hackers */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">How We Stop Ransomware & Hackers</h2>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto">
              The core concept is revolutionary yet simple: by migrating all user data files out of the file system 
              and into the database, threats that scan file systems find no assets to compromise.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="bg-red-50 border border-red-200 rounded-lg p-8 h-full">
                <h3 className="text-2xl font-bold text-red-900 mb-4 flex items-center">
                  <AlertTriangle className="w-8 h-8 mr-3" />
                  Traditional Attack Pattern
                </h3>
                <ul className="space-y-3">
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-red-500 rounded-full mt-2"></div>
                    <span className="text-red-700">Hackers scan file systems for valuable data</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-red-500 rounded-full mt-2"></div>
                    <span className="text-red-700">Ransomware encrypts files and directories</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-red-500 rounded-full mt-2"></div>
                    <span className="text-red-700">Data breaches through file system access</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-red-500 rounded-full mt-2"></div>
                    <span className="text-red-700">Multiple entry points across the infrastructure</span>
                  </li>
                </ul>
              </div>
            </div>

            <div>
              <div className="bg-green-50 border border-green-200 rounded-lg p-8 h-full">
                <h3 className="text-2xl font-bold text-green-900 mb-4 flex items-center">
                  <Shield className="w-8 h-8 mr-3" />
                  AsterionDB Protection
                </h3>
                <ul className="space-y-3">
                  <li className="flex items-start space-x-3">
                    <FileX className="w-5 h-5 text-green-600 mt-1" />
                    <span className="text-green-700">No user data files in the file system</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <Database className="w-5 h-5 text-green-600 mt-1" />
                    <span className="text-green-700">All assets protected within Oracle Database</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <Lock className="w-5 h-5 text-green-600 mt-1" />
                    <span className="text-green-700">Granular security through business logic</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <Network className="w-5 h-5 text-green-600 mt-1" />
                    <span className="text-green-700">Single RestAPI entry point</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Key Security Capabilities */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">Key Security Capabilities</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              AsterionDB provides multiple layers of security that work together to create an impenetrable defense system
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Granular Security */}
            <div className="bg-white rounded-lg shadow-lg p-8">
              <div className="flex items-center mb-6">
                <Users className="w-12 h-12 text-blue-700 mr-4" />
                <h3 className="text-2xl font-bold text-gray-900">Granular Security</h3>
              </div>
              <p className="text-gray-600 mb-6">
                Business logic brokers every data access, preventing the ad-hoc access that hackers exploit. 
                Access is limited by a 'WHERE' clause in a 'SELECT' statement, providing unprecedented control.
              </p>
              <div className="bg-gray-50 rounded-lg p-4">
                <h4 className="font-semibold text-gray-900 mb-2">Key Features:</h4>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li>• Database-level access controls</li>
                  <li>• Row-level security policies</li>
                  <li>• Dynamic permission evaluation</li>
                  <li>• Contextual data filtering</li>
                </ul>
              </div>
            </div>

            {/* No Network Discovery */}
            <div className="bg-white rounded-lg shadow-lg p-8">
              <div className="flex items-center mb-6">
                <Network className="w-12 h-12 text-green-700 mr-4" />
                <h3 className="text-2xl font-bold text-gray-900">No Network Discovery</h3>
              </div>
              <p className="text-gray-600 mb-6">
                Moving all assets to the data layer and using a single RestAPI entry point limits network discovery. 
                Attackers can't map your infrastructure because there's nothing to discover.
              </p>
              <div className="bg-gray-50 rounded-lg p-4">
                <h4 className="font-semibold text-gray-900 mb-2">Benefits:</h4>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li>• Minimal network footprint</li>
                  <li>• Reduced attack surface</li>
                  <li>• Single point of access control</li>
                  <li>• Simplified security monitoring</li>
                </ul>
              </div>
            </div>

            {/* Reduced Attack Surface */}
            <div className="bg-white rounded-lg shadow-lg p-8">
              <div className="flex items-center mb-6">
                <Shield className="w-12 h-12 text-purple-700 mr-4" />
                <h3 className="text-2xl font-bold text-gray-900">Reduced Attack Surface</h3>
              </div>
              <p className="text-gray-600 mb-6">
                Eliminating separate file systems and consolidating logic in the database minimizes entry points. 
                Fewer systems means fewer vulnerabilities and a more defensible architecture.
              </p>
              <div className="bg-gray-50 rounded-lg p-4">
                <h4 className="font-semibold text-gray-900 mb-2">Architecture Benefits:</h4>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li>• Unified security model</li>
                  <li>• Consolidated monitoring</li>
                  <li>• Simplified patch management</li>
                  <li>• Centralized logging and auditing</li>
                </ul>
              </div>
            </div>

            {/* Intrusion Detection */}
            <div className="bg-white rounded-lg shadow-lg p-8">
              <div className="flex items-center mb-6">
                <Eye className="w-12 h-12 text-red-700 mr-4" />
                <h3 className="text-2xl font-bold text-gray-900">Intrusion Detection</h3>
              </div>
              <p className="text-gray-600 mb-6">
                AsterionDB can detect anti-patterns like directory scanning and trigger alerts, reducing the time 
                between intrusion and detection from hours to seconds.
              </p>
              <div className="bg-gray-50 rounded-lg p-4">
                <h4 className="font-semibold text-gray-900 mb-2">Detection Capabilities:</h4>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li>• Real-time anomaly detection</li>
                  <li>• Behavioral pattern analysis</li>
                  <li>• Automated threat response</li>
                  <li>• Comprehensive audit trails</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Security Architecture Diagram */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">Zero-Trust Security Architecture</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Visual representation of how AsterionDB creates an impenetrable security perimeter around your data
            </p>
          </div>

          <div className="bg-gray-50 rounded-lg p-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
              <div className="text-center">
                <div className="bg-red-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <AlertTriangle className="w-8 h-8 text-red-700" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">External Threats</h3>
                <p className="text-gray-600">Hackers, ransomware, and malicious actors attempting system access</p>
              </div>
              
              <div className="text-center">
                <div className="bg-blue-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <Shield className="w-8 h-8 text-blue-700" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">AsterionDB Security Layer</h3>
                <p className="text-gray-600">Zero-Trust architecture with granular access controls and monitoring</p>
              </div>
              
              <div className="text-center">
                <div className="bg-green-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <Database className="w-8 h-8 text-green-700" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Protected Data Layer</h3>
                <p className="text-gray-600">All assets secured within Oracle Database with enterprise-grade protection</p>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-6">
              <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center">Security Flow</h3>
              <div className="flex items-center justify-between">
                <div className="text-center">
                  <div className="bg-red-500 text-white rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-2">1</div>
                  <p className="text-sm font-medium">Threat Detected</p>
                </div>
                <div className="flex-1 h-px bg-gray-300 mx-4"></div>
                <div className="text-center">
                  <div className="bg-blue-500 text-white rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-2">2</div>
                  <p className="text-sm font-medium">Security Layer Analysis</p>
                </div>
                <div className="flex-1 h-px bg-gray-300 mx-4"></div>
                <div className="text-center">
                  <div className="bg-green-500 text-white rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-2">3</div>
                  <p className="text-sm font-medium">Access Denied/Granted</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Compliance & Standards */}
      <section className="py-20 bg-blue-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6">Compliance & Security Standards</h2>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              AsterionDB helps organizations meet the most stringent security and compliance requirements
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-blue-800 rounded-lg p-6 text-center">
              <h3 className="text-lg font-bold mb-2">HIPAA</h3>
              <p className="text-blue-200 text-sm">Healthcare data protection and privacy compliance</p>
            </div>
            <div className="bg-blue-800 rounded-lg p-6 text-center">
              <h3 className="text-lg font-bold mb-2">PCI DSS</h3>
              <p className="text-blue-200 text-sm">Payment card industry security standards</p>
            </div>
            <div className="bg-blue-800 rounded-lg p-6 text-center">
              <h3 className="text-lg font-bold mb-2">FedRAMP</h3>
              <p className="text-blue-200 text-sm">Federal risk and authorization management</p>
            </div>
            <div className="bg-blue-800 rounded-lg p-6 text-center">
              <h3 className="text-lg font-bold mb-2">SOX</h3>
              <p className="text-blue-200 text-sm">Sarbanes-Oxley financial reporting compliance</p>
            </div>
          </div>
        </div>
      </section>

      {/* Quantum Threats Section */}
      <QuantumThreats />

      {/* Founder Statements Section */}
      <FounderStatements />

      {/* CTA Section */}
      <section className="py-20 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">Secure Your Data with AsterionDB</h2>
          <p className="text-xl text-gray-100 mb-8 max-w-3xl mx-auto">
            Experience the next evolution in data security. Contact our security specialists to see how 
            AsterionDB can transform your organization's security posture and eliminate traditional attack vectors.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="https://calendly.com/s-guilford/have-a-chat-w-steve" target="_blank"
               className="bg-white text-gray-900 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-200">
              Schedule Security Assessment
            </a>
            <button className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-gray-800 transition-colors duration-200">
              Contact Security Team
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default SecurityPage;