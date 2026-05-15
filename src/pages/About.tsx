import PageHero from '../components/PageHero';
import SafeImage from '../components/SafeImage';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { Sprout, Lightbulb, Users, TreePine, Handshake, TrendingUp, Target, Eye } from 'lucide-react';

const values = [
  { icon: Sprout, title: 'Practical Learning', description: 'We prioritise hands-on skills, field practice and learning by doing.' },
  { icon: Lightbulb, title: 'Innovation', description: 'We promote locally relevant solutions for climate resilience, food security and entrepreneurship.' },
  { icon: Users, title: 'Inclusion', description: 'We intentionally reach students, women, out-of-school youth and communities.' },
  { icon: TreePine, title: 'Sustainability', description: 'We promote sustainable agriculture, entrepreneurship and generational transformation.' },
  { icon: Handshake, title: 'Partnership', description: 'We work with communities, CSOs, government, development partners and learning institutions.' },
  { icon: TrendingUp, title: 'Transformation', description: 'We focus on livelihoods, confidence, employability and community impact.' },
];

export default function About() {
  const storyRef = useScrollAnimation();
  const valuesRef = useScrollAnimation();
  const whyRef = useScrollAnimation();

  return (
    <div>
      <PageHero
        title="About Qavah Institute"
        subtitle="A practical learning and innovation centre advancing sustainable agriculture, climate innovation, green entrepreneurship and generational transformation."
        breadcrumb="Home / About"
        image="https://drive.google.com/file/d/1NC024Gxxyl8ApA00dflMNApYxGCX1DEH/view?usp=drive_link"
      />

      {/* Intro */}
      <section className="section-padding bg-white">
        <div className="container-max">
          <div className="max-w-4xl mx-auto text-center">
            <p className="text-xl sm:text-2xl text-gray-700 leading-relaxed mb-6">
              A practical learning and innovation centre advancing sustainable agriculture, climate innovation, green entrepreneurship and generational transformation. We prepare students, with hands-on skills that enable them to participate meaningfully in sustainable agriculture, climate action and community development.
            </p>
            <p className="text-lg text-gray-500 leading-relaxed">
              Our work brings together training, field-based learning, mentorship, enterprise development, and partnerships. We believe that students can become powerful drivers of sustainable food systems, environmental protection and inclusive local economies when they are given practical skills, confidence and support.
            </p>
          </div>
        </div>
      </section>

      {/* Vision & Mission - Full width split */}
      <section className="bg-gray-50">
        <div className="container-max">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            <div className="p-10 sm:p-14 lg:p-16 bg-primary-600">
              <div className="w-12 h-12 rounded-xl bg-primary-500 flex items-center justify-center mb-6">
                <Eye className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-white mb-4">Our Vision</h3>
              <p className="text-primary-100 text-lg leading-relaxed">
                To produce competent graduates equipped to transform the agricultural, environmental, and socio-economic sectors, driving sustainable and impactful development.
              </p>
            </div>
            <div className="p-10 sm:p-14 lg:p-16 bg-accent-600">
              <div className="w-12 h-12 rounded-xl bg-accent-500 flex items-center justify-center mb-6">
                <Target className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-white mb-4">Our Mission</h3>
              <p className="text-accent-100 text-lg leading-relaxed">
                Equipping students with practical knowledge and skills that foster learning, innovation, and investment, empowering them to drive sustainable transformation in society.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Story - Image + text */}
      <section className="section-padding bg-white">
        <div className="container-max">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div>
              <div className="relative rounded-2xl overflow-hidden aspect-[4/3]">
                <SafeImage
                  src="https://drive.google.com/file/d/19ggxjTRlZY_RE2K4XxhjXqAumSC5axcv/view?usp=drive_link"
                  alt="Qavah Institute field work"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
            </div>
            <div ref={storyRef.ref}>
              <p className={`text-sm font-semibold uppercase tracking-widest text-primary-500 mb-3 ${storyRef.isVisible ? 'animate-fade-in' : 'opacity-0'}`}>Our Story</p>
              <h2 className={`text-3xl sm:text-4xl font-bold text-gray-900 mb-6 ${storyRef.isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}>How Qavah Institute Began</h2>
              <p className={`text-gray-600 leading-relaxed mb-5 ${storyRef.isVisible ? 'animate-fade-in-up delay-100' : 'opacity-0'}`}>
                Qavah Institute was established to respond to the urgent need for practical, relevant and transformative skills in agriculture, climate resilience and green enterprise. Since 2022, the Institute has developed farming modules, supported youth groups in IDP and rural communities, contributed to agroecology policy discussions, established the Elthree Agroecology Centre and expanded its work through partnerships with national and regional actors.
              </p>
              <p className={`text-gray-600 leading-relaxed ${storyRef.isVisible ? 'animate-fade-in-up delay-200' : 'opacity-0'}`}>
                From community farming modules within northern Uganda, west Nile and greater Nebbi districts to green business skilling for young women and agribusiness value chain training under TRALIDE and NUYER, Qavah continues to build a model of learning that is practical, inclusive and rooted in community realities.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding bg-gray-50">
        <div className="container-max">
          <div className="max-w-3xl mb-16">
            <p className="text-sm font-semibold uppercase tracking-widest text-primary-500 mb-3">Our Values</p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">What Guides Our Work</h2>
          </div>
          <div ref={valuesRef.ref} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map((value, i) => (
              <div
                key={i}
                className={`p-8 rounded-2xl bg-white ${valuesRef.isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}
                style={{ animationDelay: `${i * 80}ms` }}
              >
                <div className="w-10 h-10 rounded-lg bg-primary-50 flex items-center justify-center mb-4">
                  <value.icon className="w-5 h-5 text-primary-500" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{value.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Qavah Matters - Photo-backed */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <SafeImage
            src="https://drive.google.com/file/d/1dgBFhBnNvG2a2LyW79gYjulVNT7DEOye/view?usp=drive_link"
            alt="Community"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-primary-900/85" />
        </div>
        <div ref={whyRef.ref} className="relative section-padding">
          <div className="container-max">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className={`text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-8 leading-tight ${whyRef.isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}>
                Why Qavah Institute Matters
              </h2>
              <p className={`text-lg text-primary-100 leading-relaxed mb-6 ${whyRef.isVisible ? 'animate-fade-in-up delay-200' : 'opacity-0'}`}>
                Uganda's young people face overlapping challenges of unemployment, climate change, limited access to practical skills and fragile livelihoods. Qavah Institute responds by building skills that can be directly applied in communities, farms, enterprises and local markets.
              </p>
              <p className={`text-lg text-primary-200 leading-relaxed ${whyRef.isVisible ? 'animate-fade-in-up delay-300' : 'opacity-0'}`}>
                Through its programmes, Qavah Institute is helping young people move from learning to production, from ideas to enterprise, and from vulnerability to confidence and agency.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
