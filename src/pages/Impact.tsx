import PageHero from '../components/PageHero';
import SafeImage from '../components/SafeImage';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { Flame, Leaf, Scale, TreePine, Award, GraduationCap, Globe, Calendar } from 'lucide-react';

const stories = [
  {
    icon: Flame,
    title: 'From Learning to Livelihoods',
    subtitle: 'Young Women Build Green Enterprises',
    body: 'When 60 young women joined Qavah Institute\'s Green Business Skilling Project, many were looking for practical skills that could help them earn, contribute to their households and participate in climate solutions. Through hands-on training, they learned to produce energy-saving cookstoves, convert waste into briquettes, manage nursery beds and make organic pesticides and fertilizers.',
    takeaway: 'The training did more than transfer knowledge. It gave young women confidence to see themselves as climate innovators and entrepreneurs. By linking practical green skills to income generation and environmental protection, the programme showed that climate action can also be a pathway to livelihood and dignity.',
    image: 'https://drive.google.com/file/d/1lEOEcB6RJ2QpPtSDXJEonp5t6vTX42oE/view?usp=share_link',
  },
  {
    icon: Leaf,
    title: 'Growing Cocoa, Growing Confidence',
    subtitle: 'Youth Skills Under TRALIDE',
    body: 'Under the TRALIDE Project, Qavah Institute trained its first cohort of young people in cocoa growing and poultry management. The training helped participants understand not only production techniques but also how agricultural skills can support livelihoods and local markets.',
    takeaway: 'As trainees applied their learning in their communities, they began to see farming as a practical, income-generating and dignified pathway. This is the kind of transformation Qavah exists to support: young people gaining the skills and confidence to create opportunities where they are.',
    image: 'https://drive.google.com/file/d/1cyM-75huALi7USjDBaWza4Ts8yqf6p3r/view?usp=share_link',
  },
  {
    icon: Scale,
    title: 'Youth Voices for Climate Justice',
    subtitle: 'Climate Justice Advocacy in West Nile',
    body: 'Through partnership with ActionAid International Uganda, Qavah Institute supported climate justice advocacy training for young people in West Nile. The training created space for youth to understand climate justice, advocacy and community-led campaigns.',
    takeaway: 'Participants were equipped with knowledge and confidence to engage in local conversations, influence community action and contribute to youth-led solutions. For Qavah Institute, climate justice is not only about the environment. It is also about voice, participation, leadership and local solutions.',
    image: 'https://drive.google.com/file/d/1T8jZgr8etgADYxJws82y3FwffMIWRvyI/view?usp=sharing',
  },
  {
    icon: TreePine,
    title: 'Kitchen Gardens Strengthen Household Food Security',
    subtitle: '540 Households in Nebbi Municipality',
    body: 'In Nebbi Municipality, Qavah Institute supported the establishment of kitchen gardens in 540 households to improve food security and nutrition. This work demonstrated how practical household-level solutions can contribute to resilience, especially in communities affected by climate and economic pressures.',
    takeaway: 'Kitchen gardens give households access to diverse foods, support nutrition and strengthen self-reliance. They also create learning spaces where families can apply agroecology principles close to home.',
    image: 'https://drive.google.com/file/d/1GBROA57texflmekjfLTQeE5oHEwn0uAj/view?usp=drive_link',
  },
  {
    icon: Award,
    title: 'Youth Agroecology Champions Recognised',
    subtitle: 'Best Regional Award for West Nile (2023, 2024 & 2025)',
    body: 'Young farmers trained under the ActionAid Agroecology Programme participated in the National Agroecology Actors Symposium and won Best Regional Award for West Nile in both 2023 and 2024. This milestone speaks to the quality of practical learning, mentorship and innovation that Qavah Institute supports.',
    takeaway: 'The awards are not only institutional achievements. They represent young people taking leadership in sustainable food systems and showing that rural innovation can be recognised nationally.',
    image: 'https://drive.google.com/file/d/1twI1Ec2tgmiWWTaj51oqyCZ0vuMwFPSN/view?usp=drive_link',
  },
];

const articles = [
  {
    icon: GraduationCap,
    headline: 'Qavah Institute Celebrates Graduating Students Ready to Transform Communities',
    date: 'Recent',
    body: 'Qavah Institute is proud to celebrate the graduation of our students, marking an important milestone in their journey of practical learning, innovation and transformation. The graduation recognises young people who have completed hands-on training in agroecology, climate-smart agriculture, green enterprise and selected agricultural value chains.',
    cta: 'Meet our graduates and explore how Qavah Institute is nurturing the next generation of agroecology and green enterprise leaders.',
    image: 'https://drive.google.com/file/d/1ALQXIm4R6FWpM_w_lwfcYGmmhK9je6Fr/view?usp=share_link',
  },
  {
    icon: Globe,
    headline: 'Qavah Institute Strengthens Youth Agribusiness Incubation Through AAIN Membership',
    date: 'Recent',
    body: 'Qavah Institute is pleased to announce its membership within the African Agribusiness Incubators Network (AAIN), a milestone that strengthens our work in youth incubation, green enterprise and agribusiness development. Through this platform, Qavah Institute will deepen its commitment to nurturing young people, especially young women, with practical skills, enterprise ideas, mentorship and market-oriented opportunities.',
    cta: 'This milestone affirms Qavah Institute\'s growing role as a practical centre for agroecology, climate innovation and youth transformation.',
    image: 'https://drive.google.com/file/d/1A3svTys4N4jpELD8hM92q14ra4sQMUnH/view?usp=share_link',
  },
  {
    icon: Flame,
    headline: '60 Young Women Gain Practical Green Business Skills',
    date: 'Recent',
    body: 'With support from UNDP and Girls for Climate Action, Qavah Institute conducted green business skilling for young women from 12 lower local governements within Nebbi District, particularly out-of-school young women. The training focused on climate-smart and green enterprise skills including energy-saving cookstoves, waste-to-briquette conversion, nursery bed management and organic input production.',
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

export default function Impact() {
  const ref = useScrollAnimation();

  return (
    <div>
      <PageHero
        title="Impact & Updates"
        subtitle="Explore our impact stories and the latest news from Qavah Institute. From student journeys and community transformations to new partnerships and milestones, discover how we're building sustainable futures together."
        breadcrumb="Home / Impact"
        image="https://drive.google.com/file/d/1EDgTt6hnJb3B66gcuoJ9BRj6Grz1dUDY/view?usp=share_link"
      />

      {/* Impact Stories Section */}
      <section className="section-padding bg-white">
        <div className="container-max">
          <div className="max-w-3xl mb-16">
            <p className="text-sm font-semibold uppercase tracking-widest text-primary-500 mb-3">Impact Stories</p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
              Stories of Transformation
            </h2>
            <p className="text-gray-600 mt-4 leading-relaxed">
              Behind every Qavah Institute programme is a story of learning, confidence, livelihood and community transformation. Our impact stories capture the journeys of students, young women, farmers and communities who are using practical skills to build sustainable futures.
            </p>
          </div>
          <div ref={ref.ref} className="space-y-20 lg:space-y-28">
            {stories.map((story, i) => (
              <div
                key={i}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center ${ref.isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}
                style={{ animationDelay: `${i * 100}ms` }}
              >
                <div className={i % 2 === 1 ? 'lg:order-2' : ''}>
                  <div className="relative rounded-2xl overflow-hidden aspect-[4/3]">
                    <SafeImage
                      src={story.image}
                      alt={story.title}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>
                </div>
                <div className={i % 2 === 1 ? 'lg:order-1' : ''}>
                  <div className="w-10 h-10 rounded-lg bg-primary-50 flex items-center justify-center mb-4">
                    <story.icon className="w-5 h-5 text-primary-500" />
                  </div>
                  <p className="text-sm font-semibold text-primary-500 mb-2">{story.subtitle}</p>
                  <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">{story.title}</h3>
                  <p className="text-gray-600 leading-relaxed mb-5">{story.body}</p>
                  <div className="p-5 rounded-xl bg-primary-50 border-l-4 border-primary-500">
                    <p className="text-sm text-primary-800 leading-relaxed">{story.takeaway}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What's New Section */}
      <section className="section-padding bg-gray-50">
        <div className="container-max">
          <div className="max-w-3xl mb-16">
            <p className="text-sm font-semibold uppercase tracking-widest text-primary-500 mb-3">What's New</p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
              Latest Updates & News
            </h2>
            <p className="text-gray-600 mt-4 leading-relaxed">
              Stay updated with the latest news, milestones, partnerships and developments from Qavah Institute. From student graduations to new initiatives and field learning, this is where we share what is growing, changing and inspiring our work.
            </p>
          </div>
          <div className="space-y-8">
            {articles.map((article, i) => (
              <article
                key={i}
                className={`card ${ref.isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}
                style={{ animationDelay: `${(i + stories.length) * 100}ms` }}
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