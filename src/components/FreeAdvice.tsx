import React from 'react';
import { BookOpen, Lightbulb, Activity, Apple } from 'lucide-react';

const FreeAdvice = () => {
  const adviceCategories = [
    {
      icon: <Activity className="h-8 w-8 text-blue-600" />,
      title: "Exercise & Fitness",
      description: "Get personalized workout routines and fitness tips to stay active and healthy.",
      tips: ["Start with 30 minutes of daily walking", "Include strength training twice a week", "Stay hydrated during workouts"]
    },
    {
      icon: <Apple className="h-8 w-8 text-green-600" />,
      title: "Nutrition & Diet",
      description: "Learn about balanced nutrition and healthy eating habits for optimal wellness.",
      tips: ["Eat 5 servings of fruits and vegetables daily", "Choose whole grains over refined", "Limit processed foods"]
    },
    {
      icon: <Lightbulb className="h-8 w-8 text-yellow-600" />,
      title: "Mental Wellness",
      description: "Discover strategies for maintaining good mental health and emotional balance.",
      tips: ["Practice mindfulness meditation", "Maintain social connections", "Get 7-9 hours of sleep nightly"]
    },
    {
      icon: <BookOpen className="h-8 w-8 text-purple-600" />,
      title: "Health Education",
      description: "Access evidence-based health information and preventive care guidance.",
      tips: ["Schedule regular health checkups", "Stay up to date with vaccinations", "Know your family health history"]
    }
  ];

  return (
    <section id="advice" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Free Health Advice</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Access our comprehensive library of health tips, wellness guides, and expert advice 
            to help you make informed decisions about your health.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {adviceCategories.map((category, index) => (
            <div key={index} className="bg-gray-50 p-6 rounded-2xl hover:bg-gray-100 transition-colors duration-300 group">
              <div className="mb-4 group-hover:scale-110 transition-transform duration-300">
                {category.icon}
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">{category.title}</h3>
              <p className="text-gray-600 mb-4">{category.description}</p>
              <ul className="space-y-2">
                {category.tips.map((tip, tipIndex) => (
                  <li key={tipIndex} className="flex items-start space-x-2">
                    <div className="w-2 h-2 bg-emerald-500 rounded-full mt-2 flex-shrink-0"></div>
                    <span className="text-sm text-gray-700">{tip}</span>
                  </li>
                ))}
              </ul>
              <button className="mt-4 text-emerald-600 font-semibold hover:text-emerald-700 transition-colors duration-200">
                Read More →
              </button>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-gradient-to-r from-emerald-600 to-blue-600 rounded-2xl p-8 text-center text-white">
          <h3 className="text-2xl font-bold mb-4">Weekly Health Newsletter</h3>
          <p className="text-emerald-100 mb-6">Get the latest health tips and wellness advice delivered to your inbox</p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-white"
            />
            <button className="bg-white text-emerald-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-200">
              Subscribe
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FreeAdvice;