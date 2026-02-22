import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Search, Filter, MoreHorizontal, ArrowUpRight, MapPin, Building2, Calendar, BookmarkPlus, Check } from 'lucide-react';
import { Card, Badge, Button, Skeleton } from './components/UI';
import { Company, SavedSearch } from './lib/utils';
import { motion, AnimatePresence } from 'framer-motion';

export const CompaniesPage = () => {
  const [companies, setCompanies] = useState<Company[]>([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [isSaved, setIsSaved] = useState(false);

  useEffect(() => {
    fetchCompanies();
  }, []);

  const fetchCompanies = async (query = '') => {
    setLoading(true);
    try {
      const res = await fetch(`/api/companies${query ? `?q=${query}` : ''}`);
      const data = await res.json();
      setCompanies(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    fetchCompanies(search);
    setIsSaved(false);
  };

  const saveSearch = () => {
    if (!search) return;
    const saved: SavedSearch[] = JSON.parse(localStorage.getItem('saved_searches') || '[]');
    const newSearch: SavedSearch = {
      id: Math.random().toString(36).substr(2, 9),
      query: search,
      filters: {},
      createdAt: new Date().toISOString(),
      resultCount: companies.length
    };
    localStorage.setItem('saved_searches', JSON.stringify([newSearch, ...saved]));
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2000);
  };

  return (
    <div className="space-y-8">
      <div className="flex items-end justify-between">
        <div>
          <h1 className="text-4xl font-bold mb-2">Discover</h1>
          <p className="text-zinc-500">Explore and filter high-signal AI startups.</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" size="sm" className="gap-2">
            <Filter className="w-4 h-4" /> Filters
          </Button>
          <Button size="sm" variant="secondary" onClick={() => window.print()}>Export CSV</Button>
        </div>
      </div>

      <div className="flex gap-3">
        <form onSubmit={handleSearch} className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-500" />
          <input 
            type="text" 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name, sector, or description..."
            className="w-full bg-surface/40 border border-border rounded-2xl py-4 pl-12 pr-4 text-lg text-white focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent/50 transition-all"
          />
        </form>
        <Button 
          variant="outline" 
          className="rounded-2xl px-6"
          onClick={saveSearch}
          disabled={!search || isSaved}
        >
          {isSaved ? <Check className="w-5 h-5 text-emerald-500" /> : <BookmarkPlus className="w-5 h-5" />}
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {loading ? (
          Array.from({ length: 4 }).map((_, i) => (
            <Card key={i} className="h-32 flex gap-6">
              <Skeleton className="w-12 h-12 shrink-0" />
              <div className="flex-1 space-y-3">
                <Skeleton className="w-1/4 h-6" />
                <Skeleton className="w-3/4 h-4" />
                <Skeleton className="w-1/2 h-4" />
              </div>
            </Card>
          ))
        ) : companies.length > 0 ? (
          companies.map((company, i) => (
            <motion.div
              key={company.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              whileHover={{ scale: 1.005 }}
              className="group"
            >
              <Link to={`/companies/${company.id}`}>
                <Card className="hover:border-accent/30 transition-all cursor-pointer relative overflow-hidden">
                  <div className="flex items-start justify-between">
                    <div className="space-y-3">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center border border-accent/20 group-hover:bg-accent/20 transition-colors">
                          <Building2 className="w-5 h-5 text-accent" />
                        </div>
                        <div>
                          <h3 className="text-xl font-bold text-white flex items-center gap-2">
                            {company.name}
                            <ArrowUpRight className="w-4 h-4 text-zinc-600 group-hover:text-accent transition-colors" />
                          </h3>
                          <p className="text-sm text-zinc-500">{company.sector} • {company.stage}</p>
                        </div>
                      </div>
                      <p className="text-zinc-400 max-w-2xl line-clamp-1">{company.description}</p>
                      <div className="flex items-center gap-6 text-xs text-zinc-500">
                        <span className="flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5" /> {company.location}</span>
                        <span className="flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5" /> Founded {company.founded}</span>
                        <div className="flex gap-2">
                          {company.signals.slice(0, 2).map((s, i) => (
                            <Badge key={i} className="bg-emerald-500/10 text-emerald-500 border-emerald-500/20">
                              {s.type}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>
                    <Button variant="ghost" size="sm" className="opacity-0 group-hover:opacity-100 transition-opacity">
                      <MoreHorizontal className="w-5 h-5" />
                    </Button>
                  </div>
                </Card>
              </Link>
            </motion.div>
          ))
        ) : (
          <div className="text-center py-32 glass-panel space-y-4">
            <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mx-auto">
              <Search className="w-8 h-8 text-zinc-700" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-white">No companies found</h3>
              <p className="text-zinc-500 max-w-xs mx-auto mt-2">Try adjusting your search or filters to find what you're looking for.</p>
            </div>
            <Button variant="outline" onClick={() => { setSearch(''); fetchCompanies(''); }}>Clear Search</Button>
          </div>
        )}
      </div>
    </div>
  );
};
