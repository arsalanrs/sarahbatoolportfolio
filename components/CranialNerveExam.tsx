export default function CranialNerveExam() {
  return (
    <section className="w-full bg-[#5423E7] text-white">
      {/* Consultations Heading */}
      <div className="w-full py-20 px-6 md:px-16 bg-white text-center">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold leading-tight tracking-tight">
            <span className="text-black">Consultations And </span>
            <span className="text-[#5423E7]">Examinations</span>
          </h2>
        </div>
      </div>

      {/* Purple Background Section */}
      <div className="w-full py-20 px-6 md:px-16">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row gap-8 items-center">
            {/* Video on left - original size */}
            <div className="flex-shrink-0">
              <video
                controls
                className="rounded-lg shadow-lg"
                style={{ maxWidth: '100%', height: 'auto' }}
              >
                <source src="/cranialnerveexamination.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </div>
            
            {/* Text on right - vertically centered */}
            <div className="flex-1 flex flex-col justify-center">
              <h3 className="text-lg font-bold text-[#FFC333] mb-4">
                Cranial Nerve Examination:
              </h3>
              
              <div className="text-base leading-relaxed">
                <p className="mb-4">
                  In a role-play session alongside my colleague, Vareesha Khan, we performed a complete cranial nerve examination on a simulated patient. We systematically assessed each nerve, including evaluation of smell and vision, extraocular movements, facial sensations, facial symmetry, hearing, shoulder strength, and tongue movements.
                </p>
                <p className="mb-0">
                  Through this exercise, I learned the value of following a structured, step-by-step approach to neurological assessment. It helped me understand how subtle findings can localize lesions and guide further diagnostic reasoning. The experience strengthened my confidence in performing a thorough cranial nerve exam and interpreting its clinical significance.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
