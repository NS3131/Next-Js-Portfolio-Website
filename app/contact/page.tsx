import Contact from '@/components/Contact'

export const metadata = {
  title: 'Contact - John Doe Portfolio',
  description: 'Get in touch with John Doe for your next web development project. Available for freelance and full-time opportunities.',
}

export default function ContactPage() {
  return (
    <div className="pt-16">
      <Contact />
    </div>
  )
}
