import React, { useState } from 'react';
import { Search, AlertCircle, CheckCircle, ArrowRight } from 'lucide-react';

const SymptomChecker = () => {
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [showResults, setShowResults] = useState(false);

  const symptoms = [
    'Headache', 'Fever', 'Cough', 'Fatigue', 'Nausea', 'Dizziness',
    'Chest Pain', 'Shortness of Breath', 'Back Pain', 'Joint Pain',
    'Skin Rash', 'Digestive Issues'
  ];

  const filteredSymptoms = symptoms.filter(symptom =>
    symptom.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const toggleSymptom = (symptom: string) => {
    setSelectedSymptoms(prev =>
      prev.includes(symptom)
        ? prev.filter(s => s !== symptom)
        : [...prev, symptom]
    );
  };

  const handleCheck = () => {
    setShowResults(true);
  };

  const getSeverityLevel = () => {
    if (selectedSymptoms.length === 0) return null;
    if (selectedSymptoms.includes('Chest Pain') || selectedSymptoms.includes('Shortness of Breath')) {
      return 'high';
    }
    if (selectedSymptoms.length >= 3) return 'medium';
    return 'low';
  };

  const severity = getSeverityLevel();

  return (
    <section id="checker" className="py-20 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Symptom Checker</h2>
          <p className="text-xl text-gray-600">
            Select your symptoms to get preliminary health guidance. This is not a substitute for professional medical advice.
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-8">
          <div className="mb-6">
            <div className="relative">
              <Search className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search symptoms..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 mb-8">
            {filteredSymptoms.map((symptom) => (
              <button
                key={symptom}
                onClick={() => toggleSymptom(symptom)}
                className={`p-3 rounded-lg border-2 text-sm font-medium transition-all duration-200 ${
                  selectedSymptoms.includes(symptom)
                    ? 'border-emerald-500 bg-emerald-50 text-emerald-700'
                    : 'border-gray-200 hover:border-emerald-300 hover:bg-emerald-50'
                }`}
              >
                {symptom}
              </button>
            ))}
          </div>

          {selectedSymptoms.length > 0 && (
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Selected Symptoms:</h3>
              <div className="flex flex-wrap gap-2">
                {selectedSymptoms.map((symptom) => (
                  <span
                    key={symptom}
                    className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-emerald-100 text-emerald-800"
                  >
                    {symptom}
                    <button
                      onClick={() => toggleSymptom(symptom)}
                      className="ml-2 hover:text-emerald-600"
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>
            </div>
          )}

          <button
            onClick={handleCheck}
            disabled={selectedSymptoms.length === 0}
            className="w-full bg-emerald-600 text-white py-4 rounded-lg font-semibold hover:bg-emerald-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors duration-200 flex items-center justify-center space-x-2"
          >
            <span>Check Symptoms</span>
            <ArrowRight className="h-5 w-5" />
          </button>

          {showResults && severity && (
            <div className="mt-8 p-6 rounded-lg border-l-4 animate-fadeIn">
              {severity === 'high' && (
                <div className="border-l-red-500 bg-red-50">
                  <div className="flex items-center space-x-2 mb-2">
                    <AlertCircle className="h-6 w-6 text-red-600" />
                    <h4 className="text-lg font-semibold text-red-800">Urgent Attention Needed</h4>
                  </div>
                  <p className="text-red-700 mb-4">
                    Your symptoms may require immediate medical attention. Please consult a healthcare provider or visit an emergency room.
                  </p>
                  <button className="bg-red-600 text-white px-6 py-2 rounded-lg hover:bg-red-700 transition-colors duration-200">
                    Find Emergency Care
                  </button>
                </div>
              )}
              
              {severity === 'medium' && (
                <div className="border-l-yellow-500 bg-yellow-50">
                  <div className="flex items-center space-x-2 mb-2">
                    <AlertCircle className="h-6 w-6 text-yellow-600" />
                    <h4 className="text-lg font-semibold text-yellow-800">Schedule a Consultation</h4>
                  </div>
                  <p className="text-yellow-700 mb-4">
                    Your symptoms suggest you should speak with a healthcare provider within the next few days.
                  </p>
                  <button className="bg-yellow-600 text-white px-6 py-2 rounded-lg hover:bg-yellow-700 transition-colors duration-200">
                    Book Consultation
                  </button>
                </div>
              )}
              
              {severity === 'low' && (
                <div className="border-l-green-500 bg-green-50">
                  <div className="flex items-center space-x-2 mb-2">
                    <CheckCircle className="h-6 w-6 text-green-600" />
                    <h4 className="text-lg font-semibold text-green-800">Self-Care Recommended</h4>
                  </div>
                  <p className="text-green-700 mb-4">
                    Your symptoms are likely manageable with self-care. Monitor your condition and consult a doctor if symptoms worsen.
                  </p>
                  <button className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition-colors duration-200">
                    View Self-Care Tips
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default SymptomChecker;