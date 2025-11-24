import React from 'react';
import { PRICING_PLANS } from '../constants';
import { Check, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

const Pricing: React.FC = () => {
  return (
    <div className="max-w-6xl mx-auto py-12">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4">Cosmic Offerings</h2>
        <p className="text-gray-400 text-lg">Choose the depth of guidance your soul seeks.</p>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {PRICING_PLANS.map((plan) => (
          <div
            key={plan.id}
            className={`relative flex flex-col p-8 rounded-2xl border ${
              plan.recommended
                ? 'bg-indigo-900/40 border-mystic-gold/50 shadow-[0_0_30px_rgba(157,80,187,0.2)]'
                : 'bg-white/5 border-white/10'
            } backdrop-blur-md transition-transform hover:-translate-y-2 duration-300`}
          >
            {plan.recommended && (
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-mystic-gold text-mystic-900 text-xs font-bold uppercase tracking-wider py-1 px-4 rounded-full shadow-lg flex items-center gap-1">
                <Sparkles className="w-3 h-3" /> Most Popular
              </div>
            )}

            <h3 className="text-2xl font-serif font-bold text-white mb-2">{plan.name}</h3>
            <div className="flex items-baseline mb-4">
              <span className="text-4xl font-bold text-mystic-gold">{plan.price}</span>
              {plan.price !== '$0' && <span className="text-gray-400 ml-2">/ reading</span>}
            </div>
            <p className="text-gray-300 mb-8 font-light min-h-[48px]">{plan.description}</p>

            <ul className="space-y-4 mb-8 flex-grow">
              {plan.features.map((feature, i) => (
                <li key={i} className="flex items-start gap-3 text-gray-300">
                  <Check className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                  <span className="text-sm">{feature}</span>
                </li>
              ))}
            </ul>

            <Link
              to={`/reading?tier=${plan.id}`}
              className={`w-full py-3 px-6 rounded-lg font-bold text-center transition-all ${
                plan.recommended
                  ? 'bg-mystic-accent hover:bg-purple-500 text-white shadow-lg'
                  : 'bg-white/10 hover:bg-white/20 text-white'
              }`}
            >
              Select Plan
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Pricing;