import SafeImage from './SafeImage';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

interface PageHeroProps {
  title: string;
  subtitle?: string;
  breadcrumb?: string;
  image?: string;
}

export default function PageHero({ title, subtitle, breadcrumb, image }: PageHeroProps) {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section className="relative overflow-hidden">
      {image ? (
        <>
          <SafeImage src={image} alt="" className="absolute inset-0 w-full h-full object-cover" />
          <div className="absolute inset-0 bg-primary-900/80" />
        </>
      ) : (
        <div className="absolute inset-0 bg-primary-700" />
      )}
      <div className="absolute inset-0 opacity-[0.04]" style={{
        backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255,255,255,1) 1px, transparent 0)`,
        backgroundSize: '32px 32px',
      }} />

      <div ref={ref} className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-16 sm:pt-40 sm:pb-20 lg:pt-48 lg:pb-24">
        {breadcrumb && (
          <p className={`text-primary-200 text-sm font-medium mb-4 ${isVisible ? 'animate-fade-in' : 'opacity-0'}`}>
            {breadcrumb}
          </p>
        )}
        <h1 className={`text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-[1.05] mb-5 max-w-3xl ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}>
          {title}
        </h1>
        {subtitle && (
          <p className={`text-lg sm:text-xl text-primary-100 max-w-2xl leading-relaxed ${isVisible ? 'animate-fade-in-up delay-200' : 'opacity-0'}`}>
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}
