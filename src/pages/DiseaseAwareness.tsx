import React, { useState } from 'react';
import { Search, AlertTriangle, Heart, Thermometer, Shield, TrendingUp } from 'lucide-react';

const DiseaseAwareness: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  
  const diseases = [
    {
      id: 1,
      name: 'COVID-19',
      category: 'Infectious Disease',
      icon: Shield,
      prevalence: 'Global pandemic',
      symptoms: ['Fever', 'Cough', 'Shortness of breath', 'Loss of taste/smell'],
      prevention: ['Vaccination', 'Mask wearing', 'Social distancing', 'Hand hygiene'],
      riskFactors: ['Age over 65', 'Chronic conditions', 'Immunocompromised'],
      urgency: 'high'
    },
    {
      id: 2,
      name: 'Heart Disease',
      category: 'Cardiovascular',
      icon: Heart,
      prevalence: 'Leading cause of death globally',
      symptoms: ['Chest pain', 'Shortness of breath', 'Fatigue', 'Irregular heartbeat'],
      prevention: ['Regular exercise', 'Healthy diet', 'No smoking', 'Stress management'],
      riskFactors: ['High blood pressure', 'High cholesterol', 'Diabetes', 'Obesity'],
      urgency: 'high'
    },
    {
      id: 3,
      name: 'Diabetes',
      category: 'Metabolic',
      icon: TrendingUp,
      prevalence: '537 million adults worldwide',
      symptoms: ['Increased thirst', 'Frequent urination', 'Fatigue', 'Blurred vision'],
      prevention: ['Healthy diet', 'Regular exercise', 'Weight management', 'Regular checkups'],
      riskFactors: ['Family history', 'Obesity', 'Sedentary lifestyle', 'Age'],
      urgency: 'medium'
    },
    {
      id: 4,
      name: 'Hypertension',
      category: 'Cardiovascular',
      icon: Heart,
      prevalence: '1.28 billion adults globally',
      symptoms: ['Often no symptoms', 'Headaches', 'Dizziness', 'Nosebleeds'],
      prevention: ['Low sodium diet', 'Regular exercise', 'Limit alcohol', 'Manage stress'],
      riskFactors: ['Age', 'Family history', 'Obesity', 'High sodium intake'],
      urgency: 'medium'
    },
    {
      id: 5,
      name: 'Influenza',
      category: 'Infectious Disease',
      icon: Thermometer,
      prevalence: 'Seasonal outbreaks',
      symptoms: ['Fever', 'Cough', 'Body aches', 'Fatigue'],
      prevention: ['Annual vaccination', 'Hand hygiene', 'Avoid close contact', 'Stay home when sick'],
      riskFactors: ['Age extremes', 'Chronic conditions', 'Pregnancy', 'Weak immune system'],
      urgency: 'low'
    },
    {
      id: 6,
      name: 'Depression',
      category: 'Mental Health',
      icon: AlertTriangle,
      prevalence: '280 million people worldwide',
      symptoms: ['Persistent sadness', 'Loss of interest', 'Fatigue', 'Sleep changes'],
      prevention: ['Regular exercise', 'Social connections', 'Stress management', 'Healthy lifestyle'],
      riskFactors: ['Family history', 'Trauma', 'Chronic illness', 'Substance abuse'],
      urgency: 'medium'
    }
  ];

  const filteredDiseases = diseases.filter(disease =>
    disease.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    disease.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getUrgencyColor = (urgency: string) => {
    switch (urgency) {
      case 'high': return 'border-red-200 bg-red-50';
      case 'medium': return 'border-yellow-200 bg-yellow-50';
      case 'low': return 'border-green-200 bg-green-50';
      default: return 'border-gray-200 bg-gray-50';
    }
  };

  const getUrgencyBadge = (urgency: string) => {
    switch (urgency) {
      case 'high': return 'bg-red-100 text-red-800 border-red-200';
      case 'medium': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'low': return 'bg-green-100 text-green-800 border-green-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Disease Awareness & Prevention
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Stay informed about common diseases, their symptoms, and prevention strategies. 
            Knowledge is your first line of defense against health issues.
          </p>
        </div>

        {/* Search */}
        <div className="mb-12">
          <div className="relative max-w-2xl mx-auto">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
            <input
              type="text"
              placeholder="Search diseases by name or category..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent text-lg"
            />
          </div>
        </div>

        {/* Disease Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {filteredDiseases.map((disease) => (
            <div
              key={disease.id}
              className={`rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border-2 ${getUrgencyColor(disease.urgency)}`}
            >
              <div className="flex items-start justify-between mb-6">
                <div className="flex items-center space-x-4">
                  <div className="bg-blue-100 p-3 rounded-xl">
                    <disease.icon className="h-8 w-8 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900">{disease.name}</h3>
                    <p className="text-gray-600">{disease.category}</p>
                  </div>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getUrgencyBadge(disease.urgency)}`}>
                  {disease.urgency.toUpperCase()} PRIORITY
                </span>
              </div>

              <div className="space-y-6">
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Prevalence</h4>
                  <p className="text-gray-700">{disease.prevalence}</p>
                </div>

                <div>
                  <h4 className="font-semibold text-gray-900 mb-3">Common Symptoms</h4>
                  <div className="grid grid-cols-2 gap-2">
                    {disease.symptoms.map((symptom, index) => (
                      <div key={index} className="bg-white rounded-lg px-3 py-2 text-sm text-gray-700 border">
                        {symptom}
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold text-gray-900 mb-3">Prevention Strategies</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {disease.prevention.map((prevention, index) => (
                      <div key={index} className="bg-green-50 rounded-lg px-3 py-2 text-sm text-green-800 border border-green-200">
                        {prevention}
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold text-gray-900 mb-3">Risk Factors</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {disease.riskFactors.map((factor, index) => (
                      <div key={index} className="bg-orange-50 rounded-lg px-3 py-2 text-sm text-orange-800 border border-orange-200">
                        {factor}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredDiseases.length === 0 && (
          <div className="text-center py-12">
            <AlertTriangle className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No diseases found</h3>
            <p className="text-gray-600">Try searching with different keywords or browse all available information.</p>
          </div>
        )}

        {/* Health Tips */}
        <section className="bg-gradient-to-r from-blue-600 to-teal-600 rounded-2xl p-8 text-white">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold mb-4">General Health Tips</h2>
            <p className="text-xl text-blue-100">Simple steps to maintain good health and prevent disease</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              'Exercise regularly - at least 150 minutes per week',
              'Eat a balanced diet rich in fruits and vegetables',
              'Get adequate sleep - 7-9 hours per night',
              'Stay hydrated - drink plenty of water daily',
              'Practice good hygiene - wash hands frequently',
              'Manage stress through relaxation techniques',
              'Avoid tobacco and limit alcohol consumption',
              'Get regular health checkups and screenings'
            ].map((tip, index) => (
              <div key={index} className="bg-white bg-opacity-20 rounded-lg p-4">
                <p className="text-white text-sm">{tip}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default DiseaseAwareness;