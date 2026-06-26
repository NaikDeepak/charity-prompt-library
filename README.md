# Charity Prompt Library Prototype

A high-fidelity, interactive React web application prototype built for charities and non-profit organizations. It helps users manage and customize AI prompt templates. Based on modern slate and emerald designs (`#064e3b`), this prototype provides a complete onboarding flow (Login, Register), a prompt search directory, pagination, live structured field editors, and cloning workflows.

## Technology Stack
- **Framework**: React 18+ (Functional Components, Hooks)
- **Bundler**: Vite
- **Styling**: Tailwind CSS v4 (via `@tailwindcss/vite` plugin)
- **Icons**: Lucide React
- **Persistence**: `localStorage` (keeps custom prompt clones and edits intact across refreshes)

---

## Getting Started

### 1. Install Dependencies
Run the following command in the project root to install the packages:
```bash
npm install
```

### 2. Start the Development Server
Launch the local dev server using:
```bash
npm run dev
```
Open your browser and navigate to the printed local address (usually `http://localhost:5173`).

### 3. Build for Production
To build the application for deployment (assets optimized and bundled), run:
```bash
npm run build
```

---

## Prototype Features & Evaluation Guide

1. **Login & Registration Flow**:
   - Navigate between Login and Registration screens.
   - Click the **"Autofill Demo Account"** button on the Login page for rapid credential insertion.
2. **Prompts Directory (image_bab604.jpg)**:
   - View structured prompt cards.
   - Filter by categories: *Funding applications, Social media, Policy drafting, Volunteer recruitment*.
   - Use the **Search bar** to query titles, descriptions, categories, or internal field terms.
   - Test **Pagination** (configured to 3 items per page) to cycle through the library.
   - Use **"Create Template"** to add a new custom prompt template.
3. **Structured Prompt Details (image_bab620.jpg)**:
   - Click **"View prompt"** on any card to open the interactive slide-in overlay modal.
   - Under **Structured Template System**, select any block (ROLE, CONTEXT, OBJECTIVE, TONE, AUDIENCE, RESPONSE FORMAT) and edit the text.
   - Scroll down to the **Real-Time Assembled Prompt Preview** block. You will see the auto-compiled text update dynamically as you type.
   - Click **"Copy assembled prompt"** to copy the final prompt payload to your clipboard (supported by green Toast confirmation alerts).
   - Click **"Clone & Customize"** to clone that template into your local workspace.
   - Click **"View history"** to expand the interactive v1-v4 version log timeline.
   - Toggle **"Subscribe to category"** for active notifications.

---

## Swapping Hardcoded Local State with a Real API

Currently, the prototype loads prompts from a static array (`INITIAL_PROMPTS` inside `src/App.jsx`) and persists customizations (cloning, editing) into `localStorage`. 

To connect this application to a real backend database (e.g., Express + PostgreSQL/MongoDB, Next.js API Routes, or Firebase Firestore), follow this transition guide:

### 1. Database Schema
Your backend database should hold a `prompts` collection/table. A typical PostgreSQL or MongoDB document schema should look like this:

```json
{
  "id": "grant-report-summary",
  "title": "Grant report summary",
  "category": "Funding applications",
  "version": "v4",
  "description": "Summarises programme outcomes for funders, with impact + sustainability framing",
  "rating": 4.8,
  "charitiesUsed": 31,
  "tags": ["grant-report", "impact-summary", "GPT-4o"],
  "fields": {
    "ROLE": "You are an experienced grants officer writing for a UK trust fund audience.",
    "CONTEXT": "The charity has just completed a 6-month programme. Funders want evidence of impact, not just activity counts.",
    "OBJECTIVE": "Summarise outcomes in a way that demonstrates measurable impact and long-term sustainability.",
    "TONE": "Professional, confident, evidence-led",
    "AUDIENCE": "Grant committee, non-technical",
    "RESPONSE_FORMAT": "3 short paragraphs: outcomes, evidence, next steps"
  },
  "history": [
    { "version": "v4", "date": "2026-06-15", "author": "Marcus T.", "note": "Refined objective for sustainability framing." }
  ]
}
```

### 2. Replacing App.jsx State Fetching
Replace the `useEffect` hooks in `src/App.jsx` with actual asynchronous HTTP request calls.

```javascript
// Example modification for src/App.jsx
import React, { useState, useEffect } from 'react';

export default function App() {
  const [prompts, setPrompts] = useState([]);
  const [loading, setLoading] = useState(true);

  // 1. Fetch prompts from Backend API
  useEffect(() => {
    async function fetchPrompts() {
      try {
        const response = await fetch('/api/prompts', {
          headers: {
            'Authorization': `Bearer ${localStorage.getItem('token')}` // If auth is enabled
          }
        });
        const data = await response.json();
        setPrompts(data);
      } catch (err) {
        console.error("Error loading prompts:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchPrompts();
  }, []);

  // 2. Handle creating a new prompt template
  const handleAddPrompt = async (newPrompt) => {
    try {
      const response = await fetch('/api/prompts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newPrompt)
      });
      const savedPrompt = await response.json();
      setPrompts([savedPrompt, ...prompts]);
      showToast('Template saved to cloud database!');
    } catch (err) {
      showToast('Failed to save template', 'error');
    }
  };

  // 3. Handle editing template fields
  const handleUpdatePrompt = async (updatedPrompt) => {
    try {
      const response = await fetch(`/api/prompts/${updatedPrompt.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedPrompt)
      });
      const savedPrompt = await response.json();
      setPrompts(prompts.map(p => p.id === savedPrompt.id ? savedPrompt : p));
      showToast('Template fields updated in database!');
    } catch (err) {
      showToast('Failed to update template', 'error');
    }
  };

  // 4. Handle cloning
  const handleClonePrompt = async (promptToClone) => {
    const newClone = {
      ...promptToClone,
      title: `${promptToClone.title} (Customized)`,
      // Backend should reset id, version, rating, and set current user as author
    };
    
    try {
      const response = await fetch('/api/prompts/clone', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ promptId: promptToClone.id, newTitle: newClone.title })
      });
      const savedClone = await response.json();
      setPrompts([savedClone, ...prompts]);
      showToast(`Cloned template saved successfully!`);
    } catch (err) {
      showToast('Failed to clone template', 'error');
    }
  };

  // ... remaining rendering logic ...
}
```

### 3. Server Setup Recommendation
If hosting on a node platform, set up a simple Express server:
```javascript
const express = require('express');
const app = express();
app.use(express.json());

// GET all prompts
app.get('/api/prompts', async (req, res) => {
  const prompts = await db.query('SELECT * FROM prompts ORDER BY created_at DESC');
  res.json(prompts);
});

// POST new template
app.post('/api/prompts', async (req, res) => {
  const newPrompt = req.body;
  const saved = await db.savePrompt(newPrompt);
  res.status(201).json(saved);
});

// PUT update template
app.put('/api/prompts/:id', async (req, res) => {
  const { id } = req.params;
  const updatedData = req.body;
  const saved = await db.updatePrompt(id, updatedData);
  res.json(saved);
});

app.listen(5000, () => console.log('Backend listening on port 5000'));
```
