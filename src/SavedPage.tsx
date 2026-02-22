import React, { useState, useEffect } from 'react';
import { Card, Button } from './components/UI';
import { Bookmark, Play, Trash2, Clock, Search } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { SavedSearch } from './lib/utils';
import { useNavigate } from 'react-router-dom';

export const SavedPage = () => {
  const [savedSearches, setSavedSearches] = useState<SavedSearch[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('saved_searches') || '[]');
    setSavedSearches(saved);
  }, []);

  const deleteSearch = (id: string) => {
    const updated = savedSearches.filter(s => s.id !== id);
    setSavedSearches(updated);
    localStorage.setItem('saved_searches', JSON.stringify(updated));
  };

  const runSearch = (query: string) => {
    navigate(`/companies?q=${encodeURIComponent(query)}`);
  };

  return (
    <div className="space-y-8">
      <div className="flex items-end justify-between">
        <div>
          <h1 className="text-4xl font-bold mb-2">Saved Searches</h1>
          <p className="text-zinc-500">Quickly re-run your most frequent sourcing queries.</p>
        </div>
      </div>

      <div className="space-y-4">
        <AnimatePresence>
          {savedSearches.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ delay: i * 0.1 }}
            >
              <Card className="flex items-center justify-between group hover:border-accent/30 transition-all">
                <div className="flex items-center gap-6">
                  <div className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center border border-border group-hover:bg-accent/10 group-hover:border-accent/20 transition-colors">
                    <Search className="w-5 h-5 text-zinc-500 group-hover:text-accent" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white mb-1">{item.query}</h3>
                    <div className="flex items-center gap-4 text-xs text-zinc-500">
                      <span className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5" /> Saved on {new Date(item.createdAt).toLocaleDateString()}</span>
                      <span>{item.resultCount} results last run</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Button 
                    variant="secondary" 
                    size="sm" 
                    className="gap-2"
                    onClick={() => runSearch(item.query)}
                  >
                    <Play className="w-3.5 h-3.5" /> Re-run
                  </Button>
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    className="text-zinc-600 hover:text-red-500"
                    onClick={() => deleteSearch(item.id)}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </Card>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {savedSearches.length === 0 && (
        <div className="text-center py-32 glass-panel space-y-4">
          <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mx-auto">
            <Bookmark className="w-8 h-8 text-zinc-700" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-white">No saved searches</h3>
            <p className="text-zinc-500 max-w-xs mx-auto mt-2">Save a search from the Discover page to quickly access it later.</p>
          </div>
          <Button variant="outline" onClick={() => navigate('/companies')}>Go to Discover</Button>
        </div>
      )}
    </div>
  );
};
