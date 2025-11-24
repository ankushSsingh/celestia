import React from 'react';
import { Link } from 'react-router-dom';
import { Star, Moon, ArrowRight, Sun } from 'lucide-react';

const Home: React.FC = () => {
  const testimonials = [
    {
      name: "Elena R.",
      sign: "Scorpio",
      text: "The accuracy of the past reading gave me chills. It felt like Celestia knew exactly what I went through last year. Highly recommended!",
      rating: 5
    },
    {
      name: "Marcus T.",
      sign: "Leo",
      text: "I was skeptical about AI astrology, but the career advice for the upcoming month was spot on. It gave me the confidence to ask for that promotion.",
      rating: 5
    },
    {
      name: "Sarah J.",
      sign: "Pisces",
      text: "Beautiful interface and very deep insights. The spiritual growth reading helped me reconnect with my intuition.",
      rating: 4
    }
  ];

  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] text-center pb-20">
      
      {/* Hero Section */}
      <div className="max-w-4xl mx-auto space-y-8 animate-fade-in-up">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-mystic-gold text-sm font-medium backdrop-blur-sm mb-4">
          <Star className="w-4 h-4 fill-mystic-gold" />
          <span>Unlock Your Cosmic Potential</span>
        </div>
        
        <h1 className="text-5xl md:text-7xl font-serif font-bold leading-tight">
          Ask the Universe, <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-mystic-gold to-purple-400">
            Discover Yourself
          </span>
        </h1>
        
        <p className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto font-light">
          Celestia uses advanced AI combined with ancient astrological wisdom to reveal insights about your past, present, and future.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
          <Link
            to="/reading"
            className="group relative px-8 py-4 bg-mystic-gold text-mystic-900 font-serif font-bold rounded-lg shadow-[0_0_20px_rgba(255,215,0,0.3)] hover:shadow-[0_0_30px_rgba(255,215,0,0.5)] transition-all transform hover:-translate-y-1 overflow-hidden"
          >
            <span className="relative z-10 flex items-center gap-2">
              Start Free Reading <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </span>
            <div className="absolute inset-0 bg-white/50 transform -skew-x-12 -translate-x-full group-hover:translate-x-100 transition-transform duration-700" />
          </Link>
          
          <Link
            to="/pricing"
            className="px-8 py-4 bg-transparent border border-white/20 text-white font-serif font-bold rounded-lg hover:bg-white/5 transition-colors"
          >
            View Price List
          </Link>
        </div>
      </div>

      {/* Feature Cards */}
      <div className="grid md:grid-cols-3 gap-6 mt-24 max-w-6xl w-full">
        {[
          { icon: Moon, title: "Past Reflections", desc: "Understand how yesterday's stars shaped who you are today." },
          { icon: Sun, title: "Present Clarity", desc: "Navigate today's challenges with celestial guidance." },
          { icon: Star, title: "Future Insight", desc: "Peer into the cosmic possibilities awaiting you." },
        ].map((feature, idx) => (
          <div key={idx} className="p-8 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm hover:bg-white/10 transition-colors text-left group">
            <feature.icon className="w-10 h-10 text-mystic-accent mb-4 group-hover:scale-110 transition-transform duration-300" />
            <h3 className="text-xl font-serif font-bold mb-2">{feature.title}</h3>
            <p className="text-gray-400 font-light">{feature.desc}</p>
          </div>
        ))}
      </div>

      {/* Testimonials Section */}
      <div className="mt-32 max-w-6xl w-full px-4">
        <h2 className="text-3xl md:text-4xl font-serif font-bold mb-12 text-center">
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-200 via-white to-indigo-200">
            Whispers from Seekers
          </span>
        </h2>
        
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
             <div key={i} className="relative p-8 rounded-2xl bg-gradient-to-b from-white/5 to-transparent border border-white/5 backdrop-blur-sm text-left hover:border-white/20 transition-colors">
               <div className="absolute -top-4 -left-2 text-6xl text-mystic-gold/20 font-serif leading-none">“</div>
               <div className="flex gap-1 mb-4">
                 {[...Array(t.rating)].map((_, r) => (
                   <Star key={r} className="w-4 h-4 fill-mystic-gold text-mystic-gold" />
                 ))}
               </div>
               <p className="text-gray-300 italic mb-6 leading-relaxed relative z-10">"{t.text}"</p>
               <div className="flex items-center gap-3">
                 <div className="w-10 h-10 rounded-full bg-gradient-to-br from-mystic-accent to-blue-600 flex items-center justify-center font-bold text-sm">
                    {t.name.charAt(0)}
                 </div>
                 <div>
                   <p className="font-serif font-bold text-white">{t.name}</p>
                   <p className="text-xs text-indigo-300 uppercase tracking-widest">{t.sign}</p>
                 </div>
               </div>
             </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;