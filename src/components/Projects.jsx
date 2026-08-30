import React from 'react';
import SectionHeader from './SectionHeader';
import ProjectCard from './ProjectCard';

const projectsData = [
  {
    id: 1,
    title: "Diet Recommendation & Health Analytics Dashboard",
    description: "Built an interactive Power BI dashboard to analyze BMI, dietary habits, physical activity levels, and chronic disease patterns. Analyzed relationships between caloric intake, exercise hours, diet adherence, and nutrient imbalance to identify health risks.",
    tags: ["Power BI", "DAX", "Power Query", "Data Modeling"],
    githubUrl: "https://github.com/prabalpratapsingh",
    iconType: "barchart",
    iconColor: "#f97316"
  },
  {
    id: 2,
    title: "Sales and Performance Dashboard - Clothing Store",
    description: "Built an interactive Excel dashboard for clothing store sales analysis using PivotTables, slicers, timelines, and charts. Analyzed sales trends, profit margins, discount effectiveness, and regional performance with dynamic visualizations.",
    tags: ["Excel", "PivotTables", "Data Visualization", "Dashboard Design"],
    githubUrl: "https://github.com/prabalpratapsingh",
    iconType: "database",
    iconColor: "#10b981"
  },
  {
    id: 3,
    title: "Interactive MNIST Digit Recognition CNN",
    description: "Trained a PyTorch Convolutional Neural Network (CNN) on 60,000 MNIST training samples to classify handwritten digits. Implemented bounding box normalization and a real-time stroke prediction engine.",
    tags: ["PyTorch", "CNN", "Deep Learning", "HTML5 Canvas"],
    githubUrl: "https://github.com/prabalpratapsingh/mnist-digit-recognition",
    iconType: "cpu",
    iconColor: "#8b5cf6"
  },
  {
    id: 4,
    title: "Exploratory Data Analysis on Clothing Stores",
    description: "Performed comprehensive EDA using Python to uncover sales trends, profit distribution, and category-wise performance. Created visualizations including line, bar, pie, box plots, and heatmaps for trend and correlation analysis.",
    tags: ["Python", "EDA", "Matplotlib", "Seaborn"],
    githubUrl: "https://github.com/prabalpratapsingh",
    iconType: "spreadsheet",
    iconColor: "#10b981"
  }
];

export default function Projects() {
  return (
    <div className="max-w-4xl mx-auto px-4 md:px-8 mt-16 scroll-mt-24" id="projects">
      <SectionHeader badgeText="FEATURE WORK" headingText="Projects I've built" />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
        {projectsData.map((project) => (
          <ProjectCard
            key={project.id}
            title={project.title}
            description={project.description}
            tags={project.tags}
            githubUrl={project.githubUrl}
            iconType={project.iconType}
            iconColor={project.iconColor}
          />
        ))}
      </div>
    </div>
  );
}
