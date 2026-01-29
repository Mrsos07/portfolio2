'use client';

import { useI18n } from '@/lib/i18n/context';
import Card from '../ui/Card';
import Button from '../ui/Button';

interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  tags: string[];
  demoUrl?: string;
  codeUrl?: string;
}

export default function Projects() {
  const { t } = useI18n();

  const projects: Project[] = [
    {
      id: 1,
      title: 'E-Commerce Platform',
      description: 'A full-featured e-commerce platform with payment integration, product management, and user authentication.',
      image: '/projects/project1.jpg',
      tags: ['Next.js', 'TypeScript', 'Stripe', 'PostgreSQL'],
      demoUrl: '#',
      codeUrl: '#',
    },
    {
      id: 2,
      title: 'Task Management App',
      description: 'A collaborative task management application with real-time updates and team collaboration features.',
      image: '/projects/project2.jpg',
      tags: ['React', 'Node.js', 'Socket.io', 'MongoDB'],
      demoUrl: '#',
      codeUrl: '#',
    },
    {
      id: 3,
      title: 'Portfolio CMS',
      description: 'A content management system specifically designed for creative professionals to showcase their work.',
      image: '/projects/project3.jpg',
      tags: ['Next.js', 'Tailwind CSS', 'Prisma', 'MySQL'],
      demoUrl: '#',
      codeUrl: '#',
    },
  ];

  return (
    <section id="projects" className="py-20 bg-gray-50 dark:bg-gray-800">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gradient">
            {t.projects.title}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <Card key={project.id} hover className="overflow-hidden">
              <div className="aspect-video bg-gradient-to-br from-primary-400 to-secondary-500 relative overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center text-white text-6xl font-bold opacity-20">
                  {project.id}
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2 text-gray-900 dark:text-white">
                  {project.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 text-sm bg-primary-100 dark:bg-primary-900 text-primary-700 dark:text-primary-300 rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="flex gap-3">
                  {project.demoUrl && (
                    <Button variant="primary" size="sm" className="flex-1">
                      {t.projects.viewProject}
                    </Button>
                  )}
                  {project.codeUrl && (
                    <Button variant="outline" size="sm" className="flex-1">
                      {t.projects.viewCode}
                    </Button>
                  )}
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
