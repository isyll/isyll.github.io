export interface Skill {
  category: string
  skills: string[]
}

const skills: Skill[] = [
  {
    category: 'Programming Languages',
    skills: ['TypeScript', 'JavaScript', 'Java', 'Dart'],
  },
  {
    category: 'Frontend',
    skills: [
      'React',
      'Next.js',
      'Angular',
      'HTML',
      'CSS',
      'Tailwind CSS',
      'Sass',
    ],
  },
  {
    category: 'Backend',
    skills: ['Spring Boot', 'Laravel', 'Symfony', 'Django'],
  },
  {
    category: 'Mobile Development',
    skills: ['Flutter'],
  },
]

export default skills
