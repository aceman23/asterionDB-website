import React from 'react';
import { Target, Award, Zap, Globe, Shield, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const AboutPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-white">
      <section className="bg-gradient-to-br from-slate-900 via-blue-900 to-slate-700 text-white relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-32 h-32 bg-blue-600 rounded-full opacity-10 animate-float"></div>
          <div className="absolute top-40 right-20 w-24 h-24 bg-blue-500 rounded-full opacity-20 animate-float" style={{animationDelay: '2s'}}></div>
          <div className="absolute bottom-20 left-1/4 w-16 h-16 bg-blue-400 rounded-full opacity-15 animate-float" style={{animationDelay: '4s'}}></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="max-w-4xl scroll-animate">
            <div className="inline-flex items-center bg-blue-900/30 border border-blue-500/30 rounded-full px-4 py-2 mb-6">
              <span className="text-blue-300 font-medium">Our Company</span>
            </div>
            <h1 className="text-5xl lg:text-6xl font-bold leading-tight mb-6">
              About AsterionDB.
              <span className="block text-blue-300 mt-2">Securing Data at Its Core.</span>
            </h1>
            <p className="text-xl text-slate-200 mb-10 leading-relaxed max-w-3xl">
              Revolutionizing data infrastructure through innovative convergence of computing, storage, and security — eliminating traditional vulnerabilities by design.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="mailto:sales@asteriondb.com?subject=AsterionDB Inquiry&body=I am interested in learning more about AsterionDB.%0D%0A%0D%0AName: %0D%0AOrganization: %0D%0AEmail: %0D%0ATel Number: "
                className="bg-blue-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-blue-500 transition-all duration-300 shadow-lg hover-lift hover-glow inline-flex items-center justify-center"
              >
                Get in Touch
                <ArrowRight className="w-5 h-5 ml-2" />
              </a>
              <a
                href="https://calendly.com/s-guilford/have-a-chat-w-steve" target="_blank"
                className="border-2 border-slate-300 text-white px-8 py-4 rounded-lg font-semibold hover:bg-slate-800 transition-all duration-300 hover-lift text-center"
              >
                Schedule a Conversation
              </a>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
          <div>
            <h2 className="text-4xl font-bold text-gray-900 mb-6">Our Mission</h2>
            <p className="text-lg text-gray-600 mb-4">
              At AsterionDB, we're on a mission to transform how organizations manage and secure their most critical data assets.
              By converging compute and storage, we eliminate the traditional vulnerabilities of file systems while delivering
              unprecedented performance and security.
            </p>
            <p className="text-lg text-gray-600">
              Our Zero-Trust architecture ensures that data never leaves the database, preventing unauthorized access and
              providing organizations with the confidence they need to handle sensitive information in healthcare, government,
              finance, and legal sectors.
            </p>
          </div>
          <div className="bg-gradient-to-br from-blue-50 to-gray-50 rounded-lg p-8">
            <div className="grid grid-cols-2 gap-6">
              <div className="bg-white rounded-lg p-6 shadow-md">
                <Target className="w-8 h-8 text-blue-700 mb-3" />
                <h3 className="font-bold text-gray-900 mb-2">Innovation</h3>
                <p className="text-sm text-gray-600">Pushing boundaries in database technology</p>
              </div>
              <div className="bg-white rounded-lg p-6 shadow-md">
                <Shield className="w-8 h-8 text-blue-700 mb-3" />
                <h3 className="font-bold text-gray-900 mb-2">Security</h3>
                <p className="text-sm text-gray-600">Zero-Trust architecture by design</p>
              </div>
              <div className="bg-white rounded-lg p-6 shadow-md">
                <Zap className="w-8 h-8 text-blue-700 mb-3" />
                <h3 className="font-bold text-gray-900 mb-2">Performance</h3>
                <p className="text-sm text-gray-600">Unmatched speed and efficiency</p>
              </div>
              <div className="bg-white rounded-lg p-6 shadow-md">
                <Globe className="w-8 h-8 text-blue-700 mb-3" />
                <h3 className="font-bold text-gray-900 mb-2">Impact</h3>
                <p className="text-sm text-gray-600">Serving critical industries worldwide</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-gray-50 rounded-lg p-12 mb-20">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Story</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              AsterionDB was founded with a vision to solve the fundamental security and performance challenges
              that plague traditional database architectures.
            </p>
          </div>
          <div className="prose prose-lg max-w-4xl mx-auto text-gray-700">
            <p className="mb-4">
              Traditional databases separate computing from storage, requiring data to be constantly moved through
              file systems. This architecture creates inherent security vulnerabilities and performance bottlenecks
              that become increasingly problematic as data volumes grow.
            </p>
            <p className="mb-4">
              Our founders recognized that by converging computing and storage within the database itself, we could
              eliminate these fundamental weaknesses. This insight led to the development of AsterionDB's revolutionary
              architecture, which has been briefed to organizations including DISA and the U.S. Department of the Navy.
            </p>
            <p>
              Today, AsterionDB serves organizations across healthcare, government, finance, and legal sectors,
              providing them with the security, performance, and capabilities they need to handle their most sensitive
              and critical data.
            </p>
          </div>
        </div>

        <div className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Leadership Team</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Meet the visionaries driving innovation in database technology
            </p>
          </div>

          <div className="max-w-6xl mx-auto space-y-8">
            <div className="bg-white rounded-lg shadow-lg overflow-hidden">
              <div className="md:flex">
                <div className="md:flex-shrink-0 bg-gradient-to-br from-blue-100 to-gray-100 flex items-center justify-center p-8">
                  <img
                    src="/Steve_Guilford.png"
                    alt="Steve Guilford"
                    className="h-48 w-48 object-cover rounded-full border-4 border-white shadow-lg"
                    width={192}
                    height={192}
                    loading="lazy"
                  />
                </div>
                <div className="p-8">
                  <div className="mb-4">
                    <h3 className="text-2xl font-bold text-gray-900">Steve Guilford</h3>
                    <p className="text-blue-700 font-semibold text-lg">President, Founder</p>
                  </div>
                  <div className="text-gray-700 space-y-4">
                    <p>
                      Mr. Guilford has over 38 years of experience working in the software industry. He is fluent in all phases
                      of software design and implementation. His Oracle expertise dates back to 1984. His professional specialty
                      can best be summed up as being a system integrator and a programmer's programmer. He has written and
                      published many tools and application systems that are targeted for use by mid-level programmers.
                    </p>

                    <div>
                      <h4 className="font-bold text-gray-900 mb-2">Patented Technology:</h4>
                      <ul className="list-disc list-inside space-y-1 text-sm">
                        <li>9,740,779 – System, Method and Program Instructions For Tying Together A Media URL and Multimedia in a Database</li>
                        <li>10,089,315 – Systems, Apparatus and Methods for Accessing Data From a Database As a File</li>
                        <li>10,489,467 – Apparatus and Method for Tying Together an HTTP Request and Multimedia in a Database</li>
                        <li>10,496,709 – Systems, Methods and Program Instructions For Calling a Database Function with a URL</li>
                      </ul>
                    </div>

                    <p className="text-sm">
                      These patented technologies are employed in the design and implementation of AsterionDB, which manages
                      unstructured data and provides a migration path away from the legacy hierarchical file-system.
                      AsterionDB traces its history back over 30 years.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-lg overflow-hidden">
              <div className="md:flex">
                <div className="md:flex-shrink-0 bg-gradient-to-br from-blue-100 to-gray-100 flex items-center justify-center p-8">
                  <img
                    src="/Tim_Robertson.jpg"
                    alt="Tim Robertson"
                    className="h-48 w-48 object-cover rounded-full border-4 border-white shadow-lg"
                    width={192}
                    height={192}
                    loading="lazy"
                  />
                </div>
                <div className="p-8">
                  <div className="mb-4">
                    <h3 className="text-2xl font-bold text-gray-900">Tim Robertson</h3>
                    <p className="text-blue-700 font-semibold text-lg">V.P. Technology</p>
                  </div>
                  <div className="text-gray-700 space-y-3">
                    <p>
                      Tim brings close to 40 years of computing experience, starting from the era of 4KB memory systems
                      running on punched cards and tape. He spent a decade in minicomputer software consulting in the Los Angeles
                      and San Diego areas, helping businesses transition off mainframes.
                    </p>
                    <p>
                      After porting the Oracle Product set to an obscure minicomputer, Tim joined Oracle Corporation where he
                      spent 29 years in various roles including Government, Higher Education, and Healthcare solutions—from
                      Release Management to Software Architecture. He played a key role in consolidating demonstration instances
                      and pioneering architecture that predated modern cloud infrastructures, ultimately creating automated VM
                      provisioning and management systems.
                    </p>
                    <p>
                      Currently collaborating with AsterionDB, Tim assists with refactoring and packaging the flagship product
                      toward a micro-services model. His expertise spans Oracle technology, Cloud deployments, container-based
                      virtualization, and IoT projects with Arduino and Raspberry Pi.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-lg overflow-hidden">
              <div className="md:flex">
                <div className="md:flex-shrink-0 bg-gradient-to-br from-blue-100 to-gray-100 flex items-center justify-center p-8">
                  <img
                    src="/Paul_Lesniewski.png"
                    alt="Paul Lesniewski"
                    className="h-48 w-48 object-cover rounded-full border-4 border-white shadow-lg"
                    width={192}
                    height={192}
                    loading="lazy"
                  />
                </div>
                <div className="p-8">
                  <div className="mb-4">
                    <h3 className="text-2xl font-bold text-gray-900">Paul Lesniewski</h3>
                    <p className="text-blue-700 font-semibold text-lg">V.P. Software Development</p>
                  </div>
                  <div className="text-gray-700 space-y-3">
                    <p>
                      Mr. Lesniewski has over 35 years of software development experience. His talents have been sought out by
                      Fortune 1000 Companies both nationally and internationally.
                    </p>
                    <p>
                      Mr. Lesniewski is part of the maintenance team for SquirrelMail – a popular Open Source email server solution.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-lg overflow-hidden">
              <div className="md:flex">
                <div className="md:flex-shrink-0 bg-white flex items-center justify-center p-8">
                  <img
                    src="/Rick_Kahn.png"
                    alt="Rick Kahn"
                    className="h-48 w-48 object-cover rounded-full border-4 border-white shadow-lg"
                    width={192}
                    height={192}
                    loading="lazy"
                  />
                </div>
                <div className="p-8">
                  <div className="mb-4">
                    <h3 className="text-2xl font-bold text-gray-900">Rick Kahn</h3>
                    <p className="text-blue-700 font-semibold text-lg">V.P. Business Development</p>
                  </div>
                  <div className="text-gray-700 space-y-3">
                    <p>
                      Rick Kahn has had over 35 years of sales, sales management, and business development experience, primarily
                      focused on solution sales to Sr. Execs within the IT, Healthcare, and Aerospace/Public Sector industry segments.
                    </p>
                    <p>
                      After about 20 years of successfully working in senior professional corporate sales and sales management roles
                      at DEC/HP, Oracle, KPMG, and BO/SAP, Rick began to apply his sales creativity and "outside the box" problem
                      solving skills to help strategically positioned smaller start-ups and SMEs, particularly those that had
                      compelling IT and HC solutions and stories that needed to be shared and promoted.
                    </p>
                    <p>
                      Rick has recently joined AsterionDB to help identify and work with targeted F500 "early adopters," obtain
                      product feedback, and validate market acceptance/viability. He also works to identify large, select IT/Business
                      Consulting Firms, Integrators, and Channel/Distribution Resellers, bringing years of experience to support the
                      company's GTM goals and objectives.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-lg overflow-hidden">
              <div className="md:flex">
                <div className="md:flex-shrink-0 bg-gradient-to-br from-blue-100 to-gray-100 flex items-center justify-center p-8">
                  <img
                    src="/Kubie_LifeStyle-1114.jpg"
                    alt="Kent Kubie"
                    className="h-48 w-48 object-cover rounded-full border-4 border-white shadow-lg"
                    width={192}
                    height={192}
                    loading="lazy"
                  />
                </div>
                <div className="p-8">
                  <div className="mb-4">
                    <h3 className="text-2xl font-bold text-gray-900">Kent Kubie</h3>
                    <p className="text-blue-700 font-semibold text-lg">CRO / COS</p>
                  </div>
                  <div className="text-gray-700 space-y-3">
                    <p>
                      Kent Kubie is a 37+ year growth executive, founder, and advisor with deep experience scaling enterprise software, AI, cybersecurity, cloud, and healthcare businesses. As the CRO/COS, his focus is to accelerate growth, strengthen execution, and build enterprise value through disciplined go-to-market and operating strategy.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-lg overflow-hidden">
              <div className="md:flex">
                <div className="md:flex-shrink-0 bg-gradient-to-br from-blue-100 to-gray-100 flex items-center justify-center p-8">
                  <img
                    src="/Colonel_Mike_Morgan.jpg"
                    alt="Colonel Mike Morgan"
                    className="h-48 w-48 object-cover rounded-full border-4 border-white shadow-lg"
                    width={192}
                    height={192}
                    loading="lazy"
                  />
                </div>
                <div className="p-8">
                  <div className="mb-4">
                    <h3 className="text-2xl font-bold text-gray-900">Colonel Mike Morgan, Ret.</h3>
                    <p className="text-blue-700 font-semibold text-lg">Vice President for Government &amp; Defense</p>
                  </div>
                  <div className="text-gray-700 space-y-3">
                    <p>
                      Upon retiring from the Pentagon, Col. Morgan has worked in the defense and higher education sector assisting
                      large and small organizations alike. He is TS active / SCI Eligible.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-lg overflow-hidden">
              <div className="md:flex">
                <div className="md:flex-shrink-0 bg-gradient-to-br from-blue-100 to-gray-100 flex items-center justify-center p-8">
                  <img
                    src="/Photo_Graydon_Harrah_2020.JPG"
                    alt="Graydon Harrah"
                    className="h-48 w-48 object-cover rounded-full border-4 border-white shadow-lg"
                    width={192}
                    height={192}
                    loading="lazy"
                  />
                </div>
                <div className="p-8">
                  <div className="mb-4">
                    <h3 className="text-2xl font-bold text-gray-900">Graydon Harrah</h3>
                    <p className="text-blue-700 font-semibold text-lg">Business Development</p>
                  </div>
                  <div className="text-gray-700 space-y-3">
                    <p>
                      Graydon Harrah brings more than 35 years of experience in enterprise IT sales, sales management, and business development. His career has focused on solution-based selling, professional services, and management consulting, working extensively with C-suite executives and IT leadership teams to address complex business and technology challenges.
                    </p>
                    <p>
                      His industry expertise spans aerospace and defense, as well as higher education, energy, healthcare, financial services, legal, media, and transportation sectors.
                    </p>
                    <p>
                      Graydon recently joined AsterionDB, Inc., where he leads business development initiatives focused on commercial enterprises with critical data security requirements. He helps organizations strengthen their security posture through a secure, zero-trust data foundation designed to deliver immediate business value and long-term resilience. Graydon was previously cleared TS/SCI with Crypto Access.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-lg overflow-hidden">
              <div className="md:flex">
                <div className="md:flex-shrink-0 bg-gradient-to-br from-blue-100 to-gray-100 flex items-center justify-center p-8">
                  <img
                    src="/Anton_Color_HighRes.jpg"
                    alt="Anton Ansalmar"
                    className="h-48 w-48 object-cover rounded-full border-4 border-white shadow-lg"
                    width={192}
                    height={192}
                    loading="lazy"
                  />
                </div>
                <div className="p-8">
                  <div className="mb-4">
                    <h3 className="text-2xl font-bold text-gray-900">Anton Ansalmar</h3>
                    <p className="text-blue-700 font-semibold text-lg">Director Of AI & Growth</p>
                  </div>
                  <div className="text-gray-700 space-y-3">
                    <p>
                      With over 20 years of experience in IT, Anton excels at driving enterprise-level growth for SaaS & Mobile apps through strategic AI implementation.
                    </p>
                    <p>
                      His expertise includes managing web & mobile app development, digital growth marketing, user acquisition, and the optimization of ad performance. Anton brings a wealth of knowledge in scaling technology businesses and implementing data-driven growth strategies that deliver measurable results.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mb-20">
          <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">Why AsterionDB?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white border border-gray-200 rounded-lg p-8 hover:shadow-lg transition-shadow duration-300">
              <div className="bg-blue-100 rounded-lg w-12 h-12 flex items-center justify-center mb-4">
                <Shield className="w-6 h-6 text-blue-700" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Proven Security</h3>
              <p className="text-gray-600">
                Our Zero-Trust architecture has been briefed to federal agencies and aligns with DoD cybersecurity frameworks.
              </p>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg p-8 hover:shadow-lg transition-shadow duration-300">
              <div className="bg-blue-100 rounded-lg w-12 h-12 flex items-center justify-center mb-4">
                <Award className="w-6 h-6 text-blue-700" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Industry Recognition</h3>
              <p className="text-gray-600">
                Trusted by organizations in healthcare, government, finance, and legal sectors for their most critical data.
              </p>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg p-8 hover:shadow-lg transition-shadow duration-300">
              <div className="bg-blue-100 rounded-lg w-12 h-12 flex items-center justify-center mb-4">
                <Zap className="w-6 h-6 text-blue-700" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Revolutionary Technology</h3>
              <p className="text-gray-600">
                Built on Oracle Database, leveraging enterprise-grade reliability with innovative convergence architecture.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-gray-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-6">Ready to Transform Your Data Infrastructure?</h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Join leading organizations that trust AsterionDB for their most critical data needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className="bg-white text-gray-900 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-200 inline-block"
            >
              Contact Us
            </Link>
            <Link
              to="/platform"
              className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-gray-800 transition-colors duration-200 inline-block"
            >
              Learn More
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
