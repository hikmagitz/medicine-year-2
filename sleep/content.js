// Sleep physiology lessons added in December. The other sleep and senses lessons live in physiology/content-2.js.
window.LESSONS.push(
 {
  id: 'insomnia', system: 'rest', title: 'Insomnia', deck: 'Sleep physiology, course 5: Insomnia', new: true,
  goal: 'Define and classify insomnia, explain it with the 3 P model and give the rules of sleep hygiene.',
  sections: [
   { h: 'Definition', html: '<p>Difficulty sleeping at night <b>and</b> impaired functioning during the day:</p><ul><li>Difficulty <b>falling</b> asleep</li><li>Difficulty <b>staying</b> asleep</li><li><b>Early-morning</b> awakening</li><li><b>Non-restorative</b> sleep</li></ul><p>Lasting at least 1 month = <b>chronic</b> (course definition).</p>' },
   { h: 'Types', html: '<table><thead><tr><th>Type</th><th>Meaning</th></tr></thead><tbody><tr><td><b>Comorbid</b> (secondary)</td><td>A medical or psychiatric condition coexists</td></tr><tr><td>From a <b>primary sleep disorder</b></td><td>Restless legs, periodic limb movements, obstructive or central apnea, Cheyne–Stokes breathing, narcolepsy, delayed sleep phase, shift work</td></tr><tr><td><b>Primary</b></td><td>No coexisting disorder</td></tr></tbody></table><p><b>Comorbid causes</b>: heart failure, stroke, asthma, <b>COPD</b>, ulcer and reflux, diabetes, renal failure, Alzheimer and Parkinson disease, pain (arthritis, fibromyalgia), nocturia, menopause, cancer; anxiety, depression, schizophrenia, alcohol and drugs.</p><p>In COPD: mucus, cough and dyspnoea while awake; in REM sleep hypoventilation, lower functional residual capacity, worse V/Q mismatch and hypoxaemia wake the patient.</p>' },
   { h: 'Primary insomnia', html: '<table><thead><tr><th>Form</th><th>Feature</th></tr></thead><tbody><tr><td><b>Psychophysiological</b></td><td>Hyperarousal and learned associations that prevent sleep</td></tr><tr><td><b>Inadequate sleep hygiene</b></td><td>Lifestyle and activities that disturb sleep</td></tr><tr><td><b>Idiopathic</b></td><td>Lifelong, from infancy or early childhood</td></tr><tr><td><b>Paradoxical</b></td><td>Severe complaint without objective evidence of poor sleep (sleep state misperception)</td></tr><tr><td><b>Adjustment</b></td><td>Short-term, after an identifiable stressor</td></tr></tbody></table>' },
   { h: 'The 3 P model (Spielman)', html: '<table><thead><tr><th>Factor</th><th>Question</th><th>Examples</th></tr></thead><tbody><tr><td><b>Predisposing</b></td><td>Who is prone?</td><td>Genes, <b>hyperarousal</b> (the key factor), depression, tendency to worry and ruminate</td></tr><tr><td><b>Precipitating</b></td><td>What triggers it?</td><td>Acute stress, medical or psychiatric illness, medication</td></tr><tr><td><b>Perpetuating</b></td><td>What keeps it going?</td><td>False beliefs about sleep, staying awake in bed, more time in bed, worrying about insomnia</td></tr></tbody></table><p>Hyperarousal is somatic, cortical and cognitive. Patients may misjudge their sleep, overestimating time awake.</p><p class="key">Treat the perpetuating factors: they are what you can change.</p>' },
   { h: 'Blue light', html: '<p>Short wavelength, high energy. The brain cannot tell sunlight from screen light: blue light hits the <b>melanopsin</b> cells of the retina and suppresses <b>melatonin</b>, signalling daytime.</p><p>Limit evening social media to 30 minutes; no devices at meals; a cut-off time for screens; paper books; TV and phone out of the bedroom; do-not-disturb mode; a classic alarm clock; no screen time as a reward.</p>' },
   { h: 'Assessment', html: '<ul><li><b>Sleep questionnaires</b> and diaries</li><li><b>Actigraphy</b>: a wrist device recording movement over days; shows irregular, fragmented rest in insomnia</li><li><b>Polysomnography and hypnogram</b> when a primary sleep disorder is suspected</li></ul>' },
   { h: '10 rules of sleep hygiene', html: '<ol><li>Same bedtime and wake time every day.</li><li>Naps no longer than <b>45 minutes</b>.</li><li>No heavy drinking or smoking in the <b>4 hours</b> before bed.</li><li>No caffeine in the <b>6 hours</b> before bed (tea, chocolate, some juices too).</li><li>No heavy, spicy or sugary food in the 4 hours before bed; a light snack is fine.</li><li>Exercise regularly, but not just before bed.</li><li>Comfortable bed linen.</li><li>The right temperature and a ventilated room.</li><li>Quiet and as dark as possible.</li><li>The bed is only for sleep, not for work or play.</li></ol>' }
  ],
  numHead: 'Numbers to know',
  numbers: [['Chronic insomnia (course)', 'at least 1 month'], ['Longest nap', '45 min'], ['No caffeine before bed', '6 h'], ['No alcohol, smoking or heavy food before bed', '4 h'], ['Evening social media', '30 min at most']],
  checks: [['Duration of chronic insomnia', 'defines chronic insomnia as lasting at least 1 month.', 'ICSD-3 and DSM-5 require symptoms at least <b>3 nights a week for 3 months</b>.']],
  cards: [
   ['Four complaints that define insomnia?', 'Difficulty falling asleep, staying asleep, early waking, non-restorative sleep, with daytime impairment.'],
   ['The 3 P model of insomnia?', 'Predisposing, precipitating, perpetuating factors (Spielman).'],
   ['Key predisposing factor of insomnia?', 'Hyperarousal.'],
   ['Give two perpetuating factors.', 'Staying awake in bed, more time in bed, false beliefs about sleep, worrying about insomnia.'],
   ['What is paradoxical insomnia?', 'A complaint of severe insomnia without objective evidence of abnormal sleep.'],
   ['How does blue light disturb sleep?', 'It stimulates melanopsin cells and suppresses melatonin.'],
   ['How long before bed should caffeine stop?', '6 hours.'],
   ['Maximum nap length in sleep hygiene?', '45 minutes.'],
   ['What does actigraphy record?', 'Wrist movement over several days, to estimate rest and activity.']
  ],
  quiz: [
   { q: 'Insomnia that started in early childhood and has lasted all life is…', o: ['Idiopathic', 'Adjustment', 'Paradoxical', 'Psychophysiological'], e: 'Adjustment insomnia is short and follows a stressor.' },
   { q: 'Spending more time in bed to "catch up" is a…', o: ['Perpetuating factor', 'Predisposing factor', 'Precipitating factor', 'Protective factor'], e: 'It keeps insomnia going.' },
   { q: 'A patient reports barely sleeping, but polysomnography is normal. This is…', o: ['Paradoxical insomnia', 'Idiopathic insomnia', 'Sleep apnoea', 'Narcolepsy'], e: 'Sleep state misperception.' },
   { q: 'Which is NOT a sleep hygiene rule?', o: ['Use the bed to work so you relax there', 'Same wake time every day', 'No caffeine 6 h before bed', 'Keep the room dark'], e: 'The bed should be for sleep only.' },
   { q: 'Why does an evening on the phone delay sleep?', o: ['Blue light suppresses melatonin', 'It raises body temperature', 'It lowers cortisol', 'It increases adenosine'], e: 'The brain reads blue light as daylight.' }
  ]
 }
);
