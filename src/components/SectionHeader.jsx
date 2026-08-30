import React from 'react';

export default function SectionHeader({ badgeText, headingText, id }) {
  return (
    <div id={id} className="flex flex-col items-center justify-center text-center mt-16 mb-12 scroll-mt-24">
      {badgeText && (
        <span className="inline-block px-4 py-1 text-xs font-bold text-white uppercase tracking-wider rounded-full bg-gradient-to-r from-violet-600 to-pink-500 shadow-sm mb-4">
          {badgeText}
        </span>
      )}
      <h2 className="text-3xl md:text-4xl font-extrabold text-violet-600 tracking-tight">
        {headingText}
      </h2>
    </div>
  );
}
