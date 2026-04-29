import PageHero from '../components/PageHero';
import SafeImage from '../components/SafeImage';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { GraduationCap, Globe, Scale, Flame, TreePine, Calendar } from 'lucide-react';

const articles = [
  {
    icon: GraduationCap,
    headline: 'Qavah Institute Celebrates Graduating Students Ready to Transform Communities',
    date: 'Recent',
    body: 'Qavah Institute is proud to celebrate the graduation of our students, marking an important milestone in their journey of practical learning, innovation and transformation. The graduation recognises young people who have completed hands-on training in agroecology, climate-smart agriculture, green enterprise and selected agricultural value chains.',
    cta: 'Meet our graduates and explore how Qavah is nurturing the next generation of agroecology and green enterprise leaders.',
    image: 'https://drive.google.com/file/d/1ALQXIm4R6FWpM_w_lwfcYGmmhK9je6Fr/view?usp=share_link',
  },
  {
    icon: Globe,
    headline: 'Qavah Institute Strengthens Youth Agribusiness Incubation Through AAIN Membership',
    date: 'Recent',
    body: 'Qavah Institute is pleased to announce its membership within the African Agribusiness Incubators Network (AAIN), a milestone that strengthens our work in youth incubation, green enterprise and agribusiness development. Through this platform, Qavah will deepen its commitment to nurturing young people, especially young women, with practical skills, enterprise ideas, mentorship and market-oriented opportunities.',
    cta: 'This milestone affirms Qavah\'s growing role as a practical centre for agroecology, climate innovation and youth transformation.',
    image: 'https://drive.google.com/file/d/1A3svTys4N4jpELD8hM92q14ra4sQMUnH/view?usp=share_link',
  },
  {
    icon: Scale,
    headline: 'Youth in West Nile Strengthen Climate Justice Advocacy Skills',
    date: 'Recent',
    body: 'Through partnership with ActionAid International Uganda, Qavah Institute conducted climate justice advocacy training for young people in West Nile. The training focused on strengthening participants\' understanding of climate justice, advocacy and community-led campaigns.',
    cta: 'Young people were equipped with knowledge and confidence to engage in climate action, influence local conversations and contribute to youth-led solutions in their communities.',
    image: 'https://drive.google.com/file/d/1T8jZgr8etgADYxJws82y3FwffMIWRvyI/view?usp=sharing',
  },
  {
    icon: Flame,
    headline: '60 Young Women Gain Practical Green Business Skills',
    date: 'Recent',
    body: 'With support from UNDP and Girls for Climate Action, Qavah Institute conducted green business skilling for 2467 young women, particularly out-of-school young women. The training focused on climate-smart and green enterprise skills including energy-saving cookstoves, waste-to-briquette conversion, nursery bed management and organic input production.',
    cta: 'The intervention enabled young women to gain hands-on skills that can support income generation, environmental protection and community resilience.',
    image: 'https://drive.google.com/file/d/1dgBFhBnNvG2a2LyW79gYjulVNT7DEOye/view?usp=drive_link',
  },
  {
    icon: TreePine,
    headline: 'NUYER Project Builds Skills in Cassava, Pixie Oranges and Poultry Paravet Services',
    date: 'Recent',
    body: 'Qavah Institute is implementing the NUYER Project with support from AFARD, training students in selected agricultural value chains including cassava, Pixie oranges and poultry paravet services.',
    cta: 'The project is designed to equip young people with practical agribusiness skills, promote enterprise development and strengthen their participation in productive and sustainable agricultural markets.',
    image: 'https://drive.google.com/file/d/1m4eIOGVKQ0A2EZQEOlMb3JNvFTmi3IZ2/view?usp=share_link',
  },
];

export default function WhatsNew() {
  const ref = useScrollAnimation();

  return (
    <div>
      <PageHero
        title="What's New"
        subtitle="Explore the latest news, updates, stories and milestones from Qavah Institute. From student graduations to new partnerships and practical field learning, this is where we share what is growing, changing and inspiring our work."
        breadcrumb="Home / What's New"
        image="https://drive.google.com/file/d/1WSipfuiU10hvYkeNdhMrMBlDt9PkHDSj/view?usp=share_link"
      />

      <section className="section-padding bg-white">
        <div className="container-max">
          <div ref={ref.ref} className="space-y-8">
            {articles.map((article, i) => (
              <article
                key={i}
                className={`card ${ref.isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}
                style={{ animationDelay: `${i * 100}ms` }}
              >
                <div className="grid grid-cols-1 lg:grid-cols-5 gap-0">
                  <div className="lg:col-span-2">
                    <div className="relative h-56 lg:h-full min-h-[260px]">
                      <SafeImage
                        src={article.image}
                        alt={article.headline}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                    </div>
                  </div>
                  <div className="lg:col-span-3 p-6 lg:p-8">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-9 h-9 rounded-lg bg-primary-50 flex items-center justify-center">
                        <article.icon className="w-4 h-4 text-primary-500" />
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-400">
                        <Calendar className="w-3.5 h-3.5" />
                        {article.date}
                      </div>
                    </div>
                    <h2 className="text-xl font-semibold text-gray-900 mb-3 leading-snug">{article.headline}</h2>
                    <p className="text-gray-600 leading-relaxed mb-4">{article.body}</p>
                    <p className="text-sm text-primary-600 font-medium leading-relaxed">{article.cta}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
