import { useIntersectionObserver } from '@/hooks/use-intersection-observer';
import { Badge } from '@/components/ui/badge';
import { Calendar, MapPin } from 'lucide-react';

interface Experience {
  id: string;
  title: string;
  company: string;
  duration: string;
  location: string;
  description: string;
  technologies: string[];
  companyInitials: string;
  gradient: string;
}

const experiences: Experience[] = [
  {
    id: '1',
    title: 'AI Intern',
    company: 'Tech Saksham Program (Edunet Foundation)',
    duration: 'Dec 2024 – Feb 2025',
    location: 'Remote',
    description: 'Gained hands-on experience in AI, machine learning, and computer vision. Built an AI-based image classification model achieving ~85% accuracy and explored real-time data processing workflows.',
    technologies: ['Python', 'Machine Learning', 'Computer Vision', 'AI'],
    companyInitials: 'TS',
    gradient: 'from-blue-500 to-purple-600',
  },
  {
    id: '2',
    title: 'Team Coordinator',
    company: 'Smart India Hackathon 2024 & College Events',
    duration: '2024',
    location: 'College Campus',
    description: 'Led coordination and management for multiple technical and cultural events, ensuring smooth execution and active participation. Organized hackathons and managed team communications.',
    technologies: ['Leadership', 'Event Management', 'Team Coordination'],
    companyInitials: 'SIH',
    gradient: 'from-green-500 to-teal-600',
  },
  {
    id: '3',
    title: 'Computer Science Student',
    company: 'University',
    duration: '2022 - Present',
    location: 'India',
    description: 'Pursuing Computer Science degree with focus on software development, data structures, algorithms, and database management. Completed projects in web development and AI/ML.',
    technologies: ['Java', 'HTML', 'CSS', 'JavaScript', 'MySQL', 'Python'],
    companyInitials: 'CS',
    gradient: 'from-purple-500 to-pink-600',
  },
];

export function ExperienceSection() {
  const { ref, isVisible } = useIntersectionObserver({ threshold: 0.2 });

  return (
    <section
      id="experience"
      ref={ref}
      className="py-20 bg-gray-50 dark:bg-charcoal"
      data-testid="experience-section"
    >
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900 dark:text-white" data-testid="experience-title">
            Work Experience
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto" data-testid="experience-subtitle">
            My professional journey building impactful solutions
          </p>
        </div>

        <div className="space-y-8">
          {experiences.map((experience, index) => (
            <div
              key={experience.id}
              className={`experience-card bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ 
                transitionDelay: `${index * 200}ms` 
              }}
              data-testid={`experience-card-${experience.id}`}
            >
              <div className="flex flex-col lg:flex-row lg:items-center gap-6">
                <div className="flex-shrink-0">
                  <div className={`w-16 h-16 bg-gradient-to-br ${experience.gradient} rounded-xl flex items-center justify-center text-white font-bold text-xl`}>
                    {experience.companyInitials}
                  </div>
                </div>
                
                <div className="flex-grow">
                  <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-4">
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-1" data-testid={`experience-title-${experience.id}`}>
                        {experience.title}
                      </h3>
                      <p className="text-lg text-blue-600 dark:text-blue-400 mb-2" data-testid={`experience-company-${experience.id}`}>
                        {experience.company}
                      </p>
                    </div>
                    <div className="text-gray-500 dark:text-gray-400 flex items-center gap-4">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4" />
                        <span data-testid={`experience-duration-${experience.id}`}>
                          {experience.duration}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4" />
                        <span data-testid={`experience-location-${experience.id}`}>
                          {experience.location}
                        </span>
                      </div>
                    </div>
                  </div>
                  
                  <p className="text-gray-700 dark:text-gray-300 mb-4 leading-relaxed" data-testid={`experience-description-${experience.id}`}>
                    {experience.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-2">
                    {experience.technologies.map((tech) => (
                      <Badge
                        key={tech}
                        variant="secondary"
                        className="bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200"
                        data-testid={`experience-tech-${tech.toLowerCase()}`}
                      >
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
