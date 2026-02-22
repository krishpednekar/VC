import React from 'react';
import { motion } from 'framer-motion';
import { Button, Badge } from './components/UI';
import { Link } from 'react-router-dom';
import { ArrowRight, Shield, Zap, Target, Globe, BarChart3 } from 'lucide-react';

export const LandingPage = () => {
  return (
    <div className="min-h-screen bg-bg relative overflow-hidden">
      <div className="grain" />
      
      {/* Background Glows */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-accent/20 blur-[120px] rounded-full" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-500/10 blur-[120px] rounded-full" />

      {/* Nav */}
      <nav className="relative z-10 flex items-center justify-between px-8 py-6 max-w-7xl mx-auto">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center">
            <Target className="w-5 h-5 text-white" />
          </div>
          <span className="font-display font-bold text-white text-xl tracking-tight">Precision</span>
        </div>
        <div className="flex items-center gap-8">
          <a href="#" className="text-sm text-zinc-400 hover:text-white transition-colors">Product</a>
          <a href="#" className="text-sm text-zinc-400 hover:text-white transition-colors">Thesis</a>
          <a href="#" className="text-sm text-zinc-400 hover:text-white transition-colors">Pricing</a>
          <Link to="/companies">
            <Button variant="secondary" size="sm">Sign In</Button>
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative z-10 pt-24 pb-32 px-8 max-w-7xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <Badge className="mb-6 px-4 py-1">v1.0 is now live for Partners</Badge>
          <h1 className="text-6xl md:text-8xl font-display font-bold text-white mb-8 tracking-tighter leading-[0.9]">
            The Intelligence Layer <br />
            <span className="text-zinc-500">for Modern Venture.</span>
          </h1>
          <p className="text-xl text-zinc-400 max-w-2xl mx-auto mb-12 leading-relaxed">
            Precision AI Scout helps VC firms discover, profile, and enrich high-signal startups 
            aligned with their unique investment thesis.
          </p>
          <div className="flex items-center justify-center gap-4">
            <Link to="/companies">
              <Button size="lg" className="h-14 px-8 text-lg">
                Get Started <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
            <Button variant="outline" size="lg" className="h-14 px-8 text-lg">
              Book a Demo
            </Button>
          </div>
        </motion.div>

        {/* Dashboard Preview */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-24 relative"
        >
          <div className="absolute inset-0 bg-accent/20 blur-[100px] -z-10 scale-90" />
          <div className="glass-panel p-2 rounded-[32px] border-white/10 shadow-2xl">
            <img 
              src="https://picsum.photos/seed/dashboard/1920/1080?blur=1" 
              alt="Dashboard Preview" 
              className="rounded-[24px] w-full aspect-video object-cover opacity-80"
              referrerPolicy="no-referrer"
            />
          </div>
        </motion.div>
      </section>

      {/* Features */}
      <section className="relative z-10 py-32 px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { icon: Zap, title: "Real-time Enrichment", desc: "Scrape and summarize company data on demand with advanced LLMs." },
            { icon: Shield, title: "Thesis-First Sourcing", desc: "Define your investment criteria and let AI surface the perfect matches." },
            { icon: BarChart3, title: "Deep Signal Analysis", desc: "Track hiring, product launches, and funding rounds before they hit the news." }
          ].map((f, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass-panel p-8 group hover:border-accent/30 transition-all"
            >
              <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <f.icon className="w-6 h-6 text-accent" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">{f.title}</h3>
              <p className="text-zinc-400 leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-border py-12 px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <Target className="w-5 h-5 text-accent" />
            <span className="font-display font-bold text-white tracking-tight">Precision AI</span>
          </div>
          <div className="flex gap-8 text-sm text-zinc-500">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <a href="#" className="hover:text-white transition-colors">Twitter</a>
            <a href="#" className="hover:text-white transition-colors">LinkedIn</a>
          </div>
          <p className="text-sm text-zinc-600">© 2026 Precision AI. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};
