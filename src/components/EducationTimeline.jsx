import React from 'react';
import EducationCard from './EducationCard';

const educationData = [
  {
    id: 1,
    title: "Bachelor of Technology - Computer Science and Engineering",
    institution: "Lovely Professional University, Punjab",
    dates: "August 2023 - Present",
    badgeText: "CGPA: 6.23",
    isHighlighted: true,
    iconType: "graduation"
  },
  {
    id: 2,
    title: "Intermediate (Class 12)",
    institution: "Aditya Junior College, Bhimavaram, Andhra Pradesh",
    dates: "April 2021 - March 2023",
    badgeText: "Percentage: 81.2%",
    isHighlighted: false,
    iconType: "document"
  },
  {
    id: 3,
    title: "Matriculation (Class 10)",
    institution: "Vidya Jyothi Merit School, Ganapavaram, Andhra Pradesh",
    dates: "April 2020 - March 2021",
    badgeText: "Percentage: 90%",
    isHighlighted: false,
    iconType: "award"
  }
];

export default function EducationTimeline() {
  return (
    <div className="relative max-w-4xl mx-auto px-4 md:px-8">
      {/* Vertical Line */}
      <div 
        className="absolute left-[30px] md:left-[46px] top-6 bottom-6 w-0.5 bg-slate-100 hidden sm:block"
        style={{ zIndex: 1 }}
      ></div>

      <div className="space-y-8 relative">
        {educationData.map((item) => (
          <div key={item.id} className="flex flex-row items-stretch gap-4 md:gap-8 relative">
            
            {/* Timeline Node */}
            <div 
              className="flex-shrink-0 flex items-center justify-center w-7 h-7 rounded-full bg-white border-2 border-violet-600 shadow-sm z-10 relative mt-5"
              style={{
                outline: '4px solid #ffffff' // Prevents line overlay inside outer margin
              }}
            >
              <div className="w-2.5 h-2.5 rounded-full bg-gradient-to-br from-violet-600 to-pink-500"></div>
            </div>

            {/* Education Card container */}
            <div className="flex-grow">
              <EducationCard 
                title={item.title}
                institution={item.institution}
                dates={item.dates}
                badgeText={item.badgeText}
                isHighlighted={item.isHighlighted}
                iconType={item.iconType}
              />
            </div>

          </div>
        ))}
      </div>
    </div>
  );
}
