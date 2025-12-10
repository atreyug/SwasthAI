import React from 'react';
import { Phone, AlertTriangle, MapPin, Clock, Heart, Shield } from 'lucide-react';

const EmergencyContacts: React.FC = () => {
  const emergencyContacts = [
    {
      service: 'Emergency Medical Services',
      number: '108',
      description: 'For life-threatening emergencies requiring immediate medical attention',
      icon: Heart,
      color: 'bg-red-600 hover:bg-red-700'
    },
    {
      service: 'Poison Control Center',
      number: '1-800-222-1222',
      description: 'For poisoning emergencies and toxic exposure incidents',
      icon: Shield,
      color: 'bg-orange-600 hover:bg-orange-700'
    },
    {
      service: 'Crisis Text Line',
      number: 'Text HOME to 741741',
      description: 'Free, 24/7 support for people in crisis via text message',
      icon: Phone,
      color: 'bg-blue-600 hover:bg-blue-700'
    },
    {
      service: 'National Suicide Prevention Lifeline',
      number: '112',
      description: '24/7 emotional support for people in suicidal crisis',
      icon: Heart,
      color: 'bg-purple-600 hover:bg-purple-700'
    }
  ];

  const emergencySymptoms = [
    {
      category: 'Cardiac Emergency',
      symptoms: [
        'Chest pain or pressure',
        'Difficulty breathing',
        'Sudden severe headache',
        'Loss of consciousness'
      ],
      urgency: 'Call 911 immediately'
    },
    {
      category: 'Stroke Signs',
      symptoms: [
        'Sudden numbness or weakness',
        'Confusion or trouble speaking',
        'Sudden trouble seeing',
        'Sudden severe headache'
      ],
      urgency: 'Call 911 immediately'
    },
    {
      category: 'Severe Allergic Reaction',
      symptoms: [
        'Difficulty breathing',
        'Swelling of face/throat',
        'Rapid pulse',
        'Dizziness or fainting'
      ],
      urgency: 'Call 911 immediately'
    },
    {
      category: 'Mental Health Crisis',
      symptoms: [
        'Thoughts of self-harm',
        'Severe depression',
        'Panic attacks',
        'Substance abuse emergency'
      ],
      urgency: 'Call 988 or go to emergency room'
    }
  ];

  const emergencyPreparation = [
    {
      title: 'Create an Emergency Kit',
      items: [
        'First aid supplies',
        'Prescription medications',
        'Emergency contact list',
        'Important medical documents',
        'Flashlight and batteries',
        'Non-perishable food and water'
      ]
    },
    {
      title: 'Know Your Medical Information',
      items: [
        'Current medications and dosages',
        'Allergies and medical conditions',
        'Emergency contacts',
        'Healthcare provider information',
        'Insurance information',
        'Blood type and medical history'
      ]
    }
  ];

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="bg-red-100 p-4 rounded-full inline-block mb-6">
            <AlertTriangle className="h-12 w-12 text-red-600" />
          </div>
          <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Emergency Health Resources
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Quick access to emergency contacts, warning signs, and preparation guidelines. 
            In a medical emergency, every second counts.
          </p>
        </div>

        {/* Emergency Banner */}
        <div className="bg-red-50 border-l-4 border-red-500 p-6 mb-12 rounded-lg">
          <div className="flex items-start space-x-3">
            <AlertTriangle className="h-6 w-6 text-red-500 flex-shrink-0 mt-1" />
            <div>
              <h3 className="text-lg font-semibold text-red-800 mb-2">
                If you're experiencing a medical emergency, call 911 immediately
              </h3>
              <p className="text-red-700">
                Don't wait to seek help. This information is for reference only and should not 
                replace immediate emergency medical care when needed.
              </p>
            </div>
          </div>
        </div>

        {/* Emergency Contacts */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Emergency Contacts</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {emergencyContacts.map((contact, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100"
              >
                <div className="flex items-start space-x-4">
                  <div className={`p-3 rounded-xl ${contact.color}`}>
                    <contact.icon className="h-6 w-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{contact.service}</h3>
                    <div className="text-2xl font-mono font-bold text-blue-600 mb-3">
                      {contact.number}
                    </div>
                    <p className="text-gray-600 text-sm leading-relaxed">{contact.description}</p>
                    <button className="mt-4 bg-gray-100 hover:bg-gray-200 text-gray-800 px-4 py-2 rounded-lg font-medium transition-colors duration-200 flex items-center space-x-2">
                      <Phone className="h-4 w-4" />
                      <span>Call Now</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Emergency Symptoms */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">When to Seek Emergency Care</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {emergencySymptoms.map((category, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-6 shadow-lg border border-red-200"
              >
                <div className="flex items-center space-x-3 mb-4">
                  <AlertTriangle className="h-6 w-6 text-red-600" />
                  <h3 className="text-xl font-bold text-gray-900">{category.category}</h3>
                </div>
                <ul className="space-y-2 mb-4">
                  {category.symptoms.map((symptom, symptomIndex) => (
                    <li key={symptomIndex} className="flex items-center space-x-2">
                      <div className="h-2 w-2 bg-red-500 rounded-full" />
                      <span className="text-gray-700">{symptom}</span>
                    </li>
                  ))}
                </ul>
                <div className="bg-red-50 rounded-lg p-3 border border-red-200">
                  <p className="text-red-800 font-semibold text-sm">
                    Action: {category.urgency}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Emergency Preparation */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Emergency Preparedness</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {emergencyPreparation.map((section, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100"
              >
                <h3 className="text-xl font-bold text-gray-900 mb-4">{section.title}</h3>
                <ul className="space-y-3">
                  {section.items.map((item, itemIndex) => (
                    <li key={itemIndex} className="flex items-start space-x-3">
                      <div className="bg-green-100 p-1 rounded-full mt-0.5">
                        <div className="h-2 w-2 bg-green-600 rounded-full" />
                      </div>
                      <span className="text-gray-700">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Additional Resources */}
        <section className="bg-blue-50 rounded-2xl p-8 border border-blue-200">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Additional Resources</h2>
            <p className="text-xl text-gray-600">More ways to get help and support</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-xl p-6 text-center">
              <MapPin className="h-8 w-8 text-blue-600 mx-auto mb-3" />
              <h3 className="font-semibold text-gray-900 mb-2">Find Hospitals</h3>
              <p className="text-gray-600 text-sm">Locate nearby emergency rooms and urgent care centers</p>
            </div>
            <div className="bg-white rounded-xl p-6 text-center">
              <Clock className="h-8 w-8 text-blue-600 mx-auto mb-3" />
              <h3 className="font-semibold text-gray-900 mb-2">24/7 Nurse Line</h3>
              <p className="text-gray-600 text-sm">Many insurance plans offer free 24/7 nurse consultation</p>
            </div>
            <div className="bg-white rounded-xl p-6 text-center">
              <Phone className="h-8 w-8 text-blue-600 mx-auto mb-3" />
              <h3 className="font-semibold text-gray-900 mb-2">Telehealth Services</h3>
              <p className="text-gray-600 text-sm">Virtual medical consultations for non-emergency situations</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default EmergencyContacts;