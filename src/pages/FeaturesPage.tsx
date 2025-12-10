import React from 'react';
import { 
  MessageCircle, Brain, Shield, Clock, Globe, UserCheck, 
  FileText, Phone, Zap, Heart, CheckCircle, ArrowRight 
} from 'lucide-react';

const FeaturesPage: React.FC = () => {
  const mainFeatures = [
    {
      icon: Brain,
      title: 'AI-Powered Health Consultation',
      description: 'Advanced machine learning algorithms trained on vast medical databases provide accurate health guidance and symptom assessment.',
      details: [
        'Natural language processing for easy communication',
        'Symptom analysis and preliminary assessment',
        'Personalized health recommendations',
        'Evidence-based medical information'
      ]
    },
    {
      icon: Shield,
      title: 'Disease Prevention & Awareness',
      description: 'Comprehensive disease information and prevention strategies to help you stay healthy and informed about various health conditions.',
      details: [
        'Detailed disease information database',
        'Prevention strategies and tips',
        'Risk factor assessments',
        'Early warning signs recognition'
      ]
    },
    {
      icon: Clock,
      title: '24/7 Availability',
      description: 'Round-the-clock access to health information and guidance, ensuring you can get help whenever you need it most.',
      details: [
        'Instant responses to health queries',
        'No appointment scheduling required',
        'Available during emergencies',
        'Consistent service quality'
      ]
    },
    {
      icon: Globe,
      title: 'Multi-Language Support',
      description: 'Break down language barriers with support for multiple languages, making healthcare accessible to diverse communities.',
      details: [
        'Support for 15+ languages',
        'Cultural health considerations',
        'Localized health information',
        'Inclusive healthcare access'
      ]
    }
  ];

  const additionalFeatures = [
    {
      icon: UserCheck,
      title: 'Privacy Protection',
      description: 'Your health information is completely private and secure. We never store personal medical data.',
    },
    {
      icon: FileText,
      title: 'Health Resources',
      description: 'Access to comprehensive health resources, guides, and educational materials.',
    },
    {
      icon: Phone,
      title: 'Emergency Guidance',
      description: 'Immediate guidance for health emergencies and when to seek professional medical care.',
    },
    {
      icon: Zap,
      title: 'Instant Responses',
      description: 'Get immediate answers to your health questions without waiting times.',
    }
  ];

  const useCases = [
    {
      title: 'Symptom Assessment',
      description: 'Get preliminary assessments of symptoms and guidance on next steps.',
      example: 'Experiencing unusual fatigue? Get personalized advice on potential causes and when to consult a doctor.'
    },
    {
      title: 'Medication Information',
      description: 'Learn about medications, side effects, and interactions.',
      example: 'Understand your prescribed medications and potential side effects to monitor.'
    },
    {
      title: 'Preventive Care',
      description: 'Receive guidance on preventive measures and healthy lifestyle choices.',
      example: 'Get personalized tips for preventing diabetes based on your risk factors.'
    },
    {
      title: 'Mental Health Support',
      description: 'Access mental health resources and coping strategies.',
      example: 'Find evidence-based techniques for managing stress and anxiety.'
    }
  ];

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Comprehensive Health Features
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Discover how HealthBot AI combines cutting-edge technology with medical expertise 
            to provide reliable, accessible healthcare guidance for everyone.
          </p>
        </div>

        {/* Main Features */}
        <section className="mb-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {mainFeatures.map((feature, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-8 shadow-xl border border-gray-100 hover:shadow-2xl transition-all duration-300"
              >
                <div className="flex items-start space-x-4">
                  <div className="bg-gradient-to-r from-blue-100 to-teal-100 p-4 rounded-xl">
                    <feature.icon className="h-8 w-8 text-blue-600" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                    <p className="text-gray-600 mb-6 leading-relaxed">{feature.description}</p>
                    <ul className="space-y-2">
                      {feature.details.map((detail, detailIndex) => (
                        <li key={detailIndex} className="flex items-center space-x-3">
                          <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                          <span className="text-gray-700">{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Additional Features Grid */}
        <section className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Additional Capabilities</h2>
            <p className="text-xl text-gray-600">More ways HealthBot AI supports your health journey</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {additionalFeatures.map((feature, index) => (
              <div
                key={index}
                className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 border border-gray-100"
              >
                <div className="bg-gradient-to-r from-blue-100 to-teal-100 p-3 rounded-lg inline-block mb-4">
                  <feature.icon className="h-6 w-6 text-blue-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Use Cases */}
        <section className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Real-World Applications</h2>
            <p className="text-xl text-gray-600">See how HealthBot AI can help in various health scenarios</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {useCases.map((useCase, index) => (
              <div
                key={index}
                className="bg-gradient-to-r from-blue-50 to-teal-50 rounded-xl p-6 border border-blue-100"
              >
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{useCase.title}</h3>
                <p className="text-gray-700 mb-4 leading-relaxed">{useCase.description}</p>
                <div className="bg-white rounded-lg p-4 border-l-4 border-blue-500">
                  <p className="text-sm text-gray-600 italic">
                    <strong>Example:</strong> {useCase.example}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Technology Behind HealthBot */}
        <section className="mb-20 bg-white rounded-2xl p-8 shadow-xl">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Advanced Technology Stack</h2>
            <p className="text-xl text-gray-600">The cutting-edge technology powering HealthBot AI</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-gradient-to-r from-blue-100 to-teal-100 p-6 rounded-full inline-block mb-4">
                <Brain className="h-12 w-12 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Machine Learning</h3>
              <p className="text-gray-600">Advanced ML models trained on medical literature and health data</p>
            </div>
            <div className="text-center">
              <div className="bg-gradient-to-r from-blue-100 to-teal-100 p-6 rounded-full inline-block mb-4">
                <Shield className="h-12 w-12 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Data Security</h3>
              <p className="text-gray-600">Enterprise-grade security ensuring your privacy and data protection</p>
            </div>
            <div className="text-center">
              <div className="bg-gradient-to-r from-blue-100 to-teal-100 p-6 rounded-full inline-block mb-4">
                <Heart className="h-12 w-12 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Medical Expertise</h3>
              <p className="text-gray-600">Validated by healthcare professionals and medical experts</p>
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="bg-gradient-to-r from-blue-600 to-teal-600 rounded-2xl p-8 text-center text-white">
          <h2 className="text-3xl font-bold mb-4">Ready to Experience HealthBot AI?</h2>
          <p className="text-xl text-blue-100 mb-6 max-w-2xl mx-auto">
            Join thousands of users who trust HealthBot AI for reliable health information and guidance.
          </p>
          <button className="bg-white text-blue-600 px-8 py-4 rounded-xl font-semibold text-lg hover:shadow-lg transform hover:scale-105 transition-all duration-200 flex items-center justify-center space-x-2 mx-auto">
            <MessageCircle className="h-5 w-5" />
            <span>Start Your Health Journey</span>
            <ArrowRight className="h-5 w-5" />
          </button>
        </section>
      </div>
    </div>
  );
};

export default FeaturesPage;