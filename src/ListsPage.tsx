import React, { useState, useEffect } from 'react';
import { Card, Button, Badge } from './components/UI';
import { ListTodo, Share2, Download, Plus, MoreVertical, Trash2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { UserList } from './lib/utils';

export const ListsPage = () => {
  const [lists, setLists] = useState<UserList[]>([]);

  useEffect(() => {
    const savedLists = JSON.parse(localStorage.getItem('user_lists') || '[]');
    if (savedLists.length === 0) {
      const defaultList = {
        id: 'default',
        name: 'General Watchlist',
        companyIds: [],
        createdAt: new Date().toISOString(),
        tags: ['Default']
      };
      setLists([defaultList]);
      localStorage.setItem('user_lists', JSON.stringify([defaultList]));
    } else {
      setLists(savedLists);
    }
  }, []);

  const deleteList = (id: string) => {
    const updated = lists.filter(l => l.id !== id);
    setLists(updated);
    localStorage.setItem('user_lists', JSON.stringify(updated));
  };

  return (
    <div className="space-y-8">
      <div className="flex items-end justify-between">
        <div>
          <h1 className="text-4xl font-bold mb-2">Lists</h1>
          <p className="text-zinc-500">Organize and track your investment pipeline.</p>
        </div>
        <Button className="gap-2"><Plus className="w-4 h-4" /> Create New List</Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <AnimatePresence>
          {lists.map((list, i) => (
            <motion.div
              key={list.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ delay: i * 0.1 }}
            >
              <Card className="group hover:border-accent/30 transition-all cursor-pointer h-full flex flex-col">
                <div className="flex justify-between items-start mb-6">
                  <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center border border-accent/20 group-hover:scale-110 transition-transform">
                    <ListTodo className="w-6 h-6 text-accent" />
                  </div>
                  <div className="flex gap-1">
                    <Button variant="ghost" size="sm" className="p-1 opacity-0 group-hover:opacity-100 transition-opacity" onClick={() => deleteList(list.id)}>
                      <Trash2 className="w-4 h-4 text-zinc-600 hover:text-red-500" />
                    </Button>
                    <Button variant="ghost" size="sm" className="p-1"><MoreVertical className="w-4 h-4" /></Button>
                  </div>
                </div>
                
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-accent transition-colors">{list.name}</h3>
                  <p className="text-sm text-zinc-500 mb-4">{list.companyIds.length} companies • Created {new Date(list.createdAt).toLocaleDateString()}</p>
                  <div className="flex flex-wrap gap-2">
                    {list.tags.map((tag, j) => (
                      <Badge key={j} variant="outline" className="text-[10px]">{tag}</Badge>
                    ))}
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-border flex items-center justify-between">
                  <div className="flex -space-x-2">
                    {list.companyIds.slice(0, 3).map(id => (
                      <div key={id} className="w-6 h-6 rounded-full bg-zinc-800 border-2 border-surface flex items-center justify-center text-[10px] text-zinc-500">
                        {id}
                      </div>
                    ))}
                    {list.companyIds.length > 3 && (
                      <div className="w-6 h-6 rounded-full bg-zinc-900 border-2 border-surface flex items-center justify-center text-[10px] text-zinc-500">
                        +{list.companyIds.length - 3}
                      </div>
                    )}
                  </div>
                  <div className="flex gap-2">
                    <Button variant="ghost" size="sm" className="p-2"><Share2 className="w-4 h-4" /></Button>
                    <Button variant="ghost" size="sm" className="p-2"><Download className="w-4 h-4" /></Button>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
};
