// Deontology and medical ethics. Same format as the other content files: in a quiz, the first option is the correct one.
window.LESSONS.push(
 {
  id: 'consent', system: 'research', title: 'Informed consent and research ethics', deck: 'Lecture 1: Informed consent', new: true,
  goal: 'Know the three founding documents of research ethics and what valid consent needs.',
  sections: [
   { h: 'Why consent exists', html: '<p>A drug reaches the market only after <b>clinical trials</b> prove it safe and effective. A clinical trial is any research that uses human beings as subjects.</p><p><b>Informed consent</b> is both an ethical and a legal requirement. The participant learns everything that matters for the decision, then <b>voluntarily</b> confirms they want to take part.</p><p class="key">Consent is a process, not a signature: information first, understanding, then a free decision.</p>' },
   { h: 'Three founding documents', html: '<table><thead><tr><th>Year</th><th>Document</th><th>What it added</th></tr></thead><tbody><tr><td>1947</td><td><b>Nuremberg Code</b></td><td>Written after the trials of Nazi doctors. First major international guide: consent must be <b>voluntary</b>; minimise harm; the subject may <b>withdraw at any time</b>.</td></tr><tr><td>1964</td><td><b>Declaration of Helsinki</b> (World Medical Association)</td><td>12 principles; separates care that benefits the patient from research that may not. Revised 1975, 1983, 1989, 2000, 2008.</td></tr><tr><td>1979</td><td><b>Belmont Report</b></td><td>Three principles: respect for persons, beneficence, justice.</td></tr></tbody></table><p>Consent is voluntary only if the person is <b>able</b> to consent, <b>free from coercion</b> and <b>understands</b> the risks and benefits.</p>' },
   { h: 'The Belmont principles', html: '<ul><li><b>Respect for persons</b>: autonomy and dignity; extra protection for people with reduced autonomy (children, the elderly, disabled people). Informed consent comes from this principle.</li><li><b>Beneficence</b>: protect from harm, maximise benefits, minimise risks.</li><li><b>Justice</b>: share the benefits and burdens of research fairly.</li></ul>' },
   { h: 'What the participant must be told', html: '<ul><li>Their <b>rights</b>, including the right to stop</li><li>The <b>purpose</b> of the study and its <b>procedures</b></li><li>Possible <b>risks and benefits</b></li><li>Expected <b>duration</b></li><li>How far identity and data stay <b>confidential</b>, and who can see the records</li></ul>' },
   { h: 'Rules for obtaining it', html: '<ol><li>The investigator, or a person they designate, obtains it.</li><li>It comes <b>before</b> any non-routine screening or any change in treatment made for the trial.</li><li>No one may be forced to sign, to join or to stay.</li><li>The subject (or legal representative) and the person obtaining consent both <b>sign and date</b> the form.</li><li>A copy of the signed form stays at the site.</li></ol>' },
   { h: 'Children', html: '<table><thead><tr><th>Age</th><th>Needed</th></tr></thead><tbody><tr><td>Under 18</td><td><b>Parental permission</b> (sometimes one parent, sometimes both; rarely waived)</td></tr><tr><td>7 to 17</td><td>Parental permission <b>and the child&#39;s assent</b></td></tr><tr><td>18 and competent</td><td>The person&#39;s own consent</td></tr></tbody></table><p><b>Assent</b> is the child&#39;s own agreement. The form is written at the reading level of the youngest child in the age range. The hard case: parents agree, the child refuses.</p>' },
   { h: 'Kinds of consent', html: '<table><thead><tr><th>Kind</th><th>Meaning</th></tr></thead><tbody><tr><td><b>Implied</b></td><td>Inferred from actions or circumstances; sometimes silence</td></tr><tr><td><b>Express</b></td><td>Stated openly: spoken, gestured or written</td></tr><tr><td><b>Unanimous</b> (general)</td><td>Every party agrees</td></tr><tr><td><b>Informed</b></td><td>Given with a clear understanding of facts and consequences</td></tr><tr><td><b>Verbal</b></td><td>All the elements of written consent are read aloud and agreed aloud</td></tr></tbody></table>' }
  ],
  numHead: 'Dates and ages',
  numbers: [['Nuremberg Code', '1947'], ['Declaration of Helsinki', '1964'], ['Belmont Report', '1979'], ['Assent needed from', '7 years'], ['Adult consent from', '18 years']],
  checks: [],
  cards: [
   ['Name the three founding documents of research ethics, with years.', 'Nuremberg Code 1947, Declaration of Helsinki 1964, Belmont Report 1979.'],
   ['What are the three Belmont principles?', 'Respect for persons, beneficence, justice.'],
   ['Which Belmont principle does informed consent come from?', 'Respect for persons.'],
   ['When is consent voluntary according to the Nuremberg Code?', 'The person can consent, is free from coercion and understands the risks and benefits.'],
   ['From what age must a child give assent?', 'From 7 years (7 to 17), in addition to parental permission.'],
   ['What is implied consent?', 'Consent inferred from a person\'s actions or the circumstances, sometimes from silence.'],
   ['When must consent be obtained in a trial?', 'Before any non-routine screening or any change of treatment made for the trial.']
  ],
  quiz: [
   { q: 'Which document was the first major international guide to research ethics?', o: ['Nuremberg Code', 'Declaration of Helsinki', 'Belmont Report', 'Declaration of Geneva'], e: 'It was written in 1947 after the trials of Nazi doctors.' },
   { q: 'A 12-year-old is asked to join a trial. What is needed?', o: ['Parental permission and the child\'s assent', 'Parental permission only', 'The child\'s assent only', 'The investigator\'s approval only'], e: 'From 7 to 17 years, assent is required as well as parental permission.' },
   { q: 'Which is NOT one of the Belmont principles?', o: ['Confidentiality', 'Justice', 'Beneficence', 'Respect for persons'], e: 'Confidentiality matters, but the three principles are respect for persons, beneficence and justice.' },
   { q: 'Who signs and dates the consent form?', o: ['The subject and the person obtaining consent', 'Only the subject', 'Only the investigator', 'The hospital director'], e: 'Both sign personally; a copy stays at the site.' },
   { q: 'Fair sharing of the benefits and burdens of research is…', o: ['Justice', 'Beneficence', 'Autonomy', 'Assent'], e: 'That is the Belmont principle of justice.' },
   { q: 'What does the Declaration of Helsinki stress?', o: ['The difference between care that benefits the patient and research that may not', 'That trials need no consent in emergencies', 'That children cannot be studied', 'That consent can be implied'], e: 'It was adopted by the World Medical Association in 1964.' }
  ]
 },
 {
  id: 'euthanasia', system: 'life', title: 'Euthanasia and assisted suicide', deck: 'Lecture 2: Euthanasia', new: true,
  goal: 'Define euthanasia precisely, sort the four kinds of action and argue both sides.',
  sections: [
   { h: 'Definition', html: '<p><b>Euthanasia</b>: inducing the death of a <b>competent</b> patient who <b>voluntarily, repeatedly and explicitly</b> asks the doctor to end their life, because of unbearable suffering in the final stage of a lethal disease with no hope of cure.</p><p>The <b>European Association for Palliative Care</b> adds:</p><ul><li>Euthanasia is always <b>active</b>: the patient dies through the doctor&#39;s action.</li><li>It is always <b>voluntary</b>. Ending a life without the patient&#39;s request is <b>murder</b>.</li></ul>' },
   { h: 'Position of the World Medical Association', html: '<ul><li><b>Euthanasia</b>, deliberately ending a patient&#39;s life even at their own or their relatives&#39; request, is <b>unethical</b>.</li><li><b>Physician-assisted suicide</b> is also unethical and must be condemned.</li><li>But refusing treatment is a <b>basic right</b>. A doctor who respects that refusal acts ethically even if the patient dies, and may let the natural process of death follow its course.</li></ul><p class="key">Withdrawing or not starting treatment at the patient&#39;s request is not euthanasia.</p>' },
   { h: 'Four kinds of action', html: '<table><thead><tr><th></th><th>Against the patient&#39;s wishes</th><th>As the patient wishes</th></tr></thead><tbody><tr><td><b>Active</b> (the doctor kills)</td><td>a. Active involuntary</td><td>b. Active voluntary</td></tr><tr><td><b>Passive</b> (the doctor lets die)</td><td>c. Passive involuntary</td><td>d. Passive voluntary: stopping useless treatment</td></tr></tbody></table><p>Medical ethics has traditionally accepted only <b>d</b>: the disease, not the doctor, causes death, and treatment that brings more harm than benefit is pointless. The American Medical Association calls euthanasia incompatible with the doctor&#39;s role as healer, hard to control and a risk to society.</p>' },
   { h: 'Arguments against', html: '<ul><li><b>Religious</b>: life is a divine gift.</li><li><b>Philosophical</b>: human life has no price (Kant); suicide is wrong in itself.</li><li>Incompatible with the healing goal of medicine; good <b>palliative care</b> makes it unnecessary.</li><li>Requests to die often come from poor care or unrecognised psychological needs.</li><li>It desensitises doctors.</li><li><b>Legal</b>: the right to life is fundamental and universal, present from birth. A &quot;right to death&quot; is not present from birth, so it ranks below it. It would also oblige doctors to act as executioners for a few.</li></ul>' },
   { h: 'Arguments for', html: '<ul><li><b>Mercy and compassion</b> towards hopeless suffering. <i>Counter</i>: doctors are there to save life, not to be society&#39;s executioners.</li><li><b>Utilitarian</b> view of the value of life. <i>Counter</i>: the patient&#39;s health is the doctor&#39;s first consideration (Declaration of Geneva).</li><li><b>Autonomy</b> and self-determination: life is a right, not an obligation; a right to a dignified death.</li><li>Protects against lingering painful death, paternalism and unwanted treatment; respects social diversity.</li></ul><p>No serious advocate says doctors must take part: a doctor may refuse for moral or religious reasons. Some argue they should then <b>refer</b> the patient.</p>' },
   { h: 'Where it is legal (course list)', html: '<p>The lecture lists physician-assisted suicide as legal in the <b>Netherlands, Luxembourg, Belgium, Switzerland</b> and the US states of <b>Washington, Oregon and Montana</b>.</p>' },
   { h: 'For the exam essay', html: '<p>The exam asks for <b>your own reasoned position</b> on one topic, in 30 to 45 minutes. Choose a side, give the arguments for it, answer the strongest counter-argument, and say how context (country, war, patient competence) changes your view.</p>' }
  ],
  numHead: 'Key points',
  numbers: [['Kind accepted by medical ethics', 'Passive voluntary'], ['Declaration of Geneva', '1947 (as given in the lecture)'], ['Exam essay', '30–45 minutes, one topic']],
  checks: [['Countries where assisted dying is legal', 'lists the Netherlands, Luxembourg, Belgium, Switzerland and Washington, Oregon, Montana.', 'the list has grown since: Canada, Spain, Austria, New Zealand, Australian states and more US states now allow some form of assisted dying. Check which list the exam expects.'], ['Declaration of Geneva', 'gives 1947.', 'the World Medical Association adopted it in <b>1948</b>.']],
  cards: [
   ['Define euthanasia.', 'Inducing the death of a competent patient who voluntarily, repeatedly and explicitly asks for it because of unbearable suffering in a terminal, incurable disease.'],
   ['Why is "involuntary euthanasia" called murder?', 'Euthanasia requires the patient\'s own request; without it, killing is murder.'],
   ['What does the WMA say about refusing treatment?', 'It is a basic right; respecting it is ethical even if the patient dies.'],
   ['Which of the four kinds of action does medical ethics accept?', 'Passive voluntary: stopping useless treatment as the patient wishes.'],
   ['Give the legal argument against a right to death.', 'The right to life is fundamental and present from birth; a right to death is not, so it ranks lower and would make doctors executioners.'],
   ['Give two arguments for euthanasia.', 'Mercy for hopeless suffering; the patient\'s autonomy and self-determination.'],
   ['Must a doctor take part in assisted suicide where it is legal?', 'No. They may refuse; some argue they should refer.']
  ],
  quiz: [
   { q: 'Withdrawing useless treatment at a competent patient\'s request is…', o: ['Passive voluntary, accepted by medical ethics', 'Active voluntary euthanasia', 'Passive involuntary', 'Murder'], e: 'The disease causes death, and the patient asked.' },
   { q: 'According to the EAPC, euthanasia is always…', o: ['Active and voluntary', 'Passive and voluntary', 'Active or passive', 'Decided by relatives'], e: 'Without the patient\'s request it is murder, and the doctor actively causes death.' },
   { q: 'The WMA considers physician-assisted suicide…', o: ['Unethical', 'Ethical if the patient is competent', 'Ethical in terminal disease', 'A matter for each hospital'], e: 'It is condemned like euthanasia.' },
   { q: 'Which is an argument against euthanasia?', o: ['Good palliative care makes it unnecessary', 'It respects autonomy', 'It protects against paternalism', 'Life is a right, not an obligation'], e: 'The other three are arguments for it.' },
   { q: 'A doctor lets a patient die against the patient\'s wishes. This is…', o: ['Passive involuntary', 'Passive voluntary', 'Active involuntary', 'Active voluntary'], e: 'Letting die is passive; against the wishes is involuntary.' }
  ]
 },
 {
  id: 'beginning', system: 'life', title: 'Bioethics at the beginning of life', deck: 'Bioethics in the beginning of life', new: true,
  goal: 'Know reproductive rights, the status of the embryo and how to handle mother–fetus conflicts.',
  sections: [
   { h: 'Reproductive rights', html: '<p>Legal rights and freedoms relating to reproduction and reproductive health.</p><ul><li>The <b>Proclamation of Teheran</b> first recognised that parents may decide freely the number and spacing of their children.</li><li>The only treaty recognising women&#39;s reproductive rights is <b>CEDAW</b> (Convention on the Elimination of all forms of Discrimination Against Women), <b>1979</b>.</li></ul><p>They include: safe abortion; birth control; access to reproductive care, including <b>assisted reproductive technologies</b> (medically assisted procreation) for infertility; prenatal screening; information about choices and sexually transmitted infections; and freedom from forced sterilisation, abortion or contraception and from practices such as female genital mutilation.</p>' },
   { h: 'Abortion: two balances', html: '<table><thead><tr><th></th><th>One side</th><th>Other side</th></tr></thead><tbody><tr><td><b>Ethical</b></td><td>Loyalty to the mother as a patient</td><td>Non-maleficence to the unborn</td></tr><tr><td><b>Legal</b></td><td>Liberty and autonomy</td><td>The right to life</td></tr></tbody></table>' },
   { h: 'Status of the embryo', html: '<p>In embryology, the embryo becomes a <b>fetus 8 to 12 weeks</b> after conception. Views on when a human being gains moral status (<b>ensoulment</b>) differ:</p><ul><li>At conception</li><li>At 8 cells (day 3), because of developmental competence</li><li>At 21 days, when the heart begins to beat</li><li>At birth (40 weeks)</li><li>After birth, once the infant is independent of the mother</li></ul><p>Some religious views hold that destroying an embryo is always wrong, whatever the benefit.</p>' },
   { h: 'Mother–fetus conflict', html: '<p>Usually there is none. When there is:</p><ul><li><b>Ethically</b>, the doctor has a <b>double loyalty</b>: fidelity to the mother who trusts them, and non-maleficence to the fetus.</li><li><b>Legally</b>, the mother&#39;s autonomy and rights stand against the fetus&#39;s interests.</li></ul><p>Fetal therapy always carries some risk for the mother without direct benefit to her, so it must not be presented as indicated for both. Most women accept it; if one refuses, respect her <b>autonomy</b> and do no harm.</p><p><b>Viability</b>: the physical capacity to live without the mother&#39;s body.</p>' },
   { h: 'After birth: the child', html: '<p>Parents may not deny a child care that is likely to prevent substantial harm. If needed, the doctor seeks a <b>court order</b> or child protective services. The child is under a double authority: the legal parent and the <b>state</b>, since every person born alive is a citizen. Still respect the family&#39;s beliefs.</p>' }
  ],
  numHead: 'Dates and stages',
  numbers: [['CEDAW', '1979'], ['Embryo becomes fetus', '8–12 weeks'], ['Heart begins to beat', 'about 21 days'], ['8-cell stage', 'day 3']],
  checks: [],
  cards: [
   ['Which treaty is the only one recognising women\'s reproductive rights?', 'CEDAW, 1979.'],
   ['What did the Proclamation of Teheran first recognise?', 'Parents\' right to decide freely the number and spacing of their children.'],
   ['State the ethical balance in abortion.', 'Loyalty to the mother as patient versus non-maleficence to the unborn.'],
   ['What is the doctor\'s "double loyalty" in pregnancy?', 'Fidelity to the mother and non-maleficence to the fetus.'],
   ['Define viability.', 'The physical capacity to live without the mother\'s bodily support.'],
   ['Parents refuse life-saving care for their child. What does the doctor do?', 'Seek a court order or child protective services, while respecting the family\'s beliefs.']
  ],
  quiz: [
   { q: 'A pregnant woman refuses a fetal therapy. The doctor should…', o: ['Respect her autonomy and avoid harm', 'Treat anyway, since the fetus benefits', 'Ask the father to consent', 'Obtain a court order at once'], e: 'Fetal therapy carries risk for her without direct benefit, so her refusal stands.' },
   { q: 'When does the embryo become a fetus?', o: ['8–12 weeks after conception', 'Day 3', 'At 21 days', 'At viability'], e: 'This is the embryological definition used in the lecture.' },
   { q: 'Which is NOT listed as a reproductive right?', o: ['The right to choose the sex of every child', 'Access to assisted reproduction', 'Freedom from forced sterilisation', 'Prenatal screening'], e: 'The others are in the course list.' },
   { q: 'Why does the state share authority over a born child?', o: ['Every person born alive is a citizen', 'Parents lose rights at birth', 'Hospitals are state property', 'Only in emergencies'], e: 'The child is under the double authority of parent and state.' }
  ]
 },
 {
  id: 'rights', system: 'rights', title: 'Patient rights and the doctor–patient relationship', deck: 'Lecture 3: Doctor–patient relationship. Legal values', new: true,
  goal: 'List the rights in the WMA Declaration on the Rights of the Patient and their limits.',
  sections: [
   { h: 'Fundamental rights', html: '<p>They set minimum standards so that each person is treated with dignity. A fundamental right is:</p><ul><li><b>Natural</b>: exists before our birth</li><li><b>Equal</b>: the same for every human</li><li><b>Inalienable</b>: its value does not change during life</li><li><b>Universal</b>: valid everywhere</li></ul>' },
   { h: 'Good quality care', html: '<ul><li>Appropriate care for everyone, without discrimination.</li><li>A doctor free to judge clinically and ethically without outside interference.</li><li>Treatment in the patient&#39;s best interest, by accepted principles; doctors guard quality.</li><li>Scarce treatment: a <b>fair selection</b> based on medical criteria only.</li><li><b>Continuity</b>: the doctor may not stop needed treatment without helping the patient find other care.</li></ul>' },
   { h: 'Choice and self-determination', html: '<ul><li>Choose and change doctor and hospital, public or private; ask for a <b>second opinion</b> at any stage.</li><li>A mentally competent adult may give or <b>withhold consent</b> to any test or treatment, after learning its purpose, meaning and the effect of refusing.</li><li>May refuse to take part in research or teaching.</li></ul>' },
   { h: 'Information', html: '<ul><li>Access to their own records and full information on their health.</li><li>Information about a <b>third party</b> is not given without that person&#39;s consent.</li><li>Exceptionally withheld if it would seriously endanger the patient&#39;s life or health.</li><li>Given in a way suited to the patient&#39;s culture and understanding.</li><li>The <b>right not to know</b>, on explicit request, unless another person&#39;s life needs protecting.</li><li>The patient chooses who else is informed.</li></ul>' },
   { h: 'Other rights', html: '<ul><li><b>Confidentiality</b></li><li><b>Health education</b>: healthy lifestyles, prevention and early detection; personal responsibility; doctors take part actively.</li><li><b>Dignity</b>: privacy, culture and values respected; relief of suffering; humane terminal care.</li><li><b>Religious assistance</b>: to receive or decline spiritual comfort, including a minister of their faith.</li></ul>' }
  ],
  numHead: 'Key points',
  numbers: [['Qualities of a fundamental right', '4: natural, equal, inalienable, universal'], ['Source', 'WMA Declaration on the Rights of the Patient']],
  checks: [],
  cards: [
   ['Name the four qualities of a fundamental right.', 'Natural, equal, inalienable, universal.'],
   ['When may information be withheld from a patient?', 'Exceptionally, when it would seriously endanger their life or health.'],
   ['Can a patient refuse to be informed?', 'Yes, on explicit request, unless another person\'s life needs protecting.'],
   ['How must a scarce treatment be allocated?', 'By a fair procedure based on medical criteria, without discrimination.'],
   ['May a doctor simply stop treating a patient?', 'Not while treatment is indicated, unless the patient gets help and time to arrange other care.'],
   ['May a patient refuse to take part in teaching?', 'Yes.']
  ],
  quiz: [
   { q: 'A patient asks not to be told the diagnosis. The doctor…', o: ['Respects it, unless another person\'s life is at risk', 'Must tell anyway', 'Tells the family instead without asking', 'Refers the patient elsewhere'], e: 'The right not to know is in the WMA declaration.' },
   { q: '"Inalienable" means a right…', o: ['Does not change during life', 'Exists before birth', 'Is the same for everyone', 'Applies everywhere'], e: 'Natural = before birth, equal = everyone, universal = everywhere.' },
   { q: 'A record contains information about the patient\'s brother. It is…', o: ['Not given without the brother\'s consent', 'Always given', 'Given only to the family doctor', 'Destroyed'], e: 'Third-party information needs that person\'s consent.' },
   { q: 'Which right lets a patient ask another doctor\'s view at any stage?', o: ['Freedom of choice', 'Self-determination', 'Dignity', 'Health education'], e: 'Freedom of choice includes a second opinion.' }
  ]
 },
 {
  id: 'abuse', system: 'rights', title: 'Negligence and abuse', deck: 'Abuse', new: true,
  goal: 'Separate negligence from malpractice and know when abuse must be reported.',
  sections: [
   { h: 'Negligence', html: '<p>An act or omission by a doctor or health worker that departs from the <b>accepted standard of care</b>.</p><table><thead><tr><th>Intent</th><th>Course name</th></tr></thead><tbody><tr><td>Intentional</td><td>Malpractice</td></tr><tr><td>Unintentional</td><td>Medical negligence</td></tr></tbody></table>' },
   { h: 'The impaired colleague', html: '<p>A health worker who puts patients at risk must be removed from contact with them. Risks include infectious disease, substance use, depression or other mental illness, and incompetence. Insist they take time off; tell their superiors if needed.</p><p class="key">The patient comes before professional solidarity.</p>' },
   { h: 'Abuse', html: '<p>Tissue injury, neglect, sexual exploitation and mental cruelty.</p><table><thead><tr><th></th><th>Child</th><th>Elderly</th><th>Domestic (partner)</th></tr></thead><tbody><tr><td>Most frequent</td><td>Physical, neglect</td><td>Neglect; mental, financial</td><td>Physical</td></tr><tr><td>Abuser</td><td>Often female</td><td>The caregiver</td><td>Usually male</td></tr><tr><td><b>Must report</b></td><td><b>Yes</b></td><td><b>Yes</b></td><td>No</td></tr><tr><td>Doctor</td><td>Protect, then report</td><td>Protect, then report</td><td>Counsel and inform about shelters</td></tr></tbody></table><p>Abused partners often identify with the abuser and blame themselves.</p>' },
   { h: 'Child abuse', html: '<ul><li>Reporting is <b>mandatory up to 18 years</b>; not reporting is a criminal offence.</li><li>A report made in good faith that proves wrong does not make the doctor liable.</li><li><b>First separate</b> the child from the parents, then report.</li><li>Most physical abuse shows as bruises, burns and cuts; sometimes there is no sign.</li><li>Red flags: fractures in the first year of life, sexually transmitted infections, injuries whose explanation does not fit, injuries in protected areas of the limbs or trunk.</li><li><b>Child sexual abuse</b>: sexual contact between a minor (under 18) and a person at least 5 years older.</li></ul>' }
  ],
  numHead: 'Key points',
  numbers: [['Child abuse reportable until', '18 years'], ['Age gap defining child sexual abuse', '5 years or more']],
  checks: [],
  cards: [
   ['Define negligence.', 'An act or omission departing from the accepted standard of care.'],
   ['Intentional versus unintentional negligence?', 'Intentional = malpractice; unintentional = medical negligence.'],
   ['Which abuse is NOT mandatory to report?', 'Domestic (partner) abuse: counsel and inform about shelters instead.'],
   ['What is the first step in suspected child abuse?', 'Separate and protect the child, then report.'],
   ['Is the doctor liable if a report proves wrong?', 'No, they are protected.'],
   ['Who usually abuses the elderly?', 'The caregiver.'],
   ['A colleague works while impaired. What comes first?', 'The patient: remove the colleague from patient contact.']
  ],
  quiz: [
   { q: 'A 4-month-old has a fracture with an explanation that does not fit. First step?', o: ['Protect the child, then report', 'Discuss with the parents first', 'Wait for a second injury', 'Report only if sure'], e: 'Reporting is mandatory and a good-faith report is protected.' },
   { q: 'A woman reports violence from her husband. The doctor should…', o: ['Inform her about shelters and counselling', 'Report to the police without her consent', 'Contact the husband', 'Do nothing'], e: 'Domestic abuse of an adult is not mandatory to report.' },
   { q: 'Intentional deviation from the standard of care is called…', o: ['Malpractice', 'Medical negligence', 'Abuse', 'Omission'], e: 'In this course, unintentional is "medical negligence".' },
   { q: 'Who is the usual abuser of an elderly person?', o: ['The caregiver', 'A stranger', 'A doctor', 'A neighbour'], e: 'Neglect, mental and financial abuse are common.' }
  ]
 }
);
