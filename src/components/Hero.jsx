import React, { useState, useEffect, useCallback } from 'react';

const BASE = import.meta.env.BASE_URL;

const slides = [
  {
    image: `${BASE}images/hero-1.jpg`,
    subtitle: 'Premium Residences',
    title: 'Where Luxury\nMeets Living',
    desc: 'Discover exquisite apartments designed for those who appreciate the finer things in life.',
  },
  {
    image: `${BASE}images/hero-2.jpg`,
    subtitle: 'Exclusive Villas',
    title: 'Your Dream Home\nAwaits',
    desc: 'Bespoke villa communities crafted with unparalleled attention to detail and luxury.',
  },
  {
    image: `${BASE}images/hero-3.jpg`,
    subtitle: 'Commercial Spaces',
    title: 'Building the Future\nof Business',
    desc: 'State-of-the-art commercial developments powering India\'s growth story.',
  },
];

export default function Hero() {
  const [current, setCurrent] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const goToSlide = useCallback(
    (index) => {
      if (isAnimating) return;
      setIsAnimating(true);
      setCurrent(index);
      setTimeout(() => setIsAnimating(false), 1000);
    },
    [isAnimating]
  );

  useEffect(() => {
    const timer = setInterval(() => {
      goToSlide((current + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [current, goToSlide]);

  return (
    <section id="home" className="relative h-screen overflow-hidden">
      {slides.map((slide, i) => (
        <div
          key={i}
          className={`absolute inset-0 transition-all duration-1000 ease-in-out ${
            i === current ? 'opacity-100 scale-100' : 'opacity-0 scale-110'
          }`}
        >
          <img
            src={slide.image}
            alt={slide.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-navy-950/80 via-navy-900/50 to-transparent" />
        </div>
      ))}

      <div className="relative z-10 h-full flex items-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="max-w-2xl">
            <span
              className={`inline-block text-gold-400 text-sm md:text-base uppercase tracking-[0.25em] font-semibold mb-4 transition-all duration-700 ${
                !isAnimating
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-4'
              }`}
              style={{ transitionDelay: '200ms' }}
            >
              {slides[current].subtitle}
            </span>
            <h1
              className={`font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6 whitespace-pre-line transition-all duration-700 ${
                !isAnimating
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: '400ms' }}
            >
              {slides[current].title}
            </h1>
            <p
              className={`text-gray-300 text-base md:text-lg max-w-lg mb-8 leading-relaxed transition-all duration-700 ${
                !isAnimating
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: '600ms' }}
            >
              {slides[current].desc}
            </p>
            <div
              className={`flex flex-wrap gap-4 transition-all duration-700 ${
                !isAnimating
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: '800ms' }}
            >
              <a href="#projects" className="btn-primary">
                Explore Projects
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
              <a href="#about" className="btn-outline border-white/40 text-white hover:bg-white hover:text-navy-900">
                Learn More
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Slide indicators */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex gap-3">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => goToSlide(i)}
            className={`h-1.5 rounded-full transition-all duration-500 ${
              i === current ? 'w-10 bg-gold-400' : 'w-6 bg-white/40 hover:bg-white/60'
            }`}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 right-8 z-10 hidden md:flex flex-col items-center gap-2">
        <span className="text-white/60 text-xs tracking-widest uppercase rotate-90 origin-center translate-y-8">
          Scroll
        </span>
        <div className="w-px h-16 bg-gradient-to-b from-white/60 to-transparent mt-12" />
      </div>
    </section>
  );
}
