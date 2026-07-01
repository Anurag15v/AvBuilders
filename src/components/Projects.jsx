import React, { useState } from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const BASE = import.meta.env.BASE_URL;

const categories = ['All', 'Residential', 'Commercial', 'Villas', 'Mixed Use'];

const projects = [
  {
    id: 1,
    name: 'AV Grand Residency',
    location: 'Whitefield, Bangalore',
    category: 'Residential',
    type: 'Apartment',
    bedrooms: '2, 3 & 4 BHK',
    area: '24 Acres',
    units: '2000 Units',
    price: '1.20 Cr Onwards',
    status: 'Under Construction',
    image: `${BASE}images/project-1.jpg`,
  },
  {
    id: 2,
    name: 'AV Serenity Villas',
    location: 'Sarjapur Road, Bangalore',
    category: 'Villas',
    type: 'Villa',
    bedrooms: '4 & 5 BHK',
    area: '35 Acres',
    units: '120 Villas',
    price: '3.50 Cr Onwards',
    status: 'New Launch',
    image: `${BASE}images/project-2.jpg`,
  },
  {
    id: 3,
    name: 'AV Business Park',
    location: 'Outer Ring Road, Bangalore',
    category: 'Commercial',
    type: 'Office Space',
    bedrooms: 'Grade A',
    area: '12 Acres',
    units: '1.5M Sq.Ft.',
    price: 'Price on Request',
    status: 'Ready To Move In',
    image: `${BASE}images/project-3.jpg`,
  },
  {
    id: 4,
    name: 'AV Heights',
    location: 'Bannerghatta Road, Bangalore',
    category: 'Mixed Use',
    type: 'Apartment',
    bedrooms: '3 & 4 BHK',
    area: '10 Acres',
    units: '1800 Units',
    price: '2.40 Cr Onwards',
    status: 'Under Construction',
    image: `${BASE}images/project-4.jpg`,
  },
  {
    id: 5,
    name: 'AV Meadows',
    location: 'Electronic City, Bangalore',
    category: 'Residential',
    type: 'Townhouse',
    bedrooms: '3 & 4 BHK',
    area: '20 Acres',
    units: '250 Units',
    price: '1.80 Cr Onwards',
    status: 'New Launch',
    image: `${BASE}images/project-5.jpg`,
  },
  {
    id: 6,
    name: 'AV Lakeside',
    location: 'Hebbal, Bangalore',
    category: 'Residential',
    type: 'Apartment',
    bedrooms: '2, 3 & 4 BHK',
    area: '15 Acres',
    units: '1200 Units',
    price: '1.70 Cr Onwards',
    status: 'Under Construction',
    image: `${BASE}images/project-6.jpg`,
  },
];

function ProjectCard({ project, index, isVisible }) {
  return (
    <div
      className={`group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-700 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
      }`}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      <div className="relative overflow-hidden aspect-[4/3]">
        <img
          src={project.image}
          alt={project.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950/60 via-transparent to-transparent" />
        <span className="absolute top-4 left-4 bg-gold-500 text-white text-xs font-semibold px-3 py-1.5 rounded-full">
          {project.status}
        </span>
        <span className="absolute top-4 right-4 bg-white/90 backdrop-blur text-navy-900 text-xs font-semibold px-3 py-1.5 rounded-full">
          {project.category}
        </span>
      </div>

      <div className="p-6">
        <h3 className="font-display text-xl font-bold text-navy-900 mb-1 group-hover:text-gold-500 transition-colors">
          {project.name}
        </h3>
        <p className="text-gray-500 text-sm mb-4 flex items-center gap-1">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          {project.location}
        </p>

        <div className="grid grid-cols-2 gap-3 mb-4">
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <svg className="w-4 h-4 text-gold-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
            </svg>
            {project.type}
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <svg className="w-4 h-4 text-gold-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
            </svg>
            {project.bedrooms}
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <svg className="w-4 h-4 text-gold-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
            </svg>
            {project.area}
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <svg className="w-4 h-4 text-gold-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            {project.units}
          </div>
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-gray-100">
          <div>
            <div className="text-xs text-gray-400 mb-0.5">Starting from</div>
            <div className="text-lg font-bold text-navy-900">{project.price}</div>
          </div>
          <button className="bg-navy-900 hover:bg-navy-800 text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-all duration-300 hover:shadow-lg">
            View Details
          </button>
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  const [active, setActive] = useState('All');
  const [ref, isVisible] = useScrollAnimation();

  const filtered =
    active === 'All' ? projects : projects.filter((p) => p.category === active);

  return (
    <section id="projects" className="py-20 md:py-28 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={ref} className="text-center mb-14">
          <span
            className={`section-subheading block transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            Our Portfolio
          </span>
          <h2
            className={`section-heading transition-all duration-700 delay-100 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            Featured <span className="text-gold-500">Projects</span>
          </h2>
        </div>

        {/* Filter tabs */}
        <div
          className={`flex flex-wrap justify-center gap-2 mb-12 transition-all duration-700 delay-200 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`px-5 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${
                active === cat
                  ? 'bg-navy-900 text-white shadow-lg'
                  : 'bg-white text-gray-600 hover:bg-navy-50 hover:text-navy-900'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Project grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filtered.map((project, i) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={i}
              isVisible={isVisible}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
