import { useState } from 'react';
import { useIntersectionObserver } from '@/hooks/use-intersection-observer';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ExternalLink, Github } from 'lucide-react';

type ProjectCategory = 'all' | 'web' | 'mobile' | 'fullstack';

interface Project {
  id: string;
  title: string;
  description: string;
  image?: string;
  categories: ProjectCategory[];
  tags: string[];
  demoUrl: string;
  githubUrl: string;
  featured?: boolean;
  gradient?: string;
  icon?: string;
}

const projects: Project[] = [
  {
    id: '1',
    title: 'Canteen Management System',
    description: 'A comprehensive canteen management system to reduce queue crowding using HTML, CSS, JDBC, Servlets, and MySQL. Features include order management, payment processing, and real-time queue tracking. Won University Award for Best Project.',
    image: 'https://images.unsplash.com/photo-1567521464027-f127ff144326?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=600',
    categories: ['web', 'fullstack'],
    tags: ['HTML', 'CSS', 'JDBC', 'MySQL', 'Servlets'],
    demoUrl: 'https://github.com/Orish007',
    githubUrl: 'https://github.com/Orish007',
    featured: true,
  },
  {
    id: '2',
    title: 'AI Image Classification Model',
    description: 'Built an AI-based image classification model achieving ~85% accuracy during AI internship at Tech Saksham Program. Explored real-time data processing workflows and computer vision techniques.',
    categories: ['fullstack'],
    tags: ['Python', 'AI/ML', 'Computer Vision'],
    demoUrl: 'https://github.com/Orish007',
    githubUrl: 'https://github.com/Orish007',
    gradient: 'from-purple-500 to-blue-600',
    icon: 'brain',
  },
  {
    id: '3',
    title: 'Personal Portfolio Website',
    description: 'A modern, responsive portfolio website showcasing skills, achievements, and projects using HTML, CSS, and JavaScript with smooth animations and dark/light mode.',
    categories: ['web'],
    tags: ['HTML', 'CSS', 'JavaScript'],
    demoUrl: 'https://github.com/Orish007',
    githubUrl: 'https://github.com/Orish007',
    gradient: 'from-green-500 to-teal-600',
    icon: 'code',
  },
  {
    id: '4',
    title: 'LeetCode Problem Solving',
    description: 'Solved 100+ coding problems on LeetCode in Data Structures, SQL, and Python, demonstrating strong problem-solving skills and algorithmic thinking.',
    categories: ['fullstack'],
    tags: ['Java', 'Python', 'DSA', 'SQL'],
    demoUrl: 'https://leetcode.com/u/OrishKhan007/',
    githubUrl: 'https://github.com/Orish007',
    gradient: 'from-orange-500 to-red-600',
    icon: 'code-branch',
  },
];

const filterOptions = [
  { value: 'all', label: 'All Projects' },
  { value: 'web', label: 'Web Apps' },
  { value: 'mobile', label: 'Mobile' },
  { value: 'fullstack', label: 'Full Stack' },
];

export function ProjectsSection() {
  const { ref, isVisible } = useIntersectionObserver({ threshold: 0.2 });
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>('all');

  const filteredProjects = projects.filter(project => 
    activeFilter === 'all' || project.categories.includes(activeFilter)
  );

  return (
    <section
      id="projects"
      ref={ref}
      className="py-20 bg-white dark:bg-deep-black"
      data-testid="projects-section"
    >
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900 dark:text-white" data-testid="projects-title">
            Featured Projects
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto" data-testid="projects-subtitle">
            A showcase of my recent work, from web applications to mobile solutions
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {filterOptions.map((option) => (
            <Button
              key={option.value}
              variant={activeFilter === option.value ? "default" : "outline"}
              onClick={() => setActiveFilter(option.value as ProjectCategory)}
              className={`px-6 py-2 rounded-full border-2 transition-all ${
                activeFilter === option.value
                  ? 'bg-slate-gray text-white border-slate-gray'
                  : 'border-slate-gray text-slate-gray hover:bg-slate-gray hover:text-white'
              }`}
              data-testid={`filter-${option.value}`}
            >
              {option.label}
            </Button>
          ))}
        </div>

        {/* Projects Grid */}
        <div
          className={`grid md:grid-cols-2 lg:grid-cols-3 gap-8 transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          {filteredProjects.map((project, index) => (
            <div
              key={project.id}
              className={`project-card ${
                project.featured ? 'col-span-full lg:col-span-2' : ''
              } bg-gray-50 dark:bg-charcoal rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2`}
              style={{ 
                transitionDelay: `${index * 100}ms`,
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? 'translateY(0)' : 'translateY(20px)'
              }}
              data-testid={`project-card-${project.id}`}
            >
              {project.image ? (
                <img
                  src={project.image}
                  alt={`${project.title} screenshot`}
                  className={`w-full object-cover ${
                    project.featured ? 'h-64 lg:h-80' : 'h-48'
                  }`}
                />
              ) : (
                <div className={`h-48 bg-gradient-to-br ${project.gradient} flex items-center justify-center`}>
                  <i className={`fas fa-${project.icon} text-6xl text-white`}></i>
                </div>
              )}
              
              <div className="p-6">
                <div className="flex items-center gap-2 mb-3">
                  {project.featured && (
                    <Badge variant="secondary" className="bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200">
                      Featured
                    </Badge>
                  )}
                  {project.categories.map((category) => (
                    <Badge 
                      key={category}
                      variant="outline"
                      className="capitalize"
                    >
                      {category === 'fullstack' ? 'Full Stack' : category}
                    </Badge>
                  ))}
                </div>
                
                <h3 className="text-xl md:text-2xl font-bold mb-3 text-gray-900 dark:text-white" data-testid={`project-title-${project.id}`}>
                  {project.title}
                </h3>
                
                <p className="text-gray-700 dark:text-gray-300 mb-4 leading-relaxed" data-testid={`project-description-${project.id}`}>
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 text-sm px-3 py-1 rounded"
                      data-testid={`project-tag-${tag.toLowerCase()}`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                
                <div className="flex gap-4">
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-slate-gray dark:text-medium-gray hover:text-black dark:hover:text-white transition-colors"
                    data-testid={`project-demo-${project.id}`}
                  >
                    <ExternalLink className="w-4 h-4" />
                    Live Demo
                  </a>
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-slate-gray dark:text-medium-gray hover:text-black dark:hover:text-white transition-colors"
                    data-testid={`project-github-${project.id}`}
                  >
                    <Github className="w-4 h-4" />
                    Source Code
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
