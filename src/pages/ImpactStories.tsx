import PageHero from '../components/PageHero';
import SafeImage from '../components/SafeImage';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { Flame, Leaf, Scale, TreePine, Award } from 'lucide-react';

const stories = [
  {
    icon: Flame,
    title: 'From Learning to Livelihoods',
    subtitle: 'Young Women Build Green Enterprises',
    body: 'When 60 young women joined Qavah Institute\'s Green Business Skilling Programme, many were looking for practical skills that could help them earn, contribute to their households and participate in climate solutions. Through hands-on training, they learned to produce energy-saving cookstoves, convert waste into briquettes, manage nursery beds and make organic pesticides and fertilizers.',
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
    takeaway: 'Participants were equipped with knowledge and confidence to engage in local conversations, influence community action and contribute to youth-led solutions. For Qavah, climate justice is not only about the environment. It is also about voice, participation, leadership and local solutions.',
    image: 'https://drive.google.com/file/d/1T8jZgr8etgADYxJws82y3FwffMIWRvyI/view?usp=sharing',
  },
  {
    icon: TreePine,
    title: 'Kitchen Gardens Strengthen Household Food Security',
    subtitle: '540 Households in Nebbi Municipality',
    body: 'In Nebbi Municipality, Qavah Institute supported the establishment of kitchen gardens in 540 households to improve food security and nutrition. This work demonstrated how practical household-level solutions can contribute to resilience, especially in communities affected by climate and economic pressures.',
    takeaway: 'Kitchen gardens give households access to diverse foods, support nutrition and strengthen self-reliance. They also create learning spaces where families can apply agroecology principles close to home.',
    image: 'https://images.pexels.com/photos/1072824/pexels-photo-1072824.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    icon: Award,
    title: 'Youth Agroecology Champions Recognised',
    subtitle: 'Best Regional Award for West Nile (2023, 2024 & 2025)',
    body: 'Young farmers trained under the ActionAid Agroecology Programme participated in the National Agroecology Actors Symposium and won Best Regional Award for West Nile in both 2023 and 2024. This recognition speaks to the quality of practical learning, mentorship and innovation that Qavah supports.',
    takeaway: 'The awards are not only institutional achievements. They represent young people taking leadership in sustainable food systems and showing that rural innovation can be recognised nationally.',
    image: 'https://drive.google.com/file/d/1WSipfuiU10hvYkeNdhMrMBlDt9PkHDSj/view?usp=share_link',
  },
];

export default function ImpactStories() {
  const ref = useScrollAnimation();

  return (
    <div>
      <PageHero
        title="Impact Stories"
        subtitle="Behind every Qavah programme is a story of learning, confidence, livelihood and community transformation. Our impact stories capture the journeys of students, young women, farmers and communities who are using practical skills to build sustainable futures."
        breadcrumb="Home / Impact Stories"
        image="https://drive.google.com/file/d/1EDgTt6hnJb3B66gcuoJ9BRj6Grz1dUDY/view?usp=share_link"
      />

      <section className="section-padding bg-white">
        <div className="container-max">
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
    </div>
  );
}
