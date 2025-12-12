import React from 'react';

const symbols = [
  'Σ', '∫', 'π', '√', '∞', '∇', '∂', 'ƒ', 'α', 'β', 'γ', 'δ', 'ε',
  '0', '1', 'x²', 'y³', 'f(x)', 'd/dx', '→', '∴', '∵', '∈', '∀'
];

const AnimatedBackground: React.FC = () => {
  const elements = Array.from({ length: 50 }).map((_, i) => {
    const symbol = symbols[Math.floor(Math.random() * symbols.length)];
    const style: React.CSSProperties = {
      left: `${Math.random() * 100}vw`,
      fontSize: `${Math.random() * 1.5 + 0.5}rem`,
      animationDelay: `${Math.random() * 25}s`,
      animationDuration: `${Math.random() * 20 + 15}s`,
    };
    return (
      <span key={i} className="animated-symbol" style={style}>
        {symbol}
      </span>
    );
  });

  return <div className="fixed top-0 left-0 w-full h-full -z-20 pointer-events-none">{elements}</div>;
};

export default AnimatedBackground;
