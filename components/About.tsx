import Image from 'next/image'

export default function About() {
  return (
    <section id="about" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">About Me</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Passionate developer with 5+ years of experience creating digital solutions
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="space-y-6">
            <div className="space-y-4">
              <h3 className="text-2xl font-semibold text-gray-900">My Journey</h3>
              <p className="text-gray-600 leading-relaxed">
                I started my journey as a self-taught developer with a passion for creating 
                beautiful and functional web applications. Over the years, I've worked with 
                various technologies and frameworks, always staying up-to-date with the latest 
                trends in web development.
              </p>
              <p className="text-gray-600 leading-relaxed">
                I specialize in full-stack development, with expertise in React, Next.js, 
                Node.js, and modern CSS frameworks. I believe in writing clean, maintainable 
                code and creating user experiences that are both beautiful and functional.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-6 pt-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600">50+</div>
                <div className="text-gray-600">Projects Completed</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600">5+</div>
                <div className="text-gray-600">Years Experience</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600">30+</div>
                <div className="text-gray-600">Happy Clients</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600">24/7</div>
                <div className="text-gray-600">Support Available</div>
              </div>
            </div>
          </div>

          {/* Image and Skills */}
          <div className="space-y-8">
            <div className="relative">
              <Image
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600&h=400&fit=crop"
                alt="Working on laptop"
                width={600}
                height={400}
                className="rounded-lg shadow-lg"
              />
              <div className="absolute inset-0 bg-blue-600 bg-opacity-20 rounded-lg"></div>
            </div>

            {/* Key Skills */}
            <div>
              <h4 className="text-xl font-semibold text-gray-900 mb-4">Key Skills</h4>
              <div className="flex flex-wrap gap-2">
                {[
                  'React', 'Next.js', 'TypeScript', 'Node.js', 
                  'MongoDB', 'PostgreSQL', 'AWS', 'Docker',
                  'Git', 'Figma', 'Tailwind CSS', 'GraphQL'
                ].map((skill) => (
                  <span
                    key={skill}
                    className="skill-badge"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Education & Experience */}
        <div className="mt-20 grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Education */}
          <div className="bg-white p-8 rounded-lg shadow-lg">
            <h3 className="text-2xl font-semibold text-gray-900 mb-6">Education</h3>
            <div className="space-y-6">
              <div className="border-l-4 border-blue-600 pl-4">
                <h4 className="text-lg font-semibold text-gray-900">Computer Science Degree</h4>
                <p className="text-gray-600">University of Technology</p>
                <p className="text-sm text-gray-500">2018 - 2022</p>
              </div>
              <div className="border-l-4 border-green-600 pl-4">
                <h4 className="text-lg font-semibold text-gray-900">Web Development Bootcamp</h4>
                <p className="text-gray-600">Tech Academy</p>
                <p className="text-sm text-gray-500">2020</p>
              </div>
            </div>
          </div>

          {/* Experience */}
          <div className="bg-white p-8 rounded-lg shadow-lg">
            <h3 className="text-2xl font-semibold text-gray-900 mb-6">Experience</h3>
            <div className="space-y-6">
              <div className="border-l-4 border-purple-600 pl-4">
                <h4 className="text-lg font-semibold text-gray-900">Senior Full Stack Developer</h4>
                <p className="text-gray-600">TechCorp Inc.</p>
                <p className="text-sm text-gray-500">2022 - Present</p>
              </div>
              <div className="border-l-4 border-orange-600 pl-4">
                <h4 className="text-lg font-semibold text-gray-900">Frontend Developer</h4>
                <p className="text-gray-600">StartupXYZ</p>
                <p className="text-sm text-gray-500">2020 - 2022</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
