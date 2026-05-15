import { Link } from 'react-router-dom';
import PageHero from '../components/PageHero';
import SafeImage from '../components/SafeImage';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { Leaf, Flame, TreePine, Scale, Building2, ArrowRight } from 'lucide-react';

const projects = [
  {
    icon: Flame,
    title: 'Green Business Skilling Project',
    partner: 'UNDP / Girls for Climate Action',
    description: 'With support from UNDP and Girls for Climate Action, Qavah Institute trained young women from 12 lower local governments withing Nebbi District, especially out-of-school young women, in practical green business skills.',
    skills: [
      'Energy-saving cookstove production',
      'Waste-to-briquette conversion',
      'Nursery bed setup and management',
      'Organic pesticide making',
      'Organic fertilizer production',
    ],
    impact: 'The programme enabled young women to gain hands-on skills that support income generation, environmental protection and community resilience.',
    image: 'https://images.pexels.com/photos/6962052/pexels-photo-6962052.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    icon: Leaf,
    title: 'TRALIDE Project',
    partner: 'AFARD',
    description: 'Under the TRALIDE Project, implemented with support from AFARD, Qavah Institute trained the first cohort of young people in greater Nebbi District in cocoa growing, complemented by poultry management.',
    skills: [
      'Cocoa growing techniques',
      'Poultry management',
      'Livelihood skills development',
    ],
    impact: 'The project supported students to apply skills directly within their communities, strengthening employability, household livelihood opportunities and local market development.',
    image: 'https://drive.google.com/file/d/1Jni1CPq6DTyyDQd1zRLAh4ez4W6-X-NZ/view?usp=share_link',
  },
    {
    icon: Scale,
    title: 'Climate Justice Advocacy Training',
    partner: 'ActionAid International Uganda',
    description: 'Through partnership with ActionAid International Uganda, Qavah Institute conducted climate justice advocacy training for young people in West Nile.',
    skills: [
      'Climate justice understanding',
      'Advocacy skills',
      'Community-led campaigns',
    ],
    impact: 'The training strengthened students and young people\'s understanding of climate justice, advocacy and community-led campaigns, enabling them to influence local conversations and contribute to youth-led climate action.',
    image: 'https://drive.google.com/file/d/1T8jZgr8etgADYxJws82y3FwffMIWRvyI/view?usp=sharing',
  },
  {
    icon: TreePine,
    title: 'NUYER Project',
    partner: 'AFARD',
    description: 'Through the NUYER Project, supported by AFARD, Qavah Institute trains students in selected agricultural value chains including cassava, Pixie oranges and poultry paravet services.',
    skills: [
      'Cassava production',
      'Pixie oranges cultivation',
      'Poultry paravet services',
    ],
    impact: 'NUYER equips students with practical agribusiness skills, promotes enterprise development and strengthens participation in productive agricultural markets.',
    image: 'https://drive.google.com/file/d/12x-xiP-b2GgW5XbO25u959Sdk6tdEQ-R/view?usp=share_link',
  },

  {
    icon: Building2,
    title: 'Elthree Agroecology Centre',
    partner: 'Qavah Institute',
    description: 'Qavah Institute supported the community youth group/Elthree to establish the first Agroecology Centre, a pioneering model in westnile that supports practical learning, demonstration agroecology, and youth innovation.',
    skills: [
      'Field-based learning',
      'Agroecology demonstration',
      'Sustainable food systems innovation',
    ],
    impact: 'The Centre provides a space for field-based learning, practice and innovation in sustainable food systems.',
    image: 'https://drive.google.com/file/d/1lEOEcB6RJ2QpPtSDXJEonp5t6vTX42oE/view?usp=share_link',
  },
];

export default function Projects() {
  const ref = useScrollAnimation();

  return (
    <div>
      <PageHero
        title="Featured Projects"
        subtitle="Qavah Institute implements practical projects with partners to equip students, especially young people, women and communities with skills for sustainable agriculture, entrepreneurship and youth transformation."
        breadcrumb="Home / Projects"
        image="https://drive.google.com/file/d/1m4eIOGVKQ0A2EZQEOlMb3JNvFTmi3IZ2/view?usp=share_link"
      />

      <section className="section-padding bg-white">
        <div className="container-max">
          <div className="max-w-3xl mb-16">
            <p className="text-sm font-semibold uppercase tracking-widest text-primary-500 mb-3">Featured Projects</p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
              Hands-On, Community-Rooted Projects
            </h2>
          </div>
          <div ref={ref.ref} className="space-y-16 lg:space-y-24">
            {projects.map((prog, i) => (
              <div
                key={i}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-start ${ref.isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}
                style={{ animationDelay: `${i * 100}ms` }}
              >
                <div className={i % 2 === 1 ? 'lg:order-2' : ''}>
                  <div className="relative rounded-2xl overflow-hidden aspect-[4/3]">
                    <SafeImage src={prog.image} alt={prog.title} className="w-full h-full object-cover" loading="lazy" />
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1.5 text-xs font-semibold rounded-full bg-white/90 text-primary-700 backdrop-blur-sm">
                        {prog.partner}
                      </span>
                    </div>
                  </div>
                </div>
                <div className={i % 2 === 1 ? 'lg:order-1' : ''}>
                  <div className="w-12 h-12 rounded-xl bg-primary-50 flex items-center justify-center mb-5">
                    <prog.icon className="w-6 h-6 text-primary-500" />
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">{prog.title}</h3>
                  <p className="text-gray-600 leading-relaxed mb-6">{prog.description}</p>

                  <div className="mb-6">
                    <h4 className="text-sm font-semibold text-gray-800 mb-3">Key Skills Covered</h4>
                    <ul className="space-y-2">
                      {prog.skills.map((skill, j) => (
                        <li key={j} className="flex items-center gap-2.5 text-sm text-gray-600">
                          <div className="w-1.5 h-1.5 rounded-full bg-primary-500 shrink-0" />
                          {skill}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="p-5 rounded-xl bg-primary-50 border-l-4 border-primary-500">
                    <p className="text-xs font-semibold text-primary-800 uppercase tracking-wide mb-1">Impact</p>
                    <p className="text-sm text-primary-700 leading-relaxed">{prog.impact}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-20">
            <Link to="/impact" className="btn-primary">
              Read Impact Stories
              <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
