import { Link } from 'react-router-dom';
import PageHero from '../components/PageHero';
import SafeImage from '../components/SafeImage';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import {
  GraduationCap, TrendingUp, BookOpen, Scale, TreePine, ArrowRight,
  CheckCircle, Handshake
} from 'lucide-react';

const opportunities = [
  {
    icon: GraduationCap,
    title: 'Training and Capacity Building',
    description: 'Partner with Qavah Institute to deliver practical training in sustainable agriculture, entrepreneurship, climate resilience, agribusiness and youth leadership.',
  },
  {
    icon: TrendingUp,
    title: 'Youth Incubation and Enterprise Development',
    description: 'Support students to turn skills and ideas into enterprises through mentorship, incubation, market linkages and start-up support.',
  },
  {
    icon: BookOpen,
    title: 'Research, Learning and Development',
    description: 'Collaborate on community-based learning, research for development, innovative models and collective impact.',
  },
  {
    icon: Scale,
    title: 'Climate Justice and Advocacy',
    description: 'Work with youth and communities to advance climate justice, policy engagement and locally-led climate action.',
  },
  {
    icon: TreePine,
    title: 'Community Food Systems and Livelihoods',
    description: 'Support household and community-level interventions that improve food production, nutrition and resilience.',
  },
];

const reasons = [
  'Practical field experience in agroecology and climate innovation',
  'Strong youth and community orientation',
  'Experience working with CSOs, development partners and local actors',
  'Demonstrated work in West Nile and beyond',
  'Clear focus on skills, enterprise, livelihoods and sustainability',
];

export default function Partner() {
  const ref = useScrollAnimation();
  const reasonsRef = useScrollAnimation();

  return (
    <div>
      <PageHero
        title="Partner With Qavah Institute"
        subtitle="Qavah Institute works with communities, civil society organisations, development partners, government actors, learning institutions and private sector actors to strengthen sustainable agriculuture, climate innovation, entrepreneurship and youth transformation."
        breadcrumb="Home / Partner"
        image="https://drive.google.com/file/d/1M49QCOrXkoj-OWfI0RUOa_NKySYvUxmH/view?usp=share_link"
      />

      {/* Partnership Opportunities */}
      <section className="section-padding bg-white">
        <div className="container-max">
          <div className="max-w-3xl mb-16">
            <p className="text-sm font-semibold uppercase tracking-widest text-primary-500 mb-3">Partnership Opportunities</p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
              How You Can Work With Us
            </h2>
          </div>
          <div ref={ref.ref} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {opportunities.map((opp, i) => (
              <div
                key={i}
                className={`p-8 rounded-2xl bg-gray-50 hover:bg-white hover:shadow-lg transition-all duration-300 ${ref.isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}
                style={{ animationDelay: `${i * 80}ms` }}
              >
                <div className="w-12 h-12 rounded-xl bg-primary-50 flex items-center justify-center mb-5">
                  <opp.icon className="w-6 h-6 text-primary-500" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">{opp.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{opp.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Partner */}
      <section className="section-padding bg-gray-50">
        <div className="container-max">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div>
              <p className="text-sm font-semibold uppercase tracking-widest text-primary-500 mb-3">Why Partner With Us</p>
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-8">What Makes Qavah Institute Different</h2>
              <div ref={reasonsRef.ref} className="space-y-4">
                {reasons.map((reason, i) => (
                  <div
                    key={i}
                    className={`flex items-start gap-3 ${reasonsRef.isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}
                    style={{ animationDelay: `${i * 80}ms` }}
                  >
                    <CheckCircle className="w-5 h-5 text-primary-500 shrink-0 mt-0.5" />
                    <p className="text-gray-700">{reason}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="rounded-2xl overflow-hidden">
                <SafeImage
                  src="https://drive.google.com/file/d/12x-xiP-b2GgW5XbO25u959Sdk6tdEQ-R/view?usp=share_link"
                  alt="Partnership"
                  className="w-full h-80 object-cover"
                  loading="lazy"
                />
              </div>
              <div className="absolute -bottom-4 -left-4 p-6 rounded-2xl bg-white shadow-xl border border-gray-100">
                <div className="flex items-center gap-3">
                  <Handshake className="w-8 h-8 text-primary-500" />
                  <div>
                    <p className="text-2xl font-bold text-primary-600">9+</p>
                    <p className="text-xs text-gray-500">Partner Organisations</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA - Photo-backed */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <SafeImage
            src="https://images.pexels.com/photos/1072824/pexels-photo-1072824.jpeg?auto=compress&cs=tinysrgb&w=1920"
            alt="Field"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-primary-900/85" />
        </div>
        <div className="relative section-padding">
          <div className="container-max text-center">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight">
              Let us co-create<br />practical solutions
            </h2>
            <p className="text-lg text-primary-200 max-w-xl mx-auto mb-10 leading-relaxed">
              For sustainable agriculture, entrepreneurship, climate innovation, and youth transformation. Reach out to Qavah Institute to explore partnership opportunities.
            </p>
            <Link to="/contact" className="btn-primary">
              Get in Touch
              <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
