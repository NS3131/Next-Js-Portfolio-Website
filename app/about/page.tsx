import Image from 'next/image'
import About from '@/components/About'
import Skills from '@/components/Skills'

export const metadata = {
  title: 'About - John Doe Portfolio',
  description: 'Learn more about John Doe, a passionate full-stack developer with 5+ years of experience.',
}

export default function AboutPage() {
  return (
    <div className="pt-16">
      <About />
      <Skills />
    </div>
  )
}
