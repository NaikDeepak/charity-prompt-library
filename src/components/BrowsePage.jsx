import React, { useState, useMemo } from 'react';
import { Search, Filter, ChevronLeft, ChevronRight, LogOut, Sparkles, Plus, Star, Users, Check, AlertCircle } from 'lucide-react';
import PromptDetailPage from './PromptDetailPage';

export default function BrowsePage({ 
  currentUser, 
  onLogout, 
  prompts, 
  onAddPrompt, 
  onUpdatePrompt,
  onClonePrompt,
  toast,
  showToast
}) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedPrompt, setSelectedPrompt] = useState(null);
  
  // Create template modal state
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState('Funding applications');
  const [newDesc, setNewDesc] = useState('');
  const [newRole, setNewRole] = useState('');
  const [newContext, setNewContext] = useState('');
  const [newObjective, setNewObjective] = useState('');
  const [newTone, setNewTone] = useState('');
  const [newAudience, setNewAudience] = useState('');
  const [newFormat, setNewFormat] = useState('');
  const [newTags, setNewTags] = useState('');
  const [createError, setCreateError] = useState('');

  const ITEMS_PER_PAGE = 3;

  // Categories available in mockup
  const categories = [
    "All", 
    "Funding applications", 
    "Social media", 
    "Policy drafting", 
    "Volunteer recruitment"
  ];

  // Filtering and Search Logic
  const filteredPrompts = useMemo(() => {
    return prompts.filter(p => {
      const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
      const cleanQuery = searchQuery.toLowerCase().trim();
      const matchesSearch = !cleanQuery || 
        p.title.toLowerCase().includes(cleanQuery) || 
        p.description.toLowerCase().includes(cleanQuery) || 
        (p.tags && p.tags.some(tag => tag.toLowerCase().includes(cleanQuery))) ||
        (p.fields && Object.values(p.fields).some(val => val.toLowerCase().includes(cleanQuery)));
      
      return matchesCategory && matchesSearch;
    });
  }, [prompts, selectedCategory, searchQuery]);

  // Reset page when filter or search changes
  React.useEffect(() => {
    setCurrentPage(1);
  }, [selectedCategory, searchQuery]);

  // Pagination calculation
  const totalPages = Math.ceil(filteredPrompts.length / ITEMS_PER_PAGE) || 1;
  const paginatedPrompts = useMemo(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredPrompts.slice(startIndex, startIndex + ITEMS_PER_PAGE);
  }, [filteredPrompts, currentPage]);

  const handleCreatePrompt = (e) => {
    e.preventDefault();
    if (!newTitle || !newDesc || !newRole || !newObjective) {
      setCreateError('Please fill out Title, Short Description, Role, and Objective.');
      return;
    }

    const tagsArray = newTags 
      ? newTags.split(',').map(t => t.trim().toLowerCase()).filter(Boolean)
      : ['custom', 'v1'];

    const newPromptObj = {
      id: 'custom-' + Date.now(),
      title: newTitle,
      category: newCategory,
      version: 'v1',
      description: newDesc,
      rating: 'New',
      charitiesUsed: 0,
      tags: [...tagsArray, 'GPT-4o'],
      fields: {
        ROLE: newRole,
        CONTEXT: newContext || 'Standard operational guidelines.',
        OBJECTIVE: newObjective,
        TONE: newTone || 'Professional, helpful',
        AUDIENCE: newAudience || 'General beneficiaries',
        RESPONSE_FORMAT: newFormat || 'Direct text responses'
      },
      history: [
        { version: 'v1', date: new Date().toISOString().split('T')[0], author: currentUser?.name || 'Asha', note: 'Created custom template.' }
      ]
    };

    onAddPrompt(newPromptObj);
    setIsCreateOpen(false);
    showToast('Custom template created successfully!');
    
    // Reset Form
    setNewTitle('');
    setNewDesc('');
    setNewRole('');
    setNewContext('');
    setNewObjective('');
    setNewTone('');
    setNewAudience('');
    setNewFormat('');
    setNewTags('');
    setCreateError('');
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 pb-16 relative">
      
      {/* 1. Header (image_bab604.jpg details) */}
      <header className="bg-white border-b border-slate-200/80 sticky top-0 z-30 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <span className="p-2 bg-emerald-50 rounded-xl text-emerald-800">
              <Sparkles className="h-5 w-5" />
            </span>
            <h1 className="text-xl font-bold text-slate-900 tracking-tight">
              Charity Prompt Library
            </h1>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="inline-flex items-center px-3.5 py-1.5 bg-emerald-50 text-emerald-800 rounded-full text-xs font-medium border border-emerald-100 shadow-2xs">
              <span className="h-2 w-2 rounded-full bg-emerald-500 mr-2 inline-block animate-pulse"></span>
              Logged in as {currentUser?.name || 'Asha'} • {currentUser?.organization || 'Food Forward UK'}
            </div>
            
            <button 
              onClick={onLogout}
              className="p-2 text-slate-500 hover:text-red-600 hover:bg-slate-100 rounded-xl transition"
              title="Logout"
            >
              <LogOut className="h-4 w-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Content container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 animate-slide-in">
        
        {/* Sub-header and Search */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
          <div className="relative flex-1 max-w-2xl">
            <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-4.5 w-4.5 text-slate-400" />
            </span>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search prompts... e.g. grant report summary"
              className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 text-slate-800 rounded-xl placeholder-slate-400 focus:outline-none focus:border-emerald-700 focus:ring-1 focus:ring-emerald-700 text-sm shadow-xs"
            />
          </div>
          
          <button
            onClick={() => setIsCreateOpen(true)}
            className="inline-flex items-center space-x-2 px-4 py-2.5 bg-emerald-800 hover:bg-emerald-950 text-white font-medium rounded-xl text-sm transition shadow-sm hover:shadow"
          >
            <Plus className="h-4 w-4" />
            <span>Create Template</span>
          </button>
        </div>

        {/* 2. Category Track Pills (image_bab604.jpg details) */}
        <div className="flex flex-wrap items-center gap-2 mb-8 border-b border-slate-200/60 pb-5">
          {categories.map((cat) => {
            const isActive = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide border transition select-none ${
                  isActive
                    ? "bg-slate-900 text-white border-slate-900"
                    : "bg-white text-slate-600 border-slate-200 hover:border-slate-350 hover:bg-slate-50"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* 3. Prompt Grid (image_bab604.jpg details) */}
        {paginatedPrompts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {paginatedPrompts.map((p) => {
              const isNew = p.rating === 'New';
              return (
                <div 
                  key={p.id} 
                  className="bg-white border border-slate-200/80 rounded-2xl p-6 shadow-xs hover:shadow-md transition flex flex-col justify-between"
                >
                  <div>
                    {/* Top tags */}
                    <div className="flex justify-between items-center mb-4">
                      <span className="px-2.5 py-0.5 bg-emerald-50 text-emerald-800 text-[10px] font-bold rounded uppercase tracking-wider border border-emerald-100">
                        {p.category}
                      </span>
                      <span className="text-slate-400 text-xs font-mono">
                        {p.version}
                      </span>
                    </div>

                    {/* Title & Description */}
                    <h3 className="text-lg font-bold text-slate-950 mb-2 leading-tight">
                      {p.title}
                    </h3>
                    <p className="text-slate-600 text-xs leading-relaxed mb-4 line-clamp-3">
                      {p.description}
                    </p>
                  </div>

                  {/* Rating + CTA Button */}
                  <div>
                    <div className="flex items-center text-xs text-slate-500 mb-4 border-t border-slate-100 pt-3">
                      {isNew ? (
                        <span className="text-emerald-700 font-medium">New • no ratings yet</span>
                      ) : (
                        <div className="flex items-center space-x-1.5">
                          <span className="text-amber-500 font-bold">★ {p.rating}</span>
                          <span className="text-slate-300">•</span>
                          <span>used by {p.charitiesUsed} {p.charitiesUsed === 1 ? 'charity' : 'charities'}</span>
                        </div>
                      )}
                    </div>

                    <button
                      onClick={() => setSelectedPrompt(p)}
                      className="w-full py-2.5 bg-emerald-800 hover:bg-emerald-900 active:bg-emerald-950 text-white text-xs font-semibold rounded-xl tracking-wide flex items-center justify-center space-x-1 shadow-2xs hover:shadow-sm"
                    >
                      <span>View prompt</span>
                      <span>→</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="bg-white border border-slate-200 rounded-2xl p-12 text-center my-6">
            <AlertCircle className="h-10 w-10 text-slate-300 mx-auto mb-3" />
            <h3 className="text-base font-bold text-slate-900">No prompts found</h3>
            <p className="text-slate-500 text-xs mt-1">Try modifying your keyword search or category filters.</p>
          </div>
        )}

        {/* 4. Pagination Controls (Required) */}
        {filteredPrompts.length > 0 && (
          <div className="flex items-center justify-between border-t border-slate-200/80 pt-6">
            <div className="text-xs text-slate-500 font-medium">
              Showing <span className="font-semibold text-slate-800">{((currentPage - 1) * ITEMS_PER_PAGE) + 1}</span> to{' '}
              <span className="font-semibold text-slate-800">
                {Math.min(currentPage * ITEMS_PER_PAGE, filteredPrompts.length)}
              </span>{' '}
              of <span className="font-semibold text-slate-800">{filteredPrompts.length}</span> templates
            </div>

            <div className="flex items-center space-x-1">
              <button
                onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                disabled={currentPage === 1}
                className="p-2 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-600 disabled:opacity-40 disabled:cursor-not-allowed transition"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              
              <div className="text-xs text-slate-700 px-3 font-semibold">
                Page {currentPage} of {totalPages}
              </div>

              <button
                onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                disabled={currentPage === totalPages}
                className="p-2 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-600 disabled:opacity-40 disabled:cursor-not-allowed transition"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}

      </main>

      {/* 5. Prompt Detail Overlay Modal (High-fidelity overlay) */}
      {selectedPrompt && (
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 bg-slate-950/40 backdrop-blur-xs transition-opacity duration-300">
          <div className="relative w-full max-w-4xl bg-white border border-slate-200 rounded-3xl shadow-2xl overflow-hidden animate-slide-in">
            {/* Modal Body: Embed PromptDetailPage */}
            <PromptDetailPage
              prompt={selectedPrompt}
              onBack={() => setSelectedPrompt(null)}
              onUpdatePrompt={(updated) => {
                onUpdatePrompt(updated);
                setSelectedPrompt(updated); // Update selected prompt locally
              }}
              onClonePrompt={(pToClone) => {
                onClonePrompt(pToClone);
                setSelectedPrompt(null); // Close modal on clone to see it in list
              }}
              showToast={showToast}
              isModal={true}
            />
          </div>
        </div>
      )}

      {/* 6. Create Prompt Overlay Modal */}
      {isCreateOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 bg-slate-950/40 backdrop-blur-xs">
          <div className="relative w-full max-w-2xl bg-white border border-slate-200 rounded-3xl shadow-2xl p-8 animate-slide-in max-h-[90vh] overflow-y-auto custom-scrollbar">
            
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-slate-900">Create New Prompt Template</h2>
              <button 
                onClick={() => setIsCreateOpen(false)}
                className="p-2 hover:bg-slate-100 rounded-lg text-slate-400 hover:text-slate-600 text-sm font-bold transition"
              >
                ✕
              </button>
            </div>

            {createError && (
              <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-700 text-xs rounded-xl flex items-center space-x-2">
                <AlertCircle className="h-4 w-4 shrink-0" />
                <span>{createError}</span>
              </div>
            )}

            <form onSubmit={handleCreatePrompt} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">TEMPLATE TITLE *</label>
                  <input
                    type="text"
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    placeholder="e.g. Volunteer intake interview"
                    className="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-emerald-700"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">CATEGORY *</label>
                  <select
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value)}
                    className="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-emerald-700 bg-white"
                  >
                    {categories.filter(c => c !== 'All').map(c => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">SHORT DESCRIPTION *</label>
                <textarea
                  value={newDesc}
                  onChange={(e) => setNewDesc(e.target.value)}
                  placeholder="Summarize the prompt's purpose and output format..."
                  rows={2}
                  className="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-emerald-700"
                  required
                />
              </div>

              <div className="border-t border-slate-100 pt-4">
                <h3 className="text-sm font-bold text-slate-900 mb-3">Structured Template Fields</h3>
                
                <div className="space-y-3.5">
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">ROLE (Who is the AI?) *</label>
                    <input
                      type="text"
                      value={newRole}
                      onChange={(e) => setNewRole(e.target.value)}
                      placeholder="You are a volunteer lead coordinator..."
                      className="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-emerald-700"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">CONTEXT (What is the scenario?)</label>
                    <textarea
                      value={newContext}
                      onChange={(e) => setNewContext(e.target.value)}
                      placeholder="We need to onboard 15 new soup kitchen helpers..."
                      rows={2}
                      className="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-emerald-700"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">OBJECTIVE (What must the AI achieve?) *</label>
                    <textarea
                      value={newObjective}
                      onChange={(e) => setNewObjective(e.target.value)}
                      placeholder="Draft a 5-question interview guide assessing empathy and reliability..."
                      rows={2}
                      className="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-emerald-700"
                      required
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-600 mb-1">TONE</label>
                      <input
                        type="text"
                        value={newTone}
                        onChange={(e) => setNewTone(e.target.value)}
                        placeholder="Friendly, empathetic, objective"
                        className="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-emerald-700"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-600 mb-1">AUDIENCE</label>
                      <input
                        type="text"
                        value={newAudience}
                        onChange={(e) => setNewAudience(e.target.value)}
                        placeholder="Volunteer managers, applicants"
                        className="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-emerald-700"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">RESPONSE FORMAT</label>
                    <input
                      type="text"
                      value={newFormat}
                      onChange={(e) => setNewFormat(e.target.value)}
                      placeholder="Bullet points of questions with follow-ups"
                      className="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-emerald-700"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">TAGS (comma-separated)</label>
                    <input
                      type="text"
                      value={newTags}
                      onChange={(e) => setNewTags(e.target.value)}
                      placeholder="volunteer, onboarding, intake"
                      className="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-emerald-700"
                    />
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-end space-x-3 pt-6 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsCreateOpen(false)}
                  className="px-4 py-2 border border-slate-250 rounded-xl text-slate-600 text-xs font-semibold hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-semibold rounded-xl shadow-xs"
                >
                  Save Template
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
