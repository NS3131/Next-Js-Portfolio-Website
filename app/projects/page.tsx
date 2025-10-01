import Projects from '@/components/Projects'

export const metadata = {
  title: 'Projects - John Doe Portfolio',
  description: 'Explore my portfolio of web development projects including e-commerce platforms, task management apps, and more.',
}

export default function ProjectsPage() {
  return (
    <div className="pt-16">
      <Projects />
    </div>
  )
}
