import React from "react";
import { Link } from "react-router-dom";

// Social Media Icons
const FacebookIcon = ({ className }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
  </svg>
);

const TwitterIcon = ({ className }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
  </svg>
);

const LinkedInIcon = ({ className }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
  </svg>
);

const GithubIcon = ({ className }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-4.416 0-1.089-.01-1.955-.01-2.223 0-.75.262-1.238.676-1.488-.068-.166-.293-.836.064-1.745 0 0 .551-.176 1.805.673.524-.146 1.086-.219 1.643-.221.557.002 1.119.075 1.643.221 1.254-.85 1.805-.673 1.805-.673.357.909.132 1.579.064 1.745.414.25.676.738.676 1.488 0 .268-.01 1.134-.01 2.223 0 1 .010 2.49-.010 2.49-1.696 0-4.033-1.145-4.033-4.416-.068-1.149-.271-1.99-.6-2.478.396-.1.862-.435.862-2.197 0-.596-.214-1.083-.643-1.456.064-.158.279-.786-.062-1.638 0 0-.525-.167-1.722.643-.5-.139-1.036-.209-1.568-.211-.532.002-1.068.072-1.568.211-1.197-.81-1.722-.643-1.722-.643-.341.852-.126 1.48-.062 1.638-.429.373-.643.86-.643 1.456 0 1.762.466 2.097.862 2.197-.329.488-.532 1.329-.6 2.478 0 3.271 2.337 4.416 4.033 4.416.02 0 .02-1.49.01-2.49v-2.223c0-.75.262-1.238.676-1.488-.068-.166-.293-.836.064-1.745 0 0 .551-.176 1.805.673.524-.146 1.086-.219 1.643-.221.557.002 1.119.075 1.643.221 1.254-.85 1.805-.673 1.805-.673.357.909.132 1.579.064 1.745.414.25.676.738.676 1.488v2.223c0 .316.192.688.799.577C20.565 21.795 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
  </svg>
);

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    product: [
      { name: "Features", path: "/features" },
      { name: "Pricing", path: "/pricing" },
      { name: "Templates", path: "/templates" },
      { name: "Integrations", path: "/integrations" },
    ],
    company: [
      { name: "About Us", path: "/about" },
      { name: "Careers", path: "/careers" },
      { name: "Blog", path: "/blog" },
      { name: "Contact", path: "/contact" },
    ],
    resources: [
      { name: "Documentation", path: "/docs" },
      { name: "Help Center", path: "/help" },
      { name: "API Reference", path: "/api" },
      { name: "Community", path: "/community" },
    ],
    legal: [
      { name: "Privacy Policy", path: "/privacy" },
      { name: "Terms of Service", path: "/terms" },
      { name: "Cookie Policy", path: "/cookies" },
      { name: "GDPR", path: "/gdpr" },
    ],
  };

  return (
    <footer className="w-full bg-gradient-to-r from-gray-900 via-black to-gray-900 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-6 py-12">
        
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8 mb-8">
          
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <Link to="/" className="text-white text-2xl font-bold tracking-wide inline-block mb-4">
              InvoicePro<span className="text-indigo-400"> SaaS</span>
            </Link>
            <p className="text-gray-400 text-sm mb-6 leading-relaxed">
              Streamline your invoicing process with our powerful SaaS platform. Manage invoices, track payments, and grow your business effortlessly.
            </p>
            
            {/* Social Media Links */}
            <div className="flex space-x-4">
              <a 
                href="#" 
                className="text-gray-400 hover:text-indigo-400 transition-all duration-300 p-2 hover:bg-gray-800 rounded-lg"
                aria-label="Facebook"
              >
                <FacebookIcon className="h-5 w-5" />
              </a>
              <a 
                href="#" 
                className="text-gray-400 hover:text-indigo-400 transition-all duration-300 p-2 hover:bg-gray-800 rounded-lg"
                aria-label="Twitter"
              >
                <TwitterIcon className="h-5 w-5" />
              </a>
              <a 
                href="#" 
                className="text-gray-400 hover:text-indigo-400 transition-all duration-300 p-2 hover:bg-gray-800 rounded-lg"
                aria-label="LinkedIn"
              >
                <LinkedInIcon className="h-5 w-5" />
              </a>
              <a 
                href="#" 
                className="text-gray-400 hover:text-indigo-400 transition-all duration-300 p-2 hover:bg-gray-800 rounded-lg"
                aria-label="GitHub"
              >
                <GithubIcon className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Product Links */}
          <div>
            <h3 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">
              Product
            </h3>
            <ul className="space-y-3">
              {footerLinks.product.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="text-gray-400 hover:text-indigo-400 transition-colors duration-300 text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h3 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">
              Company
            </h3>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="text-gray-400 hover:text-indigo-400 transition-colors duration-300 text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources Links */}
          <div>
            <h3 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">
              Resources
            </h3>
            <ul className="space-y-3">
              {footerLinks.resources.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="text-gray-400 hover:text-indigo-400 transition-colors duration-300 text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal Links */}
          <div>
            <h3 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">
              Legal
            </h3>
            <ul className="space-y-3">
              {footerLinks.legal.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="text-gray-400 hover:text-indigo-400 transition-colors duration-300 text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Newsletter Section */}
        <div className="border-t border-gray-800 pt-8 mb-8">
          <div className="max-w-md">
            <h3 className="text-white font-semibold mb-2">
              Subscribe to our newsletter
            </h3>
            <p className="text-gray-400 text-sm mb-4">
              Get the latest updates, tips, and exclusive offers delivered to your inbox.
            </p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-2 rounded-lg bg-gray-900/50 text-white placeholder-gray-500 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-300"
              />
              <button className="px-6 py-2 rounded-lg bg-indigo-600 text-white font-semibold hover:bg-indigo-700 transition-all duration-300 shadow-lg hover:shadow-indigo-500/50">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-400 text-sm">
            © {currentYear} InvoicePro SaaS. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-sm">
            <Link to="/sitemap" className="text-gray-400 hover:text-indigo-400 transition-colors duration-300">
              Sitemap
            </Link>
            <Link to="/status" className="text-gray-400 hover:text-indigo-400 transition-colors duration-300">
              Status
            </Link>
            <div className="flex items-center gap-2">
              <span className="text-gray-400">Made with</span>
              <span className="text-red-500 animate-pulse">❤️</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;