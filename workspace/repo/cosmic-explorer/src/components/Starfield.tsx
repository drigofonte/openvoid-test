import { useStarfield } from '../hooks/useStarfield';

export default function Starfield() {
  const stars = useStarfield(250);

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {/* Nebula backgrounds */}
      <div
        className="nebula absolute rounded-full blur-3xl opacity-20"
        style={{
          width: '600px',
          height: '400px',
          background: 'radial-gradient(ellipse, #7c3aed, transparent)',
          top: '10%',
          left: '5%',
        }}
      />
      <div
        className="nebula absolute rounded-full blur-3xl opacity-15"
        style={{
          width: '500px',
          height: '500px',
          background: 'radial-gradient(ellipse, #0ea5e9, transparent)',
          bottom: '20%',
          right: '10%',
          animationDelay: '3s',
        }}
      />
      <div
        className="nebula absolute rounded-full blur-3xl opacity-10"
        style={{
          width: '400px',
          height: '300px',
          background: 'radial-gradient(ellipse, #ec4899, transparent)',
          top: '50%',
          left: '40%',
          animationDelay: '6s',
        }}
      />

      {/* Stars */}
      {stars.map(star => (
        <div
          key={star.id}
          className="star absolute rounded-full bg-white"
          style={{
            left: `${star.x}%`,
            top: `${star.y}%`,
            width: `${star.size}px`,
            height: `${star.size}px`,
            opacity: star.brightness,
            '--twinkle-duration': `${star.twinkleDuration}s`,
            '--twinkle-delay': `${star.twinkleDelay}s`,
          } as React.CSSProperties}
        />
      ))}

      {/* Shooting stars */}
      {[...Array(3)].map((_, i) => (
        <div
          key={`shooting-${i}`}
          className="absolute w-px h-20 bg-gradient-to-b from-white to-transparent opacity-0"
          style={{
            left: `${20 + i * 30}%`,
            top: `${10 + i * 20}%`,
            transform: 'rotate(45deg)',
            animation: `shooting-star ${4 + i * 3}s linear ${i * 7}s infinite`,
          }}
        />
      ))}
    </div>
  );
}
