import React from 'react';
import { User, Award, Coffee, Code } from 'lucide-react';

const About: React.FC = () => {
  const stats = [
    { icon: Code, label: 'Projects Completed', value: '25+' },
    { icon: Award, label: 'Technologies Mastered', value: '12+' },
    { icon: Coffee, label: 'Cups of Coffee', value: '∞' },
    { icon: User, label: 'Years Experience', value: '2+' },
  ];

  return (
    <section id="about" className="py-20 bg-gray-50 dark:bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              About Me
            </span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            Get to know the person behind the code
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="space-y-6">
            <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
              Passionate Developer & Creative Thinker
            </h3>
            
            <div className="space-y-4 text-gray-600 dark:text-gray-400 leading-relaxed">
              <p>
                I'm a passionate web developer with a love for creating intuitive and visually appealing 
                digital experiences. My journey in web development began during college, and since then, 
                I've been constantly learning and adapting to new technologies and industry trends.
              </p>
              
              <p>
                With a strong foundation in modern web technologies like React, TypeScript, and Node.js, 
                I enjoy tackling complex problems and turning creative ideas into functional, user-friendly 
                applications. I believe in writing clean, maintainable code and following best practices.
              </p>
              
              <p>
                When I'm not coding, you can find me exploring new design trends, contributing to open-source 
                projects, or learning about the latest web technologies. I'm always excited to collaborate 
                on projects that make a positive impact.
              </p>
            </div>

            <div className="flex flex-wrap gap-3 mt-8">
              {['Problem Solving', 'Team Collaboration', 'Continuous Learning', 'Creative Design'].map((skill) => (
                <span
                  key={skill}
                  className="px-4 py-2 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-full text-sm font-medium"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 gap-6">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="bg-white dark:bg-gray-700 p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                <div className="flex flex-col items-center text-center space-y-3">
                  <div className="p-3 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full">
                    <stat.icon className="w-6 h-6 text-white" />
                  </div>
                  <div className="text-3xl font-bold text-gray-900 dark:text-white">
                    {stat.value}
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">
                    {stat.label}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;