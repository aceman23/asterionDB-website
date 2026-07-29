import React from 'react';
import { Check, X, Star, Users, Building, Zap } from 'lucide-react';

const PricingPage: React.FC = () => {
  const createEmailLink = (tierName: string, price: string, period: string) => {
    const subject = `AsterionDB ${tierName} Inquiry - ${price}${period ? '/' + period : ''}`;
    const body = `I am interested in the AsterionDB ${tierName} plan.\n\nPlease provide me with more information.\n\nName: \nOrganization: \nEmail: \nTel Number: `;
    return `mailto:sales@asteriondb.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const pricingTiers = [
    {
      name: 'Development & Evaluation',
      price: 'Free',
      period: '',
      description: 'Use with Oracle\'s Always Free products for development and evaluation',
      icon: Zap,
      features: [
        'Oracle Always Free compatibility',
        'Full platform functionality',
        'Complimentary email support',
        'Initial installation assistance',
        'Development environment setup',
        'Documentation and guides'
      ],
      limitations: [
        'Development use only',
        'Limited to Always Free Oracle resources',
        'No production deployment'
      ],
      cta: 'Start Free Trial',
      popular: false,
      color: 'gray'
    },
    {
      name: 'Proof-of-Concept',
      price: '$25,000',
      period: 'one-time',
      description: '6-month license with no OCPU restrictions for building POC and initial systems',
      icon: Users,
      features: [
        '6-month full license',
        'No OCPU restrictions',
        'Full phone and email support',
        'Professional training included',
        '40 hours of consulting',
        'POC development assistance',
        'Architecture guidance',
        'Best practices consultation'
      ],
      limitations: [
        '6-month time limit',
        'POC and initial systems only'
      ],
      cta: 'Start POC',
      popular: true,
      color: 'blue'
    },
    {
      name: 'Monthly Subscription',
      price: '$4,000',
      period: 'per month per OCPU',
      description: 'Flexible monthly terms for cloud and on-premise installations',
      icon: Building,
      features: [
        'Flexible monthly billing',
        'Full phone and email support',
        'Cloud and on-premise deployment',
        'Scalable OCPU licensing',
        'Monthly contract terms',
        'Professional support',
        'Regular updates included',
        'Security patches'
      ],
      limitations: [
        'Monthly commitment required',
        'Per-OCPU pricing'
      ],
      cta: 'Subscribe Monthly',
      popular: false,
      color: 'green'
    },
    {
      name: 'Perpetual License',
      price: '$40,000',
      period: 'per year per OCPU',
      description: 'Annual license for on-premise and cloud installations with full enterprise support',
      icon: Star,
      features: [
        'Annual perpetual licensing',
        'Full phone and email support',
        'Cloud and on-premise flexibility',
        'Enterprise-grade SLA',
        'Priority technical support',
        '40 hours training and on-boarding',
        'Dedicated customer success',
        'Advanced integration support'
      ],
      limitations: [
        'Annual commitment',
        'Enterprise on-boarding fee may apply'
      ],
      cta: 'Contact Sales',
      popular: false,
      color: 'purple'
    }
  ];

  const getColorClasses = (color: string, popular: boolean = false) => {
    const colors = {
      gray: {
        bg: 'bg-gray-50',
        border: popular ? 'border-gray-400' : 'border-gray-200',
        icon: 'text-gray-600',
        button: 'bg-gray-600 hover:bg-gray-700',
        accent: 'text-gray-600'
      },
      blue: {
        bg: 'bg-blue-50',
        border: popular ? 'border-blue-500 shadow-blue-200 shadow-lg' : 'border-blue-200',
        icon: 'text-blue-600',
        button: 'bg-blue-600 hover:bg-blue-700',
        accent: 'text-blue-600'
      },
      green: {
        bg: 'bg-green-50',
        border: popular ? 'border-green-400' : 'border-green-200',
        icon: 'text-green-600',
        button: 'bg-green-600 hover:bg-green-700',
        accent: 'text-green-600'
      },
      purple: {
        bg: 'bg-purple-50',
        border: popular ? 'border-purple-400' : 'border-purple-200',
        icon: 'text-purple-600',
        button: 'bg-purple-600 hover:bg-purple-700',
        accent: 'text-purple-600'
      }
    };
    return colors[color as keyof typeof colors];
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-900 via-slate-800 to-slate-700 text-white relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-32 h-32 bg-blue-600 rounded-full opacity-10 animate-float"></div>
          <div className="absolute top-40 right-20 w-24 h-24 bg-blue-500 rounded-full opacity-20 animate-float" style={{animationDelay: '2s'}}></div>
          <div className="absolute bottom-20 left-1/4 w-16 h-16 bg-blue-400 rounded-full opacity-15 animate-float" style={{animationDelay: '4s'}}></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="max-w-4xl scroll-animate">
            <div className="inline-flex items-center bg-blue-900/30 border border-blue-500/30 rounded-full px-4 py-2 mb-6">
              <span className="text-blue-300 font-medium">Enterprise Pricing</span>
            </div>
            <h1 className="text-5xl lg:text-6xl font-bold leading-tight mb-6">
              Flexible Pricing.
              <span className="block text-blue-300 mt-2">For Your Enterprise Needs.</span>
            </h1>
            <p className="text-xl text-slate-200 mb-10 leading-relaxed max-w-3xl">
              AsterionDB is mission-critical, enterprise-grade software priced accordingly. 
              Our "land and expand" solution delivers increasing value as your implementation grows.
            </p>
            <div className="bg-blue-900/30 border border-blue-500/20 rounded-lg p-6 max-w-2xl">
              <p className="text-slate-200 font-medium">
                All pricing is the same for cloud and on-premise installations. 
                Enterprise tiers include comprehensive on-boarding with 40 hours of training and support.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Tiers */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-4 gap-8">
            {pricingTiers.map((tier, index) => {
              const colorClasses = getColorClasses(tier.color, tier.popular);
              const IconComponent = tier.icon;
              
              return (
                <div 
                  key={index}
                  className={`
                    bg-white rounded-lg border-2 ${colorClasses.border} 
                    ${colorClasses.bg} relative overflow-hidden
                    ${tier.popular ? 'transform scale-105' : ''}
                  `}
                >
                  {tier.popular && (
                    <div className="absolute top-0 left-0 right-0 bg-blue-600 text-white text-center py-2 text-sm font-semibold">
                      Most Popular
                    </div>
                  )}
                  
                  <div className={`p-8 ${tier.popular ? 'pt-12' : ''}`}>
                    <div className="text-center mb-8">
                      <IconComponent className={`w-12 h-12 ${colorClasses.icon} mx-auto mb-4`} />
                      <h3 className="text-2xl font-bold text-gray-900 mb-2">{tier.name}</h3>
                      <div className="mb-4">
                        <span className="text-4xl font-bold text-gray-900">{tier.price}</span>
                        {tier.period && <span className="text-gray-600 ml-2">/{tier.period}</span>}
                      </div>
                      <p className="text-gray-600 text-sm">{tier.description}</p>
                    </div>

                    <div className="mb-8">
                      <h4 className="font-semibold text-gray-900 mb-4">Features Included:</h4>
                      <ul className="space-y-3">
                        {tier.features.map((feature, featureIndex) => (
                          <li key={featureIndex} className="flex items-start space-x-3">
                            <Check className={`w-5 h-5 ${colorClasses.accent} flex-shrink-0 mt-0.5`} />
                            <span className="text-gray-700 text-sm">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {tier.limitations.length > 0 && (
                      <div className="mb-8">
                        <h4 className="font-semibold text-gray-900 mb-4">Limitations:</h4>
                        <ul className="space-y-3">
                          {tier.limitations.map((limitation, limitIndex) => (
                            <li key={limitIndex} className="flex items-start space-x-3">
                              <X className="w-5 h-5 text-gray-400 flex-shrink-0 mt-0.5" />
                              <span className="text-gray-600 text-sm">{limitation}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    <a
                      href={createEmailLink(tier.name, tier.price, tier.period)}
                      className={`block w-full ${colorClasses.button} text-white py-4 rounded-lg font-semibold transition-colors duration-200 text-center`}
                    >
                      {tier.cta}
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Pricing Notes */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">Pricing Details & Notes</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Important information about AsterionDB licensing, support, and implementation
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="bg-blue-50 rounded-lg p-8">
              <h3 className="text-2xl font-bold text-blue-900 mb-4">Licensing Model</h3>
              <ul className="space-y-3 text-blue-800">
                <li>• Pricing is per Oracle CPU (OCPU)</li>
                <li>• Same pricing for cloud and on-premise</li>
                <li>• No hidden fees or surprise costs</li>
                <li>• Transparent, predictable pricing</li>
                <li>• Volume discounts available</li>
              </ul>
            </div>

            <div className="bg-green-50 rounded-lg p-8">
              <h3 className="text-2xl font-bold text-green-900 mb-4">Support Included</h3>
              <ul className="space-y-3 text-green-800">
                <li>• Full phone and email support</li>
                <li>• Professional installation assistance</li>
                <li>• Regular security updates</li>
                <li>• Documentation and training materials</li>
                <li>• Priority technical assistance</li>
              </ul>
            </div>

            <div className="bg-purple-50 rounded-lg p-8">
              <h3 className="text-2xl font-bold text-purple-900 mb-4">Enterprise On-boarding</h3>
              <ul className="space-y-3 text-purple-800">
                <li>• 40 hours of professional training</li>
                <li>• Architecture planning sessions</li>
                <li>• Best practices consultation</li>
                <li>• Custom implementation guidance</li>
                <li>• Dedicated customer success manager</li>
              </ul>
            </div>
          </div>

          <div className="mt-16 bg-gray-100 rounded-lg p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center">Enterprise Considerations</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h4 className="font-semibold text-gray-900 mb-3">On-boarding Process</h4>
                <p className="text-gray-700 mb-4">
                  Enterprise tiers may include a one-time on-boarding fee that covers comprehensive training, 
                  architectural planning, and implementation support to ensure successful deployment.
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 mb-3">Custom Pricing</h4>
                <p className="text-gray-700 mb-4">
                  Large enterprise deployments may qualify for custom pricing arrangements. 
                  Contact our sales team to discuss volume discounts and multi-year agreements.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Get Started?</h2>
          <p className="text-xl text-gray-100 mb-8 max-w-3xl mx-auto">
            Contact our sales team for a specific price quote tailored to your organization's needs. 
            We'll help you choose the right licensing model and provide a detailed implementation plan.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={createEmailLink('Custom Enterprise Plan', 'Custom Pricing', '')}
              className="bg-white text-gray-900 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-200"
            >
              Contact Us for a Specific Price Quote
            </a>
            <a
              href="https://calendly.com/s-guilford/have-a-chat-w-steve" target="_blank"
              className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-gray-800 transition-colors duration-200"
            >
              Schedule Consultation
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default PricingPage;