import { useIntersectionObserver } from '@/hooks/use-intersection-observer';
import { Button } from '@/components/ui/button';

const FloatingParticles = () => {
  const particles = [
    { size: 'w-2 h-2', position: 'top-1/4 left-1/4', delay: '0s' },
    { size: 'w-3 h-3', position: 'top-1/3 right-1/4', delay: '-2s' },
    { size: 'w-1 h-1', position: 'top-3/4 left-1/3', delay: '-4s' },
    { size: 'w-2 h-2', position: 'top-1/2 right-1/3', delay: '-1s' },
    { size: 'w-1 h-1', position: 'top-1/5 right-1/5', delay: '-3s' },
  ];

  return (
    <div className="absolute inset-0">
      {particles.map((particle, index) => (
        <div
          key={index}
          className={`particle ${particle.size} ${particle.position}`}
          style={{ animationDelay: particle.delay }}
        />
      ))}
    </div>
  );
};

export function HeroSection() {
  const { ref, isVisible } = useIntersectionObserver({ threshold: 0.3 });

  const handleContactClick = () => {
    const element = document.querySelector('#contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleProjectsClick = () => {
    const element = document.querySelector('#projects');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      ref={ref}
      className="min-h-screen gradient-hero relative overflow-hidden flex items-center"
      data-testid="hero-section"
    >
      <FloatingParticles />

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div
            className={`text-center md:text-left transition-all duration-1000 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-4 leading-tight">
              <span className="text-white" data-testid="first-name">Orish</span>
              <br />
              <span className="text-gray-200" data-testid="last-name">Khan</span>
            </h1>
            <h2 
              className="text-xl md:text-2xl text-gray-200 mb-6 font-light"
              data-testid="title"
            >
              Computer Science Student | Aspiring Software Developer
            </h2>
            <p 
              className="text-lg text-gray-300 mb-8 max-w-2xl leading-relaxed"
              data-testid="tagline"
            >
              Passionate about building scalable software solutions, solving complex problems with Java & DSA, 
              and creating impactful web applications.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                onClick={handleContactClick}
                className="bg-white text-black px-8 py-3 font-semibold hover:bg-gray-200 transition-all duration-300 transform hover:scale-105"
                data-testid="button-contact"
              >
                Get In Touch
              </Button>
              <Button
                variant="outline"
                onClick={handleProjectsClick}
                className="border-2 border-white text-white px-8 py-3 font-semibold hover:bg-white hover:text-black transition-all duration-300"
                data-testid="button-projects"
              >
                View My Projects
              </Button>
            </div>
          </div>

          <div
            className={`flex justify-center md:justify-end transition-all duration-1000 delay-300 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <img
              src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=800"
              alt="Orish Khan professional portrait"
              className="w-80 h-80 md:w-96 md:h-96 rounded-full object-cover shadow-2xl border-4 border-white/20"
              data-testid="img-portrait"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
