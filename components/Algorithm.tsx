export default function Algorithm() {
  return (
    <section className="w-full">
      {/* Clinical Approach Heading */}
      <div className="w-full py-20 px-6 md:px-16 bg-white text-center">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold leading-tight tracking-tight">
            <span className="text-black">Clinical Approach To Common Presenting </span>
            <span className="text-[#5423E7]">Complains</span>
          </h2>
        </div>
      </div>

      {/* 2x2 Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2">
        {/* Row 1, Col 1: Chronic Cough - Purple */}
        <div className="w-full py-20 px-6 md:px-16 bg-[#5423E7] text-white">
          <div className="max-w-full mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-[#FFC333] mb-8 leading-tight tracking-tight">
              Chronic Cough
            </h2>
            <h3 className="text-xl md:text-2xl font-semibold text-white mb-6">
              Chronic Cough Management
            </h3>
            
            <div className="text-sm md:text-base leading-relaxed">
              <p className="mb-4 font-semibold">Patient presents with chronic cough (lasting &gt;2 months)</p>
              
              <p className="mb-3 font-semibold">Take history:</p>
              <ul className="pl-5 mb-5 space-y-1.5 text-sm">
                <li>Symptoms of asthma: Wheezing, shortness of breath, occupational exposure</li>
                <li>Symptoms of postnasal drip: Throat clearing, nasal discharge, phlegm</li>
                <li>Symptoms of GERD: Heartburn, regurgitation</li>
                <li>Smoking history</li>
                <li>Medication history (Angiotensin-converting enzyme inhibitor use?)</li>
              </ul>
              
              <p className="mb-3 font-semibold">Check for alarm symptoms:</p>
              <ul className="pl-5 mb-5 space-y-1.5 text-sm">
                <li>Weight loss</li>
                <li>Hemoptysis (coughing blood)</li>
                <li>Purulent sputum (infection)</li>
                <li>Night sweats</li>
                <li>Immunosuppression</li>
                <li>Unexplained symptom progression</li>
              </ul>
              
              <p className="mb-3 font-semibold">Examine the patient:</p>
              <ul className="pl-5 mb-5 space-y-1.5 text-sm">
                <li>Upper and lower respiratory exam</li>
                <li>Check for signs of asthma, rhinitis, sinusitis</li>
              </ul>
              
              <p className="mb-3 font-semibold">Tests and Investigations:</p>
              <ul className="pl-5 mb-5 space-y-1.5 text-sm">
                <li><strong>Spirometry:</strong> To exclude COPD and asthma</li>
                <li><strong>Chest X-ray:</strong> For smokers, risk of TB, immunocompromised, or unclear diagnosis</li>
                <li><strong>Skin prick test:</strong> For allergic causes (postnasal drip)</li>
              </ul>
              
              <p className="mb-3 font-semibold">Identify most likely causes:</p>
              <ul className="pl-5 mb-5 space-y-1.5 text-sm">
                <li>Asthma</li>
                <li>Postnasal drip</li>
                <li>GERD</li>
              </ul>
              
              <p className="mb-3 font-semibold">Management:</p>
              <ul className="pl-5 mb-5 space-y-1.5 text-sm">
                <li><strong>Asthma:</strong> Follow guidelines (e.g., bronchodilators, inhaled steroids)</li>
                <li><strong>Postnasal drip:</strong> Antihistamines, nasal sprays, antibiotics (if sinusitis), nasal decongestants (short term)</li>
                <li><strong>GERD:</strong> Lifestyle changes, acid suppression drugs</li>
              </ul>
              
              <p className="mb-0 font-semibold">Follow-up and monitor response:</p>
              <p className="mb-0 pl-0 text-sm">Adjust treatment based on diagnosis and patient progress</p>
            </div>
          </div>
        </div>

        {/* Row 1, Col 2: Dyspepsia - Black */}
        <div className="w-full py-20 px-6 md:px-16 bg-black text-white">
          <div className="max-w-full mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-8 leading-tight tracking-tight">
              Dyspepsia
            </h2>
            <h3 className="text-xl md:text-2xl font-semibold text-white mb-6">
              Managing Dyspepsia
            </h3>
            
            <div className="text-sm md:text-base leading-relaxed">
              <p className="mb-3 font-semibold">1. Initial Presentation:</p>
              <p className="mb-5 text-sm">Epigastric pain, heartburn, acid regurgitation, bloating.</p>
              
              <p className="mb-5 font-semibold">2. Assess for meal association and response to antacids.</p>
              
              <p className="mb-3 font-semibold">3. Check for Alarm Symptoms:</p>
              <p className="mb-3 text-sm">Weight loss, anemia, vomiting, jaundice, epigastric mass, age ≥ 55 with new onset symptoms, or continuous pain.</p>
              <p className="mb-5 text-sm">Consider the possibility of Barrett&apos;s esophagus, atrophic gastritis, pernicious anemia, or upper gastrointestinal cancer if any alarm symptoms present</p>
              
              <p className="mb-3 font-semibold">4. Medication Review</p>
              <p className="mb-3 text-sm">Non-steroidal anti-inflammatory drugs (NSAIDs), aspirin, steroids, theophyllines, calcium antagonists.</p>
              <p className="mb-5 text-sm">If identified, consider stopping these medications if safe.</p>
              
              <p className="mb-3 font-semibold">5. Previous Investigations</p>
              <p className="mb-2 font-semibold text-sm">Yes, Previous Upper GI Investigation:</p>
              <ul className="pl-5 mb-4 space-y-1.5 text-sm">
                <li>Consider recurrence of Peptic Ulcer Disease (PUD): Test for Helicobacter pylori and treat if positive.</li>
                <li>For recurrent Gastro-esophageal Reflux Disease (GERD), consider proton pump inhibitors (PPIs).</li>
              </ul>
              <p className="mb-2 font-semibold text-sm">No Previous Upper GI Investigation:</p>
              <p className="mb-2 font-semibold text-sm mt-3">Alarm Symptoms Present:</p>
              <p className="mb-3 pl-5 text-sm">Recommend endoscopy to rule out cancer or serious disease.</p>
              <p className="mb-2 font-semibold text-sm mt-3">No Alarm Symptoms:</p>
              <ul className="pl-5 mb-5 space-y-1.5 text-sm">
                <li>Empirical Treatment with acid suppression (PPIs or H2 receptor antagonists).</li>
                <li>Consider non-invasive testing for H. pylori (serology or breath test) and treat if positive.</li>
                <li>Endoscopy may be considered for reassurance or in case of persistent symptoms.</li>
              </ul>
              
              <p className="mb-3 font-semibold">6. Treatment & Follow-Up</p>
              <ul className="pl-5 mb-3 space-y-1.5 text-sm">
                <li>H. pylori Eradication (if applicable).</li>
                <li>PPIs, H2 Receptor Antagonists, or Prokinetics for symptomatic relief.</li>
              </ul>
              <p className="mb-2 font-semibold text-sm">Monitor Symptoms:</p>
              <ul className="pl-5 mb-0 space-y-1.5 text-sm">
                <li>If symptoms persist, consider further evaluation or changing medication.</li>
                <li>Further endoscopy may be warranted if symptoms worsen or anxiety persists.</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Row 2, Col 1: Fever - Black */}
        <div className="w-full py-20 px-6 md:px-16 bg-black text-white">
          <div className="max-w-full mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-8 leading-tight tracking-tight">
              Fever
            </h2>
            <h3 className="text-xl md:text-2xl font-semibold text-white mb-6">
              Fever Management
            </h3>
            
            <div className="text-sm md:text-base leading-relaxed">
              <p className="mb-4 font-semibold">Patient presents with fever</p>
              
              <p className="mb-3 font-semibold">Documented or undocumented fever?</p>
              <ul className="pl-5 mb-5 space-y-1.5 text-sm">
                <li><strong>Documented:</strong> Temperature &gt;38°C (100.4°F)</li>
                <li><strong>Undocumented:</strong> History of feeling feverish but no confirmed temperature</li>
              </ul>
              
              <p className="mb-3 font-semibold">Acute vs. Gradual onset?</p>
              <ul className="pl-5 mb-5 space-y-1.5 text-sm">
                <li><strong>Acute onset:</strong> Sudden fever (less than 7 days)</li>
                <li className="list-none pl-5">→ Consider infections like viral, bacterial, or parasitic causes</li>
                <li><strong>Gradual onset:</strong> Prolonged fever (more than 7 days)</li>
                <li className="list-none pl-5">→ Consider chronic infections, malignancies, autoimmune diseases</li>
              </ul>
              
              <p className="mb-3 font-semibold">History Points to Gather</p>
              <p className="mb-2 font-semibold text-sm mt-3">Pattern of fever:</p>
              <p className="mb-3 pl-5 text-sm">Continuous, intermittent, relapsing</p>
              <p className="mb-2 font-semibold text-sm">Associated symptoms:</p>
              <p className="mb-3 pl-5 text-sm">Cough, headache, rash, diarrhea, urinary symptoms, weight loss, night sweats</p>
              <p className="mb-2 font-semibold text-sm">Recent exposures:</p>
              <ul className="pl-10 mb-3 space-y-1.5 text-sm">
                <li>Travel history: Malaria, dengue, typhoid</li>
                <li>Contact with sick people: Tuberculosis, COVID-19</li>
                <li>Animal contact: Zoonotic infections (leptospirosis, brucellosis)</li>
                <li>Occupation: Healthcare workers (exposure to infections), agriculture (zoonotic infections)</li>
              </ul>
              <p className="mb-2 font-semibold text-sm mt-3">Other factors:</p>
              <ul className="pl-10 mb-5 space-y-1.5 text-sm">
                <li>Immunization status: Recent vaccinations</li>
                <li>Immunocompromised status: HIV, steroids, chemotherapy</li>
                <li>Medication use: Antipyretics, immunosuppressive drugs</li>
                <li>Underlying medical conditions: Diabetes, liver disease, renal disease, cancer</li>
              </ul>
              
              <p className="mb-3 font-semibold">Identify the likely origin of fever</p>
              <ul className="pl-5 mb-5 space-y-1.5 text-sm">
                <li><strong>Respiratory infections:</strong> Cough, shortness of breath (pneumonia, TB)</li>
                <li><strong>Gastrointestinal infections:</strong> Diarrhea, abdominal pain (gastroenteritis, typhoid fever)</li>
                <li><strong>Urinary infections:</strong> Dysuria, flank pain (urinary tract infection, pyelonephritis)</li>
                <li><strong>Skin and soft tissue infections:</strong> Redness, swelling (cellulitis, abscess)</li>
              </ul>
              
              <p className="mb-3 font-semibold">Fever of Unidentifiable Origin (FUO)</p>
              <p className="mb-3 text-sm"><strong>Definition:</strong> Fever lasting &gt;3 weeks with no identified cause after initial evaluation</p>
              <ul className="pl-5 mb-5 space-y-1.5 text-sm">
                <li>Systemic infections: Chills, malaise, weight loss (malaria, sepsis)</li>
              </ul>
              
              <p className="mb-3 font-semibold">Workup to determine source</p>
              <ul className="pl-5 mb-5 space-y-1.5 text-sm">
                <li><strong>Blood tests:</strong> CBC, ESR, CRP, liver function tests, kidney function tests</li>
                <li><strong>Imaging:</strong> Chest X-ray, abdominal ultrasound, CT scans</li>
                <li><strong>Cultures:</strong> Blood, urine, sputum, stool cultures for infection</li>
                <li><strong>Serology:</strong> HIV, hepatitis, tuberculosis screening</li>
                <li><strong>Specialist referral:</strong> If the fever persists or is accompanied by significant symptoms like weight loss, night sweats, or organ involvement</li>
              </ul>
              
              <p className="mb-3 font-semibold">Management</p>
              <p className="mb-2 font-semibold text-sm">For acute identifiable causes:</p>
              <ul className="pl-5 mb-3 space-y-1.5 text-sm">
                <li><strong>Bacterial infections:</strong> Antibiotics based on the source (e.g., respiratory, UTI)</li>
                <li><strong>Viral infections:</strong> Supportive care (hydration, rest, antipyretics)</li>
                <li><strong>Malaria:</strong> Antimalarial treatment</li>
              </ul>
              <p className="mb-2 font-semibold text-sm">For Fever of Unidentifiable Origin:</p>
              <ul className="pl-5 mb-5 space-y-1.5 text-sm">
                <li>Symptomatic treatment (antipyretics, hydration)</li>
                <li>Referral for further evaluation (e.g., infectious disease specialist, hematologist, etc.)</li>
              </ul>
              
              <p className="mb-0 font-semibold">Follow-up:</p>
              <p className="mb-0 pl-0 text-sm">Reassess temperature, symptoms, and adjust management based on diagnostic findings</p>
            </div>
          </div>
        </div>

        {/* Row 2, Col 2: Evidence-Based Medicine - Purple */}
        <div className="w-full py-20 px-6 md:px-16 bg-[#5423E7] text-white">
          <div className="max-w-full mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-[#FFC333] mb-8 leading-tight tracking-tight">
              Evidence-Based Medicine
            </h2>
            <h3 className="text-xl md:text-2xl font-semibold text-white mb-6">
              Steps in Evidence-Based Medicine (EBM)
            </h3>
            
            <div className="text-sm md:text-base leading-relaxed">
              <p className="mb-3 font-semibold">1. Generate Clinical Question</p>
              <p className="mb-2 font-semibold text-sm mt-3">Identify a Clinical Problem</p>
              <ul className="pl-5 mb-3 space-y-1.5 text-sm">
                <li>Specify the problem and clinical topic</li>
                <li>Consider patient selection and comparison aspects</li>
              </ul>
              <p className="mb-2 font-semibold text-sm mt-3">Formulate PICO Question</p>
              <ul className="pl-5 mb-5 space-y-1.5 text-sm">
                <li><strong>P:</strong> Population/Patients</li>
                <li><strong>I:</strong> Intervention/Exposure</li>
                <li><strong>C:</strong> Comparison</li>
                <li><strong>O:</strong> Outcome</li>
                <li>Optional: Add Study Design to PICO (PICO-SD)</li>
              </ul>
              
              <p className="mb-3 font-semibold">2. Find Best Evidence</p>
              <p className="mb-2 font-semibold text-sm mt-3">Identify Resources</p>
              <ul className="pl-5 mb-3 space-y-1.5 text-sm">
                <li>Individual experience, intuition, and peers&apos; viewpoints</li>
                <li>Publications: books, reports, journals</li>
                <li>Electronic Databases: MEDLINE, EMBASE, CENTRAL, etc.</li>
              </ul>
              <p className="mb-2 font-semibold text-sm mt-3">Conduct Literature Survey</p>
              <ul className="pl-5 mb-5 space-y-1.5 text-sm">
                <li>Use relevant databases and tools to gather evidence</li>
                <li>Ensure evidence is up-to-date, high quality, and applicable</li>
              </ul>
              
              <p className="mb-3 font-semibold">3. Critical Appraisal</p>
              <p className="mb-2 font-semibold text-sm mt-3">Appraise Quality of Literature</p>
              <ul className="pl-5 mb-3 space-y-1.5 text-sm">
                <li>Validity, reliability, and clinical importance</li>
                <li>Tools: ROB-1, ROB-2, Newcastle-Ottawa etc.</li>
              </ul>
              <p className="mb-2 font-semibold text-sm mt-3">Summarize Evidence</p>
              <ul className="pl-5 mb-5 space-y-1.5 text-sm">
                <li>Qualitative and Quantitative Synthesis</li>
                <li>Systematic Review and Meta-Analysis</li>
                <li>Assess heterogeneity and bias in meta-analysis</li>
              </ul>
              
              <p className="mb-3 font-semibold">4. Apply the Evidence</p>
              <p className="mb-2 font-semibold text-sm mt-3">Apply Results in Clinical Practice</p>
              <ul className="pl-5 mb-5 space-y-1.5 text-sm">
                <li>Integrate evidence into patient care</li>
                <li>Consider individual patient context and preferences</li>
                <li>Address potential conflicts with existing methods</li>
              </ul>
              
              <p className="mb-3 font-semibold">5. Evaluate</p>
              <p className="mb-2 font-semibold text-sm mt-3">Evaluate Information and EBM Procedures</p>
              <ul className="pl-5 mb-0 space-y-1.5 text-sm">
                <li>Assess appropriateness and quality of evidence</li>
                <li>Review application costs and patient response</li>
                <li>Consider changes in clinician&apos;s thoughts and skills and any other limitations</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
