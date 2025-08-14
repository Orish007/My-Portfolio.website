import { useIntersectionObserver } from '@/hooks/use-intersection-observer';
import { useEffect, useState } from 'react';
import { Trophy, Award, Medal, GraduationCap } from 'lucide-react';

interface Stat {
  value: number;
  label: string;
  suffix?: string;
}

interface Achievement {
  id: string;
  title: string;
  organization: string;
  year: string;
  description: string;
  icon: typeof Trophy;
  gradient: string;
}

const stats: Stat[] = [
  { value: 50, label: 'Projects Completed', suffix: '+' },
  { value: 5, label: 'Years Experience', suffix: '+' },
  { value: 20, label: 'Happy Clients', suffix: '+' },
  { value: 8, label: 'Awards Won' },
];

const achievements: Achievement[] = [
  {
    id: '1',
    title: 'Best Developer Award',
    organization: 'TechCorp Solutions',
    year: '2023',
    description: 'Recognized for outstanding contribution to product development and technical leadership',
    icon: Award,
    gradient: 'from-yellow-400 to-orange-500',
  },
  {
    id: '2',
    title: 'AWS Solutions Architect',
    organization: 'Amazon Web Services',
    year: '2022',
    description: 'Professional certification demonstrating cloud architecture expertise',
    icon: Trophy,
    gradient: 'from-blue-400 to-purple-500',
  },
  {
    id: '3',
    title: 'Hackathon Winner',
    organization: 'TechCrunch Disrupt',
    year: '2021',
    description: 'First place for innovative AI-powered productivity application',
    icon: Medal,
    gradient: 'from-green-400 to-teal-500',
  },
  {
    id: '4',
    title: 'Computer Science Degree',
    organization: 'Stanford University',
    year: '2018',
    description: "Bachelor's degree with summa cum laude honors and focus on software engineering",
    icon: GraduationCap,
    gradient: 'from-red-400 to-pink-500',
  },
];

export function AwardsSection() {
  const { ref, isVisible } = useIntersectionObserver({ threshold: 0.2 });
  const [countersStarted, setCountersStarted] = useState(false);
  const [currentCounts, setCurrentCounts] = useState(stats.map(() => 0));

  useEffect(() => {
    if (isVisible && !countersStarted) {
      setCountersStarted(true);
      
      stats.forEach((stat, index) => {
        let count = 0;
        const increment = stat.value / 50;
        const timer = setInterval(() => {
          count += increment;
          if (count >= stat.value) {
            count = stat.value;
            clearInterval(timer);
          }
          setCurrentCounts(prev => {
            const newCounts = [...prev];
            newCounts[index] = Math.ceil(count);
            return newCounts;
          });
        }, 30);
      });
    }
  }, [isVisible, countersStarted]);

  return (
    <section
      id="awards"
      ref={ref}
      className="py-20 bg-white dark:bg-deep-black"
      data-testid="awards-section"
    >
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900 dark:text-white" data-testid="awards-title">
            Awards & Achievements
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto" data-testid="awards-subtitle">
            Recognition and milestones throughout my career
          </p>
        </div>

        {/* Stats Counter */}
        <div
          className={`grid grid-cols-2 md:grid-cols-4 gap-8 mb-16 transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          {stats.map((stat, index) => (
            <div key={stat.label} className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-slate-gray dark:text-medium-gray mb-2">
                <span className="counter" data-testid={`counter-${index}`}>
                  {currentCounts[index]}
                </span>
                {stat.suffix}
              </div>
              <p className="text-gray-600 dark:text-gray-400" data-testid={`counter-label-${index}`}>
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        {/* Awards Timeline */}
        <div className="max-w-4xl mx-auto">
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-4 md:left-1/2 transform md:-translate-x-1/2 top-0 bottom-0 w-0.5 bg-gray-300 dark:bg-gray-700"></div>
            
            {achievements.map((achievement, index) => {
              const IconComponent = achievement.icon;
              const isEven = index % 2 === 0;
              
              return (
                <div
                  key={achievement.id}
                  className={`timeline-item relative flex items-center mb-12 transition-all duration-1000 ${
                    isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                  } ${isEven ? '' : 'md:flex-row-reverse'}`}
                  style={{ transitionDelay: `${index * 200}ms` }}
                  data-testid={`timeline-item-${achievement.id}`}
                >
                  <div className="absolute left-4 md:left-1/2 transform md:-translate-x-1/2 w-8 h-8 bg-slate-gray dark:bg-medium-gray rounded-full border-4 border-white dark:border-deep-black flex items-center justify-center">
                    <Trophy className="w-4 h-4 text-white" />
                  </div>
                  
                  <div className={`ml-16 md:ml-0 md:w-1/2 ${isEven ? 'md:pr-8' : 'md:pl-8'}`}>
                    <div className="bg-gray-50 dark:bg-charcoal rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow">
                      <div className="flex items-center gap-3 mb-3">
                        <div className={`w-12 h-12 bg-gradient-to-br ${achievement.gradient} rounded-lg flex items-center justify-center`}>
                          <IconComponent className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <h3 className="text-xl font-bold text-gray-900 dark:text-white" data-testid={`achievement-title-${achievement.id}`}>
                            {achievement.title}
                          </h3>
                          <p className="text-gray-500 dark:text-gray-400" data-testid={`achievement-org-${achievement.id}`}>
                            {achievement.organization} • {achievement.year}
                          </p>
                        </div>
                      </div>
                      <p className="text-gray-700 dark:text-gray-300" data-testid={`achievement-description-${achievement.id}`}>
                        {achievement.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
