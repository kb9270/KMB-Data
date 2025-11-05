import HeroLogo from "./HeroLogo";

export default function Header() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="flex flex-row items-center px-6 md:px-12 py-8 justify-between">
      <HeroLogo />
      <nav>
        <ul className="flex space-x-4 md:space-x-8 text-base md:text-lg font-semibold text-blue-900">
          <li>
            <button 
              onClick={() => scrollToSection('missions')}
              className="hover:text-blue-600 transition-colors"
              data-testid="link-mission"
            >
              Notre Mission
            </button>
          </li>
          <li>
            <button 
              onClick={() => scrollToSection('services')}
              className="hover:text-blue-600 transition-colors"
              data-testid="link-services"
            >
              Services
            </button>
          </li>
          <li>
            <button 
              onClick={() => scrollToSection('contact')}
              className="hover:text-blue-600 transition-colors"
              data-testid="link-contact"
            >
              Contact
            </button>
          </li>
        </ul>
      </nav>
    </header>
  );
}
