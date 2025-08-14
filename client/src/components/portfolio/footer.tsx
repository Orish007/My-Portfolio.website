import { SiLinkedin, SiGithub, SiInstagram, SiX } from 'react-icons/si';

const socialLinks = [
  { href: 'https://linkedin.com/in/alexthompson', icon: SiLinkedin, label: 'LinkedIn' },
  { href: 'https://github.com/alexthompson', icon: SiGithub, label: 'GitHub' },
  { href: 'https://instagram.com/alexthompson', icon: SiInstagram, label: 'Instagram' },
  { href: 'https://twitter.com/alexthompson', icon: SiX, label: 'X (Twitter)' },
];

export function Footer() {
  return (
    <footer className="bg-deep-black text-white py-12" data-testid="footer">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between">
          <div className="text-center md:text-left mb-6 md:mb-0">
            <h3 className="text-2xl font-bold mb-2" data-testid="footer-name">
              Alex Thompson
            </h3>
            <p className="text-gray-400" data-testid="footer-tagline">
              Building the future, one line of code at a time.
            </p>
          </div>

          <div className="flex items-center space-x-6">
            <div className="flex space-x-4">
              {socialLinks.map((link) => {
                const IconComponent = link.icon;
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-400 hover:text-white transition-colors"
                    aria-label={link.label}
                    data-testid={`footer-social-${link.label.toLowerCase()}`}
                  >
                    <IconComponent className="w-6 h-6" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className="text-gray-400" data-testid="footer-copyright">
            © 2024 Alex Thompson. All rights reserved. Made with ❤️ and lots of coffee.
          </p>
        </div>
      </div>
    </footer>
  );
}
