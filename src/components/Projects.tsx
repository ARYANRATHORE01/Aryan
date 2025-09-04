import { motion } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ExternalLink, Github, Clock, Code } from 'lucide-react';

const Projects = () => {
  const upcomingProjects = [
    {
      title: 'Simple RESTful Web Service',
      description: 'Spring Boot basics with RESTful API development featuring CRUD operations for managing items.',
      technologies: ['Spring Boot', 'REST API', 'Java', 'Maven'],
      status: 'Planning',
      category: 'Backend'
    },
    {
      title: 'Inventory Management System',
      description: 'Real-time stock updates with MongoDB integration, product categorization, and supplier management.',
      technologies: ['Spring Boot', 'MongoDB', 'Spring Data', 'REST API'],
      status: 'In Progress',
      category: 'Full Stack'
    },
    {
      title: 'Secure Banking Application',
      description: 'Enterprise-grade security with JWT and OAuth2 implementation for secure banking operations.',
      technologies: ['Spring Security', 'JWT', 'OAuth2', 'MySQL'],
      status: 'Planning',
      category: 'Security'
    },
    {
      title: 'Batch Processing System',
      description: 'Automated nightly data processing, report generation, and seamless data migrations.',
      technologies: ['Spring Batch', 'Scheduling', 'Data Processing', 'Reports'],
      status: 'Research',
      category: 'Backend'
    },
    {
      title: 'Financial Portfolio Tracker',
      description: 'Real-time stock tracking with Kafka integration for live market data and portfolio management.',
      technologies: ['Spring Boot', 'Apache Kafka', 'JPA', 'WebSocket'],
      status: 'Planning',
      category: 'Real-time'
    },
    {
      title: 'Real-time Chat Application',
      description: 'Instant messaging with WebSocket implementation, user authentication, and chat history.',
      technologies: ['WebSockets', 'Spring Security', 'MongoDB', 'Real-time'],
      status: 'Design',
      category: 'Real-time'
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'In Progress': return 'bg-primary/20 text-primary border-primary/30';
      case 'Planning': return 'bg-accent/20 text-accent border-accent/30';
      case 'Research': return 'bg-purple-500/20 text-purple-400 border-purple-500/30';
      case 'Design': return 'bg-orange-500/20 text-orange-400 border-orange-500/30';
      default: return 'bg-muted/20 text-muted-foreground border-muted/30';
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Full Stack': return '🚀';
      case 'Backend': return '⚙️';
      case 'Security': return '🔒';
      case 'Real-time': return '⚡';
      default: return '💻';
    }
  };

  return (
    <section id="projects" className="py-20 relative">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gradient-primary">
            Projects
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Upcoming projects showcasing modern development practices and technologies
          </p>
        </motion.div>

        {/* GitHub Integration Notice */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <Card className="p-6 bg-gradient-surface border border-dark-border">
            <div className="flex items-center justify-center space-x-4 text-center">
              <Github className="h-6 w-6 text-primary" />
              <div>
                <p className="text-foreground font-medium">
                  My latest repositories and contributions are available on GitHub
                </p>
                <p className="text-sm text-muted-foreground mt-1">
                  Real-time project updates coming soon through GitHub integration
                </p>
              </div>
              <Button 
                variant="outline" 
                size="sm" 
                className="border-primary text-primary hover:bg-primary hover:text-primary-foreground"
                onClick={() => window.open('https://github.com/aryanrathore01', '_blank')}
              >
                <ExternalLink className="h-4 w-4 mr-2" />
                View GitHub
              </Button>
            </div>
          </Card>
        </motion.div>

        {/* Upcoming Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {upcomingProjects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
            >
              <Card className="interactive-card h-full p-6 group">
                <div className="flex flex-col h-full">
                  {/* Project Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center space-x-2">
                      <span className="text-2xl">{getCategoryIcon(project.category)}</span>
                      <Badge 
                        variant="outline" 
                        className={`text-xs ${getStatusColor(project.status)}`}
                      >
                        <Clock className="h-3 w-3 mr-1" />
                        {project.status}
                      </Badge>
                    </div>
                    <Badge variant="secondary" className="text-xs">
                      {project.category}
                    </Badge>
                  </div>

                  {/* Project Title */}
                  <h3 className="text-xl font-semibold mb-3 text-foreground group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>

                  {/* Project Description */}
                  <p className="text-muted-foreground leading-relaxed mb-6 flex-grow">
                    {project.description}
                  </p>

                  {/* Technologies */}
                  <div className="space-y-4">
                    <div>
                      <p className="text-sm font-medium text-foreground mb-2">Technologies:</p>
                      <div className="flex flex-wrap gap-2">
                        {project.technologies.map((tech) => (
                          <Badge
                            key={tech}
                            variant="outline"
                            className="text-xs bg-dark-surface border-dark-border hover:border-primary/50"
                          >
                            {tech}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex space-x-2 pt-4 border-t border-dark-border">
                      <Button 
                        variant="outline" 
                        size="sm" 
                        className="flex-1 text-muted-foreground border-dark-border hover:border-primary/50 hover:text-primary"
                        disabled
                      >
                        <Code className="h-4 w-4 mr-2" />
                        Coming Soon
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-center mt-16"
        >
          <Card className="interactive-card p-8 max-w-2xl mx-auto">
            <h3 className="text-2xl font-semibold mb-4 text-foreground">
              Want to Collaborate?
            </h3>
            <p className="text-muted-foreground mb-6">
              I'm always excited to work on interesting projects and learn from fellow developers. 
              Let's build something amazing together!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                className="bg-primary text-primary-foreground hover:bg-primary/90 neon-glow-yellow"
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Get In Touch
              </Button>
              <Button 
                variant="outline" 
                className="border-accent text-accent hover:bg-accent hover:text-accent-foreground"
                onClick={() => window.open('https://github.com/aryanrathore01', '_blank')}
              >
                <Github className="h-4 w-4 mr-2" />
                Follow on GitHub
              </Button>
            </div>
          </Card>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;