import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { ResourceCard } from '../components/ResourceCard';
import { Modal } from '../components/Modal';
import { EmptyState } from '../components/EmptyState';
import { initialResources } from '../data/mockData';
import { FileText, Search, Play, Volume2, Bookmark, Share2 } from 'lucide-react';
import { Button } from '../components/Button';

export default function Resources() {
  const { showToast } = useApp();
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [savedIds, setSavedIds] = useState([]);
  // Selected resource for details view
  const [selectedResource, setSelectedResource] = useState(null);

  const handleToggleBookmark = (id) => {
    setSavedIds((prev) => {
      const exists = prev.includes(id);
      showToast(exists ? 'Removed from bookmarks' : 'Resource bookmarked', exists ? 'info' : 'success');
      return exists ? prev.filter((item) => item !== id) : [...prev, id];
    });
  };

  const handleShareResource = (title) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href).catch(() => {});
    }
    showToast(`Link copied for "${title}"`, 'success');
  };

  const filteredResources = initialResources.filter((res) => {
    const matchesSearch =
      res.title.toLowerCase().includes(search.toLowerCase()) ||
      res.description.toLowerCase().includes(search.toLowerCase());
    if (activeCategory === 'All') return matchesSearch;
    return res.category === activeCategory && matchesSearch;
  });

  return (
    <div className="flex flex-col gap-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 select-none">
        <div className="flex flex-col gap-1">
          <h2 className="text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2">
            <FileText className="text-indigo-600" size={24} />
            Wellness Resources
          </h2>
          <p className="text-slate-500 text-xs font-semibold">Access coping guides, clinical recovery tips, and guided meditation media.</p>
        </div>

        {/* Search */}
        <div className="relative w-full sm:w-64">
          <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 select-none">
            <Search size={14} />
          </span>
          <input
            type="text"
            placeholder="Search resources..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2 border border-slate-200 text-xs rounded-xl outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 text-slate-800"
          />
        </div>
      </div>

      {/* Tabs Menu */}
      <div className="flex items-center gap-1.5 border-b border-slate-200 select-none pb-0.5">
        {['All', 'Articles', 'Videos', 'Audio', 'Guides'].map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            type="button"
            className={`px-4 py-2 border-b-2 font-bold text-xs transition-all outline-none ${
              activeCategory === cat
                ? 'border-indigo-600 text-indigo-600'
                : 'border-transparent text-slate-400 hover:text-slate-600'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Resources list cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredResources.length === 0 ? (
          <div className="col-span-full">
            <EmptyState
              icon="FileText"
              title="No resources found"
              description="Try adjusting your search keywords or browsing different tabs."
            />
          </div>
        ) : (
          filteredResources.map((res) => (
            <ResourceCard
              key={res.id}
              resource={res}
              onOpen={setSelectedResource}
            />
          ))
        )}
      </div>

      {/* ================= RESOURCE DETAIL MODAL ================= */}
      <Modal
        isOpen={!!selectedResource}
        onClose={() => setSelectedResource(null)}
        title={selectedResource?.title || ''}
        size="lg"
      >
        {selectedResource && (
          <div className="flex flex-col gap-5 select-none">
            {/* Visual Cover Banner depending on category */}
            <div className="relative h-44 rounded-xl overflow-hidden bg-slate-100">
              <img
                src={selectedResource.image}
                alt={selectedResource.title}
                className="w-full h-full object-cover"
              />
              {/* Media Controls Overlay */}
              {selectedResource.category === 'Videos' && (
                <div className="absolute inset-0 bg-slate-900/35 flex items-center justify-center">
                  <div className="w-12 h-12 rounded-full bg-white/95 text-rose-600 flex items-center justify-center shadow-lg hover:scale-105 transition-transform cursor-pointer">
                    <Play size={20} className="fill-current ml-0.5" />
                  </div>
                </div>
              )}

              {selectedResource.category === 'Audio' && (
                <div className="absolute inset-0 bg-slate-900/35 flex items-center justify-center">
                  <div className="w-12 h-12 rounded-full bg-white/95 text-indigo-600 flex items-center justify-center shadow-lg hover:scale-105 transition-transform cursor-pointer">
                    <Volume2 size={20} />
                  </div>
                </div>
              )}
            </div>

            {/* Meta */}
            <div className="flex justify-between items-center border-b border-slate-100 pb-3">
              <span className="text-[10px] font-bold text-indigo-600 bg-indigo-50 px-2 py-0.5 border border-indigo-100 rounded-md uppercase tracking-wider">
                {selectedResource.category} &bull; {selectedResource.duration}
              </span>
              <div className="flex items-center gap-1.5 text-slate-400">
                <button
                  onClick={() => handleToggleBookmark(selectedResource.id)}
                  title="Bookmark resource"
                  className={`p-1.5 rounded-lg hover:bg-slate-50 transition-colors ${
                    savedIds.includes(selectedResource.id) ? 'text-indigo-600' : 'hover:text-slate-600'
                  }`}
                >
                  <Bookmark size={15} className={savedIds.includes(selectedResource.id) ? 'fill-current' : ''} />
                </button>
                <button
                  onClick={() => handleShareResource(selectedResource.title)}
                  title="Share resource link"
                  className="p-1.5 rounded-lg hover:bg-slate-50 hover:text-slate-600 transition-colors"
                >
                  <Share2 size={15} />
                </button>
              </div>
            </div>

            {/* Rendered content */}
            <div className="text-slate-700 text-xs leading-relaxed space-y-3 font-medium select-text max-h-[40vh] overflow-y-auto pr-1">
              {/* Process mock paragraphs based on data tags */}
              {selectedResource.content.split('\n\n').map((para, i) => {
                if (para.startsWith('###')) {
                  return <h4 key={i} className="font-extrabold text-slate-900 text-sm mt-3 pt-1 border-b border-slate-50 pb-1">{para.replace('###', '').trim()}</h4>;
                }
                if (para.startsWith('*')) {
                  return (
                    <ul key={i} className="list-disc pl-4 space-y-1 my-2">
                      {para.split('\n').map((bullet, idx) => (
                        <li key={idx}>{bullet.replace('*', '').trim()}</li>
                      ))}
                    </ul>
                  );
                }
                return <p key={i}>{para}</p>;
              })}
            </div>

            {/* Modal Controls */}
            <div className="border-t border-slate-100 pt-4 flex justify-end">
              <Button
                onClick={() => setSelectedResource(null)}
                variant="outline"
                className="rounded-xl px-5"
              >
                Close Resource
              </Button>
            </div>

          </div>
        )}
      </Modal>

    </div>
  );
}
