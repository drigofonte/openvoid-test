import { useState, useEffect } from 'react';
import { ThemeConfig } from '../types';

interface Props {
  themeConfig: ThemeConfig;
}

const moods = [
  { label: 'Serene', emoji: '🌙', description: 'Calm and peaceful' },
  { label: 'Inspired', emoji: '✨', description: 'Creative and energized' },
  { label: 'Cosmic', emoji: '🌌', description: 'Vast and infinite' },
  { label: 'Electric', emoji: '⚡', description: 'Bold and charged' },
  { label: 'Mystic', emoji: '🔮', description: 'Mysterious and deep' },
];

const cosmicFacts = [
  'There are more stars in the universe than grains of sand on Earth.',
  'Light from the Sun takes about 8 minutes to reach Earth.',
  'The Milky Way galaxy is about 100,000 light-years across.',
  'A neutron star can spin up to 700 times per second.',
  'The largest known star, UY Scuti, is 1,700 times the size of our Sun.',
  'Black holes can warp time and space around them.',
  'The universe is about 13.8 billion years old.',
  'Voyager 1 is the most distant human-made object, over 23 billion km from Earth.',
];

export default function MoodMeter({ themeConfig }: Props) {
  const [selectedMood, setSelectedMood] = useState<number | null>(null);
  const [fact, setFact] = useState(cosmicFacts[0]);
  const [factIndex, setFactIndex] = useState(0);
  const [fadeIn, setFadeIn] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setFadeIn(false);
      setTimeout(() => {
        setFactIndex(i => {
          const next = (i + 1) % cosmicFacts.length;
          setFact(cosmicFacts[next]);
          return next;
        });
        setFadeIn(true);
      }, 500);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col gap-4">
      <div
        className="text-xs uppercase tracking-widest font-semibold opacity-60"
        style={{ color: themeConfig.textColor }}
      >
        Cosmic Mood
      </div>
      <div className="flex gap-2 flex-wrap">
        {moods.map((mood, i) => (
          <button
            key={i}
            onClick={() => setSelectedMood(i === selectedMood ? null : i)}
            title={mood.description}
            className="flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-200"
            style={{
              background: selectedMood === i ? themeConfig.accentColor : 'rgba(255,255,255,0.07)',
              color: themeConfig.textColor,
              boxShadow: selectedMood === i ? `0 0 12px ${themeConfig.glowColor}` : 'none',
              border: `1px solid ${selectedMood === i ? themeConfig.accentColor : 'rgba(255,255,255,0.1)'}`,
            }}
          >
            <span>{mood.emoji}</span>
            <span>{mood.label}</span>
          </button>
        ))}
      </div>
      <div
        className="text-xs italic leading-relaxed transition-opacity duration-500"
        style={{
          color: themeConfig.textColor,
          opacity: fadeIn ? 0.65 : 0,
          borderLeft: `2px solid ${themeConfig.accentColor}`,
          paddingLeft: '0.75rem',
        }}
      >
        {fact}
      </div>
    </div>
  );
}
