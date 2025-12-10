export const generateHealthResponse = (userInput: string): string => {
  const input = userInput.toLowerCase();
  
  // Symptom-based responses
  if (input.includes('fever') || input.includes('temperature')) {
    return `Fever is a common symptom that can indicate various conditions. Here's what you should know:

**When to be concerned:**
- Temperature over 103°F (39.4°C)
- Fever lasting more than 3 days
- Accompanied by severe symptoms

**General care:**
- Stay hydrated with plenty of fluids
- Rest and get adequate sleep
- Use fever reducers like acetaminophen or ibuprofen as directed
- Monitor temperature regularly

**Seek immediate medical attention if you experience:**
- Difficulty breathing
- Persistent chest pain
- Severe headache or neck stiffness
- Signs of dehydration

Remember: I'm an AI assistant providing general information. For persistent fever or concerning symptoms, please consult with a healthcare professional.`;
  }

  if (input.includes('headache') || input.includes('head pain')) {
    return `Headaches can have many causes. Here's some helpful information:

**Common types:**
- Tension headaches (most common)
- Migraine headaches
- Sinus headaches
- Cluster headaches

**Home remedies that may help:**
- Apply cold or warm compress
- Stay hydrated
- Get adequate rest
- Practice relaxation techniques
- Maintain regular sleep schedule

**Seek medical attention if:**
- Sudden, severe headache unlike any before
- Headache with fever, stiff neck, confusion
- Headache after head injury
- Progressively worsening headaches
- Headache with vision changes

Would you like specific information about migraine management or prevention strategies?`;
  }

  if (input.includes('cough') || input.includes('throat')) {
    return `Coughs can be symptoms of various conditions. Here's what you should know:

**Types of coughs:**
- Dry cough (no mucus)
- Productive cough (with mucus)
- Chronic cough (lasting over 8 weeks)

**Common causes:**
- Viral infections (common cold, flu)
- Allergies
- Acid reflux
- Environmental irritants

**Home care:**
- Stay hydrated
- Use honey (not for children under 1 year)
- Humidify the air
- Avoid smoke and irritants

**See a healthcare provider if:**
- Cough persists for more than 3 weeks
- Blood in cough
- High fever
- Difficulty breathing
- Chest pain

Is your cough dry or are you producing mucus? This can help determine the best care approach.`;
  }

  // Disease prevention queries
  if (input.includes('prevent') && (input.includes('diabetes') || input.includes('blood sugar'))) {
    return `Diabetes prevention involves lifestyle modifications. Here are evidence-based strategies:

**Dietary changes:**
- Choose whole grains over refined carbs
- Eat plenty of fruits and vegetables
- Limit sugary drinks and processed foods
- Control portion sizes
- Focus on lean proteins and healthy fats

**Physical activity:**
- Aim for 150 minutes of moderate exercise weekly
- Include both cardio and strength training
- Even small amounts of activity help
- Take walks after meals

**Weight management:**
- Maintain a healthy BMI
- Even modest weight loss (5-7%) can be beneficial
- Focus on sustainable lifestyle changes

**Regular monitoring:**
- Get regular blood sugar screenings
- Know your family history
- Monitor blood pressure and cholesterol

**Risk factors to address:**
- Age (risk increases after 45)
- Family history
- Obesity
- Sedentary lifestyle

Would you like specific meal planning tips or exercise recommendations for diabetes prevention?`;
  }

  if (input.includes('flu') || input.includes('influenza')) {
    return `Here's comprehensive information about influenza:

**Common flu symptoms:**
- Sudden onset of fever
- Body aches and chills
- Fatigue and weakness
- Dry cough
- Headache
- Sore throat

**Prevention strategies:**
- Annual flu vaccination (most important)
- Wash hands frequently
- Avoid close contact with sick people
- Cover coughs and sneezes
- Stay home when sick
- Maintain good overall health

**Treatment:**
- Rest and plenty of fluids
- Antiviral medications (if started within 48 hours)
- Fever reducers and pain relievers
- Humidified air

**Seek medical care if:**
- Difficulty breathing or shortness of breath
- Persistent high fever
- Severe headache or neck stiffness
- Symptoms improve then worsen
- You're in a high-risk group

**High-risk groups:**
- Adults over 65
- Pregnant women
- Children under 5
- People with chronic conditions

The flu vaccine is typically 40-60% effective and is recommended annually for everyone 6 months and older.`;
  }

  // Mental health queries
  if (input.includes('stress') || input.includes('anxiety') || input.includes('mental health')) {
    return `Mental health is just as important as physical health. Here's information about stress and anxiety:

**Common stress symptoms:**
- Physical: headaches, muscle tension, fatigue
- Emotional: irritability, anxiety, depression
- Behavioral: changes in appetite, sleep problems

**Stress management techniques:**
- Deep breathing exercises
- Regular physical activity
- Meditation and mindfulness
- Adequate sleep (7-9 hours)
- Social support and connection
- Time management

**When to seek professional help:**
- Feelings interfere with daily life
- Thoughts of self-harm
- Persistent sadness or hopelessness
- Panic attacks
- Substance use to cope

**Resources available:**
- Licensed therapists and counselors
- Support groups
- Crisis hotlines (988 Suicide & Crisis Lifeline)
- Employee assistance programs
- Online therapy platforms

**Immediate help:**
- Crisis Text Line: Text HOME to 741741
- National Suicide Prevention Lifeline: 988
- Emergency services: 911

Remember: Seeking help for mental health is a sign of strength, not weakness. Many effective treatments are available.`;
  }

  // General health maintenance
  if (input.includes('healthy') || input.includes('wellness') || input.includes('prevention')) {
    return `Maintaining good health involves multiple factors. Here's a comprehensive guide:

**Physical health:**
- Regular exercise (150 minutes moderate activity weekly)
- Balanced nutrition with fruits, vegetables, whole grains
- Adequate hydration (8 glasses water daily)
- Quality sleep (7-9 hours nightly)
- Avoid smoking and limit alcohol

**Preventive care:**
- Regular health screenings and checkups
- Vaccinations as recommended
- Dental and eye exams
- Cancer screenings based on age/risk factors
- Monitor blood pressure, cholesterol, blood sugar

**Mental and social wellness:**
- Manage stress effectively
- Maintain social connections
- Practice mindfulness or meditation
- Engage in hobbies and activities you enjoy
- Seek help when needed

**Safety measures:**
- Wear seatbelts and helmets
- Practice safe food handling
- Use sunscreen
- Follow medication instructions
- Keep emergency contacts readily available

**Age-specific considerations:**
- Children: focus on development and immunizations
- Adults: cardiovascular health and cancer screening
- Seniors: fall prevention and cognitive health

Would you like specific information about any of these areas, such as nutrition planning or exercise recommendations?`;
  }

  // Emergency situations
  if (input.includes('emergency') || input.includes('108') || input.includes('urgent')) {
    return `**IMPORTANT: If you're experiencing a medical emergency, call 911 immediately.**

**Call 911 for:**
- Difficulty breathing or shortness of breath
- Chest pain or pressure
- Severe bleeding
- Loss of consciousness
- Suspected stroke (sudden numbness, confusion, severe headache)
- Suspected heart attack
- Severe allergic reactions
- Poisoning
- Severe trauma or injury

**Other emergency resources:**
- Poison Control: 1-800-222-1222
- Crisis Text Line: Text HOME to 741741
- Suicide Prevention Lifeline: 988

**While waiting for emergency services:**
- Stay calm
- Follow dispatcher instructions
- Don't move seriously injured persons unless in immediate danger
- Provide basic first aid if trained
- Gather medical information and medications if possible

**Non-emergency alternatives:**
- Urgent care centers for minor injuries/illnesses
- Telehealth services for consultations
- Your healthcare provider's after-hours line
- Nurse hotlines (often available through insurance)

This AI assistant cannot replace emergency medical services. When in doubt, it's always better to seek immediate professional medical care.`;
  }

  // Default response for general health questions
  return `Thank you for your health question. I'm here to provide general health information and guidance.

**General health recommendations:**
- Maintain a balanced diet rich in fruits, vegetables, and whole grains
- Exercise regularly (at least 150 minutes of moderate activity weekly)
- Get adequate sleep (7-9 hours per night)
- Stay hydrated throughout the day
- Manage stress through healthy coping mechanisms
- Avoid smoking and limit alcohol consumption
- Keep up with regular medical checkups and screenings

**For your specific concern:**
If you're experiencing persistent symptoms or have specific health concerns, I recommend consulting with a healthcare professional who can provide personalized advice based on your medical history and current condition.

**Remember:**
- This information is for educational purposes only
- It doesn't replace professional medical advice
- When in doubt, consult with healthcare providers
- For emergencies, call 911 immediately

Is there a specific health topic you'd like me to provide more detailed information about? I can discuss symptoms, prevention strategies, lifestyle modifications, or when to seek medical care for various conditions.`;
};