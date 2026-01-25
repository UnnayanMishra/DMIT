const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-white text-lg font-semibold mb-4">The Brain Tech Pvt. Ltd.</h3>
            <p className="text-sm">
              Empowering individuals to discover their inborn intelligence and unlock their learning potential through scientific assessment and personalized guidance.
            </p>
          </div>
          
          <div>
            <h3 className="text-white text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="/what-is-dmit" className="hover:text-accent transition-colors">
                  What is DMIT
                </a>
              </li>
              <li>
                <a href="/services" className="hover:text-accent transition-colors">
                  Our Services
                </a>
              </li>
              <li>
                <a href="/about" className="hover:text-accent transition-colors">
                  About
                </a>
              </li>
              <li>
                <a href="/contact" className="hover:text-accent transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-white text-lg font-semibold mb-4">Important Notice</h3>
            <div className="text-sm bg-gray-800 p-4 rounded-lg border-l-4 border-accent">
              <p className="font-medium text-white mb-2">Ethical Disclaimer</p>
              <p>
                DMIT assessments are educational tools designed to provide insights into learning styles and intelligence patterns. 
                They are not medical diagnoses and should not be used as a substitute for professional medical, psychological, or educational advice.
              </p>
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm">
          <p>&copy; {new Date().getFullYear()} The Brain Tech Pvt. Ltd. Consulting. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

