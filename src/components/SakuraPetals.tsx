import React, { useEffect, useState } from 'react';

interface Petal {
  id: number;
  x: number;
  y: number;
  size: number;
  speed: number;
  rotation: number;
  rotationSpeed: number;
  opacity: number;
  swaySpeed: number;
  swayAmount: number;
}

export const SakuraPetals: React.FC = () => {
  const [petals, setPetals] = useState<Petal[]>([]);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mediaQuery.matches);
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mediaQuery.addEventListener('change', handler);
    return () => mediaQuery.removeEventListener('change', handler);
  }, []);

  useEffect(() => {
    if (reducedMotion) return;

    const initialPetals: Petal[] = Array.from({ length: 25 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * -100,
      size: Math.random() * 8 + 8,
      speed: Math.random() * 0.4 + 0.2,
      rotation: Math.random() * 360,
      rotationSpeed: (Math.random() - 0.5) * 2,
      opacity: Math.random() * 0.6 + 0.4,
      swaySpeed: Math.random() * 0.02 + 0.01,
      swayAmount: Math.random() * 20 + 10,
    }));

    setPetals(initialPetals);

    let animationFrameId: number;
    let time = 0;

    const updatePetals = () => {
      time += 0.05;
      setPetals(prev =>
        prev.map(p => {
          let newY = p.y + p.speed;
          let newX = p.x + Math.sin(time * p.swaySpeed * 20 + p.id) * 0.15;
          let newRot = p.rotation + p.rotationSpeed;

          if (newY > 110) {
            newY = -10;
            newX = Math.random() * 100;
          }

          return {
            ...p,
            y: newY,
            x: newX,
            rotation: newRot,
          };
        })
      );
      animationFrameId = requestAnimationFrame(updatePetals);
    };

    animationFrameId = requestAnimationFrame(updatePetals);
    return () => cancelAnimationFrame(animationFrameId);
  }, [reducedMotion]);

  if (reducedMotion) return null;

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-20">
      {petals.map(p => (
        <div
          key={p.id}
          className="absolute rounded-bl-full rounded-tr-full bg-gradient-to-br from-[#F7DCE7] to-[#EFA8C1] shadow-sm"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: `${p.size}px`,
            height: `${p.size * 0.6}px`,
            opacity: p.opacity,
            transform: `rotate(${p.rotation}deg)`,
            transition: 'transform 0.1s linear',
          }}
        />
      ))}
    </div>
  );
};
