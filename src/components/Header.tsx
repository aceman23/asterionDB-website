import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown, ChevronRight } from 'lucide-react';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isResourcesOpen, setIsResourcesOpen] = useState(false);
  const [isSupportOpen, setIsSupportOpen] = useState(false);
  const [isMobileSupportOpen, setIsMobileSupportOpen] = useState(false);
  const [closeTimeout, setCloseTimeout] = useState<NodeJS.Timeout | null>(null);
  const [supportCloseTimeout, setSupportCloseTimeout] = useState<NodeJS.Timeout | null>(null);
  const location = useLocation();

  const navigation = [
    { name: 'Trace', href: '/trace' },
    { name: 'Platform', href: '/platform' },
    { name: 'Industries', href: '/solutions' },
    { name: 'Security', href: '/security' },
    { name: 'Pricing', href: '/pricing' },
    { name: 'About', href: '/about' },
  ];

  const resourcesItems = [
    { name: 'Resources', href: '/resources' },
    { name: 'FAQ', href: '/resources' },
    { name: 'Blog', href: '/blog' },
    { name: 'News', href: '/news' },
    { name: 'Contact', href: '/contact' },
  ];

  const supportItems = [
    { name: 'Getting Started', href: '/support/getting-started' },
    { name: 'Cloud Installation - Non-Autonomous DB', href: '/support/vm-database-install' },
    { name: 'Stand-Alone Installation Guide', href: '/support/stand-alone-install' },
    { name: 'DbTwig Middle-Tier Adapter', href: '/support/dbtwig-readme' },
    { name: 'Migration / Integration Demo', href: '/support/react-integration-demo' },
    { name: 'RESTAPI Reference', href: '/support/restapi' },
    { name: 'Video Tutorials', href: '/support/tutorials' },
    { name: 'FAQs', href: '/support/faqs' },
  ];
  const isActive = (path: string) => location.pathname === path;

  const handleLinkClick = () => {
    setIsMenuOpen(false);
    setIsResourcesOpen(false);
    setIsSupportOpen(false);
    setIsMobileSupportOpen(false);
    if (closeTimeout) {
      clearTimeout(closeTimeout);
      setCloseTimeout(null);
    }
    if (supportCloseTimeout) {
      clearTimeout(supportCloseTimeout);
      setSupportCloseTimeout(null);
    }
  };

  const handleResourcesEnter = () => {
    if (closeTimeout) {
      clearTimeout(closeTimeout);
      setCloseTimeout(null);
    }
    setIsResourcesOpen(true);
  };

  const handleResourcesLeave = () => {
    const timeout = setTimeout(() => {
      setIsResourcesOpen(false);
      setIsSupportOpen(false);
    }, 150);
    setCloseTimeout(timeout);
  };

  const handleSupportEnter = () => {
    if (supportCloseTimeout) {
      clearTimeout(supportCloseTimeout);
      setSupportCloseTimeout(null);
    }
    if (closeTimeout) {
      clearTimeout(closeTimeout);
      setCloseTimeout(null);
    }
    setIsSupportOpen(true);
  };

  const handleSupportLeave = () => {
    const timeout = setTimeout(() => {
      setIsSupportOpen(false);
    }, 150);
    setSupportCloseTimeout(timeout);
  };

  return (
    <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-50 animate-slide-up">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <Link
              to="/"
              className="flex items-center space-x-2 hover-glow transition-all duration-300"
              onClick={handleLinkClick}
            >
              <img
                src="/AsterionDBLogo350x75.png"
                alt="AsterionDB Logo - Revolutionary Zero-Trust Database Platform"
                className="h-10 w-auto"
                width={350}
                height={75}
              />
            </Link>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            {navigation.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                onClick={handleLinkClick}
                className={`transition-all duration-300 hover-lift ${
                  isActive(item.href)
                    ? 'text-blue-700 font-medium'
                    : 'text-gray-700 hover:text-blue-700'
                }`}
              >
                {item.name}
              </Link>
            ))}

            <div className="relative">
              <button
                onClick={() => setIsResourcesOpen(!isResourcesOpen)}
                onMouseEnter={handleResourcesEnter}
                onMouseLeave={handleResourcesLeave}
                className={`flex items-center transition-all duration-300 hover-lift ${
                  isActive('/resources') || isActive('/blog') || isActive('/contact')
                    ? 'text-blue-700 font-medium'
                    : 'text-gray-700 hover:text-blue-700'
                }`}
                aria-label="Resources menu"
                aria-expanded={isResourcesOpen}
              >
                Resources
                <ChevronDown className="w-4 h-4 ml-1" />
              </button>

              {isResourcesOpen && (
                <div
                  onMouseEnter={handleResourcesEnter}
                  onMouseLeave={handleResourcesLeave}
                  className="absolute top-full left-0 mt-1 w-48 bg-white rounded-md shadow-xl border border-gray-200 py-2 z-50 animate-fade-in"
                >
                  {resourcesItems.map((item) => (
                    <Link
                      key={item.name}
                      to={item.href}
                      onClick={handleLinkClick}
                      className="block px-4 py-2 text-gray-700 hover:bg-blue-50 hover:text-blue-700 transition-colors duration-200"
                    >
                      {item.name}
                    </Link>
                  ))}

                  <div className="my-2 border-t border-gray-100" />

                  <div
                    className="relative"
                    onMouseEnter={handleSupportEnter}
                    onMouseLeave={handleSupportLeave}
                  >
                    <button
                      type="button"
                      onClick={() => setIsSupportOpen(!isSupportOpen)}
                      aria-haspopup="true"
                      aria-expanded={isSupportOpen}
                      className={`w-full flex items-center justify-between px-4 py-2 text-gray-700 hover:bg-blue-50 hover:text-blue-700 transition-colors duration-200 ${
                        isSupportOpen ? 'bg-blue-50 text-blue-700' : ''
                      }`}
                    >
                      <span>Support</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>

                    {isSupportOpen && (
                      <div
                        onMouseEnter={handleSupportEnter}
                        onMouseLeave={handleSupportLeave}
                        className="absolute top-0 left-full ml-1 w-64 bg-white rounded-md shadow-xl border border-gray-200 py-2 z-50 origin-left animate-submenu-in"
                      >
                        {supportItems.map((item) => (
                          <Link
                            key={item.name}
                            to={item.href}
                            onClick={handleLinkClick}
                            className={`block px-4 py-2 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-700 transition-colors duration-200 ${
                              isActive(item.href) ? 'bg-blue-50 text-blue-700 font-medium' : ''
                            }`}
                          >
                            {item.name}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>

            <a
              href="mailto:sales@asteriondb.com?subject=Sales Inquiry - AsterionDB&body=I am interested in learning more about AsterionDB.%0D%0A%0D%0AName: %0D%0AOrganization: %0D%0AEmail: %0D%0ATel Number: %0D%0A%0D%0AArea of Interest:%0D%0A%0D%0APlease provide details about your requirements:"
              className="bg-blue-700 text-white px-4 py-2 rounded-md hover:bg-blue-800 transition-all duration-300 font-medium hover-lift hover-glow"
              onClick={handleLinkClick}
            >
              Contact Sales
            </a>
          </div>

          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-700 hover:text-gray-900"
              aria-label="Toggle navigation menu"
              aria-expanded={isMenuOpen}
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 bg-white border-t border-gray-200">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-blue-700 hover:bg-gray-50"
                  onClick={handleLinkClick}
                >
                  {item.name}
                </Link>
              ))}
              {resourcesItems.map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-blue-700 hover:bg-gray-50"
                  onClick={handleLinkClick}
                >
                  {item.name}
                </Link>
              ))}

              <button
                type="button"
                onClick={() => setIsMobileSupportOpen(!isMobileSupportOpen)}
                aria-expanded={isMobileSupportOpen}
                className="w-full flex items-center justify-between px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-blue-700 hover:bg-gray-50"
              >
                <span>Support</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 ${isMobileSupportOpen ? 'rotate-180' : ''}`}
                />
              </button>
              {isMobileSupportOpen && (
                <div className="pl-4 border-l-2 border-blue-100 ml-3 mb-2 animate-fade-in">
                  {supportItems.map((item) => (
                    <Link
                      key={item.name}
                      to={item.href}
                      className="block px-3 py-2 rounded-md text-sm text-gray-700 hover:text-blue-700 hover:bg-gray-50"
                      onClick={handleLinkClick}
                    >
                      {item.name}
                    </Link>
                  ))}
                </div>
              )}

              <a
                href="mailto:sales@asteriondb.com?subject=Sales Inquiry - AsterionDB&body=I am interested in learning more about AsterionDB.%0D%0A%0D%0AName: %0D%0AOrganization: %0D%0AEmail: %0D%0ATel Number: %0D%0A%0D%0AArea of Interest:%0D%0A%0D%0APlease provide details about your requirements:"
                className="block w-full text-left bg-blue-700 text-white px-3 py-2 rounded-md hover:bg-blue-800 transition-colors duration-200 font-medium mt-2"
                onClick={handleLinkClick}
              >
                Contact Sales
              </a>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;
