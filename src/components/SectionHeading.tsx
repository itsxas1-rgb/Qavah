import { useScrollAnimation } from '../hooks/useScrollAnimation';

interface SectionHeadingProps {
  label?: string;
  title: string;
  description?: string;
  centered?: boolean;
  light?: boolean;
}

export default function SectionHeading({ label, title, description, centered = true, light = false }: SectionHeadingProps) {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <div ref={ref} className={`mb-12 lg:mb-16 ${centered ? 'text-center' : ''}`}>
      {label && (
        <p className={`text-sm font-semibold uppercase tracking-widest mb-3 ${isVisible ? 'animate-fade-in' : 'opacity-0'} ${light ? 'text-primary-300' : 'text-primary-500'}`}>
          {label}
        </p>
      )}
      <h2 className={`text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight mb-4 ${isVisible ? 'animate-fade-in-up' : 'opacity-0'} ${light ? 'text-white' : 'text-gray-900'}`}>
        {title}
      </h2>
      {description && (
        <p className={`text-lg max-w-2xl leading-relaxed ${centered ? 'mx-auto' : ''} ${isVisible ? 'animate-fade-in-up delay-200' : 'opacity-0'} ${light ? 'text-primary-100' : 'text-gray-500'}`}>
          {description}
        </p>
      )}
    </div>
  );
}
