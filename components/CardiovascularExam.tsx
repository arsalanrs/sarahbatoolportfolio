export default function CardiovascularExam() {
  return (
    <section className="w-full bg-black text-white py-20 px-6 md:px-16">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row gap-8 items-center">
          {/* Video on left - original size */}
          <div className="flex-shrink-0">
            <video
              controls
              className="rounded-lg shadow-lg"
              style={{ maxWidth: '100%', height: 'auto' }}
            >
              <source src="/cardiovascularexamination.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>
          
          {/* Text on right - vertically centered */}
          <div className="flex-1 flex flex-col justify-center">
            <h3 className="text-lg font-bold text-white mb-4">
              Cardiovascular Examination:
            </h3>
            
            <div className="text-base leading-relaxed">
              <p className="mb-0">
                In this video, i assessed the cardiovascular system of a simulated patient who presented with the complaint of chest pain localized to the left side with no other complaints. Through my examinations and detailed history, I was able to figure out and diagnose the condition as Costochondritis, a common cause of localized chest pain.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
