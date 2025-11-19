import Logo from "../assets/logo.png";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const links = [
    { name: "Privacy Policy", href: "#" },
    { name: "Terms of Service", href: "#" },
    { name: "Contact", href: "#" },
  ];

  return (
    <footer className="bg-navy py-12 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center space-y-6 md:space-y-0">
          {/* Logo and Copyright */}
          <div className="flex flex-col items-center md:items-start space-y-3">
            <img 
              src={Logo} 
              alt="PayBack Buddy" 
              className="h-10 w-auto object-contain"
            />
            <p className="text-white/60 text-sm">
              © {currentYear} PayBack Buddy. All rights reserved.
            </p>
          </div>

          {/* Links */}
          <div className="flex flex-wrap justify-center gap-8">
            {links.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-white/70 hover:text-primary font-medium transition-colors duration-200 text-sm"
              >
                {link.name}
              </a>
            ))}
          </div>
        </div>

        {/* Bottom Note */}
        <div className="mt-8 pt-8 border-t border-white/10 text-center">
          <p className="text-white/50 text-sm">
            Made with ❤️ for people who lend money to friends and family
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
