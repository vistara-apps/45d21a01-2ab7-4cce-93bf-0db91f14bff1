export function formatDate(date: string | Date): string {
  const d = new Date(date);
  return d.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  });
}

export function formatTime(date: string | Date): string {
  const d = new Date(date);
  return d.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true
  });
}

export function generateDreamId(): string {
  return `dream_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}

export function extractEmotions(text: string): string[] {
  const emotionKeywords = [
    'happy', 'sad', 'anxious', 'excited', 'fearful', 'peaceful',
    'confused', 'angry', 'joyful', 'worried', 'calm', 'stressed'
  ];
  
  const foundEmotions = emotionKeywords.filter(emotion =>
    text.toLowerCase().includes(emotion)
  );
  
  return foundEmotions;
}

export function cn(...classes: (string | undefined | null | false)[]): string {
  return classes.filter(Boolean).join(' ');
}
