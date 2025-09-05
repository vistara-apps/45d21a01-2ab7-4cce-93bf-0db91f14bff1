'use client';

import { Dream } from '@/lib/types';
import { formatDate, formatTime } from '@/lib/utils';
import { Calendar, Clock, Tag, Heart } from 'lucide-react';

interface DreamListProps {
  dreams: Dream[];
}

export function DreamList({ dreams }: DreamListProps) {
  if (dreams.length === 0) {
    return (
      <div className="glass-card p-8 text-center">
        <div className="w-16 h-16 bg-gradient-to-r from-primary to-accent rounded-full flex items-center justify-center mx-auto mb-4">
          <Heart className="w-8 h-8 text-white" />
        </div>
        <h3 className="text-lg font-semibold text-text-primary mb-2">No dreams yet</h3>
        <p className="text-text-secondary">
          Start recording your dreams to unlock insights about your inner world.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold text-text-primary mb-4">Your Dreams</h2>
      
      {dreams.map((dream) => (
        <div key={dream.dreamId} className="dream-entry">
          <div className="flex items-start justify-between mb-3">
            <div className="flex items-center space-x-2 text-sm text-text-secondary">
              <Calendar className="w-4 h-4" />
              <span>{formatDate(dream.timestamp)}</span>
              <Clock className="w-4 h-4 ml-2" />
              <span>{formatTime(dream.timestamp)}</span>
            </div>
          </div>

          <div className="mb-3">
            <p className="text-text-primary leading-relaxed">
              {dream.rawText}
            </p>
          </div>

          {dream.interpretedText && (
            <div className="bg-primary/10 border border-primary/20 rounded-lg p-3 mb-3">
              <h4 className="text-sm font-medium text-primary mb-2">AI Interpretation</h4>
              <p className="text-sm text-text-secondary leading-relaxed">
                {dream.interpretedText}
              </p>
            </div>
          )}

          <div className="flex flex-wrap gap-2 mb-3">
            {dream.tags.map((tag, index) => (
              <span
                key={index}
                className="inline-flex items-center space-x-1 px-2 py-1 bg-accent/20 text-accent text-xs rounded-md"
              >
                <Tag className="w-3 h-3" />
                <span>{tag}</span>
              </span>
            ))}
          </div>

          {dream.emotions.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {dream.emotions.map((emotion, index) => (
                <span
                  key={index}
                  className="px-2 py-1 bg-surface text-text-secondary text-xs rounded-md border border-gray-700"
                >
                  {emotion}
                </span>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
