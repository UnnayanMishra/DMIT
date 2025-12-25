const WhatIsDMIT = () => {
  return (
    <div className="w-full py-12 md:py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12 animate-fade-in">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            What is DMIT?
          </h1>
          <p className="text-xl text-gray-600">
            Understanding Dermatoglyphics Multiple Intelligence Test
          </p>
        </div>

        {/* Dermatoglyphics Section */}
        <section className="mb-12 animate-slide-up">
          <div className="bg-white rounded-lg shadow-md p-8 mb-8">
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center mr-4">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h2 className="text-3xl font-bold text-gray-900">Dermatoglyphics</h2>
            </div>
            <div className="prose prose-lg max-w-none text-gray-700">
              <p className="mb-4">
                Dermatoglyphics is the scientific study of fingerprint patterns. Research in this field has shown 
                correlations between fingerprint patterns and brain development, as both are formed during the same 
                embryonic period (13-19 weeks of gestation) from the same ectodermal layer.
              </p>
              <p className="mb-4">
                The patterns on your fingertips—arches, loops, and whorls—are unique to you and remain unchanged 
                throughout your life. These patterns are believed to reflect the distribution of neurons in different 
                regions of the brain, providing insights into your natural cognitive strengths and learning preferences.
              </p>
              <p>
                It's important to note that dermatoglyphics analysis is an <strong>assessment tool</strong>, not a 
                deterministic prediction. It offers a framework for understanding potential cognitive patterns, not 
                absolute outcomes.
              </p>
            </div>
          </div>
        </section>

        {/* Multiple Intelligence Section */}
        <section className="mb-12 animate-slide-up">
          <div className="bg-gradient-to-br from-purple-50 to-blue-50 rounded-lg shadow-md p-8">
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 bg-secondary rounded-full flex items-center justify-center mr-4">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </div>
              <h2 className="text-3xl font-bold text-gray-900">Multiple Intelligence Theory</h2>
            </div>
            <div className="prose prose-lg max-w-none text-gray-700">
              <p className="mb-4">
                Based on Howard Gardner's theory of Multiple Intelligences, DMIT recognizes that intelligence is not 
                a single, fixed entity. Instead, individuals possess different types of intelligences in varying degrees:
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
                <div className="bg-white p-4 rounded-lg">
                  <h3 className="font-semibold text-primary mb-2">Linguistic Intelligence</h3>
                  <p className="text-sm">Verbal communication, reading, writing</p>
                </div>
                <div className="bg-white p-4 rounded-lg">
                  <h3 className="font-semibold text-primary mb-2">Logical-Mathematical</h3>
                  <p className="text-sm">Problem-solving, analytical thinking</p>
                </div>
                <div className="bg-white p-4 rounded-lg">
                  <h3 className="font-semibold text-primary mb-2">Spatial Intelligence</h3>
                  <p className="text-sm">Visual thinking, spatial awareness</p>
                </div>
                <div className="bg-white p-4 rounded-lg">
                  <h3 className="font-semibold text-primary mb-2">Bodily-Kinesthetic</h3>
                  <p className="text-sm">Physical coordination, hands-on learning</p>
                </div>
                <div className="bg-white p-4 rounded-lg">
                  <h3 className="font-semibold text-primary mb-2">Musical Intelligence</h3>
                  <p className="text-sm">Rhythm, melody, sound patterns</p>
                </div>
                <div className="bg-white p-4 rounded-lg">
                  <h3 className="font-semibold text-primary mb-2">Interpersonal</h3>
                  <p className="text-sm">Social skills, empathy, collaboration</p>
                </div>
                <div className="bg-white p-4 rounded-lg">
                  <h3 className="font-semibold text-primary mb-2">Intrapersonal</h3>
                  <p className="text-sm">Self-awareness, introspection</p>
                </div>
                <div className="bg-white p-4 rounded-lg">
                  <h3 className="font-semibold text-primary mb-2">Naturalistic</h3>
                  <p className="text-sm">Nature, patterns in environment</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* How DMIT Works */}
        <section className="mb-12 animate-slide-up">
          <div className="bg-white rounded-lg shadow-md p-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">How DMIT Assessment Works</h2>
            <div className="space-y-6">
              <div className="flex items-start">
                <div className="flex-shrink-0 w-10 h-10 bg-accent rounded-full flex items-center justify-center text-white font-bold mr-4">
                  1
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Fingerprint Analysis</h3>
                  <p className="text-gray-700">
                    Your fingerprints are scanned and analyzed to identify patterns and ridge counts, which are 
                    correlated with brain development patterns.
                  </p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="flex-shrink-0 w-10 h-10 bg-accent rounded-full flex items-center justify-center text-white font-bold mr-4">
                  2
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Intelligence Mapping</h3>
                  <p className="text-gray-700">
                    The analysis maps your cognitive strengths across different intelligence types, identifying 
                    your dominant and supporting intelligences.
                  </p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="flex-shrink-0 w-10 h-10 bg-accent rounded-full flex items-center justify-center text-white font-bold mr-4">
                  3
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Personalized Report</h3>
                  <p className="text-gray-700">
                    You receive a comprehensive report detailing your intelligence profile, learning style, 
                    career suggestions, and development recommendations.
                  </p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="flex-shrink-0 w-10 h-10 bg-accent rounded-full flex items-center justify-center text-white font-bold mr-4">
                  4
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Consultation & Guidance</h3>
                  <p className="text-gray-700">
                    One-on-one consultation to discuss your results, answer questions, and create an action plan 
                    for personal or academic development.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Professional Note */}
        <section className="bg-gray-50 rounded-lg p-8 border-l-4 border-primary">
          <h3 className="text-2xl font-semibold text-gray-900 mb-4">Professional Approach</h3>
          <p className="text-gray-700 leading-relaxed">
            Our DMIT assessments are conducted with scientific rigor and ethical standards. We emphasize that 
            these assessments are tools for self-discovery and educational planning, not definitive predictions 
            of ability or potential. Every individual has the capacity to develop and grow across all intelligence 
            domains with appropriate support and effort.
          </p>
        </section>
      </div>
    </div>
  );
};

export default WhatIsDMIT;

