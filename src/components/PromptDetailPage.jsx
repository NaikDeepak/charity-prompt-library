import React, { useState, useEffect } from 'react';
import { ArrowLeft, Copy, Check, History, Bell, BellOff, CopyPlus, Edit3, Eye, FileText, ChevronDown, ChevronUp } from 'lucide-react';

export default function PromptDetailPage({ 
  prompt, 
  onBack, 
  onUpdatePrompt, 
  onClonePrompt, 
  showToast,
  isModal = false 
}) {
  // Local state for template fields (initialized from prompt)
  const [role, setRole] = useState(prompt.fields.ROLE || '');
  const [context, setContext] = useState(prompt.fields.CONTEXT || '');
  const [objective, setObjective] = useState(prompt.fields.OBJECTIVE || '');
  const [tone, setTone] = useState(prompt.fields.TONE || '');
  const [audience, setAudience] = useState(prompt.fields.AUDIENCE || '');
  const [format, setFormat] = useState(prompt.fields.RESPONSE_FORMAT || '');

  // Active view states
  const [showHistory, setShowHistory] = useState(false);
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [copied, setCopied] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  // Sync state if prompt changes
  useEffect(() => {
    setRole(prompt.fields.ROLE || '');
    setContext(prompt.fields.CONTEXT || '');
    setObjective(prompt.fields.OBJECTIVE || '');
    setTone(prompt.fields.TONE || '');
    setAudience(prompt.fields.AUDIENCE || '');
    setFormat(prompt.fields.RESPONSE_FORMAT || '');
    setShowHistory(false);
    setIsEditing(false);
  }, [prompt]);

  // Compute the fully assembled prompt string
  const assembledPrompt = `ROLE:
${role}

CONTEXT:
${context}

OBJECTIVE:
${objective}

TONE:
${tone}

AUDIENCE:
${audience}

RESPONSE FORMAT:
${format}`;

  const handleCopy = () => {
    navigator.clipboard.writeText(assembledPrompt);
    setCopied(true);
    showToast('Assembled prompt copied to clipboard!');
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubscribe = () => {
    setIsSubscribed(!isSubscribed);
    showToast(
      !isSubscribed 
        ? `Subscribed to "${prompt.category}" alerts!` 
        : `Unsubscribed from "${prompt.category}" alerts`
    );
  };

  const handleSaveChanges = () => {
    const updatedPrompt = {
      ...prompt,
      fields: {
        ROLE: role,
        CONTEXT: context,
        OBJECTIVE: objective,
        TONE: tone,
        AUDIENCE: audience,
        RESPONSE_FORMAT: format
      },
      // Increment version details locally for testing edits
      version: prompt.version.startsWith('v') 
        ? `v${parseInt(prompt.version.slice(1)) + 1}` 
        : 'v2',
      history: [
        {
          version: prompt.version.startsWith('v') ? `v${parseInt(prompt.version.slice(1)) + 1}` : 'v2',
          date: new Date().toISOString().split('T')[0],
          author: 'Asha (You)',
          note: 'Edited fields locally.'
        },
        ...prompt.history
      ]
    };
    onUpdatePrompt(updatedPrompt);
    setIsEditing(false);
    showToast('Template fields updated locally!');
  };

  const handleClone = () => {
    onClonePrompt(prompt);
  };

  return (
    <div className="flex flex-col h-full bg-white text-slate-800 animate-slide-in">
      
      {/* Scrollable Container */}
      <div className="flex-1 overflow-y-auto custom-scrollbar p-6 md:p-8 max-h-[80vh]">
        
        {/* Header section (Matches image_bab620.jpg) */}
        <div className="flex items-center justify-between border-b border-slate-150 pb-6 mb-6">
          <div>
            <button 
              onClick={onBack}
              className="inline-flex items-center space-x-1.5 text-xs text-slate-500 hover:text-emerald-700 font-semibold mb-3 group"
            >
              <ArrowLeft className="h-4.5 w-4.5 group-hover:-translate-x-0.5 transition-transform" />
              <span>Back to Library</span>
            </button>
            
            <div className="flex items-center space-x-3 flex-wrap gap-y-2">
              <h2 className="text-2xl font-black text-slate-900 leading-tight">
                {prompt.title}
              </h2>
              <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-800 border border-emerald-100 uppercase">
                Published
              </span>
            </div>
            
            <p className="text-xs text-slate-500 mt-2 font-medium">
              {prompt.category} • {prompt.version} • last updated by {prompt.history[0]?.author || 'Marcus T.'}
            </p>
          </div>
          
          {isModal && (
            <button 
              onClick={onBack}
              className="text-slate-400 hover:text-slate-600 p-2 hover:bg-slate-100 rounded-xl transition"
            >
              ✕ Close
            </button>
          )}
        </div>

        {/* System Tag Pills */}
        <div className="flex flex-wrap gap-2 mb-6">
          {prompt.tags.map((tag) => (
            <span 
              key={tag} 
              className="px-2.5 py-1 bg-slate-100/80 text-slate-600 rounded-lg text-xs font-semibold border border-slate-200/40"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Visual Tip about editability */}
        <div className="bg-emerald-50 border border-emerald-100 rounded-xl p-3.5 mb-6 text-[11px] text-emerald-900 leading-relaxed flex items-start space-x-2">
          <Edit3 className="h-4 w-4 text-emerald-700 shrink-0 mt-0.5" />
          <div>
            <span className="font-bold">Interactive Prototype:</span> Feel free to edit the fields below! The live assembled prompt at the bottom will automatically update. Click <strong>"Save Local Changes"</strong> if you'd like to save them to the library.
          </div>
        </div>

        {/* Structured Template System Fields (Matches image_bab620.jpg exactly) */}
        <div className="space-y-5">
          {/* Field 1: ROLE */}
          <div className="bg-slate-50/50 border border-slate-200/85 rounded-xl p-4.5">
            <label className="block text-[11px] font-black text-slate-400 uppercase tracking-widest mb-2 select-none">
              ROLE
            </label>
            <textarea
              value={role}
              onChange={(e) => { setRole(e.target.value); setIsEditing(true); }}
              className="w-full bg-transparent border-0 border-b border-transparent focus:border-emerald-600 focus:ring-0 text-slate-800 text-sm font-semibold p-0 focus:outline-none resize-y min-h-[36px]"
              placeholder="Define the AI's persona..."
              rows={1}
            />
          </div>

          {/* Field 2: CONTEXT */}
          <div className="bg-slate-50/50 border border-slate-200/85 rounded-xl p-4.5">
            <label className="block text-[11px] font-black text-slate-400 uppercase tracking-widest mb-2 select-none">
              CONTEXT
            </label>
            <textarea
              value={context}
              onChange={(e) => { setContext(e.target.value); setIsEditing(true); }}
              className="w-full bg-transparent border-0 border-b border-transparent focus:border-emerald-600 focus:ring-0 text-slate-800 text-sm font-semibold p-0 focus:outline-none resize-y min-h-[44px]"
              placeholder="Outline background information..."
              rows={2}
            />
          </div>

          {/* Field 3: OBJECTIVE */}
          <div className="bg-slate-50/50 border border-slate-200/85 rounded-xl p-4.5">
            <label className="block text-[11px] font-black text-slate-400 uppercase tracking-widest mb-2 select-none">
              OBJECTIVE
            </label>
            <textarea
              value={objective}
              onChange={(e) => { setObjective(e.target.value); setIsEditing(true); }}
              className="w-full bg-transparent border-0 border-b border-transparent focus:border-emerald-600 focus:ring-0 text-slate-800 text-sm font-semibold p-0 focus:outline-none resize-y min-h-[44px]"
              placeholder="What should the output accomplish..."
              rows={2}
            />
          </div>

          {/* Fields 4 & 5 (2-Column Grid Layout) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-slate-50/50 border border-slate-200/85 rounded-xl p-4.5">
              <label className="block text-[11px] font-black text-slate-400 uppercase tracking-widest mb-2 select-none">
                TONE
              </label>
              <input
                type="text"
                value={tone}
                onChange={(e) => { setTone(e.target.value); setIsEditing(true); }}
                className="w-full bg-transparent border-0 border-b border-transparent focus:border-emerald-600 focus:ring-0 text-slate-800 text-sm font-semibold p-0 focus:outline-none"
                placeholder="e.g. Professional, confident"
              />
            </div>
            
            <div className="bg-slate-50/50 border border-slate-200/85 rounded-xl p-4.5">
              <label className="block text-[11px] font-black text-slate-400 uppercase tracking-widest mb-2 select-none">
                AUDIENCE
              </label>
              <input
                type="text"
                value={audience}
                onChange={(e) => { setAudience(e.target.value); setIsEditing(true); }}
                className="w-full bg-transparent border-0 border-b border-transparent focus:border-emerald-600 focus:ring-0 text-slate-800 text-sm font-semibold p-0 focus:outline-none"
                placeholder="e.g. Grant committee"
              />
            </div>
          </div>

          {/* Field 6: RESPONSE FORMAT */}
          <div className="bg-slate-50/50 border border-slate-200/85 rounded-xl p-4.5">
            <label className="block text-[11px] font-black text-slate-400 uppercase tracking-widest mb-2 select-none">
              RESPONSE FORMAT
            </label>
            <input
              type="text"
              value={format}
              onChange={(e) => { setFormat(e.target.value); setIsEditing(true); }}
              className="w-full bg-transparent border-0 border-b border-transparent focus:border-emerald-600 focus:ring-0 text-slate-800 text-sm font-semibold p-0 focus:outline-none"
              placeholder="e.g. 3 paragraphs: outcomes, evidence, next steps"
            />
          </div>
        </div>

        {/* Local Edit Actions Bar */}
        {isEditing && (
          <div className="mt-4 flex items-center justify-end space-x-3 animate-slide-in">
            <button 
              onClick={() => {
                setRole(prompt.fields.ROLE || '');
                setContext(prompt.fields.CONTEXT || '');
                setObjective(prompt.fields.OBJECTIVE || '');
                setTone(prompt.fields.TONE || '');
                setAudience(prompt.fields.AUDIENCE || '');
                setFormat(prompt.fields.RESPONSE_FORMAT || '');
                setIsEditing(false);
              }}
              className="px-4 py-2 border border-slate-200 rounded-xl text-xs font-semibold hover:bg-slate-50 text-slate-500"
            >
              Reset Fields
            </button>
            <button 
              onClick={handleSaveChanges}
              className="px-4 py-2 bg-emerald-800 hover:bg-emerald-950 text-white rounded-xl text-xs font-semibold shadow-2xs"
            >
              Save Local Changes
            </button>
          </div>
        )}

        {/* Assembled Live Preview Panel */}
        <div className="mt-8 pt-6 border-t border-slate-150">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-bold text-slate-900 flex items-center space-x-1.5">
              <FileText className="h-4.5 w-4.5 text-slate-500" />
              <span>Real-Time Assembled Prompt Preview</span>
            </h3>
            <span className="text-[10px] text-slate-400 font-bold bg-slate-100 px-2 py-0.5 rounded uppercase">
              Auto-Compiled
            </span>
          </div>
          
          <pre className="w-full bg-slate-950 text-slate-200 p-4.5 rounded-2xl text-xs leading-relaxed overflow-x-auto font-mono whitespace-pre-wrap max-h-60 custom-scrollbar border border-slate-900 shadow-inner select-all">
            {assembledPrompt}
          </pre>
        </div>

        {/* Timeline Version History (Collapsible Panel) */}
        {showHistory && (
          <div className="mt-6 p-5 bg-slate-50 border border-slate-200 rounded-2xl animate-slide-in">
            <h4 className="text-xs font-bold text-slate-900 uppercase tracking-widest mb-4">Version History Log</h4>
            <div className="relative pl-4 border-l border-emerald-200 space-y-5">
              {prompt.history.map((h, i) => (
                <div key={i} className="relative">
                  {/* Dot */}
                  <span className="absolute -left-[21px] top-1.5 h-2.5 w-2.5 rounded-full bg-emerald-700 border-2 border-white ring-2 ring-emerald-50"></span>
                  <div className="text-xs">
                    <span className="font-bold text-slate-900">{h.version}</span>
                    <span className="text-slate-400 mx-2">•</span>
                    <span className="text-slate-500 font-semibold">{h.date}</span>
                    <span className="text-slate-400 mx-2">•</span>
                    <span className="text-slate-600 font-medium">{h.author}</span>
                  </div>
                  <p className="text-slate-600 text-xs mt-1 italic font-medium">"{h.note}"</p>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>

      {/* Action Footer (Matches image_bab620.jpg) */}
      <footer className="bg-slate-50 border-t border-slate-200/80 px-6 py-4 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3 sticky bottom-0">
        
        {/* Main Copies */}
        <div className="flex flex-col sm:flex-row items-stretch gap-2.5">
          <button
            onClick={handleCopy}
            className="px-5 py-3 bg-[#064e3b] hover:bg-emerald-900 text-white font-bold rounded-xl text-xs flex items-center justify-center space-x-2 shadow-xs"
          >
            {copied ? <Check className="h-4 w-4 text-emerald-300" /> : <Copy className="h-4 w-4" />}
            <span>Copy assembled prompt</span>
          </button>
          
          <button
            onClick={handleClone}
            className="px-4 py-3 bg-white border border-slate-250 hover:bg-emerald-50 hover:border-emerald-250 text-emerald-800 font-bold rounded-xl text-xs flex items-center justify-center space-x-2 shadow-2xs"
            title="Clone this prompt to make a custom copy"
          >
            <CopyPlus className="h-4 w-4 text-emerald-700" />
            <span>Clone & Customize</span>
          </button>
        </div>

        {/* Minor options */}
        <div className="flex items-center gap-2.5">
          <button
            onClick={() => setShowHistory(!showHistory)}
            className={`px-4 py-3 border rounded-xl text-xs font-bold flex items-center justify-center space-x-1.5 shadow-2xs ${
              showHistory 
                ? 'border-emerald-300 bg-emerald-50 text-emerald-800' 
                : 'border-slate-250 bg-white text-slate-600 hover:bg-slate-50'
            }`}
          >
            <History className="h-4 w-4 text-slate-500" />
            <span>View history ({prompt.version.startsWith('v') ? `v1-${prompt.version}` : 'v1-v4'})</span>
            {showHistory ? <ChevronUp className="h-3 w-3" /> : <ChevronDown className="h-3 w-3" />}
          </button>

          <button
            onClick={handleSubscribe}
            className={`px-4 py-3 border rounded-xl text-xs font-bold flex items-center justify-center space-x-1.5 shadow-2xs ${
              isSubscribed
                ? 'border-emerald-300 bg-emerald-50 text-emerald-800'
                : 'border-slate-250 bg-white text-slate-600 hover:bg-slate-50'
            }`}
          >
            {isSubscribed ? (
              <>
                <BellOff className="h-4 w-4 text-emerald-600" />
                <span>Mute Category</span>
              </>
            ) : (
              <>
                <Bell className="h-4 w-4 text-slate-500" />
                <span>Subscribe to category</span>
              </>
            )}
          </button>
        </div>
      </footer>

    </div>
  );
}
