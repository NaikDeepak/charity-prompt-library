import React, { useState, useEffect } from 'react';
import LoginPage from './components/LoginPage';
import RegisterPage from './components/RegisterPage';
import BrowsePage from './components/BrowsePage';
import PromptDetailPage from './components/PromptDetailPage';
import { AlertCircle, CheckCircle, Sparkles } from 'lucide-react';

const INITIAL_PROMPTS = [
  {
    id: 'grant-report-summary',
    title: 'Grant report summary',
    category: 'Funding applications',
    version: 'v4',
    description: 'Summarises programme outcomes for funders, with impact + sustainability framing',
    rating: '4.8',
    charitiesUsed: 31,
    tags: ['grant-report', 'impact-summary', 'GPT-4o'],
    fields: {
      ROLE: 'You are an experienced grants officer writing for a UK trust fund audience.',
      CONTEXT: 'The charity has just completed a 6-month programme. Funders want evidence of impact, not just activity counts.',
      OBJECTIVE: 'Summarise outcomes in a way that demonstrates measurable impact and long-term sustainability.',
      TONE: 'Professional, confident, evidence-led',
      AUDIENCE: 'Grant committee, non-technical',
      RESPONSE_FORMAT: '3 short paragraphs: outcomes, evidence, next steps'
    },
    history: [
      { version: 'v4', date: '2026-06-15', author: 'Marcus T.', note: 'Refined objective for sustainability framing.' },
      { version: 'v3', date: '2026-04-10', author: 'Marcus T.', note: 'Updated tone to be more evidence-led.' },
      { version: 'v2', date: '2026-02-01', author: 'Sarah P.', note: 'Initial field split for structure.' },
      { version: 'v1', date: '2025-11-12', author: 'Sarah P.', note: 'First draft setup.' }
    ]
  },
  {
    id: 'fundraising-campaign-post',
    title: 'Fundraising campaign post',
    category: 'Social media',
    version: 'v2',
    description: 'Warm, urgent tone for Instagram/Facebook donation appeals',
    rating: '4.5',
    charitiesUsed: 18,
    tags: ['fundraising', 'social-media', 'donation'],
    fields: {
      ROLE: 'You are a creative copywriter for non-profit fundraising campaigns.',
      CONTEXT: 'We are running a winter emergency appeal to support vulnerable families.',
      OBJECTIVE: 'Draft a compelling social media post that inspires readers to make an immediate online donation.',
      TONE: 'Warm, urgent, compassionate',
      AUDIENCE: 'General public, local community',
      RESPONSE_FORMAT: 'One engaging hook, 2 short body paragraphs, clear call-to-action link, and 3 relevant hashtags.'
    },
    history: [
      { version: 'v2', date: '2026-05-18', author: 'Asha P.', note: 'Added community-focused tone parameters.' },
      { version: 'v1', date: '2026-01-20', author: 'Marcus T.', note: 'Original template created.' }
    ]
  },
  {
    id: 'safeguarding-policy-draft',
    title: 'Safeguarding policy draft',
    category: 'Policy drafting',
    version: 'v1',
    description: 'First-draft structure for a small-charity safeguarding policy, UK-compliant tone',
    rating: 'New',
    charitiesUsed: 0,
    tags: ['safeguarding', 'policy', 'compliance'],
    fields: {
      ROLE: 'You are a UK compliance advisor specializing in voluntary sector policies.',
      CONTEXT: 'A small community charity needs a safeguarding policy covering volunteers and beneficiaries.',
      OBJECTIVE: 'Generate a foundational framework outlining responsibilities, reporting lines, and review procedures.',
      TONE: 'Formal, precise, authoritative',
      AUDIENCE: 'Trustees, regulatory bodies',
      RESPONSE_FORMAT: 'Standard template layout with numbered sections and placeholder brackets for organization details.'
    },
    history: [
      { version: 'v1', date: '2026-06-01', author: 'Sarah P.', note: 'Initial UK GDPR & Safeguarding compliance structure.' }
    ]
  },
  {
    id: 'volunteer-recruitment-email',
    title: 'Volunteer recruitment email',
    category: 'Volunteer recruitment',
    version: 'v3',
    description: 'Engaging outreach email template targeting local university student groups',
    rating: '4.7',
    charitiesUsed: 24,
    tags: ['volunteer', 'recruitment', 'email'],
    fields: {
      ROLE: 'You are a volunteer coordinator writing an outreach campaign.',
      CONTEXT: 'The upcoming summer food drive requires 50 logistics volunteers.',
      OBJECTIVE: 'Draft a welcoming, clear, and actionable email requesting student volunteers.',
      TONE: 'Enthusiastic, welcoming, clear',
      AUDIENCE: 'University students, youth groups',
      RESPONSE_FORMAT: 'Catchy subject line, friendly greeting, key role requirements, shift details, and sign-up link.'
    },
    history: [
      { version: 'v3', date: '2026-05-10', author: 'Asha P.', note: 'Optimized subject lines for student demographic.' }
    ]
  },
  {
    id: 'donor-thank-you',
    title: 'Donor thank-you letter',
    category: 'Funding applications',
    version: 'v2',
    description: 'Personalized letter template expressing deep gratitude to high-net-worth individual donors',
    rating: '4.9',
    charitiesUsed: 42,
    tags: ['donor-care', 'letters', 'stewardship'],
    fields: {
      ROLE: 'You are the Executive Director of a non-profit writing a personal letter.',
      CONTEXT: 'A donor has contributed a significant gift towards our capital building fund.',
      OBJECTIVE: 'Express sincere gratitude, demonstrate how funds are allocated, and invite them for a personal site visit.',
      TONE: 'Grateful, professional, personalized',
      AUDIENCE: 'High-value philanthropists',
      RESPONSE_FORMAT: 'Formal letter layout with date, opening salutation, 3 customized body paragraphs, and warm closing.'
    },
    history: [
      { version: 'v2', date: '2026-03-24', author: 'Marcus T.', note: 'Added capital project references.' }
    ]
  },
  {
    id: 'annual-review-impact',
    title: 'Annual review impact statement',
    category: 'Social media',
    version: 'v1',
    description: 'Engaging stat-driven impact paragraphs for the public annual report',
    rating: '4.6',
    charitiesUsed: 15,
    tags: ['annual-report', 'impact', 'storytelling'],
    fields: {
      ROLE: 'You are a non-profit communications director specializing in impact reports.',
      CONTEXT: 'We need to synthesize the data from our last fiscal year into a single page of text.',
      OBJECTIVE: 'Highlight the 3 largest statistical achievements and weave them into a human-interest story.',
      TONE: 'Inspirational, data-backed, concise',
      AUDIENCE: 'General public, trustees, local authorities',
      RESPONSE_FORMAT: 'One bold summary headline, followed by 3 data points paired with short narrative impact descriptions.'
    },
    history: [
      { version: 'v1', date: '2026-02-14', author: 'Sarah P.', note: 'Initial design of data-to-story framework.' }
    ]
  },
  {
    id: 'trustee-briefing',
    title: 'Trustee onboarding briefing',
    category: 'Policy drafting',
    version: 'v2',
    description: 'Clear guide outlining legal duties and governance expectations for new trustees',
    rating: '4.8',
    charitiesUsed: 9,
    tags: ['governance', 'trustees', 'onboarding'],
    fields: {
      ROLE: 'You are an expert on Charity Commission governance standards.',
      CONTEXT: 'A newly appointed board member needs a high-level briefing on duties.',
      OBJECTIVE: 'Summarize the 6 essential duties of a trustee and provide a brief calendar of meetings.',
      TONE: 'Formal, supportive, clear',
      AUDIENCE: 'Incoming board trustees',
      RESPONSE_FORMAT: 'Executive summary, followed by a numbered checklist of legal duties, and a resources section.'
    },
    history: [
      { version: 'v2', date: '2026-04-18', author: 'Marcus T.', note: 'Updated references to Charity Commission guidance.' }
    ]
  },
  {
    id: 'community-column',
    title: 'Community newsletter column',
    category: 'Social media',
    version: 'v3',
    description: 'Quarterly update column for community newspapers to showcase local activities',
    rating: '4.4',
    charitiesUsed: 12,
    tags: ['newsletter', 'community', 'outreach'],
    fields: {
      ROLE: 'You are a local community liaison writing a newspaper column.',
      CONTEXT: 'Our charity has launched a new neighborhood gardening initiative.',
      OBJECTIVE: 'Write a column thanking local volunteers, highlighting fresh produce distributions, and requesting tool donations.',
      TONE: 'Friendly, neighborly, appreciative',
      AUDIENCE: 'Local town residents',
      RESPONSE_FORMAT: 'Headline, 350-word friendly narrative column, list of requested tools, and drop-off location coordinates.'
    },
    history: [
      { version: 'v3', date: '2026-05-30', author: 'Asha P.', note: 'Revised tool list with more specific items.' }
    ]
  }
];

export default function App() {
  const [currentPage, setCurrentPage] = useState('login');
  const [currentUser, setCurrentUser] = useState(null);
  const [prompts, setPrompts] = useState([]);
  
  // Toast notification state
  const [toast, setToast] = useState({ message: '', visible: false, type: 'success' });

  // Load user and prompts from localStorage on mount
  useEffect(() => {
    const savedUser = localStorage.getItem('charity_user');
    const savedPrompts = localStorage.getItem('charity_prompts');

    if (savedUser) {
      setCurrentUser(JSON.parse(savedUser));
      setCurrentPage('browse');
    }

    if (savedPrompts) {
      setPrompts(JSON.parse(savedPrompts));
    } else {
      setPrompts(INITIAL_PROMPTS);
      localStorage.setItem('charity_prompts', JSON.stringify(INITIAL_PROMPTS));
    }
  }, []);

  const handleLogin = (user) => {
    setCurrentUser(user);
    localStorage.setItem('charity_user', JSON.stringify(user));
    showToast(`Successfully logged in as ${user.name}!`);
  };

  const handleRegister = (user) => {
    setCurrentUser(user);
    localStorage.setItem('charity_user', JSON.stringify(user));
    showToast(`Organization registered! Welcome, ${user.name}!`);
  };

  const handleLogout = () => {
    setCurrentUser(null);
    localStorage.removeItem('charity_user');
    setCurrentPage('login');
    showToast('Successfully logged out.');
  };

  const showToast = (message, type = 'success') => {
    setToast({ message, visible: true, type });
    // Dismiss after 3s
    setTimeout(() => {
      setToast(prev => ({ ...prev, visible: false }));
    }, 3000);
  };

  const handleAddPrompt = (newPrompt) => {
    const updated = [newPrompt, ...prompts];
    setPrompts(updated);
    localStorage.setItem('charity_prompts', JSON.stringify(updated));
  };

  const handleUpdatePrompt = (updatedPrompt) => {
    const updated = prompts.map(p => p.id === updatedPrompt.id ? updatedPrompt : p);
    setPrompts(updated);
    localStorage.setItem('charity_prompts', JSON.stringify(updated));
  };

  const handleClonePrompt = (promptToClone) => {
    const cloneTitle = `${promptToClone.title} (Customized)`;
    const newClone = {
      ...promptToClone,
      id: `clone-${Date.now()}`,
      title: cloneTitle,
      version: 'v1',
      rating: 'New',
      charitiesUsed: 0,
      history: [
        {
          version: 'v1',
          date: new Date().toISOString().split('T')[0],
          author: currentUser?.name || 'Asha',
          note: `Cloned and customized from ${promptToClone.title} (${promptToClone.version}).`
        }
      ]
    };

    const updated = [newClone, ...prompts];
    setPrompts(updated);
    localStorage.setItem('charity_prompts', JSON.stringify(updated));
    showToast(`Template cloned! "${cloneTitle}" added to library.`);
  };

  // Render view depending on routing state
  const renderCurrentView = () => {
    // If not logged in, force Login or Register view
    if (!currentUser) {
      if (currentPage === 'register') {
        return (
          <RegisterPage 
            onNavigate={setCurrentPage} 
            onRegister={handleRegister} 
          />
        );
      }
      return (
        <LoginPage 
          onNavigate={setCurrentPage} 
          onLogin={handleLogin} 
        />
      );
    }

    // Authenticated Views
    switch (currentPage) {
      case 'browse':
      default:
        return (
          <BrowsePage
            currentUser={currentUser}
            onLogout={handleLogout}
            prompts={prompts}
            onAddPrompt={handleAddPrompt}
            onUpdatePrompt={handleUpdatePrompt}
            onClonePrompt={handleClonePrompt}
            showToast={showToast}
            toast={toast}
          />
        );
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 relative select-none">
      
      {/* Toast Notification Container */}
      {toast.visible && (
        <div className="fixed bottom-5 right-5 z-[100] max-w-sm w-full bg-slate-900 border border-slate-800 text-white p-4 rounded-2xl shadow-2xl flex items-start space-x-3 animate-toast backdrop-blur-md bg-opacity-95">
          <div className="shrink-0 mt-0.5">
            {toast.type === 'success' ? (
              <CheckCircle className="h-5 w-5 text-emerald-400" />
            ) : (
              <AlertCircle className="h-5 w-5 text-amber-400" />
            )}
          </div>
          <div className="flex-1">
            <p className="text-xs font-bold tracking-wide text-slate-100">{toast.message}</p>
          </div>
          <button 
            onClick={() => setToast(prev => ({ ...prev, visible: false }))} 
            className="text-slate-400 hover:text-slate-200 text-xs font-bold leading-none px-1"
          >
            ✕
          </button>
        </div>
      )}

      {/* Main routing display */}
      {renderCurrentView()}

    </div>
  );
}
