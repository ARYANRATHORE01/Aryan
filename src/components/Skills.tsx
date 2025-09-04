import { motion } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { 
  SiSpring, 
  SiCplusplus,
  SiGit, 
  SiGithub,
  SiPython,
  SiJavascript,
  SiReact,
  SiMongodb,
  SiMysql
} from 'react-icons/si';
import { FaJava } from 'react-icons/fa';
import { DiCodeigniter } from 'react-icons/di';

const Skills = () => {
  const skillCategories = [
    {
      title: 'Programming Languages',
      skills: [
        { name: 'Java', icon: FaJava, color: '#ED8B00', level: 90 },
        { name: 'C++', icon: SiCplusplus, color: '#00599C', level: 80 },
        { name: 'JavaScript', icon: SiJavascript, color: '#F7DF1E', level: 75 },
        { name: 'Python', icon: SiPython, color: '#3776AB', level: 70 }
      ]
    },
    {
      title: 'Frameworks & Libraries',
      skills: [
        { name: 'Spring Boot', icon: SiSpring, color: '#6DB33F', level: 85 },
        { name: 'React', icon: SiReact, color: '#61DAFB', level: 70 },
        { name: 'Spring Security', icon: SiSpring, color: '#6DB33F', level: 75 }
      ]
    },
    {
      title: 'Tools & Technologies',
      skills: [
        { name: 'Git', icon: SiGit, color: '#F05032', level: 85 },
        { name: 'GitHub', icon: SiGithub, color: '#181717', level: 85 },
        { name: 'MongoDB', icon: SiMongodb, color: '#47A248', level: 70 },
        { name: 'MySQL', icon: SiMysql, color: '#4479A1', level: 75 }
      ]
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5
      }
    }
  };

  return (
    <section id="skills" className="py-20 relative">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div 
          className="absolute top-1/4 right-10 w-64 h-64 bg-accent/5 rounded-full blur-3xl"
          animate={{ 
            scale: [1, 1.3, 1],
            opacity: [0.2, 0.4, 0.2] 
          }}
          transition={{ duration: 12, repeat: Infinity }}
        />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gradient-primary">
            Skills & Technologies
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Technologies I work with to bring ideas to life
          </p>
        </motion.div>

        <div className="space-y-12">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: categoryIndex * 0.2 }}
            >
              <h3 className="text-2xl font-semibold text-center mb-8 text-foreground">
                {category.title}
              </h3>
              
              <motion.div
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
              >
                {category.skills.map((skill, index) => (
                  <motion.div
                    key={skill.name}
                    variants={itemVariants}
                    whileHover={{ scale: 1.05, y: -5 }}
                    className="group"
                  >
                    <Card className="interactive-card p-6 text-center h-full">
                      <div className="flex flex-col items-center space-y-4">
                        {/* Skill Icon */}
                        <motion.div
                          className="p-4 rounded-full bg-gradient-surface border border-dark-border"
                          whileHover={{ rotate: 360 }}
                          transition={{ duration: 0.6 }}
                        >
                          <skill.icon 
                            className="h-8 w-8" 
                            style={{ color: skill.color }}
                          />
                        </motion.div>

                        {/* Skill Name */}
                        <h4 className="text-lg font-semibold text-foreground">
                          {skill.name}
                        </h4>

                        {/* Skill Level Progress */}
                        <div className="w-full">
                          <div className="flex justify-between items-center mb-2">
                            <span className="text-sm text-muted-foreground">Proficiency</span>
                            <span className="text-sm font-medium text-primary">{skill.level}%</span>
                          </div>
                          
                          <div className="w-full bg-dark-surface rounded-full h-2">
                            <motion.div
                              className="h-2 rounded-full bg-gradient-primary"
                              initial={{ width: 0 }}
                              whileInView={{ width: `${skill.level}%` }}
                              viewport={{ once: true }}
                              transition={{ duration: 1, delay: 0.5 + index * 0.1 }}
                            />
                          </div>
                        </div>
                      </div>
                    </Card>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Additional Skills Banner */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-16"
        >
          <Card className="interactive-card p-8 text-center">
            <h3 className="text-2xl font-semibold mb-4 text-foreground">
              Currently Learning
            </h3>
            <p className="text-muted-foreground mb-6">
              Always expanding my knowledge and staying up-to-date with the latest technologies
            </p>
            
            <div className="flex flex-wrap justify-center gap-3">
              {[
                'Spring Batch',
                'Apache Kafka',
                'WebSockets',
                'JWT',
                'OAuth2',
                'Microservices',
                'Docker',
                'REST APIs'
              ].map((tech, index) => (
                <motion.span
                  key={tech}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                  whileHover={{ scale: 1.1 }}
                  className="px-4 py-2 bg-dark-surface border border-dark-border rounded-full text-sm text-muted-foreground hover:text-primary hover:border-primary/50 transition-all duration-200"
                >
                  {tech}
                </motion.span>
              ))}
            </div>
          </Card>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;