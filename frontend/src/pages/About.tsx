const About = () => {
  return (
    <div className="w-full py-12 md:py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12 animate-fade-in">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            About Me
          </h1>
          <p className="text-xl text-gray-600">
            Passionate about understanding human intelligence and empowering individuals
          </p>
        </div>

        {/* Main Content */}
        <div className="space-y-8">
          {/* Introduction */}
          <section className="bg-white rounded-lg shadow-md p-8 animate-slide-up">
            <div className="prose prose-lg max-w-none">
              <p className="text-gray-700 leading-relaxed mb-4">
                Welcome. I'm deeply passionate about understanding the complexities of human intelligence 
                and how we can leverage these insights to unlock personal potential. My journey in MindTech 
                and psychology-driven assessment has been driven by a fundamental belief: every individual 
                possesses unique cognitive strengths waiting to be discovered and nurtured.
              </p>
              <p className="text-gray-700 leading-relaxed">
                Through years of experience in educational psychology and cognitive assessment, I've witnessed 
                how understanding one's natural learning patterns can transform academic performance, career 
                satisfaction, and personal growth. This isn't about labeling or limiting potential—it's about 
                providing a roadmap for authentic development.
              </p>
            </div>
          </section>

          {/* Philosophy & Approach */}
          <section className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-lg shadow-md p-8 animate-slide-up">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">My Philosophy</h2>
            <div className="space-y-6">
              <div className="bg-white p-6 rounded-lg">
                <h3 className="text-xl font-semibold text-primary mb-3 flex items-center">
                  <svg className="w-6 h-6 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                  </svg>
                  Student-First Approach
                </h3>
                <p className="text-gray-700">
                  Every assessment and consultation centers on the individual's needs, goals, and context. 
                  I believe in meeting people where they are, whether they're students navigating academic 
                  choices, professionals considering career transitions, or parents seeking to understand 
                  their child's learning style.
                </p>
              </div>

              <div className="bg-white p-6 rounded-lg">
                <h3 className="text-xl font-semibold text-primary mb-3 flex items-center">
                  <svg className="w-6 h-6 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
                  Analytical + Empathetic Mindset
                </h3>
                <p className="text-gray-700">
                  I combine rigorous analytical thinking with genuine empathy. Understanding cognitive patterns 
                  requires precision, but applying those insights requires emotional intelligence and the ability 
                  to see the whole person—not just data points. This dual approach ensures assessments are both 
                  scientifically sound and personally meaningful.
                </p>
              </div>

              <div className="bg-white p-6 rounded-lg">
                <h3 className="text-xl font-semibold text-primary mb-3 flex items-center">
                  <svg className="w-6 h-6 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                  Ethical Practice
                </h3>
                <p className="text-gray-700">
                  Ethical practice is non-negotiable. I'm committed to transparency about what DMIT assessments 
                  can and cannot tell us. I never make medical claims, promise unrealistic outcomes, or use fear-based 
                  marketing. My goal is to empower through knowledge, not to create dependency or false certainty.
                </p>
              </div>
            </div>
          </section>

          {/* Experience & Expertise */}
          <section className="bg-white rounded-lg shadow-md p-8 animate-slide-up">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Experience & Expertise</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="border-l-4 border-secondary pl-4">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">MindTech & Psychology</h3>
                <p className="text-gray-700 text-sm">
                  Extensive experience in cognitive assessment, learning style analysis, and educational psychology. 
                  Trained in multiple intelligence theory and its practical applications.
                </p>
              </div>
              <div className="border-l-4 border-accent pl-4">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Assessment Methodology</h3>
                <p className="text-gray-700 text-sm">
                  Proficient in dermatoglyphics analysis, pattern recognition, and interpreting cognitive profiles 
                  with scientific rigor and practical relevance.
                </p>
              </div>
              <div className="border-l-4 border-primary pl-4">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Personalized Guidance</h3>
                <p className="text-gray-700 text-sm">
                  Skilled in translating assessment results into actionable insights for career planning, 
                  educational choices, and personal development strategies.
                </p>
              </div>
              <div className="border-l-4 border-secondary pl-4">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Consultation Practice</h3>
                <p className="text-gray-700 text-sm">
                  Years of one-on-one consultation experience with students, parents, and professionals, 
                  helping them navigate important life decisions with clarity and confidence.
                </p>
              </div>
            </div>
          </section>

          {/* Personal Note */}
          <section className="bg-gradient-to-r from-primary to-secondary text-white rounded-lg shadow-md p-8 animate-slide-up">
            <h2 className="text-2xl font-bold mb-4">Why I Do This Work</h2>
            <p className="leading-relaxed text-blue-100">
              I've seen too many individuals struggle because they're trying to fit into molds that don't align 
              with their natural strengths. I've also seen the transformation that happens when someone finally 
              understands their unique cognitive profile and learns to work with their natural inclinations rather 
              than against them. This work is about empowerment, clarity, and authentic growth. It's about helping 
              people discover not just what they're good at, but who they are at their core—and then supporting 
              them in building a life that honors that truth.
            </p>
          </section>

          {/* CTA */}
          <section className="text-center animate-fade-in">
            <p className="text-lg text-gray-700 mb-6">
              Ready to explore your cognitive profile and unlock your potential?
            </p>
            <a
              href="/contact"
              className="inline-block bg-accent hover:bg-accent-dark text-white px-8 py-4 rounded-lg text-lg font-semibold transition-all transform hover:scale-105 shadow-lg"
            >
              Schedule a Consultation
            </a>
          </section>
        </div>
      </div>
    </div>
  );
};

export default About;

