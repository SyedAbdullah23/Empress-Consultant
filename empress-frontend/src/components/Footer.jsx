/**
 * Footer component with company information and links
 */
function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-primary text-white py-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="text-xl font-bold mb-4 text-accent">Empress Consultant</h3>
            <p className="text-gray-300">
              Professional consulting services to help your business thrive.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <a href="/" className="text-gray-300 hover:text-accent transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="/about" className="text-gray-300 hover:text-accent transition-colors">
                  About
                </a>
              </li>
              <li>
                <a href="/services" className="text-gray-300 hover:text-accent transition-colors">
                  Services
                </a>
              </li>
              <li>
                <a href="/contact" className="text-gray-300 hover:text-accent transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact</h4>
            <ul className="space-y-2 text-gray-300">
              <li>
                <a href="mailto:info@empressconsultant.com" className="hover:text-accent transition-colors">
                  info@empressconsultant.com
                </a>
              </li>
              <li>
                <a href="mailto:billing@empressconsultant.com" className="hover:text-accent transition-colors">
                  billing@empressconsultant.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-700 mt-8 pt-6 text-center text-gray-400">
          <p>&copy; {currentYear} Empress Consultant. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer

