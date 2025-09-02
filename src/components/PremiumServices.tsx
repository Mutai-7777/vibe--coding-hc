import React, { useState } from 'react';
import { Video, Pill, Calendar, Crown, Check, X } from 'lucide-react';
import PaymentModal from './PaymentModal';

const PremiumServices = () => {
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);
  const [showPayment, setShowPayment] = useState(false);

  const services = [
    {
      icon: <Video className="h-8 w-8 text-blue-600" />,
      title: "Virtual Consultations",
      description: "One-on-one video calls with certified doctors",
      price: "$49",
      duration: "per consultation"
    },
    {
      icon: <Pill className="h-8 w-8 text-green-600" />,
      title: "Prescription Medications",
      description: "Access to prescribed medications with home delivery",
      price: "$25",
      duration: "delivery fee"
    },
    {
      icon: <Calendar className="h-8 w-8 text-purple-600" />,
      title: "Health Monitoring",
      description: "Continuous health tracking with professional oversight",
      price: "$99",
      duration: "per month"
    }
  ];

  const plans = [
    {
      name: "Basic",
      price: "$29",
      period: "month",
      features: ["2 Virtual Consultations", "Basic Health Tracking", "Email Support", "Health Newsletter"],
      popular: false
    },
    {
      name: "Premium",
      price: "$79",
      period: "month",
      features: ["Unlimited Consultations", "Advanced Health Monitoring", "Prescription Management", "24/7 Support", "Personal Health Coach"],
      popular: true
    },
    {
      name: "Family",
      price: "$149",
      period: "month",
      features: ["Everything in Premium", "Up to 4 Family Members", "Family Health Dashboard", "Priority Booking", "Emergency Consultations"],
      popular: false
    }
  ];

  const handleSelectPlan = (planName: string, price: string) => {
    setSelectedPlan(planName);
    setShowPayment(true);
  };

  return (
    <section id="premium" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Premium Health Services</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Upgrade to premium for personalized care, professional consultations, and comprehensive health management.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {services.map((service, index) => (
            <div key={index} className="bg-gradient-to-br from-gray-50 to-gray-100 p-8 rounded-2xl hover:shadow-lg transition-shadow duration-300">
              <div className="mb-4">{service.icon}</div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-3">{service.title}</h3>
              <p className="text-gray-600 mb-4">{service.description}</p>
              <div className="flex items-baseline space-x-1">
                <span className="text-3xl font-bold text-emerald-600">{service.price}</span>
                <span className="text-gray-500">{service.duration}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="mb-12">
          <h3 className="text-3xl font-bold text-center text-gray-900 mb-12">Choose Your Plan</h3>
          <div className="grid md:grid-cols-3 gap-8">
            {plans.map((plan, index) => (
              <div key={index} className={`relative bg-white rounded-2xl border-2 p-8 hover:shadow-xl transition-all duration-300 ${
                plan.popular ? 'border-emerald-500 scale-105' : 'border-gray-200'
              }`}>
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-emerald-600 text-white px-4 py-2 rounded-full text-sm font-semibold flex items-center space-x-1">
                      <Crown className="h-4 w-4" />
                      <span>Most Popular</span>
                    </span>
                  </div>
                )}
                
                <div className="text-center mb-8">
                  <h4 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h4>
                  <div className="flex items-baseline justify-center space-x-1">
                    <span className="text-4xl font-bold text-gray-900">{plan.price}</span>
                    <span className="text-gray-500">/{plan.period}</span>
                  </div>
                </div>

                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center space-x-3">
                      <Check className="h-5 w-5 text-emerald-600 flex-shrink-0" />
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>

                <button
                  onClick={() => handleSelectPlan(plan.name, plan.price)}
                  className={`w-full py-4 rounded-lg font-semibold transition-colors duration-200 ${
                    plan.popular
                      ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                      : 'border-2 border-emerald-600 text-emerald-600 hover:bg-emerald-600 hover:text-white'
                  }`}
                >
                  Choose {plan.name}
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-blue-50 rounded-2xl p-8 text-center">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">Need Custom Solutions?</h3>
          <p className="text-gray-600 mb-6">
            Contact our team for enterprise health solutions, workplace wellness programs, or custom healthcare packages.
          </p>
          <button className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors duration-200">
            Contact Sales Team
          </button>
        </div>
      </div>

      {showPayment && (
        <PaymentModal
          isOpen={showPayment}
          onClose={() => setShowPayment(false)}
          planName={selectedPlan || ''}
          amount={plans.find(p => p.name === selectedPlan)?.price || '$0'}
        />
      )}
    </section>
  );
};

export default PremiumServices;