import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone } from 'lucide-react';
import moment from "moment-timezone"

const Footer: React.FC = () => {
  let year = moment(Date.now()).format('yyyy');
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1">
            <div className="flex items-center space-x-2 mb-4">
              <img
                src="/horizontalLogoTransparentBack.png"
                alt="AsterionDB Logo - Revolutionary Zero-Trust Database Platform"
                className="h-8 w-auto brightness-0 invert opacity-80"
                width={350}
                height={75}
                loading="lazy"
              />
            </div>
            <p className="text-gray-400 mb-4">
              Revolutionizing data management by moving at-risk unstructured data and business logic into the secure Oracle database layer.
            </p>
            <div className="flex items-center space-x-2 text-gray-400 mb-2">
              <Mail className="h-4 w-4" />
              <a href="mailto:sales@asteriondb.com" className="hover:text-white transition-colors">
                sales@asteriondb.com
              </a>
           </div>
{/*            <div className="flex items-center space-x-2 text-gray-400 mb-2">
              <Phone className="h-4 w-4" />
              <span>1-800-ASTERION</span>
            </div> */}
          </div> 

          <div>
            <h3 className="text-lg font-semibold mb-4">Products</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/platform" className="text-gray-400 hover:text-white transition-colors">
                  Platform
                </Link>
              </li>
              <li>
                <Link to="/trace" className="text-gray-400 hover:text-white transition-colors">
                  Trace
                </Link>
              </li>
              <li>
                <Link to="/security" className="text-gray-400 hover:text-white transition-colors">
                  Security
                </Link>
              </li>
              <li>
                <Link to="/pricing" className="text-gray-400 hover:text-white transition-colors">
                  Pricing
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Industries</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/solutions#government-defense" className="text-gray-400 hover:text-white transition-colors">
                  Government & Defense
                </Link>
              </li>
              <li>
                <Link to="/solutions#banking-finance" className="text-gray-400 hover:text-white transition-colors">
                  Banking & Finance
                </Link>
              </li>
              <li>
                <Link to="/solutions#healthcare" className="text-gray-400 hover:text-white transition-colors">
                  Healthcare
                </Link>
              </li>
              <li>
                <Link to="/solutions#courts-law" className="text-gray-400 hover:text-white transition-colors">
                  Courts & Law
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Company</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/blog" className="text-gray-400 hover:text-white transition-colors">
                  Blog
                </Link>
              </li>
              <li>
                <Link to="/videos" className="text-gray-400 hover:text-white transition-colors">
                  Videos
                </Link>
              </li>
              <li>
                <Link to="/resources" className="text-gray-400 hover:text-white transition-colors">
                  Resources
                </Link>
              </li>
              <li>
                <Link to="/resources#faq" className="text-gray-400 hover:text-white transition-colors">
                  FAQ
                </Link>
              </li>
              <li>
                <a href="mailto:sales@asteriondb.com" className="text-gray-400 hover:text-white transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="text-center md:text-left text-gray-400">
              <p>©{year} Asterion Database Technology Group, LLC. All rights reserved. | <a href="https://cloud-eval.asteriondb.com/streaming/streamObject?YMG8YTBDD8LR8SEC80DL3ZHEZT8KOYJH" className="text-gray-400 hover:text-white transition-colors">Privacy Policy</a> | Terms of Service | <Link to="/admin" className="text-gray-400 hover:text-white transition-colors">Admin</Link></p>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-gray-400 text-sm font-semibold">Official Oracle Partner</span>
              <img
                src="/PoweredbyOracle.png"
                alt="Powered by Oracle Cloud - Official Oracle Partner"
                className="h-36 w-auto"
                width={300}
                height={144}
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;