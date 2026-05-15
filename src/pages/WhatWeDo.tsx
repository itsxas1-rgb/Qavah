import PageHero from '../components/PageHero';
import SafeImage from '../components/SafeImage';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { Sprout, Lightbulb, TrendingUp, Link2, Scale, Wrench } from 'lucide-react';

const serviceAreas = [
  {
    icon: Sprout,
    title: 'Agroecology and Sustainable Food Systems',
    description: 'We promote agroecology as a practical pathway for resilient food production, soil health, biodiversity, nutrition and community self-reliance. Our training covers African food systems, soil and water conservation technologies, renewable energy, water for production in dry zones, local seed systems and organic farm inputs.',
    sample: 'Our agroecology work supports farmers and students to produce food in ways that protect the environment, improve household nutrition and strengthen community resilience.',
    image: 'https://images.pexels.com/photos/1072824/pexels-photo-1072824.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    icon: Lightbulb,
    title: 'Climate Innovation and Green Business Skilling',
    description: 'We support students to develop practical green enterprise skills that respond to climate change and create income opportunities. These include energy-saving cookstoves, briquettes from waste, nursery bed management, organic pesticides and organic fertilizers.',
    sample: 'We help students turn climate challenges into practical green business opportunities that protect the environment and support livelihoods.',
    image: 'https://images.pexels.com/photos/6962052/pexels-photo-6962052.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    icon: TrendingUp,
    title: 'Agribusiness Incubation and Enterprise Development',
    description: 'Through training, mentorship and partnerships, Qavah Institute supports students to develop agribusiness ideas, apply practical skills and connect to market-oriented opportunities. Our membership in the African Agribusiness Incubators Network strengthens this commitment to youth incubation.',
    sample: 'We nurture youth-led agribusiness ideas from learning to practice, supporting students to build confidence, livelihoods and market-ready enterprises.',
    image: 'https://drive.google.com/file/d/1A3svTys4N4jpELD8hM92q14ra4sQMUnH/view?usp=share_link',
  },
  {
    icon: Link2,
    title: 'Value Chain Skills Development',
    description: 'Qavah Institute trains students in selected agricultural value chains including cocoa, poultry, fisheries, apiary, integrated coffee farming among others.',
    sample: 'Our value chain training gives students skills they can apply immediately in their households, communities and local markets.',
    image: 'https://drive.google.com/file/d/1G5UDyj8-9iIxf-wLpC6xQXqPA26J4h2t/view?usp=share_link',
  },
  {
    icon: Scale,
    title: 'Climate Justice Advocacy and Youth Leadership',
    description: 'We support students to understand climate justice, advocacy and community-led campaigns. Through partnerships, Qavah Institute equips students with the knowledge and confidence to participate in local climate conversations and lead solutions.',
    sample: 'We believe students should not only adapt to climate change; they should also shape the conversations, decisions and solutions that affect their future.',
    image: 'https://drive.google.com/file/d/1WoLiyhTzxDd8ZASwiAE6FBlVEOG8jWIQ/view?usp=share_link',
  },
  {
    icon: Wrench,
    title: 'Technical Consultancy and Learning Support',
    description: 'Qavah Institute provides technical support to organisations working on sustainable agriculture, climate resilience, regenerative farming, sustainable food systems and youth empowerment. The Institute has engaged with partners including ACTION AID INTERNATIONAL UGANDA, NEBBI DISTRICT, NEBBI MUNICIPAL, AFARD, PELUM, MEMPROW and COTA.',
    sample: 'We support partners with practical sustainable agriculture and climate expertise grounded in field experience and community learning.',
    image: 'https://drive.google.com/file/d/12x-xiP-b2GgW5XbO25u959Sdk6tdEQ-R/view?usp=share_link',
  },
];

export default function WhatWeDo() {
  const ref = useScrollAnimation();

  return (
    <div>
      <PageHero
        title="What We Do"
        subtitle="Qavah Institute works at the intersection of sustainable agriculture, climate innovation, entrepreneurship and youth transformation. Our programmes combine training, mentorship, demonstration, community schooling and technical support for job creation and employability."
        breadcrumb="Home / What We Do"
        image="https://images.pexels.com/photos/1072824/pexels-photo-1072824.jpeg?auto=compress&cs=tinysrgb&w=1920"
      />

      <section className="section-padding bg-white">
        <div className="container-max">
          <div className="max-w-3xl mb-16">
            <p className="text-sm font-semibold uppercase tracking-widest text-primary-500 mb-3">Our Service Areas</p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
              How We Create Impact
            </h2>
          </div>
          <div ref={ref.ref} className="space-y-16 lg:space-y-24">
            {serviceAreas.map((area, i) => (
              <div
                key={i}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center ${ref.isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}
                style={{ animationDelay: `${i * 80}ms` }}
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
                  <p className="text-gray-600 leading-relaxed mb-5">{area.description}</p>
                  <div className="p-5 rounded-xl bg-primary-50 border-l-4 border-primary-500">
                    <p className="text-sm text-primary-800 italic leading-relaxed">{area.sample}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
