import React from 'react';
import { Award } from 'lucide-react';
import CertificationCard from './CertificationCard';

const certificationsData = [
  {
    id: 1,
    provider: "CISCO",
    title: "Data Analytics Essentials"
  },
  {
    id: 2,
    provider: "NPTEL",
    title: "Privacy and Security in Online Social Media"
  },
  {
    id: 3,
    provider: "INFOSYS",
    title: "ChatGPT 4.0 Prompt Engineering"
  }
];

export default function Certifications() {
  return (
    <div className="max-w-4xl mx-auto px-4 md:px-8 mt-16 mb-20 scroll-mt-24" id="certifications">
      {/* Section Header (Left Aligned) */}
      <div className="flex items-center gap-2 mb-6 border-b border-slate-100 pb-4">
        <Award className="w-5 h-5 text-slate-850" />
        <h3 className="text-xl font-bold text-slate-850">
          Certifications
        </h3>
      </div>


      {/* Grid Layout - 3 columns on desktop, stack on mobile/tablet */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {certificationsData.map((cert) => (
          <CertificationCard 
            key={cert.id}
            provider={cert.provider}
            title={cert.title}
          />
        ))}
      </div>
    </div>
  );
}
