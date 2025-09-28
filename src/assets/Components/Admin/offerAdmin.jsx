import React, { useState, useEffect } from 'react';
import { Wifi, Mail, Globe, Zap, Bell } from 'lucide-react';

export default function ComingSoonPage() {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [pulseAnimation, setPulseAnimation] = useState(true);

  // Pulse animation control
  useEffect(() => {
    const pulseTimer = setInterval(() => {
      setPulseAnimation(prev => !prev);
    }, 2000);

    return () => clearInterval(pulseTimer);
  }, []);

  const handleEmailSubmit = () => {
    if (email.trim() && email.includes('@')) {
      setIsSubscribed(true);
      setEmail('');
      setTimeout(() => setIsSubscribed(false), 3000);
    }
  };

  const features = [
    {
      icon: <Mail size={24} />,
      title: "Smart Email Campaigns",
      description: "Create and send personalized offers to your customers"
    },
    {
      icon: <Wifi size={24} />,
      title: "Internet Plan Management",
      description: "Manage your internet service offerings with ease"
    },
    {
      icon: <Globe size={24} />,
      title: "Customer Targeting",
      description: "Reach the right audience with precision targeting"
    },
    {
      icon: <Zap size={24} />,
      title: "Real-time Analytics",
      description: "Track campaign performance and engagement"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-32 h-32 bg-black opacity-5 rounded-full animate-pulse"></div>
        <div className="absolute top-40 right-20 w-20 h-20 bg-gray-300 opacity-10 rounded-full animate-bounce"></div>
        <div className="absolute bottom-20 left-1/4 w-16 h-16 bg-black opacity-5 rounded-full animate-pulse delay-1000"></div>
        <div className="absolute bottom-40 right-1/3 w-24 h-24 bg-gray-400 opacity-8 rounded-full animate-bounce delay-500"></div>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 py-12">
        {/* Header Section */}
        <div className="text-center mb-16">
          <div className="flex justify-center mb-6">
            <div className={`bg-black text-white p-4 rounded-full transition-transform duration-1000 ${
              pulseAnimation ? 'scale-110 shadow-2xl' : 'scale-100 shadow-lg'
            }`}>
              <Wifi size={48} />
            </div>
          </div>
          
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-4 animate-fade-in">
            Internet Offers
          </h1>
          <h2 className="text-3xl md:text-4xl font-semibold text-gray-700 mb-6">
            Coming Soon
          </h2>
          
          <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            We're building something amazing for your internet service marketing. 
            Create stunning email campaigns and manage your offers like never before.
          </p>
        </div>

        {/* Main Content Section */}
        <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-12 mb-16 text-center">
          <div className="max-w-2xl mx-auto">
            <div className="bg-gray-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-8">
              <Zap size={40} className="text-black" />
            </div>
            
            <h3 className="text-3xl font-bold text-gray-900 mb-6">
              We're Building Something Amazing
            </h3>
            
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Our team is working hard to create the most intuitive and powerful internet service marketing platform. 
              Soon you'll be able to create stunning email campaigns, manage customer offers, and track performance all in one place.
            </p>
            
            <div className="flex justify-center space-x-8 mb-8">
              <div className="text-center">
                <div className="w-12 h-12 bg-black rounded-full flex items-center justify-center mx-auto mb-2">
                  <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                </div>
                <span className="text-sm text-gray-600">In Development</span>
              </div>
            </div>
          </div>
        </div>

        {/* Features Preview */}
        <div className="mb-16">
          <h3 className="text-3xl font-bold text-gray-900 text-center mb-12">
            What's Coming
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div 
                key={index} 
                className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="bg-gray-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4 text-black">
                  {feature.icon}
                </div>
                <h4 className="text-lg font-semibold text-gray-900 mb-2">
                  {feature.title}
                </h4>
                <p className="text-gray-600 text-sm">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Email Subscription */}
        <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-8 text-center">
          <Bell size={32} className="mx-auto mb-4 text-black" />
          <h3 className="text-2xl font-semibold text-gray-900 mb-4">
            Be the First to Know
          </h3>
          <p className="text-gray-600 mb-8 max-w-md mx-auto">
            Subscribe to get notified when we launch and receive exclusive early access.
          </p>
          
          {!isSubscribed ? (
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                className="flex-1 px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
              />
              <button
                onClick={handleEmailSubmit}
                className="bg-black hover:bg-gray-800 text-white px-8 py-3 rounded-lg font-medium transition-colors duration-200 flex items-center justify-center gap-2"
              >
                <Mail size={18} />
                Notify Me
              </button>
            </div>
          ) : (
            <div className="bg-green-50 border border-green-200 rounded-lg p-4 max-w-md mx-auto">
              <div className="flex items-center justify-center gap-2 text-green-800">
                <div className="w-5 h-5 bg-green-500 rounded-full flex items-center justify-center">
                  <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                </div>
                <span className="font-medium">Thanks! We'll keep you updated.</span>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="mt-16 text-center">
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 max-w-2xl mx-auto">
            <p className="text-blue-800">
              <strong>Coming Soon:</strong> A comprehensive platform to create, manage, and track your internet service promotional campaigns with advanced email automation and customer targeting.
            </p>
          </div>
        </div>
      </div>

      {/* Loading Animation Overlay */}
      <div className="absolute bottom-8 right-8">
        <div className="bg-white rounded-full p-4 shadow-lg animate-bounce">
          <div className="w-6 h-6 border-2 border-black border-t-transparent rounded-full animate-spin"></div>
        </div>
      </div>
    </div>
  );
}