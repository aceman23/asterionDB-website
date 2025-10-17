import React, { useState } from 'react';
import { Database, Shield, Zap, Network, Server, Cloud, ArrowRight } from 'lucide-react';
import ReactPlayer from 'react-player'

const PlatformPage: React.FC = () => {

  const [ videoPlaying, setVideoPlaying ] = useState(false);

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-900 via-blue-800 to-slate-700 text-white relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-32 h-32 bg-blue-600 rounded-full opacity-10 animate-float"></div>
          <div className="absolute top-40 right-20 w-24 h-24 bg-blue-500 rounded-full opacity-20 animate-float" style={{animationDelay: '2s'}}></div>
          <div className="absolute bottom-20 left-1/4 w-16 h-16 bg-blue-400 rounded-full opacity-15 animate-float" style={{animationDelay: '4s'}}></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="max-w-4xl scroll-animate">
            <div className="inline-flex items-center bg-blue-900/30 border border-blue-500/30 rounded-full px-4 py-2 mb-6">
              <span className="text-blue-300 font-medium">The AsterionDB Platform</span>
            </div>
            <h1 className="text-5xl lg:text-6xl font-bold leading-tight mb-6">
              Converged Computing Architecture.
              <span className="block text-blue-300 mt-2">Where Data, Logic, and Security Unite.</span>
            </h1>
            <p className="text-xl text-slate-200 mb-10 leading-relaxed max-w-3xl">
              AsterionDB delivers a <strong>unified platform</strong> that eliminates fragmentation by bringing structured data, unstructured content, and business logic together in a single, secure environment.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="mailto:sales@asteriondb.com?subject=AsterionDB Architecture Exploration&body=I am interested in exploring the AsterionDB architecture.%0D%0A%0D%0AName: %0D%0AOrganization: %0D%0AEmail: %0D%0ATel Number: "
                className="bg-blue-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-blue-500 transition-all duration-300 shadow-lg hover-lift hover-glow inline-flex items-center justify-center"
              >
                Explore the Architecture
                <ArrowRight className="w-5 h-5 ml-2" />
              </a>
              <a
                href="mailto:sales@asteriondb.com?subject=AsterionDB Technical Demo Request&body=I am interested in requesting a technical demo of AsterionDB.%0D%0A%0D%0AName: %0D%0AOrganization: %0D%0AEmail: %0D%0ATel Number: "
                className="border-2 border-slate-300 text-white px-8 py-4 rounded-lg font-semibold hover:bg-slate-800 transition-all duration-300 hover-lift text-center"
              >
                Request a Technical Demo
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Converged Computing Advantage */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">The Converged Computing Advantage</h2>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto">
              AsterionDB unifies structured data, unstructured data, and business logic within a common architecture, 
              increasing data availability, security, and efficiency. This contrasts sharply with traditional approaches 
              that rely on separate systems creating complexity and security vulnerabilities.
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Traditional Approach</h3>
              <div className="space-y-4">
                <div className="bg-red-50 border border-red-200 rounded-lg p-4 transition-all duration-300 hover:shadow-md">
                  <h4 className="font-semibold text-red-800 mb-2">Fragmented Systems</h4>
                  <p className="text-red-700">Separate databases, file systems, and application servers</p>
                </div>
                <div className="bg-red-50 border border-red-200 rounded-lg p-4 transition-all duration-300 hover:shadow-md">
                  <h4 className="font-semibold text-red-800 mb-2">Security Gaps</h4>
                  <p className="text-red-700">Multiple attack vectors across different systems</p>
                </div>
                <div className="bg-red-50 border border-red-200 rounded-lg p-4 transition-all duration-300 hover:shadow-md">
                  <h4 className="font-semibold text-red-800 mb-2">Complex Integration</h4>
                  <p className="text-red-700">Difficult data synchronization and management</p>
                </div>
              </div>
            </div>
            
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">AsterionDB Approach</h3>
              <div className="space-y-4">
                <div className="bg-green-50 border border-green-200 rounded-lg p-4 transition-all duration-300 hover:shadow-md">
                  <h4 className="font-semibold text-green-800 mb-2">Unified Architecture</h4>
                  <p className="text-green-700">All data and logic centralized in Oracle Database</p>
                </div>
                <div className="bg-green-50 border border-green-200 rounded-lg p-4 transition-all duration-300 hover:shadow-md">
                  <h4 className="font-semibold text-green-800 mb-2">Single Security Perimeter</h4>
                  <p className="text-green-700">Comprehensive protection with granular control</p>
                </div>
                <div className="bg-green-50 border border-green-200 rounded-lg p-4 transition-all duration-300 hover:shadow-md">
                  <h4 className="font-semibold text-green-800 mb-2">Seamless Integration</h4>
                  <p className="text-green-700">Native data relationships and transactions</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Architecture Deep Dive */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">Architecture Deep Dive</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Understanding the core components that make AsterionDB's converged architecture possible
            </p>
          </div>

          {/* Architecture Diagram */}
          <div className="bg-white rounded-lg shadow-lg p-8 mb-16">
            <div className="text-center mb-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">AsterionDB Architecture</h3>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
              <div className="bg-blue-50 rounded-lg p-6 text-center">
                <Server className="w-12 h-12 text-blue-700 mx-auto mb-4" />
                <h4 className="font-bold text-blue-900 mb-2">DbTwig</h4>
                <p className="text-sm text-blue-700">Node.js middle-tier for protocol transformation</p>
              </div>
              <div className="bg-green-50 rounded-lg p-6 text-center">
                <Database className="w-12 h-12 text-green-700 mx-auto mb-4" />
                <h4 className="font-bold text-green-900 mb-2">DbPluginServer</h4>
                <p className="text-sm text-green-700">Adds intelligence to the database</p>
              </div>
              <div className="bg-purple-50 rounded-lg p-6 text-center">
                <Shield className="w-12 h-12 text-purple-700 mx-auto mb-4" />
                <h4 className="font-bold text-purple-900 mb-2">DbObscura</h4>
                <p className="text-sm text-purple-700">File system gateway</p>
              </div>
              <div className="bg-orange-50 rounded-lg p-6 text-center">
                <Network className="w-12 h-12 text-orange-700 mx-auto mb-4" />
                <h4 className="font-bold text-orange-900 mb-2">DbStreamer</h4>
                <p className="text-sm text-orange-700">Direct HTTP streaming</p>
              </div>
            </div>
          </div>

          {/* Core Components */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Elastic Security Isolation Layer</h3>
              <p className="text-gray-600 mb-6">
                The middle-tier is transformed into a stateless protocol transformation layer, with no business 
                logic or data resources, dramatically reducing the attack surface.
              </p>
              <ul className="space-y-3">
                <li className="flex items-start space-x-3">
                  <ArrowRight className="w-5 h-5 text-blue-600 mt-1 flex-shrink-0" />
                  <span className="text-gray-700">Stateless processing eliminates session vulnerabilities</span>
                </li>
                <li className="flex items-start space-x-3">
                  <ArrowRight className="w-5 h-5 text-blue-600 mt-1 flex-shrink-0" />
                  <span className="text-gray-700">No cached data or business logic exposure</span>
                </li>
                <li className="flex items-start space-x-3">
                  <ArrowRight className="w-5 h-5 text-blue-600 mt-1 flex-shrink-0" />
                  <span className="text-gray-700">Protocol transformation only</span>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Logical Extensibility</h3>
              <p className="text-gray-600 mb-6">
                AsterionDB makes the database "smarter" by allowing it to understand any unstructured data type 
                and incorporate complex logic directly at the data-layer.
              </p>
              <ul className="space-y-3">
                <li className="flex items-start space-x-3">
                  <ArrowRight className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" />
                  <span className="text-gray-700">Native multimedia and DICOM support</span>
                </li>
                <li className="flex items-start space-x-3">
                  <ArrowRight className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" />
                  <span className="text-gray-700">Custom data type processing</span>
                </li>
                <li className="flex items-start space-x-3">
                  <ArrowRight className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" />
                  <span className="text-gray-700">Database-level business rules</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Alternatives Comparison */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">Why AsterionDB vs. Alternatives</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              AsterionDB offers a superior alternative to traditional approaches by providing a truly converged, 
              integrated, and secure platform.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full border-collapse bg-white shadow-lg rounded-lg overflow-hidden">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-4 text-left font-semibold text-gray-900">Feature</th>
                  <th className="px-6 py-4 text-center font-semibold text-blue-900">AsterionDB</th>
                  <th className="px-6 py-4 text-center font-semibold text-gray-700">NoSQL</th>
                  <th className="px-6 py-4 text-center font-semibold text-gray-700">Amazon S3</th>
                  <th className="px-6 py-4 text-center font-semibold text-gray-700">Legacy FS</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t">
                  <td className="px-6 py-4 font-medium text-gray-900">Data Convergence</td>
                  <td className="px-6 py-4 text-center text-green-600">✓ Full</td>
                  <td className="px-6 py-4 text-center text-red-600">✗ Limited</td>
                  <td className="px-6 py-4 text-center text-red-600">✗ None</td>
                  <td className="px-6 py-4 text-center text-yellow-600">~ Partial</td>
                </tr>
                <tr className="border-t bg-gray-50">
                  <td className="px-6 py-4 font-medium text-gray-900">ACID Compliance</td>
                  <td className="px-6 py-4 text-center text-green-600">✓ Full</td>
                  <td className="px-6 py-4 text-center text-yellow-600">~ Eventual</td>
                  <td className="px-6 py-4 text-center text-red-600">✗ None</td>
                  <td className="px-6 py-4 text-center text-green-600">✓ Yes</td>
                </tr>
                <tr className="border-t">
                  <td className="px-6 py-4 font-medium text-gray-900">Security Model</td>
                  <td className="px-6 py-4 text-center text-green-600">✓ Zero-Trust</td>
                  <td className="px-6 py-4 text-center text-yellow-600">~ Application</td>
                  <td className="px-6 py-4 text-center text-yellow-600">~ IAM</td>
                  <td className="px-6 py-4 text-center text-yellow-600">~ Limited</td>
                </tr>
                <tr className="border-t bg-gray-50">
                  <td className="px-6 py-4 font-medium text-gray-900">Business Logic Integration</td>
                  <td className="px-6 py-4 text-center text-green-600">✓ Native</td>
                  <td className="px-6 py-4 text-center text-red-600">✗ External</td>
                  <td className="px-6 py-4 text-center text-red-600">✗ External</td>
                  <td className="px-6 py-4 text-center text-red-600">✗ External</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Introduction Video */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">Introduction to AsterionDB Video</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Get an high-level introduction to AsterionDB from our engineering team
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <div className="bg-gray-900 rounded-lg overflow-hidden shadow-2xl aspect-video">
                <div className="w-full h-full flex items-center justify-center">
                  <ReactPlayer className='react-player' width='100%' height='100%' src={'https://cloud-eval.asteriondb.com/streaming/streamObject?68PVB1VI8KBVN6A6819RAMS4MEPKU947'} controls={true} />                  
                </div>
              </div>
            </div>
            
            <div className="bg-gray-50 rounded-lg p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">What You'll Learn</h3>
              <ul className="space-y-4">
                <li className="flex items-start space-x-3">
                  <ArrowRight className="w-5 h-5 text-blue-600 mt-1" />
                  <span className="text-gray-700">How assets in the middle-tier are at risk</span>
                </li>
                <li className="flex items-start space-x-3">
                  <ArrowRight className="w-5 h-5 text-blue-600 mt-1" />
                  <span className="text-gray-700">How AsterionDB moves assets out of the middle-tier</span>
                </li>
                <li className="flex items-start space-x-3">
                  <ArrowRight className="w-5 h-5 text-blue-600 mt-1" />
                  <span className="text-gray-700">Upload objects through an integrated gateway</span>
                </li>
                <li className="flex items-start space-x-3">
                  <ArrowRight className="w-5 h-5 text-blue-600 mt-1" />
                  <span className="text-gray-700">Creating keywords and tags</span>
                </li>
                <li className="flex items-start space-x-3">
                  <ArrowRight className="w-5 h-5 text-blue-600 mt-1" />
                  <span className="text-gray-700">Applying keywords and tags</span>
                </li>
                <li className="flex items-start space-x-3">
                  <ArrowRight className="w-5 h-5 text-blue-600 mt-1" />
                  <span className="text-gray-700">Searching for content</span>
                </li>
              </ul>
              <a
                href="mailto:sales@asteriondb.com?subject=AsterionDB Technical Guide Download Request&body=I am interested in downloading the AsterionDB technical guide.%0D%0A%0D%0AName: %0D%0AOrganization: %0D%0AEmail: %0D%0ATel Number: "
                className="block w-full bg-blue-700 text-white py-3 rounded-lg font-semibold hover:bg-blue-800 transition-colors duration-200 mt-6 text-center"
              >
                Download Technical Guide
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-blue-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Transform Your Architecture?</h2>
          <p className="text-xl text-blue-100 mb-8 max-w-3xl mx-auto">
            Experience the power of converged computing with AsterionDB. Contact our team for a personalized demo 
            and see how we can simplify your data architecture while enhancing security.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="mailto:sales@asteriondb.com?subject=AsterionDB Demo Request&body=I am interested in scheduling a demo of AsterionDB.%0D%0A%0D%0AName: %0D%0AOrganization: %0D%0AEmail: %0D%0ATel Number: "
              className="bg-white text-blue-900 px-8 py-4 rounded-lg font-semibold hover:bg-blue-50 transition-colors duration-200 text-center"
            >
              Schedule a Demo
            </a>
            <a
              href="mailto:sales@asteriondb.com?subject=AsterionDB Sales Inquiry&body=I am interested in contacting sales about AsterionDB.%0D%0A%0D%0AName: %0D%0AOrganization: %0D%0AEmail: %0D%0ATel Number: "
              className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-blue-800 transition-colors duration-200 text-center"
            >
              Contact Sales
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default PlatformPage;

      {/* Technical Architecture Video  Waiting for a new video to be produced...
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">Technical Deep Dive Video</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Get an in-depth technical explanation of AsterionDB's architecture from our engineering team
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <div className="bg-gray-900 rounded-lg overflow-hidden shadow-2xl aspect-video">
                <div className="w-full h-full bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center">
                  <div className="text-center">
                    <div className="bg-blue-600 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4 cursor-pointer hover:bg-blue-500 transition-colors">
                      <svg className="w-8 h-8 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M8 5v14l11-7z"/>
                      </svg>
                    </div>
                    <p className="text-blue-200 font-medium">Technical Architecture Explained</p>
                    <p className="text-blue-300 text-sm">25 minutes</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="bg-gray-50 rounded-lg p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">What You'll Learn</h3>
              <ul className="space-y-4">
                <li className="flex items-start space-x-3">
                  <ArrowRight className="w-5 h-5 text-blue-600 mt-1" />
                  <span className="text-gray-700">DbTwig protocol transformation layer</span>
                </li>
                <li className="flex items-start space-x-3">
                  <ArrowRight className="w-5 h-5 text-blue-600 mt-1" />
                  <span className="text-gray-700">DbPluginServer intelligence engine</span>
                </li>
                <li className="flex items-start space-x-3">
                  <ArrowRight className="w-5 h-5 text-blue-600 mt-1" />
                  <span className="text-gray-700">DbObscura file system gateway</span>
                </li>
                <li className="flex items-start space-x-3">
                  <ArrowRight className="w-5 h-5 text-blue-600 mt-1" />
                  <span className="text-gray-700">DbStreamer HTTP streaming</span>
                </li>
                <li className="flex items-start space-x-3">
                  <ArrowRight className="w-5 h-5 text-blue-600 mt-1" />
                  <span className="text-gray-700">Security isolation principles</span>
                </li>
                <li className="flex items-start space-x-3">
                  <ArrowRight className="w-5 h-5 text-blue-600 mt-1" />
                  <span className="text-gray-700">Implementation best practices</span>
                </li>
              </ul>
              <button className="w-full bg-blue-700 text-white py-3 rounded-lg font-semibold hover:bg-blue-800 transition-colors duration-200 mt-6">
                Download Technical Guide
              </button>
            </div>
          </div>
        </div>
      </section>
*/}