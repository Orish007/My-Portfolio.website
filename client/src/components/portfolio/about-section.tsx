import { useIntersectionObserver } from '@/hooks/use-intersection-observer';
import { useEffect, useState } from 'react';
import { SiJavascript, SiReact, SiNodedotjs, SiAmazon } from 'react-icons/si';

const skillsData = [
  { name: 'Java & DSA', percentage: 90 },
  { name: 'Web Development', percentage: 85 },
  { name: 'Database Management', percentage: 80 },
];

const techStackData = [
  { icon: SiJavascript, name: 'JavaScript', tech: 'HTML, CSS, ES6+', color: 'text-yellow-500' },
  { icon: SiReact, name: 'Java', tech: 'JDBC, Servlets', color: 'text-orange-600' },
  { icon: SiNodedotjs, name: 'Database', tech: 'MySQL, SQL', color: 'text-blue-600' },
  { icon: SiAmazon, name: 'AI/ML', tech: 'Python, Computer Vision', color: 'text-purple-500' },
];

export function AboutSection() {
  const { ref, isVisible } = useIntersectionObserver({ threshold: 0.3 });
  const [animatedSkills, setAnimatedSkills] = useState(false);

  useEffect(() => {
    if (isVisible && !animatedSkills) {
      setAnimatedSkills(true);
    }
  }, [isVisible, animatedSkills]);

  return (
    <section
      id="about"
      ref={ref}
      className="py-20 bg-gray-50 dark:bg-charcoal relative overflow-hidden"
      data-testid="about-section"
    >
      {/* Background Accent */}
      <div className="absolute inset-0 opacity-5 dark:opacity-10">
        <img
          src="https://pixabay.com/get/g063892556262a6b4ab377e58ad991e1ced549ecbd131c891e94300d68aab0b905b6343dd684bf5bb9c20f383d99744c54369ee4a94ac19e366ffa48f6f1a02ee_1280.jpg"
          alt="Modern workspace setup background"
          className="w-full h-full object-cover"
        />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div
            className={`space-y-6 transition-all duration-1000 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'
            }`}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-8 text-gray-900 dark:text-white" data-testid="about-title">
              About Me
            </h2>
            <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed" data-testid="about-description-1">
              Computer Science student and aspiring software developer passionate about building scalable web applications, 
              solving complex problems with Java and Data Structures, and working with databases. Currently exploring 
              full-stack development using HTML, CSS, JavaScript, JDBC, and MySQL.
            </p>
            <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed" data-testid="about-description-2">
              Gaining exposure to AI concepts through academic projects and internships. Active community participant, 
              organizing and coordinating technical events, hackathons, and cultural programs while building practical 
              software solutions.
            </p>

            {/* Skills Progress Bars */}
            <div className="space-y-4 mt-8">
              {skillsData.map((skill, index) => (
                <div key={skill.name} className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300" data-testid={`skill-${skill.name.toLowerCase().replace(' ', '-')}`}>
                      {skill.name}
                    </span>
                    <span className="text-sm text-gray-500 dark:text-gray-400">
                      {skill.percentage}%
                    </span>
                  </div>
                  <div className="w-full bg-gray-300 dark:bg-gray-700 rounded-full h-2">
                    <div
                      className="bg-slate-gray dark:bg-medium-gray h-2 rounded-full transition-all duration-1000 ease-out"
                      style={{
                        width: animatedSkills ? `${skill.percentage}%` : '0%',
                        transitionDelay: `${index * 200}ms`,
                      }}
                      data-testid={`progress-${skill.name.toLowerCase().replace(' ', '-')}`}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div
            className={`transition-all duration-1000 delay-300 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'
            }`}
          >
            <div className="grid grid-cols-2 gap-6">
              {techStackData.map((tech, index) => {
                const IconComponent = tech.icon;
                return (
                  <div
                    key={tech.name}
                    className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow transform hover:scale-105 duration-200"
                    data-testid={`tech-card-${tech.name.toLowerCase()}`}
                  >
                    <IconComponent className={`text-3xl ${tech.color} mb-3`} />
                    <h3 className="font-semibold mb-2 text-gray-900 dark:text-white">
                      {tech.name}
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {tech.tech}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
