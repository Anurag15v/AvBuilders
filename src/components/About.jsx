import React from 'react';
import { useScrollAnimation, useCountUp } from '../hooks/useScrollAnimation';
import { useLang } from '../contexts/LanguageContext';

const BASE = import.meta.env.BASE_URL;

const statValues = [25, 150, 40, 50];

function StatCard({ value, suffix, label, isVisible, delay }) {
  const count = useCountUp(value, 2000, isVisible);
  return (
    <div
      className="text-center p-6 transition-all duration-700"
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div className="text-3xl md:text-4xl font-bold text-gold-500 mb-1">
        {count}
        {suffix}
      </div>
      <div className="text-navy-300 text-sm">{label}</div>
    </div>
  );
}

export default function About() {
  const [ref, isVisible] = useScrollAnimation();
  const [statsRef, statsVisible] = useScrollAnimation();
  const { t } = useLang();

  return (
    <section id="about" className="py-20 md:py-28 bg-white dark:bg-navy-950 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={ref} className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left: Image */}
          <div
            className={`relative transition-all duration-1000 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'
            }`}
          >
            <div className="relative">
              <img
                src={`${BASE}images/project-1.jpg`}
                alt="AV Builders Project"
                className="rounded-2xl shadow-2xl w-full object-cover aspect-[4/5]"
              />
              <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-gold-500/10 rounded-2xl -z-10" />
              <div className="absolute -top-6 -left-6 w-32 h-32 border-2 border-gold-500/30 rounded-2xl -z-10" />
            </div>
            {/* Experience badge */}
            <div className="absolute -bottom-4 -right-4 md:bottom-8 md:-right-8 bg-navy-900 text-white rounded-2xl p-6 shadow-xl">
              <div className="text-3xl font-bold text-gold-400">25+</div>
              <div className="text-sm text-gray-300">{t.about.yearsOf}<br />{t.about.excellence}</div>
            </div>
          </div>

          {/* Right: Content */}
          <div
            className={`transition-all duration-1000 delay-300 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'
            }`}
          >
            <span className="section-subheading">{t.about.subheading}</span>
            <h2 className="section-heading mb-6">
              {t.about.heading1}<br />
              <span className="text-gold-500">{t.about.heading2}</span>
            </h2>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-6">
              {t.about.para1}
            </p>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-8">
              {t.about.para2}
            </p>

            <div className="flex flex-wrap gap-4 mb-8">
              {t.about.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-4 py-2 bg-navy-50 dark:bg-navy-800 text-navy-700 dark:text-navy-200 rounded-full text-sm font-medium"
                >
                  {tag}
                </span>
              ))}
            </div>

            <a href="#projects" className="btn-primary">
              {t.about.viewProjects}
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
          </div>
        </div>

        {/* Stats bar */}
        <div
          ref={statsRef}
          className={`mt-20 bg-navy-900 rounded-2xl p-8 grid grid-cols-2 md:grid-cols-4 gap-4 transition-all duration-1000 ${
            statsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
          }`}
        >
          {t.about.stats.map((stat, i) => (
            <StatCard
              key={i}
              value={statValues[i]}
              suffix={stat.suffix}
              label={stat.label}
              isVisible={statsVisible}
              delay={i * 150}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
