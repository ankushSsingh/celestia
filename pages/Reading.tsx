import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { UserInput, ZodiacSign, ReadingTopic, TimeFrame, ReadingTier } from '../types';
import { ZODIAC_SIGNS, TOPICS, TIMEFRAMES, PRICING_PLANS, TOPIC_ICONS, TIMEFRAME_ICONS } from '../constants';
import { generateReading } from '../services/geminiService';
import { Loader2, ArrowLeft, ArrowRight, Share2, RefreshCw } from 'lucide-react';

const Reading: React.FC = () => {
  const [searchParams] = useSearchParams();
  const initialTier = (searchParams.get('tier') as ReadingTier) || ReadingTier.Free;

  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [readingResult, setReadingResult] = useState<string | null>(null);

  const [formData, setFormData] = useState<UserInput>({
    name: '',
    sign: ZodiacSign.Aries,
    topic: ReadingTopic.General,
    timeFrame: TimeFrame.Present,
    tier: ReadingTier.Free, // Initially Free, can upgrade in flow
  });

  // Effect to sync URL param to state if provided, but let user override
  useEffect(() => {
    const tierParam = searchParams.get('tier');
    if (tierParam) {
       // Find the plan object to get the enum value correctly if needed, 
       // but here we map string id to tier
       const plan = PRICING_PLANS.find(p => p.id === tierParam);
       if(plan) {
         setFormData(prev => ({...prev, tier: plan.tier}));
       }
    }
  }, [searchParams]);


  const handleNext = () => setStep(prev => prev + 1);
  const handleBack = () => setStep(prev => prev - 1);

  const handleSubmit = async () => {
    setLoading(true);
    // Simulate "Processing Payment" if premium
    if (formData.tier !== ReadingTier.Free) {
        await new Promise(resolve => setTimeout(resolve, 1500)); // Fake payment delay
    }
    
    const result = await generateReading(formData);
    setReadingResult(result);
    setLoading(false);
    setStep(4); // Result step
  };

  const updateField = (field: keyof UserInput, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  // Render Steps
  const renderStep1 = () => (
    <div className="space-y-6 animate-fade-in">
      <h2 className="text-2xl font-serif font-bold text-center mb-6">Who asks the stars?</h2>
      
      <div className="space-y-2">
        <label className="block text-sm font-medium text-gray-300">Your Name</label>
        <input
          type="text"
          value={formData.name}
          onChange={(e) => updateField('name', e.target.value)}
          placeholder="Enter your name"
          className="w-full bg-white/5 border border-white/20 rounded-lg p-3 text-white focus:border-mystic-gold focus:ring-1 focus:ring-mystic-gold outline-none transition-all"
        />
      </div>

      <div className="space-y-2">
        <label className="block text-sm font-medium text-gray-300">Zodiac Sign</label>
        <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
          {ZODIAC_SIGNS.map((sign) => (
            <button
              key={sign}
              onClick={() => updateField('sign', sign)}
              className={`p-2 rounded-lg text-sm border transition-all ${
                formData.sign === sign
                  ? 'bg-mystic-accent border-mystic-accent text-white shadow-lg scale-105'
                  : 'bg-white/5 border-white/10 text-gray-400 hover:bg-white/10'
              }`}
            >
              {sign}
            </button>
          ))}
        </div>
      </div>
    </div>
  );

  const renderStep2 = () => (
    <div className="space-y-8 animate-fade-in">
      <h2 className="text-2xl font-serif font-bold text-center mb-6">What do you seek?</h2>

      <div className="space-y-3">
        <label className="block text-sm font-medium text-gray-300">Topic of Interest</label>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {TOPICS.map((topic) => {
            const Icon = TOPIC_ICONS[topic];
            return (
              <button
                key={topic}
                onClick={() => updateField('topic', topic)}
                className={`flex items-center gap-3 p-4 rounded-xl border transition-all ${
                  formData.topic === topic
                    ? 'bg-indigo-600/50 border-indigo-400 text-white shadow-[0_0_15px_rgba(99,102,241,0.3)]'
                    : 'bg-white/5 border-white/10 text-gray-400 hover:bg-white/10'
                }`}
              >
                <Icon className={`w-5 h-5 ${formData.topic === topic ? 'text-mystic-gold' : ''}`} />
                <span className="font-medium">{topic}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="space-y-3">
        <label className="block text-sm font-medium text-gray-300">Time Frame</label>
        <div className="flex gap-4">
          {TIMEFRAMES.map((tf) => {
            const Icon = TIMEFRAME_ICONS[tf];
            return (
              <button
                key={tf}
                onClick={() => updateField('timeFrame', tf)}
                className={`flex-1 flex flex-col items-center gap-2 p-4 rounded-xl border transition-all ${
                  formData.timeFrame === tf
                    ? 'bg-indigo-600/50 border-indigo-400 text-white'
                    : 'bg-white/5 border-white/10 text-gray-400 hover:bg-white/10'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="text-sm font-medium">{tf}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );

  const renderStep3 = () => (
    <div className="space-y-8 animate-fade-in">
      <h2 className="text-2xl font-serif font-bold text-center mb-6">Choose your depth</h2>

      <div className="grid gap-6">
        {PRICING_PLANS.filter(p => p.id !== 'cosmic').map((plan) => ( // Simplified to 2 options for UI clarity in this step
          <button
            key={plan.id}
            onClick={() => updateField('tier', plan.tier)}
            className={`relative flex items-center justify-between p-6 rounded-xl border text-left transition-all ${
              formData.tier === plan.tier
                ? 'bg-mystic-gold/10 border-mystic-gold ring-1 ring-mystic-gold'
                : 'bg-white/5 border-white/10 hover:bg-white/10'
            }`}
          >
             <div className="flex-1">
               <div className="flex items-center gap-2 mb-1">
                 <h3 className="font-serif font-bold text-lg">{plan.name}</h3>
                 {plan.id === 'premium' && <span className="bg-mystic-accent text-[10px] px-2 py-0.5 rounded-full uppercase font-bold tracking-wide">Recommended</span>}
               </div>
               <p className="text-sm text-gray-400">{plan.description}</p>
             </div>
             <div className="text-right pl-4">
               <span className="block text-2xl font-bold text-mystic-gold">{plan.price}</span>
             </div>
          </button>
        ))}
      </div>
      
      <div className="bg-blue-900/20 p-4 rounded-lg border border-blue-500/30 text-sm text-blue-200">
        <p><strong>Note:</strong> Premium readings are simulated in this demo. No actual payment is processed.</p>
      </div>
    </div>
  );

  const renderLoading = () => (
    <div className="flex flex-col items-center justify-center py-20 animate-fade-in text-center">
      <div className="relative mb-8">
        <div className="absolute inset-0 bg-mystic-accent blur-xl opacity-50 animate-pulse"></div>
        <Loader2 className="w-16 h-16 text-white animate-spin relative z-10" />
      </div>
      <h3 className="text-2xl font-serif font-bold mb-2">Consulting the Stars...</h3>
      <p className="text-gray-400">Aligning {formData.sign} with {formData.topic} energy.</p>
    </div>
  );

  const renderResult = () => (
    <div className="max-w-2xl mx-auto animate-fade-in-up">
      <div className="bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 p-8 shadow-2xl relative overflow-hidden">
        {/* Decorative Top Border */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-mystic-gold to-transparent opacity-50"></div>
        
        <div className="text-center mb-8 border-b border-white/10 pb-6">
          <span className="inline-block px-3 py-1 rounded-full bg-mystic-accent/30 text-xs font-bold tracking-widest uppercase mb-3 text-indigo-200">
            {formData.tier} Reading
          </span>
          <h2 className="text-3xl font-serif font-bold text-white mb-2">For {formData.name || 'The Seeker'}</h2>
          <div className="flex justify-center gap-4 text-sm text-gray-400">
            <span className="flex items-center gap-1"><span className="text-mystic-gold">☀</span> {formData.sign}</span>
            <span>•</span>
            <span>{formData.topic}</span>
            <span>•</span>
            <span>{formData.timeFrame}</span>
          </div>
        </div>

        <div className="prose prose-invert prose-p:text-gray-200 prose-headings:text-indigo-200 prose-strong:text-mystic-gold max-w-none">
          {/* Simple markdown parser replacer for newlines */}
          {readingResult?.split('\n').map((line, i) => (
             line.startsWith('##') 
             ? <h3 key={i} className="text-xl font-serif font-bold mt-6 mb-2">{line.replace(/#/g, '')}</h3>
             : line.startsWith('**') 
             ? <p key={i} className="font-bold my-2">{line.replace(/\*\*/g, '')}</p>
             : <p key={i} className="mb-4 leading-relaxed">{line}</p>
          ))}
        </div>

        <div className="mt-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row gap-4 justify-between items-center">
          <p className="text-xs text-gray-500 italic">This reading is for entertainment purposes only.</p>
          <div className="flex gap-3">
             <button onClick={() => window.print()} className="p-2 rounded-full hover:bg-white/10 transition-colors" title="Print/Save">
               <Share2 className="w-5 h-5" />
             </button>
             <button onClick={() => { setStep(1); setReadingResult(null); }} className="flex items-center gap-2 px-4 py-2 bg-white/10 hover:bg-white/20 rounded-lg text-sm font-bold transition-colors">
               <RefreshCw className="w-4 h-4" /> New Reading
             </button>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="max-w-4xl mx-auto min-h-[600px] flex flex-col justify-center">
      {loading ? renderLoading() : (
        <>
          {step !== 4 && (
            <div className="mb-8">
              {/* Progress Bar */}
              <div className="h-1 bg-white/10 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-indigo-500 to-mystic-gold transition-all duration-500 ease-out"
                  style={{ width: `${(step / 3) * 100}%` }}
                />
              </div>
              <div className="flex justify-between mt-2 text-xs text-gray-500 uppercase tracking-wider font-bold">
                <span className={step >= 1 ? 'text-mystic-gold' : ''}>Details</span>
                <span className={step >= 2 ? 'text-mystic-gold' : ''}>Focus</span>
                <span className={step >= 3 ? 'text-mystic-gold' : ''}>Access</span>
              </div>
            </div>
          )}

          <div className="min-h-[400px]">
            {step === 1 && renderStep1()}
            {step === 2 && renderStep2()}
            {step === 3 && renderStep3()}
            {step === 4 && renderResult()}
          </div>

          {step < 4 && (
            <div className="flex justify-between mt-12 border-t border-white/5 pt-8 animate-fade-in">
              <button
                onClick={handleBack}
                disabled={step === 1}
                className={`flex items-center gap-2 px-6 py-3 rounded-lg font-bold transition-colors ${
                  step === 1 ? 'opacity-0 pointer-events-none' : 'text-gray-400 hover:text-white hover:bg-white/5'
                }`}
              >
                <ArrowLeft className="w-4 h-4" /> Back
              </button>
              
              <button
                onClick={step === 3 ? handleSubmit : handleNext}
                disabled={!formData.name && step === 1} // Basic validation
                className="flex items-center gap-2 px-8 py-3 bg-mystic-gold text-mystic-900 font-bold rounded-lg shadow-lg shadow-mystic-gold/20 hover:shadow-mystic-gold/40 hover:-translate-y-0.5 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {step === 3 ? (formData.tier === ReadingTier.Free ? 'Reveal Reading' : `Unlock Reading (${PRICING_PLANS.find(p => p.tier === formData.tier)?.price})`) : 'Next'}
                {step !== 3 && <ArrowRight className="w-4 h-4" />}
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default Reading;