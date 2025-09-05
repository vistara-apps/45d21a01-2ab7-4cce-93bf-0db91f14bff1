'use client';

import { useState } from 'react';
import { Send, Sparkles } from 'lucide-react';
import { Dream } from '@/lib/types';
import { generateDreamId, extractEmotions } from '@/lib/utils';
import { interpretDream, identifyDreamThemes } from '@/lib/ai';

interface DreamEntryFormProps {
  onDreamSubmit: (dream: Dream) => void;
}

export function DreamEntryForm({ onDreamSubmit }: DreamEntryFormProps) {
  const [dreamText, setDreamText] = useState('');
  const [linkedEvents, setLinkedEvents] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!dreamText.trim()) return;

    setIsSubmitting(true);

    try {
      // Extract emotions and get AI interpretation
      const emotions = extractEmotions(dreamText);
      const interpretation = await interpretDream(dreamText);
      const themes = await identifyDreamThemes(dreamText);

      const dream: Dream = {
        dreamId: generateDreamId(),
        userId: 'current_user', // This would come from auth context
        timestamp: new Date().toISOString(),
        rawText: dreamText,
        interpretedText: interpretation,
        emotions,
        tags: themes,
        linkedEvents: linkedEvents.split(',').map(e => e.trim()).filter(Boolean),
      };

      onDreamSubmit(dream);
      setDreamText('');
      setLinkedEvents('');
    } catch (error) {
      console.error('Error submitting dream:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="glass-card p-6 mb-6">
      <div className="flex items-center space-x-2 mb-4">
        <Sparkles className="w-5 h-5 text-accent" />
        <h2 className="text-lg font-semibold text-text-primary">Record Your Dream</h2>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="dream-text" className="block text-sm font-medium text-text-secondary mb-2">
            Describe your dream
          </label>
          <textarea
            id="dream-text"
            value={dreamText}
            onChange={(e) => setDreamText(e.target.value)}
            placeholder="I dreamed that I was flying over a vast ocean..."
            className="input-field w-full h-32 resize-none"
            required
          />
        </div>

        <div>
          <label htmlFor="linked-events" className="block text-sm font-medium text-text-secondary mb-2">
            Related life events (optional)
          </label>
          <input
            id="linked-events"
            type="text"
            value={linkedEvents}
            onChange={(e) => setLinkedEvents(e.target.value)}
            placeholder="work stress, family visit, new project..."
            className="input-field w-full"
          />
          <p className="text-xs text-text-secondary mt-1">
            Separate multiple events with commas
          </p>
        </div>

        <button
          type="submit"
          disabled={!dreamText.trim() || isSubmitting}
          className="btn-primary w-full flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isSubmitting ? (
            <>
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              <span>Interpreting...</span>
            </>
          ) : (
            <>
              <Send className="w-4 h-4" />
              <span>Record Dream</span>
            </>
          )}
        </button>
      </form>
    </div>
  );
}
