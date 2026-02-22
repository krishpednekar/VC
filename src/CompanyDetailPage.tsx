import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, 
  Globe, 
  Linkedin, 
  Twitter, 
  Sparkles, 
  ExternalLink, 
  Clock, 
  CheckCircle2,
  AlertCircle,
  Plus,
  Share2,
  StickyNote,
  Save,
  Check
} from 'lucide-react';
import { Card, Badge, Button, Skeleton } from './components/UI';
import { Company, Enrichment, cn, UserList } from './lib/utils';
import { motion, AnimatePresence } from 'framer-motion';

export const CompanyDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [company, setCompany] = useState<Company | null>(null);
  const [enrichment, setEnrichment] = useState<Enrichment | null>(null);
  const [isEnriching, setIsEnriching] = useState(false);
  const [loading, setLoading] = useState(true);
  const [note, setNote] = useState('');
  const [isSavingNote, setIsSavingNote] = useState(false);
  const [isSavedToList, setIsSavedToList] = useState(false);

  useEffect(() => {
    fetchCompany();
    const savedNote = localStorage.getItem(`note_${id}`);
    if (savedNote) setNote(savedNote);
  }, [id]);

  const fetchCompany = async () => {
    setLoading(true);
    try {
      const res = await fetch(`/api/companies/${id}`);
      if (!res.ok) throw new Error();
      const data = await res.json();
      setCompany(data);
    } catch (err) {
      navigate('/companies');
    } finally {
      setLoading(false);
    }
  };

  const handleEnrich = async () => {
    if (!company) return;
    setIsEnriching(true);
    try {
      const res = await fetch('/api/enrich', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ website: company.website, name: company.name })
      });
      const data = await res.json();
      setEnrichment(data);
    } catch (err) {
      console.error(err);
    } finally {
      setIsEnriching(false);
    }
  };

  const saveNote = () => {
    setIsSavingNote(true);
    localStorage.setItem(`note_${id}`, note);
    setTimeout(() => setIsSavingNote(false), 1000);
  };

  const saveToList = () => {
    if (!company) return;
    const lists: UserList[] = JSON.parse(localStorage.getItem('user_lists') || '[]');
    let defaultList = lists.find(l => l.name === 'General Watchlist');
    
    if (!defaultList) {
      defaultList = {
        id: 'default',
        name: 'General Watchlist',
        companyIds: [],
        createdAt: new Date().toISOString(),
        tags: ['Default']
      };
      lists.push(defaultList);
    }

    if (!defaultList.companyIds.includes(company.id)) {
      defaultList.companyIds.push(company.id);
      localStorage.setItem('user_lists', JSON.stringify(lists));
    }
    
    setIsSavedToList(true);
    setTimeout(() => setIsSavedToList(false), 2000);
  };

  if (loading) return (
    <div className="space-y-8">
      <Skeleton className="h-8 w-32" />
      <div className="flex gap-8">
        <div className="flex-1 space-y-8">
          <Skeleton className="h-32 w-full" />
          <div className="grid grid-cols-2 gap-6">
            <Skeleton className="h-64 w-full" />
            <Skeleton className="h-64 w-full" />
          </div>
        </div>
        <Skeleton className="w-96 h-[500px]" />
      </div>
    </div>
  );

  if (!company) return null;

  return (
    <div className="max-w-6xl mx-auto space-y-8 pb-20">
      <button 
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-zinc-500 hover:text-white transition-colors group"
      >
        <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
        Back to Discover
      </button>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Left Column: Core Info */}
        <div className="flex-1 space-y-8">
          <div className="flex items-start justify-between">
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-2xl bg-accent/10 flex items-center justify-center border border-accent/20">
                  <Globe className="w-8 h-8 text-accent" />
                </div>
                <div>
                  <h1 className="text-4xl font-bold">{company.name}</h1>
                  <div className="flex items-center gap-3 mt-1">
                    <a href={company.website} target="_blank" className="text-zinc-500 hover:text-white flex items-center gap-1 text-sm">
                      {company.website.replace('https://', '')} <ExternalLink className="w-3 h-3" />
                    </a>
                    <div className="w-1 h-1 bg-zinc-800 rounded-full" />
                    <span className="text-sm text-zinc-500">{company.location}</span>
                  </div>
                </div>
              </div>
              <p className="text-xl text-zinc-300 leading-relaxed">
                {company.description}
              </p>
              <div className="flex gap-2">
                <Badge>{company.sector}</Badge>
                <Badge variant="outline">{company.stage}</Badge>
                <Badge variant="outline">Founded {company.founded}</Badge>
              </div>
            </div>
            <div className="flex gap-3">
              <Button variant="outline" size="sm"><Share2 className="w-4 h-4" /></Button>
              <Button 
                size="sm" 
                className="gap-2"
                onClick={saveToList}
                disabled={isSavedToList}
              >
                {isSavedToList ? <Check className="w-4 h-4 text-emerald-500" /> : <Plus className="w-4 h-4" />}
                {isSavedToList ? 'Saved' : 'Save to List'}
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="space-y-4">
              <h3 className="font-bold flex items-center gap-2">
                <Clock className="w-4 h-4 text-accent" /> Recent Signals
              </h3>
              <div className="space-y-4">
                {company.signals.map((signal, i) => (
                  <div key={i} className="flex gap-4 group">
                    <div className="w-px bg-border group-last:bg-transparent relative">
                      <div className="absolute top-1.5 -left-1 w-2 h-2 rounded-full bg-accent" />
                    </div>
                    <div className="pb-4">
                      <p className="text-sm text-white">{signal.text}</p>
                      <p className="text-xs text-zinc-500 mt-1">{signal.date} • {signal.type}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            <div className="space-y-6">
              <Card className="space-y-4">
                <h3 className="font-bold">Team & Funding</h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center py-2 border-b border-border">
                    <span className="text-sm text-zinc-500">Estimated Headcount</span>
                    <span className="text-sm text-white font-medium">15-50</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-border">
                    <span className="text-sm text-zinc-500">Last Round</span>
                    <span className="text-sm text-white font-medium">{company.stage}</span>
                  </div>
                  <div className="flex justify-between items-center py-2">
                    <span className="text-sm text-zinc-500">Social Presence</span>
                    <div className="flex gap-3">
                      <Linkedin className="w-4 h-4 text-zinc-500 hover:text-white cursor-pointer" />
                      <Twitter className="w-4 h-4 text-zinc-500 hover:text-white cursor-pointer" />
                    </div>
                  </div>
                </div>
              </Card>

              <Card className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-bold flex items-center gap-2">
                    <StickyNote className="w-4 h-4 text-accent" /> Internal Notes
                  </h3>
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    onClick={saveNote}
                    disabled={isSavingNote}
                    className="h-8 text-xs"
                  >
                    {isSavingNote ? <Check className="w-3 h-3 mr-1" /> : <Save className="w-3 h-3 mr-1" />}
                    {isSavingNote ? 'Saved' : 'Save'}
                  </Button>
                </div>
                <textarea 
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Add your thoughts on this company..."
                  className="w-full bg-white/5 border border-border rounded-xl p-3 text-sm text-zinc-300 min-h-[120px] focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent/50 transition-all resize-none"
                />
              </Card>
            </div>
          </div>
        </div>

        {/* Right Column: Enrichment */}
        <div className="w-full lg:w-96 space-y-6">
          <Card className={cn(
            "relative overflow-hidden transition-all duration-500",
            enrichment ? "border-accent/30 shadow-[0_0_40px_rgba(99,102,241,0.1)]" : "border-border"
          )}>
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-bold flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-accent" /> AI Enrichment
              </h3>
              {enrichment && (
                <Badge className="bg-emerald-500/10 text-emerald-500 border-emerald-500/20">
                  Live Analysis
                </Badge>
              )}
            </div>

            <AnimatePresence mode="wait">
              {!enrichment ? (
                <motion.div 
                  key="empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-6 py-4"
                >
                  <div className="text-center space-y-4">
                    <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center mx-auto">
                      <Sparkles className="w-6 h-6 text-zinc-600" />
                    </div>
                    <p className="text-sm text-zinc-500">
                      Run live enrichment to pull deep signals, keywords, and a summarized pitch from their website.
                    </p>
                    <Button 
                      onClick={handleEnrich} 
                      isLoading={isEnriching}
                      className="w-full"
                    >
                      {isEnriching ? 'Enriching...' : 'Enrich Profile'}
                    </Button>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="content"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-6"
                >
                  <div className="space-y-2">
                    <p className="text-xs font-bold text-zinc-500 uppercase tracking-wider">Summary</p>
                    <p className="text-sm text-zinc-300 leading-relaxed italic">
                      "{enrichment.summary}"
                    </p>
                  </div>

                  <div className="space-y-2">
                    <p className="text-xs font-bold text-zinc-500 uppercase tracking-wider">What they do</p>
                    <ul className="space-y-2">
                      {enrichment.whatTheyDo.map((item, i) => (
                        <li key={i} className="text-sm text-zinc-400 flex gap-2">
                          <CheckCircle2 className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-2">
                    <p className="text-xs font-bold text-zinc-500 uppercase tracking-wider">Derived Signals</p>
                    <div className="space-y-2">
                      {enrichment.derivedSignals.map((signal, i) => (
                        <div key={i} className="p-2 rounded-lg bg-white/5 border border-white/5 text-xs text-zinc-400 flex items-center gap-2">
                          <AlertCircle className="w-3.5 h-3.5 text-accent" />
                          {signal}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <p className="text-xs font-bold text-zinc-500 uppercase tracking-wider">Keywords</p>
                    <div className="flex flex-wrap gap-1.5">
                      {enrichment.keywords.map((k, i) => (
                        <span key={i} className="px-2 py-0.5 rounded bg-zinc-800 text-[10px] text-zinc-400 border border-border">
                          {k}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-border">
                    <p className="text-[10px] text-zinc-600 flex items-center gap-1">
                      <Clock className="w-3 h-3" /> Last enriched: {new Date(enrichment.sources[0].timestamp).toLocaleString()}
                    </p>
                    <a href={enrichment.sources[0].url} target="_blank" className="text-[10px] text-accent hover:underline mt-1 block truncate">
                      Source: {enrichment.sources[0].url}
                    </a>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </Card>

          <Card className="bg-emerald-500/5 border-emerald-500/10">
            <h4 className="text-sm font-bold text-emerald-500 mb-2">Thesis Match</h4>
            <p className="text-xs text-zinc-400 leading-relaxed">
              Strong alignment with "Next-Gen Infrastructure" thesis. High technical talent density and early product velocity.
            </p>
            <div className="mt-4 h-1.5 w-full bg-emerald-500/10 rounded-full overflow-hidden">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: '85%' }}
                className="h-full bg-emerald-500"
              />
            </div>
            <p className="text-[10px] text-emerald-500/60 mt-2 text-right font-mono">85% Match Score</p>
          </Card>
        </div>
      </div>
    </div>
  );
};
