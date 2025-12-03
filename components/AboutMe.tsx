import Image from 'next/image'

export default function AboutMe() {
  return (
    <section className="w-full py-16 px-6 md:px-10 bg-[#5423E7] text-white text-center">
      <h1 className="text-4xl md:text-5xl font-bold text-[#FFC333] mb-12 mx-auto max-w-4xl leading-tight tracking-tight">
        About Me
      </h1>
      
      <div className="max-w-4xl mx-auto">
        {/* Image on top, centered */}
        <div className="flex justify-center mb-10">
          <Image
            src="/portfolioimage.jpeg"
            alt="Sarah Batool"
            width={320}
            height={320}
            className="w-full max-w-[280px] rounded-lg object-cover"
          />
        </div>
        
        {/* Content below, centered */}
        <div className="text-center">
          <p className="text-base md:text-lg text-white leading-relaxed mb-4">
            I am Sarah Batool, a fourth-year MBBS student at Dow International Medical College. I completed my schooling and graduated from Pakistan International School Jeddah in 2021. Throughout my academic journey, I have remained committed to excellence, professionalism, punctuality, and continuous self-improvement and values that guide me in every clinical rotation.
          </p>
          <p className="text-base md:text-lg text-white leading-relaxed mb-4">
            During my rotation in the Family Medicine Department, I gained valuable insight into the breadth and depth of this specialty. Family Medicine stands out for its emphasis on continuity of care, disease prevention, and the management of patients across all stages of life. Over the course of the rotation, I observed and participated in the delivery of holistic, patient-centered care, learning how essential effective communication and patient education are in fostering long-term therapeutic relationships.
          </p>
          <p className="text-base md:text-lg text-white leading-relaxed mb-4">
            This experience exposed me to a wide spectrum of clinical cases, ranging from acute presentations to chronic disease management, and demonstrated how family physicians collaborate with other specialties to ensure comprehensive care.
          </p>
          <p className="text-base md:text-lg text-white leading-relaxed mb-4">
            This portfolio captures the clinical experiences, skills, and reflections I gathered during my Family Medicine posting, and highlights the integral role this specialty plays in providing compassionate, coordinated, and lifelong care.
          </p>
          
          {/* Rotation Objectives */}
          <div className="mt-8 pt-8 border-t border-white/20">
            <h3 className="text-xl md:text-2xl font-bold text-[#FFC333] mb-3">Rotation Objectives:</h3>
            <p className="text-base md:text-lg text-white leading-relaxed">
              Enhance clinical skills in family medicine, improve patient communication, and understand the management of common outpatient conditions.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
