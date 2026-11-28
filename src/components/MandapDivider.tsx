import React from 'react';

export const MandapDivider: React.FC<{ className?: string }> = ({ className = '' }) => {
  return (
    <div className={`flex items-center justify-center gap-3 my-6 select-none ${className}`}>
      <div
        style={{ background: 'linear-gradient(to right, transparent, #f2c06e)' }}
        className="w-12 sm:w-20 h-px"
      />
      <span style={{ color: '#f2c06e', opacity: 0.85 }} className="text-base select-none">
        ❦
      </span>
      <div
        style={{ background: 'linear-gradient(to left, transparent, #f2c06e)' }}
        className="w-12 sm:w-20 h-px"
      />
    </div>
  );
};
