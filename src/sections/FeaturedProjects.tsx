import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Clock } from 'lucide-react';
import { featuredProjectsConfig } from '../config';

gsap.registerPlugin(ScrollTrigger);

export function FeaturedProjects() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const projectsRef = useRef<HTMLDivElement>(null);

  if (!featuredProjectsConfig.titleRegular && featuredProjectsConfig.projects.length === 0) return null;

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header animation
      ScrollTrigger.create({
        trigger: headerRef.current,
        start: 'top 85%',
        onEnter: () => {
          gsap.fromTo(headerRef.current,
            { y: 60, opacity: 0 },
            { y: 0, opacity: 1, duration: 1, ease: 'power3.out' }
          );
        },
        once: true,
      });

      // Project cards with enhanced reveal
      const projectCards = projectsRef.current?.querySelectorAll('.project-card');
      if (projectCards) {
        projectCards.forEach((card, index) => {
          const imageWrap = card.querySelector('.project-image-wrap') as HTMLElement;
          const img = card.querySelector('.project-image') as HTMLElement;
          const content = card.querySelector('.project-content') as HTMLElement;
          const textEls = content?.querySelectorAll('.project-text-item');

          const fromClip = index % 2 === 0 ? 'inset(0 100% 0 0)' : 'inset(0 0 0 100%)';

          // Image reveal
          if (imageWrap) {
            ScrollTrigger.create({
              trigger: card,
              start: 'top 80%',
              onEnter: () => {
                gsap.set(imageWrap, { opacity: 1 });
                gsap.fromTo(imageWrap,
                  { clipPath: fromClip },
                  {
                    clipPath: 'inset(0% 0% 0% 0%)',
                    duration: 1.6,
                    ease: 'power4.inOut',
                  }
                );
                if (img) {
                  gsap.fromTo(img,
                    { scale: 1.4 },
                    { scale: 1.05, duration: 2, ease: 'power3.out' }
                  );
                }
              },
              once: true,
            });

            // Parallax
            if (img) {
              gsap.fromTo(img,
                { yPercent: -8 },
                {
                  yPercent: 8,
                  ease: 'none',
                  scrollTrigger: {
                    trigger: imageWrap,
                    start: 'top bottom',
                    end: 'bottom top',
                    scrub: 2,
                  },
                }
              );
            }
          }

          // Content reveal
          if (content) {
            ScrollTrigger.create({
              trigger: card,
              start: 'top 75%',
              onEnter: () => {
                gsap.set(content, { opacity: 1 });
                if (textEls) {
                  gsap.fromTo(textEls,
                    { y: 40, opacity: 0 },
                    {
                      y: 0,
                      opacity: 1,
                      duration: 1,
                      ease: 'power3.out',
                      stagger: 0.12,
                      delay: 0.3,
                    }
                  );
                }
              },
              once: true,
            });
          }
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full py-32 md:py-40 bg-velvet-dark"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div ref={headerRef} className="flex flex-col md:flex-row md:items-end md:justify-between mb-20 md:mb-28 opacity-0">
          <div>
            {featuredProjectsConfig.subtitle && (
              <div className="flex items-center gap-3 mb-4">
                <div className="h-px w-12 bg-gold-400" />
                <p className="text-gold-300 text-sm font-body uppercase tracking-widest">
                  {featuredProjectsConfig.subtitle}
                </p>
              </div>
            )}
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-sans font-bold text-cream-100 tracking-tight">
              {featuredProjectsConfig.titleRegular}{' '}
              <span className="font-serif italic text-gold-400 font-normal">
                {featuredProjectsConfig.titleItalic}
              </span>
            </h2>
          </div>
          {featuredProjectsConfig.viewAllText && (
            <a
              href={featuredProjectsConfig.viewAllHref || '#services'}
              className="mt-8 md:mt-0 inline-flex items-center gap-2 text-cream-200/60 hover:text-cream-100 font-body text-sm transition-colors duration-300 group"
            >
              {featuredProjectsConfig.viewAllText}
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
          )}
        </div>

        {/* Projects */}
        <div ref={projectsRef} className="space-y-32 md:space-y-40">
          {featuredProjectsConfig.projects.map((project, index) => (
            <div
              key={project.id}
              className={`project-card grid lg:grid-cols-2 gap-10 lg:gap-16 items-center ${
                index % 2 === 1 ? 'lg:flex-row-reverse' : ''
              }`}
            >
              {/* Image */}
              <div
                className={`project-image-wrap relative overflow-hidden rounded-3xl group cursor-pointer opacity-0 ${
                  index % 2 === 1 ? 'lg:order-2' : ''
                }`}
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="project-image w-full h-full object-cover will-change-transform"
                    loading="lazy"
                  />
                </div>

                {/* Elegant frame */}
                <div className="absolute inset-4 border border-cream-100/20 rounded-2xl pointer-events-none group-hover:border-cream-100/40 transition-colors duration-500" />
                
                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-velvet-dark/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                {/* Duration badge */}
                <div className="absolute top-6 left-6 flex items-center gap-2 px-4 py-2 bg-velvet-dark/80 backdrop-blur-md rounded-full border border-cream-100/20">
                  <Clock className="w-4 h-4 text-gold-400" />
                  <span className="text-cream-100 text-sm font-medium">{project.year}</span>
                </div>
              </div>

              {/* Content */}
              <div className={`project-content opacity-0 ${index % 2 === 1 ? 'lg:order-1 lg:text-right' : ''}`}>
                <div className={`project-text-item flex items-center gap-3 mb-4 ${index % 2 === 1 ? 'lg:justify-end' : ''}`}>
                  <span className="px-3 py-1 bg-rose-500/20 rounded-full text-rose-300 text-xs font-medium uppercase tracking-wider">
                    {project.category}
                  </span>
                </div>
                <h3 className="project-text-item text-3xl md:text-4xl lg:text-5xl font-sans font-bold text-cream-100 tracking-tight mb-6">
                  {project.title}
                </h3>
                <p className="project-text-item text-cream-200/60 font-body text-lg leading-relaxed mb-8 max-w-md">
                  {project.description}
                </p>
                {featuredProjectsConfig.viewProjectText && (
                  <a
                    href="#contact"
                    className={`project-text-item inline-flex items-center gap-3 px-8 py-4 bg-cream-100 text-velvet-dark font-sans font-semibold rounded-full hover:bg-gold-400 hover:shadow-gold transition-all duration-300 group/link ${
                      index % 2 === 1 ? 'lg:flex-row-reverse' : ''
                    }`}
                  >
                    {featuredProjectsConfig.viewProjectText}
                    <ArrowUpRight className="w-5 h-5 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}