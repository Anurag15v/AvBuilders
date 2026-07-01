import React, { useState } from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const testimonials = [
  {
    name: 'Rajesh Kumar',
    role: 'Homeowner, AV Grand Residency',
    text: 'Moving into AV Grand Residency was one of the best decisions we have made. The quality of construction, attention to detail, and the luxurious amenities have exceeded our expectations. AV Builders truly delivers on their promise of excellence.',
    rating: 5,
  },
  {
    name: 'Priya Sharma',
    role: 'Investor, AV Business Park',
    text: 'As an investor, I have worked with multiple developers, but AV Builders stands out for their transparency, timely delivery, and exceptional build quality. The returns on my investment in AV Business Park have been remarkable.',
    rating: 5,
  },
  {
    name: 'Anil Reddy',
    role: 'Homeowner, AV Serenity Villas',
    text: 'The villa community at AV Serenity is nothing short of a paradise. From the lush landscaping to the world-class clubhouse, every detail has been thoughtfully designed. Living here feels like being on a permanent vacation.',
    rating: 5,
  },
  {
    name: 'Meera Patel',
    role: 'Homeowner, AV Lakeside',
    text: 'What sets AV Builders apart is their after-sales service. Even after two years of living at AV Lakeside, their maintenance team is responsive and efficient. The lakeside views from our apartment are absolutely breathtaking.',
    rating: 5,
  },
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const [ref, isVisible] = useScrollAnimation();

  return (
    <section id="testimonials" className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={ref} className="text-center mb-14">
          <span
            className={`section-subheading block transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            Testimonials
          </span>
          <h2
            className={`section-heading transition-all duration-700 delay-100 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            What Our <span className="text-gold-500">Customers Say</span>
          </h2>
        </div>

        <div
          className={`max-w-4xl mx-auto transition-all duration-1000 delay-200 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
          }`}
        >
          {/* Main testimonial card */}
          <div className="relative bg-navy-900 rounded-3xl p-8 md:p-12 text-center overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-gold-500/5 rounded-full blur-3xl" />
            <div className="relative z-10">
              {/* Quote icon */}
              <svg
                className="w-12 h-12 text-gold-500/30 mx-auto mb-6"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10H14.017zM0 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151C7.546 6.068 5.983 8.789 5.983 11H10v10H0z" />
              </svg>

              {/* Stars */}
              <div className="flex justify-center gap-1 mb-6">
                {Array.from({ length: testimonials[current].rating }).map((_, i) => (
                  <svg
                    key={i}
                    className="w-5 h-5 text-gold-400"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>

              <p className="text-gray-300 text-lg md:text-xl leading-relaxed mb-8 max-w-2xl mx-auto italic">
                &ldquo;{testimonials[current].text}&rdquo;
              </p>

              {/* Avatar & Name */}
              <div className="flex flex-col items-center gap-2">
                <div className="w-14 h-14 rounded-full bg-gold-500 flex items-center justify-center text-white text-xl font-bold">
                  {testimonials[current].name.charAt(0)}
                </div>
                <div>
                  <div className="text-white font-semibold text-lg">
                    {testimonials[current].name}
                  </div>
                  <div className="text-gray-400 text-sm">
                    {testimonials[current].role}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation dots */}
          <div className="flex justify-center gap-3 mt-8">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  i === current
                    ? 'bg-gold-500 scale-125'
                    : 'bg-gray-300 hover:bg-gold-300'
                }`}
                aria-label={`View testimonial ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
