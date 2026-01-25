import { Link } from 'react-router-dom';
import ceoPhoto from '../assets/ceo-photo.png';

const Home = () => {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary via-primary-dark to-secondary text-white py-20 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center animate-fade-in">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              Discover Inborn Intelligence &<br />
              Learning Potential
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-blue-100 max-w-3xl mx-auto">
              Unlock your unique cognitive strengths through scientific DMIT assessment and personalized MindTech consulting
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link
                to="/contact"
                className="bg-accent hover:bg-accent-dark text-white px-8 py-4 rounded-lg text-lg font-semibold transition-all transform hover:scale-105 shadow-lg animate-slide-up"
              >
                Book Consultation
              </Link>
              <Link
                to="/what-is-dmit"
                className="bg-white text-primary hover:bg-gray-100 px-8 py-4 rounded-lg text-lg font-semibold transition-all transform hover:scale-105 shadow-lg animate-slide-up"
              >
                Know Your Strengths
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Highlights Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-900">
            Why DMIT Assessment?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6 rounded-lg bg-gradient-to-br from-blue-50 to-purple-50 hover:shadow-lg transition-shadow animate-fade-in">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-3 text-gray-900">Scientific Foundation</h3>
              <p className="text-gray-600">
                Based on dermatoglyphics research and multiple intelligence theory, providing evidence-based insights into your cognitive patterns.
              </p>
            </div>

            <div className="text-center p-6 rounded-lg bg-gradient-to-br from-purple-50 to-green-50 hover:shadow-lg transition-shadow animate-fade-in">
              <div className="w-16 h-16 bg-secondary rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-3 text-gray-900">Learning Styles</h3>
              <p className="text-gray-600">
                Understand your natural learning preferences and optimize your study methods for better academic and professional performance.
              </p>
            </div>

            <div className="text-center p-6 rounded-lg bg-gradient-to-br from-green-50 to-blue-50 hover:shadow-lg transition-shadow animate-fade-in">
              <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-3 text-gray-900">Personalized Guidance</h3>
              <p className="text-gray-600">
                Receive tailored recommendations for career paths, educational choices, and personal development strategies.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CEO Section */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-900">
            Meet Our Founder & CEO
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
            {/* CEO Image */}
            <div className="flex justify-center md:justify-end animate-fade-in">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-primary to-secondary rounded-lg transform rotate-3 opacity-20"></div>
                <img
                  src={ceoPhoto}
                  alt="CEO - Founder of The Brain Tech Pvt. Ltd. Consulting"
                  className="relative rounded-lg shadow-2xl max-w-sm w-full object-cover"
                />
              </div>
            </div>

            {/* CEO Information */}
            <div className="animate-slide-up">
              <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                Mr. Rishi Kumar Mishra
              </h3>
              <p className="text-lg text-primary font-semibold mb-4">
                Founder & Chief Executive Officer
              </p>
              <div className="space-y-4 text-gray-700 leading-relaxed">
                <p>
                  With over 23 years of experience in cognitive assessment and educational psychology,
                  Mr. Rishi Kumar Mishra has dedicated their career to helping individuals discover and maximize
                  their unique potential through scientific DMIT analysis.
                </p>
                <p>
                  A passionate advocate for personalized learning and development, Mr. Rishi Kumar Mishra founded
                  The Brain Tech Pvt. Ltd. Consulting to provide evidence-based guidance that empowers students,
                  professionals, and organizations to make informed decisions about education and career paths.
                </p>
                <p>
                  Under their leadership, our organization has helped thousands of individuals unlock their
                  cognitive strengths and achieve their personal and professional goals.
                </p>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <span className="inline-block bg-primary text-white px-4 py-2 rounded-full text-sm font-semibold">
                  Cognitive Assessment Expert
                </span>
                <span className="inline-block bg-secondary text-white px-4 py-2 rounded-full text-sm font-semibold">
                  Educational Psychologist
                </span>
                <span className="inline-block bg-accent text-white px-4 py-2 rounded-full text-sm font-semibold">
                  Career Counselor
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Ethical Disclaimer Section */}
      <section className="py-12 bg-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white p-6 md:p-8 rounded-lg shadow-md border-l-4 border-accent">
            <h3 className="text-xl font-semibold mb-3 text-gray-900">Important Ethical Disclaimer</h3>
            <p className="text-gray-700 leading-relaxed">
              DMIT assessments are educational and analytical tools designed to provide insights into learning styles, 
              intelligence patterns, and cognitive preferences. They are <strong>not medical diagnoses</strong> and should 
              not be used as a substitute for professional medical, psychological, or educational advice. Our services 
              focus on personal development and educational guidance, not clinical treatment or medical intervention.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-primary to-secondary text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Discover Your Potential?
          </h2>
          <p className="text-xl mb-8 text-blue-100">
            Take the first step towards understanding your unique intelligence profile
          </p>
          <Link
            to="/contact"
            className="inline-block bg-accent hover:bg-accent-dark text-white px-8 py-4 rounded-lg text-lg font-semibold transition-all transform hover:scale-105 shadow-lg"
          >
            Get Started Today
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;

