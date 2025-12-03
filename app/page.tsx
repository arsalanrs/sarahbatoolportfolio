import AboutMe from '@/components/AboutMe'
import Reflection from '@/components/Reflection'
import CranialNerveExam from '@/components/CranialNerveExam'
import CardiovascularExam from '@/components/CardiovascularExam'
import Algorithm from '@/components/Algorithm'

export default function Home() {
  return (
    <main className="min-h-screen w-full">
      <AboutMe />
      <CranialNerveExam />
      <CardiovascularExam />
      <Algorithm />
      <Reflection />
    </main>
  )
}

