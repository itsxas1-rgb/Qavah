import { Link } from 'react-router-dom';
import SafeImage from '../components/SafeImage';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import {
  Sprout, Lightbulb, Users, ArrowRight,
  TreePine, Award, TrendingUp, ChevronRight
} from 'lucide-react';

const impactStats = [
  { value: '540', label: 'households with horticultural farming techniques', icon: TreePine },
  { value: '2467', label: 'Young women trained in green business skills', icon: Users },
  { value: '3x', label: 'Best Regional Award for West Nile (2023, 2024 & 2025)', icon: Award },
  { value: '2340', label: 'households trained in intergrated coffee cocoa cassava and agroforestry farming', icon: Sprout },
];

const focusAreas = [
  {
    icon: Sprout,
    title: 'Agroecology & Regenerative Farming',
    description: 'We train young people, farmers and communities in sustainable food systems, soil and water conservation, organic inputs, local seed systems, water for production and climate-resilient farming practices.',
    image: 'https://images.pexels.com/photos/1072824/pexels-photo-1072824.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    icon: Lightbulb,
    title: 'Climate Innovation & Green Enterprise',
    description: 'We support practical green business skills such as energy-saving cookstove production, waste-to-briquette conversion, nursery bed management, organic pesticides and fertilizers.',
    image: 'https://images.pexels.com/photos/6962052/pexels-photo-6962052.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    icon: TrendingUp,
    title: 'Youth Agribusiness Incubation',
    description: 'We nurture young people with practical skills, mentorship, enterprise ideas and market-oriented opportunities that contribute to job creation and reduced youth unemployment.',
    image: 'https://drive.google.com/file/d/1AhIqwXf0Ir0BUWxlp_0u-629e3I-_i9j/view?usp=share_link',
  },
  {
    icon: Users,
    title: 'Community Resilience & Food Security',
    description: 'We work with households, rural communities and vulnerable groups to improve food production, nutrition, livelihoods and community-led adaptation.',
    image: 'https://drive.google.com/file/d/12d-KtuEi1eBhfp5pbQJhpAZPKn_28OiT/view?usp=sharing',
  },
];

const programmes = [
  {
    title: 'Green Business Skilling for Young Women',
    description: 'Empowering out-of-school young women with practical climate-smart enterprise skills.',
    tag: 'UNDP / Girls for Climate Action',
    image: 'https://images.pexels.com/photos/6962052/pexels-photo-6962052.jpeg?auto=compress&cs=tinysrgb&w=600',
  },
  {
    title: 'TRALIDE Project',
    description: 'Training young people in cocoa growing, poultry management and livelihood skills with support from AFARD.',
    tag: 'AFARD',
    image: 'https://drive.google.com/file/d/1M49QCOrXkoj-OWfI0RUOa_NKySYvUxmH/view?usp=share_link',
  },
  {
    title: 'NUYER Project',
    description: 'Building student skills in cassava, Pixie oranges and poultry paravet services.',
    tag: 'AFARD',
    image: 'https://drive.google.com/file/d/1m4eIOGVKQ0A2EZQEOlMb3JNvFTmi3IZ2/view?usp=share_link',
  },
  {
    title: 'Climate Justice Advocacy Training',
    description: 'Supporting young people in West Nile to understand climate justice, advocacy and community-led campaigns.',
    tag: 'ActionAid Uganda',
    image: 'https://drive.google.com/file/d/1T8jZgr8etgADYxJws82y3FwffMIWRvyI/view?usp=sharing',
  },
];

const newsItems = [
  {
    title: 'Celebrating the Graduation of Our Students',
    excerpt: 'Qavah Institute celebrates graduating students ready to transform communities with practical skills in agroecology and green enterprise.',
    image: 'https://drive.google.com/file/d/1ALQXIm4R6FWpM_w_lwfcYGmmhK9je6Fr/view?usp=share_link',
  },
  {
    title: 'Qavah Institute Joins the African Agribusiness Incubators Network',
    excerpt: 'A milestone that strengthens our work in youth incubation, green enterprise and agribusiness development.',
    image: 'https://drive.google.com/file/d/1qfZOdBHEtWeD7aAF2Mqplwy7r4K8tQOf/view?usp=drive_link',
  },
  {
    title: 'Young Women Gain Green Enterprise Skills',
    excerpt: '60 young women gain practical green business skills through the Green Business Skilling Programme.',
    image: 'https://drive.google.com/file/d/1NC024Gxxyl8ApA00dflMNApYxGCX1DEH/view?usp=drive_link',
  },
];

export default function Home() {
  const heroRef = useScrollAnimation();
  const statRef = useScrollAnimation();
  const focusRef = useScrollAnimation();
  const progRef = useScrollAnimation();
  const newsRef = useScrollAnimation();
  const ctaRef = useScrollAnimation();

  return (
    <div>
      {/* Hero - Full bleed photo with overlay */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <SafeImage
            src="https://images.pexels.com/photos/1072824/pexels-photo-1072824.jpeg?auto=compress&cs=tinysrgb&w=1920"
            alt="Agroecology field"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary-900/90 via-primary-900/70 to-primary-900/40" />
          <div className="absolute inset-0 bg-gradient-to-t from-primary-900/60 via-transparent to-primary-900/30" />
        </div>

        <div ref={heroRef.ref} className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
          <div className="max-w-2xl">
            <p className={`text-primary-200 text-sm font-semibold uppercase tracking-widest mb-6 ${heroRef.isVisible ? 'animate-fade-in' : 'opacity-0'}`}>
              Qavah Institute
            </p>
            <h1 className={`text-5xl sm:text-6xl lg:text-8xl font-bold text-white leading-[0.95] mb-8 ${heroRef.isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}>
              Learn.<br />
              Innovate.<br />
              <span className="text-accent-300">Invest.</span>
            </h1>
            <p className={`text-lg sm:text-xl text-primary-100 leading-relaxed mb-10 max-w-xl ${heroRef.isVisible ? 'animate-fade-in-up delay-200' : 'opacity-0'}`}>
              A skilling centre for agroecology, climate innovation, business skills and youth transformation &mdash; equipping young people and communities with practical skills for sustainable livelihoods.
            </p>
            <div className={`flex flex-wrap gap-4 ${heroRef.isVisible ? 'animate-fade-in-up delay-300' : 'opacity-0'}`}>
              <Link to="/what-we-do" className="btn-primary">
                Explore Our Work
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
              <Link to="/partner" className="btn-white">
                Partner With Us
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Belief Statement - YCJF style bold centered text */}
      <section className="section-padding bg-white">
        <div className="container-max">
          <div className="max-w-4xl mx-auto text-center">
            <p className="text-2xl sm:text-3xl lg:text-4xl font-semibold text-gray-900 leading-snug mb-8">
              We believe in the incredible power of young people, women and communities driving climate justice, food security and sustainable livelihoods.
            </p>
            <p className="text-lg text-gray-500 leading-relaxed max-w-2xl mx-auto">
              At Qavah Institute, learning goes beyond the classroom. We work with young people, women, farmers, civil society organisations and community actors to build practical knowledge, skills and enterprises that respond to the realities of climate change, food insecurity and youth unemployment.
            </p>
          </div>
        </div>
      </section>

      {/* Impact Stats - Clean grid */}
      <section className="bg-primary-50">
        <div className="container-max">
          <div ref={statRef.ref} className="grid grid-cols-2 lg:grid-cols-4">
            {impactStats.map((stat, i) => (
              <div
                key={i}
                className={`p-8 sm:p-10 lg:p-12 text-center border-b lg:border-b-0 lg:border-r border-primary-100 last:border-r-0 last:border-b-0 ${statRef.isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}
                style={{ animationDelay: `${i * 100}ms` }}
              >
                <p className="text-4xl sm:text-5xl font-bold text-primary-600 mb-2">{stat.value}</p>
                <p className="text-sm text-gray-600 leading-snug">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Focus Areas - Image-driven alternating layout */}
      <section className="section-padding bg-white">
        <div className="container-max">
          <div className="max-w-3xl mb-16">
            <p className="text-sm font-semibold uppercase tracking-widest text-primary-500 mb-3">What We Focus On</p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
              Building skills and resilience across four interconnected areas
            </h2>
          </div>
          <div ref={focusRef.ref} className="space-y-20 lg:space-y-28">
            {focusAreas.map((area, i) => (
              <div
                key={i}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center ${focusRef.isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}
                style={{ animationDelay: `${i * 100}ms` }}
              >
                <div className={i % 2 === 1 ? 'lg:order-2' : ''}>
                  <div className="relative rounded-2xl overflow-hidden aspect-[4/3]">
                    <SafeImage src={area.image} alt={area.title} className="w-full h-full object-cover" loading="lazy" />
                  </div>
                </div>
                <div className={i % 2 === 1 ? 'lg:order-1' : ''}>
                  <div className="w-12 h-12 rounded-xl bg-primary-50 flex items-center justify-center mb-5">
                    <area.icon className="w-6 h-6 text-primary-500" />
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">{area.title}</h3>
                  <p className="text-gray-600 leading-relaxed text-lg">{area.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Programmes - Card grid with images */}
      <section className="section-padding bg-gray-50">
        <div className="container-max">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12">
            <div>
              <p className="text-sm font-semibold uppercase tracking-widest text-primary-500 mb-3">Featured Programmes</p>
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">Our Programmes</h2>
            </div>
            <Link to="/programmes" className="text-primary-600 font-semibold text-sm flex items-center gap-1 hover:gap-2 transition-all">
              View all programmes <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
          <div ref={progRef.ref} className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {programmes.map((prog, i) => (
              <Link
                key={i}
                to="/programmes"
                className={`card group ${progRef.isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}
                style={{ animationDelay: `${i * 100}ms` }}
              >
                <div className="relative h-56 overflow-hidden">
                  <SafeImage
                    src={prog.image}
                    alt={prog.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                  <span className="absolute top-4 left-4 px-3 py-1 text-xs font-semibold rounded-full bg-white/90 text-primary-700 backdrop-blur-sm">
                    {prog.tag}
                  </span>
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2 group-hover:text-primary-600 transition-colors">{prog.title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{prog.description}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Latest News - Image cards */}
      <section className="section-padding bg-white">
        <div className="container-max">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12">
            <div>
              <p className="text-sm font-semibold uppercase tracking-widest text-primary-500 mb-3">Latest From Qavah</p>
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">What's New</h2>
            </div>
            <Link to="/whats-new" className="text-primary-600 font-semibold text-sm flex items-center gap-1 hover:gap-2 transition-all">
              All updates <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
          <div ref={newsRef.ref} className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {newsItems.map((item, i) => (
              <Link
                key={i}
                to="/whats-new"
                className={`card group ${newsRef.isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}
                style={{ animationDelay: `${i * 100}ms` }}
              >
                <div className="relative h-48 overflow-hidden">
                  <SafeImage
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                </div>
                <div className="p-5">
                  <h3 className="text-base font-semibold text-gray-900 mb-2 group-hover:text-primary-600 transition-colors leading-snug">{item.title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{item.excerpt}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Partners Bar */}
      <section className="py-12 bg-gray-50 border-y border-gray-100">
        <div className="container-max px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-widest text-gray-400 text-center mb-6">Working With</p>
          <p className="text-sm text-gray-500 text-center leading-relaxed">
            Nebbi; Nebbi municipal &bull; ActionAid Uganda &bull; PELUM &bull; MEMPROW &bull; COTA &bull; AFARD &bull; UNDP &bull; QAVAH &bull; ELTHREE &bull; Girls for Climate Action &bull; African Agribusiness Incubators Network
          </p>
        </div>
      </section>

      {/* Closing CTA - Photo-backed */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <SafeImage
            src="https://drive.google.com/file/d/1bTX7pygEkkZsDHMZexMtljDUbD40lQsB/view?usp=drive_link"
            alt="Community"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-primary-900/85" />
        </div>
        <div ref={ctaRef.ref} className="relative section-padding">
          <div className="container-max text-center">
            <h2 className={`text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight ${ctaRef.isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}>
              Let us learn, innovate<br />& invest together
            </h2>
            <p className={`text-lg text-primary-200 max-w-xl mx-auto mb-10 leading-relaxed ${ctaRef.isVisible ? 'animate-fade-in-up delay-200' : 'opacity-0'}`}>
              Are you a student, partner, donor, farmer group, school, civil society organisation or community actor interested in practical climate and agribusiness transformation?
            </p>
            <div className={`flex flex-wrap justify-center gap-4 ${ctaRef.isVisible ? 'animate-fade-in-up delay-300' : 'opacity-0'}`}>
              <Link to="/contact" className="btn-primary">
                Get in Touch
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
              <Link to="/partner" className="btn-white">
                Partner With Us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
