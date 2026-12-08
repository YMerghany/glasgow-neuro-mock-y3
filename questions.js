/*
 * The paper. Replace this file to change the mock; nothing else needs to change.
 *
 * Glasgow Neuro Year 3 December mock: 75 questions in shuffled order.
 * The comment above each question says which section of the committee's
 * document it came from and its number in that section.
 *
 * Each question:
 *   stem     the question text. Leave a blank line between paragraphs.
 *            Lines written as  Label | value | range  become a small table,
 *            and a line ending in ":" just above them becomes its heading.
 *   options  two to five options, lettered A to E, shown in this order.
 *   answer   the letter of the correct option.
 *   rationale_correct / rationale_distractors / summary   the explanation
 *            shown in the review after submitting. In rationale_correct a
 *            blank line starts a new paragraph and lines starting with "- "
 *            become a bullet list.
 *   group    optional. Questions sharing a group are scored together in the
 *            "By topic" bars of the review. Never shown during the exam.
 *   topic    optional. A short label shown in the review only.
 *   image / image_caption   optional. A file in the images folder.
 *
 * Change `id` whenever the questions change, so nobody resumes an old attempt.
 */
window.MOCK_PAPER = {
  id: "gn-mock-y3-2026-12-v1",
  title: "Glasgow Neuro Year 3 Mock",
  durationMinutes: 90,

  // Collecting results. resultsUrl is the Google Sheet web app address that
  // receives each finished attempt. While it is empty nothing is sent and
  // everything stays on the student's device.
  collectEmail: true,
  resultsUrl:
    "https://script.google.com/macros/s/AKfycbwdmAMA3q4Ao18tw1gZNHihJdfEeZe9SR2JIprrB09LPhp5S_U7RI24R-gH7-09Nz0J/exec",

  // Asked under the email box on the start screen. The student must choose
  // Yes or No to start. The answer goes to the results sheet in a column
  // named "Feedback: " followed by sheetLabel.
  consent: {
    question:
      "Do you consent to the use of your answers for research or service evaluation purposes? (All your results will be anonymised.)",
    sheetLabel: "Consent for research or service evaluation",
  },

  // Asked after submitting and before the score is shown.
  //   type "rating": a scale from min to max.   type "text": a comment box.
  //   Ratings must be answered to see the score. Text boxes are optional
  //   unless they say required: true; a required box tells the student to
  //   type N/A if they have nothing to say.
  //   heading: optional, shown above the question to start a new section.
  //   Each label becomes a column in the results sheet, so keep them different.
  feedback: [
    {
      id: "conf_before_cardio",
      type: "rating",
      heading:
        "Rate your confidence in each topic BEFORE sitting this mock, from 1 (very poor) to 5 (very high)",
      label: "Cardiology, before the mock",
      lowLabel: "Very poor",
      highLabel: "Very high",
    },
    {
      id: "conf_before_resp",
      type: "rating",
      label: "Respiratory, before the mock",
      lowLabel: "Very poor",
      highLabel: "Very high",
    },
    {
      id: "conf_before_haem",
      type: "rating",
      label: "Haematology, before the mock",
      lowLabel: "Very poor",
      highLabel: "Very high",
    },
    {
      id: "conf_before_id",
      type: "rating",
      label: "Infectious disease, before the mock",
      lowLabel: "Very poor",
      highLabel: "Very high",
    },
    {
      id: "conf_before_gi",
      type: "rating",
      label: "Gastroenterology, before the mock",
      lowLabel: "Very poor",
      highLabel: "Very high",
    },
    {
      id: "conf_before_liver",
      type: "rating",
      label: "Liver, before the mock",
      lowLabel: "Very poor",
      highLabel: "Very high",
    },
    {
      id: "conf_before_derm",
      type: "rating",
      label: "Dermatology, before the mock",
      lowLabel: "Very poor",
      highLabel: "Very high",
    },
    {
      id: "conf_before_msk",
      type: "rating",
      label: "Musculoskeletal, before the mock",
      lowLabel: "Very poor",
      highLabel: "Very high",
    },
    {
      id: "conf_before_breast",
      type: "rating",
      label: "Breast, before the mock",
      lowLabel: "Very poor",
      highLabel: "Very high",
    },
    {
      id: "conf_before_fgu",
      type: "rating",
      label: "Female genitourinary, before the mock",
      lowLabel: "Very poor",
      highLabel: "Very high",
    },
    {
      id: "conf_before_nephro",
      type: "rating",
      label: "Nephrology, before the mock",
      lowLabel: "Very poor",
      highLabel: "Very high",
    },
    {
      id: "conf_before_neuro",
      type: "rating",
      label: "Neurology, before the mock",
      lowLabel: "Very poor",
      highLabel: "Very high",
    },
    {
      id: "conf_before_endo",
      type: "rating",
      label: "Endocrinology, before the mock",
      lowLabel: "Very poor",
      highLabel: "Very high",
    },
    {
      id: "conf_before_genetics",
      type: "rating",
      label: "Genetics, before the mock",
      lowLabel: "Very poor",
      highLabel: "Very high",
    },
    {
      id: "conf_before_gpm",
      type: "rating",
      label: "General pathological mechanisms, before the mock",
      lowLabel: "Very poor",
      highLabel: "Very high",
    },
    {
      id: "conf_before_immuno",
      type: "rating",
      label: "Immunology, before the mock",
      lowLabel: "Very poor",
      highLabel: "Very high",
    },
    {
      id: "conf_after_cardio",
      type: "rating",
      heading:
        "Rate your confidence in each topic AFTER sitting this mock, from 1 (very poor) to 5 (very high)",
      label: "Cardiology, after the mock",
      lowLabel: "Very poor",
      highLabel: "Very high",
    },
    {
      id: "conf_after_resp",
      type: "rating",
      label: "Respiratory, after the mock",
      lowLabel: "Very poor",
      highLabel: "Very high",
    },
    {
      id: "conf_after_haem",
      type: "rating",
      label: "Haematology, after the mock",
      lowLabel: "Very poor",
      highLabel: "Very high",
    },
    {
      id: "conf_after_id",
      type: "rating",
      label: "Infectious disease, after the mock",
      lowLabel: "Very poor",
      highLabel: "Very high",
    },
    {
      id: "conf_after_gi",
      type: "rating",
      label: "Gastroenterology, after the mock",
      lowLabel: "Very poor",
      highLabel: "Very high",
    },
    {
      id: "conf_after_liver",
      type: "rating",
      label: "Liver, after the mock",
      lowLabel: "Very poor",
      highLabel: "Very high",
    },
    {
      id: "conf_after_derm",
      type: "rating",
      label: "Dermatology, after the mock",
      lowLabel: "Very poor",
      highLabel: "Very high",
    },
    {
      id: "conf_after_msk",
      type: "rating",
      label: "Musculoskeletal, after the mock",
      lowLabel: "Very poor",
      highLabel: "Very high",
    },
    {
      id: "conf_after_breast",
      type: "rating",
      label: "Breast, after the mock",
      lowLabel: "Very poor",
      highLabel: "Very high",
    },
    {
      id: "conf_after_fgu",
      type: "rating",
      label: "Female genitourinary, after the mock",
      lowLabel: "Very poor",
      highLabel: "Very high",
    },
    {
      id: "conf_after_nephro",
      type: "rating",
      label: "Nephrology, after the mock",
      lowLabel: "Very poor",
      highLabel: "Very high",
    },
    {
      id: "conf_after_neuro",
      type: "rating",
      label: "Neurology, after the mock",
      lowLabel: "Very poor",
      highLabel: "Very high",
    },
    {
      id: "conf_after_endo",
      type: "rating",
      label: "Endocrinology, after the mock",
      lowLabel: "Very poor",
      highLabel: "Very high",
    },
    {
      id: "conf_after_genetics",
      type: "rating",
      label: "Genetics, after the mock",
      lowLabel: "Very poor",
      highLabel: "Very high",
    },
    {
      id: "conf_after_gpm",
      type: "rating",
      label: "General pathological mechanisms, after the mock",
      lowLabel: "Very poor",
      highLabel: "Very high",
    },
    {
      id: "conf_after_immuno",
      type: "rating",
      label: "Immunology, after the mock",
      lowLabel: "Very poor",
      highLabel: "Very high",
    },
    {
      id: "useful",
      type: "rating",
      heading: "About the mock",
      label: "How useful was this mock for your Year 3 exam preparation?",
      lowLabel: "Not useful",
      highLabel: "Very useful",
    },
    {
      id: "difficulty",
      type: "rating",
      label: "How did you find the overall difficulty?",
      lowLabel: "Very easy",
      highLabel: "Very hard",
    },
    {
      id: "time_allowed",
      type: "rating",
      label: "How did you find the time allowed (90 minutes for 75 questions)?",
      lowLabel: "Very low",
      highLabel: "Very comfortable",
    },
    {
      id: "reflects_teaching",
      type: "rating",
      label: "How well did the questions reflect what you've been taught in Year 3?",
      lowLabel: "Not at all",
      highLabel: "Very closely",
    },
    {
      id: "unclear_questions",
      type: "text",
      heading: "Anything to tell us?",
      label: "Were any questions unclear, or do you think an answer is wrong? Please give the question number.",
    },
    {
      id: "topics_next",
      type: "text",
      label: "Any topics you'd like Glasgow Neuro to cover next?",
    },
    {
      id: "other_comments",
      type: "text",
      label: "Any other comments?",
    },
  ],

  questions: [
    // 1. Immuno Q1
    {
      type: "sba",
      group: "Immunology",
      topic: "IL-13 in type 2 asthma",
      stem: "A 24-year-old woman with severe asthma is reviewed in a specialist asthma clinic. Despite good inhaler technique and adherence to high-dose inhaled corticosteroid/long-acting β2-agonist therapy and montelukast, she has needed four courses of oral prednisolone in the past year. Blood eosinophil count is 0.6 × 10⁹/L and fractional exhaled nitric oxide (FeNO) is 62 ppb (raised).\n\nShe agrees to take part in a research study. A bronchial biopsy shows goblet cell hyperplasia, thickening of the reticular basement membrane (subepithelial fibrosis) and a marked increase in airway smooth muscle mass. Airway smooth muscle cells grown from the biopsy contract more strongly than control cells when exposed to methacholine.\n\nWhich of the following cytokines is the primary driver of airway smooth muscle hypercontractility and hypertrophy in this patient?",
      options: {
        A: "Interleukin-4",
        B: "Interleukin-5",
        C: "Interleukin-13",
        D: "Interleukin-10",
        E: "Interleukin-17A",
      },
      answer: "C",
      rationale_correct:
        "IL-13 is the main effector cytokine of type 2 (Th2) airway inflammation acting on structural cells of the airway. It is released by Th2 cells and type 2 innate lymphoid cells (ILC2s).\n\nIL-13 signals through the type II receptor (IL-4Rα + IL-13Rα1), which activates STAT6. On airway smooth muscle this:\n- Increases contractility: it increases RhoA/Rho-kinase and calcium sensitivity, and upregulates CD38, which raises intracellular calcium. This makes the muscle hyper-responsive to bronchoconstrictors (airway hyperresponsiveness).\n- Drives smooth muscle proliferation and hypertrophy (airway remodelling).\n\nIL-13 also causes goblet cell hyperplasia and mucus hypersecretion (MUC5AC), subepithelial fibrosis (via TGF-β and fibroblast activation), and induces nitric oxide synthase in epithelium, which is the reason FeNO is raised in type 2 asthma.\n\nWhat do you need to know?\n- Biologics: dupilumab blocks IL-4Rα (so blocks both IL-4 and IL-13), tezepelumab blocks TSLP (upstream alarmin), omalizumab is anti-IgE.\n- Mnemonic \"Hot T-Bone stEAK\": IL-1 fever (Hot), IL-2 T-cell growth, IL-3 Bone marrow, IL-4 IgE, IL-5 IgA and eosinophils, IL-6 aKute-phase proteins.",
      rationale_distractors: {
        A: "IL-4 drives naïve T cells to become Th2 cells and causes B-cell class switching to IgE. It shares part of the receptor with IL-13 (IL-4Rα), but IL-13 is the main cytokine acting on airway smooth muscle and epithelium.",
        B: "IL-5 is responsible for eosinophil growth, activation and survival. It is targeted by mepolizumab/reslizumab (anti-IL-5) and benralizumab (anti-IL-5 receptor).",
        D: "IL-10 is an anti-inflammatory cytokine from regulatory T cells. It dampens the immune response.",
        E: "IL-17A is a Th17 cytokine that recruits neutrophils. It is linked to neutrophilic, steroid-resistant asthma, not this eosinophilic type 2 picture.",
      },
    },

    // 2. Haem Q1
    {
      type: "sba",
      group: "Haematology",
      topic: "Beta-thalassaemia trait in pregnancy",
      stem: "A 27-year-old woman attends her booking appointment with the midwife at 10 weeks pregnant. This is her first pregnancy. She has been feeling more tired than usual, which she puts down to being pregnant, but otherwise feels well. She has no history of heavy periods, and her diet includes meat most days.\n\nHer past medical history is unremarkable. She mentions that a previous GP told her she had \"low blood\" a few years ago and prescribed iron tablets, which she took for three months. A repeat blood test afterwards showed no change. Her family is originally from Pakistan.\n\nOn examination, she looks well, with mild conjunctival pallor. There is no jaundice or hepatosplenomegaly. Her booking bloods are shown below.\n\nBooking bloods:\nHb | 104 g/L | 115-165 g/L\nMCV | 62 fL | 80-100 fL\nMCH | 20 pg | 27-32 pg\nRed cell count | 5.9 × 10¹²/L | 3.8-5.8 × 10¹²/L\nWCC | 7.8 × 10⁹/L | 4.0-11.0 × 10⁹/L\nPlatelets | 265 × 10⁹/L | 150-400 × 10⁹/L\nFerritin | 85 µg/L | 15-150 µg/L\nSerum B12 | 410 ng/L | 190-900 ng/L\nSerum folate | 9.2 µg/L | 3.0-20.0 µg/L\n\nWhat is the most appropriate next step?",
      options: {
        A: "Start oral ferrous sulfate",
        B: "Repeat ferritin in 4 weeks",
        C: "Check serum B12 and folate",
        D: "Haemoglobin electrophoresis (HPLC) and offer partner testing",
        E: "Refer for bone marrow biopsy",
      },
      answer: "D",
      rationale_correct:
        "This patient most likely has beta-thalassaemia trait. Her Hb is only mildly low (104 g/L), but her microcytosis is marked, with an MCV of 62 fL and an MCH of 20 pg. Her red cell count is raised (5.9 × 10¹²/L) and her ferritin is normal (85 µg/L). Iron deficiency would give a low red cell count and a low ferritin. The Mentzer index (MCV ÷ RBC) is 62 ÷ 5.9 ≈ 10.5. A value below 13 suggests thalassaemia trait rather than iron deficiency.\n\nHPLC would show a raised HbA2 (>3.5%) in beta-thalassaemia trait. Alpha-thalassaemia trait has a normal HbA2 and needs DNA testing to confirm. Under the NHS antenatal screening programme, if the mother is a carrier, her partner is offered testing. If both are carriers, the baby has a 1 in 4 chance of beta-thalassaemia major, so prenatal diagnosis (e.g. CVS) is offered as early as possible.",
      rationale_distractors: {
        A: "Her ferritin is normal and she has already had iron with no improvement. More oral iron won't correct the anaemia, and treating \"microcytic = iron deficient\" would miss the diagnosis.",
        B: "Repeating the ferritin only delays the diagnosis. That matters in pregnancy, because the window for prenatal diagnosis is time-limited.",
        C: "Her B12 and folate are already normal, and deficiency of either causes a macrocytic anaemia.",
        E: "Bone marrow biopsy is invasive and not needed. Her white cells and platelets are normal, and the diagnosis is made on HPLC.",
      },
    },

    // 3. Endo Q2
    {
      type: "sba",
      group: "Endocrinology",
      topic: "HbA1c targets on sulfonylurea",
      stem: "You are reviewing the blood test results for a 42-year-old woman with type II diabetes mellitus who was commenced on gliclazide three months ago. She was initially trialled on metformin, including modified release, however she had intolerable GI side effects including nausea, abdominal discomfort and diarrhoea. Results showed an HbA1c of 52 mmol/mol.\n\nWhat should be the next step in your management?",
      options: {
        A: "Add on exenatide",
        B: "Add on pioglitazone",
        C: "Add on sitagliptin",
        D: "Increase gliclazide dose",
        E: "Repeat HbA1c in 3-6 months",
      },
      answer: "E",
      rationale_correct:
        "Repeat HbA1c in 3-6 months is the correct answer. This woman is currently on gliclazide, a sulfonylurea that could cause hypoglycaemia. According to NICE guidelines, the HbA1c target in patients taking a medication that could cause hypoglycaemia is below 53 mmol/mol, while it should be below 48 mmol/mol for those on medications that are not known to cause hypoglycaemia, such as metformin. This target is a general one and should be tailored to each patient.\n\nHbA1c levels should be measured at 3-6 monthly intervals until the HbA1c is stable on unchanging treatment, then at 6-monthly intervals.",
      rationale_distractors: {
        A: "Adding on exenatide is incorrect. Exenatide is a glucagon-like peptide-1 agonist that is administered as a subcutaneous injection. There are specific indications for its use, and it is reserved for those who have poor control despite trying triple therapy and who may benefit from weight loss.",
        B: "Adding on pioglitazone is incorrect. Pioglitazone is a thiazolidinedione that could be added to a sulfonylurea to improve glycaemic control, which is not needed in this woman given that her HbA1c is within the recommended range.",
        C: "Adding on sitagliptin is incorrect. Sitagliptin is a DPP-4 inhibitor that could also be added to achieve the target HbA1c, however this woman has already achieved the target.",
        D: "Increasing the gliclazide dose is also not needed, as good glycaemic control has been achieved on the current dose.",
      },
    },

    // 4. ID Q1
    {
      type: "sba",
      group: "Infectious disease",
      topic: "Pyrazinamide-induced gout",
      stem: "A 41-year-old man is in week 6 of treatment for pulmonary tuberculosis with rifampicin, isoniazid, pyrazinamide and ciprofloxacin. He presents with 12 hours of severe pain, redness and swelling of the left first metatarsophalangeal joint, so he cannot bear weight. He has no previous joint problems and drinks little alcohol. He takes no diuretics or aspirin, and has no family history of gout. His temperature is 37.8 °C.\n\nBloods: serum urate 0.64 mmol/L (raised), creatinine and eGFR normal, LFTs normal, CRP 62 mg/L.\n\nAspiration of the joint shows needle-shaped, negatively birefringent crystals under polarised light, with a negative Gram stain and culture.\n\nAmongst the medications the patient is taking, which statement correctly describes the mechanism of action of the drug responsible for the patient's symptoms?",
      options: {
        A: "Blocks the synthesis of mycolic acid",
        B: "Inhibits mycobacterial DNA-dependent RNA polymerase",
        C: "Inhibits arabinosyl transferase, subsequently inhibiting arabinogalactan synthesis in the cell wall",
        D: "Prodrug that activates and disrupts membrane energetics and other targets of bacilli in acidic environments",
        E: "DNA gyrase (topoisomerase IV) inhibitor",
      },
      answer: "D",
      rationale_correct:
        "The drug in question here is pyrazinamide (PZA), and one of its main adverse effects is hyperuricaemia resulting in gout. Other adverse effects that you should take note of are hepatotoxicity (greatest potential for hepatotoxicity amongst all TB drugs), arthralgia and photosensitivity.\n\nPyrazinamide causes hyperuricaemia because the drug is metabolised to 5-hydroxypyrazinoic acid (POA) and excreted by the kidney. In the proximal tubule, POA competes with urate for secretion (organic anion transporters) and acts as an exchange substrate for the URAT1 transporter, which increases urate reabsorption. The result is reduced renal urate excretion, causing hyperuricaemia in nearly all patients on PZA, with a minority developing acute gout. The mechanism is under-excretion, not overproduction.",
      rationale_distractors: {
        A: "Blocking mycolic acid synthesis is how isoniazid works. Isoniazid does not cause hyperuricaemia; it usually causes hepatitis and peripheral neuropathy (prevented with pyridoxine, vitamin B6).",
        B: "Inhibition of DNA-dependent RNA polymerase is how rifampicin works. Rifampicin also induces CYP450 enzymes, reducing the levels of many drugs. It causes orange discolouration of body fluids and hepatitis. It does not typically cause gout.",
        C: "Inhibition of arabinosyl transferase is how ethambutol works. Ethambutol is also a recognised TB drug that causes hyperuricaemia, but the history doesn't suggest that the patient is taking this medication. It also typically causes optic neuritis, which commonly results in reversible red-green colour blindness.",
        E: "DNA gyrase inhibitors are fluoroquinolones (second-line TB agents). Hyperuricaemia is not a typical adverse effect of these drugs.",
      },
    },

    // 5. Breast Q2
    {
      type: "sba",
      group: "Breast",
      topic: "Invasive lobular carcinoma (CDH1)",
      stem: "A 36-year-old woman is referred to the breast family history clinic. Two years ago her brother died, aged 34, of gastric cancer. A biopsy of his stomach is shown below. Genetic testing at the time found a pathogenic germline variant in CDH1. Her paternal aunt had breast cancer at 45. Predictive genetic testing shows that she carries the same CDH1 variant. She has been offered a prophylactic total gastrectomy and is considering it.\n\nAt her first annual breast MRI, she mentions a vague area of firmness in her left breast. Examination shows a poorly defined area of thickening in the upper outer quadrant without a discrete lump. Mammography shows only a subtle architectural distortion, and MRI shows a 35 mm area of non-mass enhancement. A core biopsy is taken.\n\nWhich of the following histological findings is most likely to be seen on the breast biopsy?",
      image: "images/p65-x158.jpg",
      image_caption: "Biopsy of the brother's stomach",
      options: {
        A: "Cohesive nests and gland-like tubules of pleomorphic cells in a desmoplastic stroma, with strong membranous E-cadherin staining",
        B: "Small, uniform, discohesive cells infiltrating the stroma in single-file lines",
        C: "Sheets of highly pleomorphic cells with a pushing border and a dense lymphocytic infiltrate",
        D: "Clusters of tumour cells floating in large pools of extracellular mucin",
        E: "Leaf-like fronds of hypercellular stroma lined by benign epithelium",
      },
      answer: "B",
      rationale_correct:
        "This woman has hereditary diffuse gastric cancer (HDGC) syndrome, caused by a germline pathogenic variant in CDH1 (autosomal dominant). CDH1 codes for E-cadherin, the main adhesion molecule that holds epithelial cells together at adherens junctions. Carriers have a very high lifetime risk of diffuse gastric cancer and a high risk of invasive lobular breast cancer in women.\n\nBoth cancers share the same mechanism: when the second copy of CDH1 is lost (two-hit hypothesis), the tumour cells lose E-cadherin and can no longer stick to each other. They become discohesive and spread as single cells instead of forming glands or a solid mass:\n- In the stomach: single signet ring cells (mucin pushing the nucleus to the side) infiltrate the wall diffusely, making it thick and rigid (linitis plastica).\n- In the breast: invasive lobular carcinoma, with small, uniform cells infiltrating the stroma in single file and around normal ducts in a targetoid pattern. Signet ring cells with intracytoplasmic mucin are common. Immunohistochemistry shows loss of E-cadherin, which separates lobular from ductal carcinoma.\n\nBecause the cells do not form a solid lump, lobular carcinoma often presents as a vague thickening, is easily missed on mammography (subtle distortion only), and is often larger on MRI than expected. It is also more often multifocal and bilateral.\n\nWhat do you need to know?\n- CDH1 carriers: prophylactic total gastrectomy is recommended (usually from early adulthood), annual breast MRI from about age 30, and risk-reducing mastectomy can be considered.\n- Lobular carcinoma metastasises to unusual sites: peritoneum, GI tract, ovaries (Krukenberg tumour, as with gastric signet ring cancer), meninges and bone.\n- Other breast cancer genes: BRCA1 (triple-negative, ovarian cancer), BRCA2 (male breast cancer, prostate, pancreas), TP53 (Li-Fraumeni).",
      rationale_distractors: {
        A: "Cohesive nests and tubules with retained E-cadherin describe invasive carcinoma of no special type (ductal), the most common breast cancer: cohesive cells forming nests and tubules with a desmoplastic (fibrous) reaction, and E-cadherin retained.",
        C: "Pleomorphic sheets with a pushing border and lymphocytes are the \"medullary-like\" pattern, typical of BRCA1-associated, often triple-negative cancers.",
        D: "Tumour cells floating in extracellular mucin describe mucinous (colloid) carcinoma, usually in older women, with a good prognosis. In lobular carcinoma the mucin is inside the cells.",
        E: "Leaf-like stromal fronds describe a phyllodes tumour, a fibroepithelial tumour that grows quickly to a large size, usually in women aged 40-50.",
      },
    },

    // 6. Derm Q3
    {
      type: "sba",
      group: "Dermatology",
      topic: "Actinic keratosis",
      stem: "A 68-year-old man with fair skin who worked for 40 years as a golf course groundsman comes to the GP because of rough patches on his bald scalp and the backs of both hands. Some disappear for a few weeks and then come back. None of them is tender, bleeding or growing quickly. There is no lymphadenopathy. An image of his scalp is shown below.\n\nIf left untreated, these lesions carry a risk of progressing to which of the following?",
      image: "images/p53-x132.jpg",
      image_caption: "Photograph of his scalp",
      options: {
        A: "Basal cell carcinoma",
        B: "Squamous cell carcinoma",
        C: "Malignant melanoma",
        D: "Merkel cell carcinoma",
        E: "Kaposi sarcoma",
      },
      answer: "B",
      rationale_correct:
        "These are actinic (solar) keratoses: rough, scaly, \"sandpaper\" lesions that are often easier to feel than to see, on chronically sun-exposed skin (bald scalp, face, ears, backs of the hands) of older, fair-skinned people with long-term UV exposure. They can come and go.\n\nActinic keratoses are areas of dysplasia in the lower epidermis caused by cumulative UV damage, typically with UV-induced TP53 mutations in keratinocytes. Histology shows atypical keratinocytes in the basal layer with overlying parakeratosis, but the atypia does not involve the full thickness of the epidermis (unlike Bowen disease).\n\nThey are a premalignant condition for cutaneous squamous cell carcinoma. The risk for any one lesion is low (well under 1% a year), but patients often have many lesions across sun-damaged skin (field cancerisation), so the overall lifetime risk of SCC is significant. Their presence is also a marker of high UV damage and so of increased risk of all skin cancers.\n\nWarning signs that an AK has become an SCC: thickening or induration, tenderness, bleeding or ulceration, rapid growth, or size over about 1 cm. These need urgent referral.\n\nManagement: sun protection (high-SPF sunscreen, hats). Treat the whole field when there are many lesions (topical 5-fluorouracil, imiquimod, diclofenac gel) or use photodynamic therapy. Cryotherapy is useful for a few individual lesions.\n\nWhat do you need to know?\n- UV spectrum: UVB (burning, direct DNA damage with thymine dimers) and UVA (tanning, ageing, oxidative damage).\n- Organ transplant recipients on immunosuppression have a very high risk of SCC (often many, aggressive tumours).",
      rationale_distractors: {
        A: "Basal cell carcinoma is also UV-related, but it does not arise from actinic keratoses.",
        C: "Melanoma arises from melanocytes, not from keratinocyte dysplasia. Lentigo maligna is the in-situ precursor of melanoma on sun-damaged skin.",
        D: "Merkel cell carcinoma is a rare, aggressive neuroendocrine tumour presenting as a rapidly growing, painless, red-violet nodule, linked to Merkel cell polyomavirus and immunosuppression.",
        E: "Kaposi sarcoma gives violaceous patches, plaques or nodules caused by HHV-8, mainly in HIV and transplant patients.",
      },
    },

    // 7. Nephro Q3
    {
      type: "sba",
      group: "Nephrology",
      topic: "Fluid overload in AKI",
      stem: "A 77-year-old woman is being reviewed for new shortness of breath. This has come on gradually over the past few days. She is currently being treated for an acute kidney injury due to rhabdomyolysis following a fall with a long lie. Her treatment so far has included IV fluids and furosemide.\n\nOn examination, she has bilateral basal crackles alongside significant ankle swelling.\n\nA chest X-ray showed peri-hilar opacities and hilar congestion.\n\nWhat is the most appropriate next step in her management?",
      options: {
        A: "Haemodialysis",
        B: "IV co-amoxiclav",
        C: "IV mannitol",
        D: "Non-invasive ventilation",
        E: "Spironolactone",
      },
      answer: "A",
      rationale_correct:
        "This woman presents with pulmonary oedema following an acute kidney injury. Pulmonary oedema typically occurs in this context due to raised pulmonary arterial pressures, which are due to extracellular fluid expansion. If medical management has failed to resolve the fluid overload, then haemodialysis is indicated in order to lower the pulmonary arterial pressure and prevent further overload.",
      rationale_distractors: {
        B: "IV co-amoxiclav may be appropriate if pneumonia was suspected. However, the more likely cause is pulmonary oedema due to fluid overload.",
        C: "IV mannitol is a hypertonic fluid that can be used for cerebral or ocular oedema, in order to draw fluid out of the tissue. However, it does not have a use in pulmonary oedema, or within the management of an acute kidney injury.",
        D: "Non-invasive ventilation can be used in cases of pulmonary failure, such as that due to cardiogenic pulmonary oedema. However, it does not have any role within the management of pulmonary oedema in the context of an acute kidney injury.",
        E: "Spironolactone is a potassium-sparing diuretic and is, therefore, contraindicated in acute kidney injury due to the risk of hyperkalaemia. It may be used in heart failure to prevent volume overload. However, in this scenario, it is inappropriate.",
      },
    },

    // 8. GI Q3
    {
      type: "sba",
      group: "Gastroenterology",
      topic: "Enteric hyperoxaluria",
      stem: "A 32-year-old man with a 10-year history of Crohn's disease comes to the emergency department because of severe, colicky left-sided loin pain radiating to the groin for the past 6 hours. Three years ago he underwent an ileocaecal resection in which 60 cm of terminal ileum was removed. Since then he has had greasy, foul-smelling stools that float and are hard to flush. He has no personal or family history of kidney stones. Temperature is 37.0°C, pulse is 104/min and blood pressure is 134/82 mmHg. Urinalysis shows blood +++. Urine microscopy shows envelope-shaped crystals. Non-contrast CT KUB shows a 5 mm radiopaque calculus at the left vesicoureteric junction.\n\nWhich of the following mechanisms best explains the formation of this patient's kidney stone?",
      options: {
        A: "Increased bone resorption causing hypercalciuria",
        B: "Increased colonic absorption of oxalate due to fat malabsorption",
        C: "Alkaline urine from chronic diarrhoea, favouring calcium phosphate precipitation",
        D: "Defective renal tubular reabsorption of dibasic amino acids",
        E: "Increased purine turnover from bowel inflammation causing hyperuricosuria",
      },
      answer: "B",
      rationale_correct:
        "This patient has enteric hyperoxaluria causing calcium oxalate stones (envelope-shaped crystals, radiopaque).\n- Removal of the terminal ileum means bile acids are not reabsorbed, so the bile acid pool is depleted, which causes fat malabsorption (steatorrhoea).\n- Unabsorbed fatty acids in the gut lumen bind calcium (saponification, the same process as the calcium soaps in acute pancreatitis).\n- Normally, luminal calcium binds dietary oxalate to form insoluble calcium oxalate, which is lost in the stool. With calcium \"used up\" by fat, oxalate stays free and is absorbed in the colon. Unabsorbed bile acids also increase colonic permeability to oxalate.\n- More oxalate is filtered by the kidney, which causes hyperoxaluria and then calcium oxalate stones.\n\nNote the paradox: the problem is too much oxalate, not too much calcium. Management includes a low-oxalate, low-fat diet, good hydration and calcium supplements with meals (to bind oxalate in the gut).\n\nWhat do you need to know?\n- Terminal ileum loss or disease leads to B12 deficiency, bile acid diarrhoea, cholesterol gallstones (bile salt pool depleted) and oxalate kidney stones.",
      rationale_distractors: {
        A: "Hypercalciuria from bone resorption is seen in primary hyperparathyroidism or immobilisation. Nothing here suggests it.",
        C: "Chronic diarrhoea causes loss of bicarbonate and therefore acidic urine, not alkaline urine. Calcium phosphate stones form in alkaline urine (e.g. renal tubular acidosis type 1).",
        D: "Defective renal tubular reabsorption of dibasic amino acids is cystinuria, which gives hexagonal crystals, has a positive family history and often presents in childhood.",
        E: "Uric acid stones do occur in IBD (dehydration and acidic urine), but they are radiolucent and have rhomboid crystals. This stone is radiopaque with envelope-shaped crystals.",
      },
    },

    // 9. Cardio Q7
    {
      type: "sba",
      group: "Cardiology",
      topic: "Libman-Sacks endocarditis",
      stem: "A 34-year-old woman presents to the emergency department with sudden-onset weakness of her right arm and slurred speech, which resolve completely within two hours. Over the past few months, she has noticed painful, stiff joints in her hands, recurrent mouth ulcers, and a rash across her cheeks that gets worse in the sun.\n\nOn examination she is afebrile. She has a mottled, lace-like purplish rash over both legs. On auscultation, there is a soft pansystolic murmur at the apex radiating to the axilla.\n\nHer bloods show a platelet count of 98 × 10⁹/L and a prolonged APTT. Three sets of blood cultures taken 12 hours apart are negative. A transoesophageal echocardiogram shows small, warty vegetations on both surfaces of the mitral valve leaflets.\n\nWhich antibody is most strongly associated with the development of her cardiac lesion?",
      options: {
        A: "Anti-double-stranded DNA",
        B: "Anti-Smith",
        C: "Anti-Ro (SSA)",
        D: "Anticardiolipin",
        E: "Anti-histone",
      },
      answer: "D",
      rationale_correct:
        "This patient has Libman-Sacks endocarditis, a non-infective endocarditis seen in systemic lupus erythematosus. Her photosensitive malar rash, arthralgia and oral ulcers point to SLE. The negative blood cultures and lack of fever make infective endocarditis unlikely.\n\nThe vegetations are small, warty clumps of fibrin, immune complexes and inflammatory cells. They most commonly affect the mitral valve, followed by the aortic valve, and can sit on both surfaces of the leaflets. This can cause valve regurgitation, which explains her apical pansystolic murmur radiating to the axilla. The vegetations can also break off and embolise, which explains her TIA.\n\nLibman-Sacks is most strongly associated with antiphospholipid antibodies: anticardiolipin, lupus anticoagulant and anti-β2 glycoprotein I. Other clues point to antiphospholipid syndrome as well:\n- Livedo reticularis, the lace-like purplish rash on her legs\n- Thrombocytopenia\n- A prolonged APTT: lupus anticoagulant prolongs clotting times in the lab but actually makes the patient more likely to clot.\n\nManagement involves treating the underlying SLE and anticoagulation with warfarin, given the embolic event and antiphospholipid antibodies. Valve surgery is needed if the regurgitation is severe.",
      rationale_distractors: {
        A: "Anti-dsDNA is highly specific for SLE and rises and falls with disease activity, especially lupus nephritis. It isn't specifically linked to Libman-Sacks endocarditis.",
        B: "Anti-Smith is the most specific antibody for SLE, but it isn't linked to heart valve disease.",
        C: "Anti-Ro is the cardiac trap. It crosses the placenta and causes congenital heart block in babies of mothers with SLE or Sjögren's syndrome. It affects the conduction system, not the valves.",
        E: "Anti-histone is associated with drug-induced lupus, for example from hydralazine, procainamide or isoniazid.",
      },
    },

    // 10. Derm Q4
    {
      type: "sba",
      group: "Dermatology",
      topic: "Pityriasis rosea",
      stem: "A 21-year-old university student comes to the GP because of a rash. Three weeks ago she noticed a single, 4 cm, oval, pink, scaly patch on the left side of her chest, which she thought was ringworm and treated with clotrimazole cream from the pharmacy without any change. Ten days later, many smaller patches appeared on her back, chest and upper arms. They are mildly itchy. She had a cold about a month ago but otherwise feels well. She has not had any new sexual partners, and a pregnancy test is negative. The palms, soles and mouth are not affected. An image of her back is shown below.\n\nWhich of the following is the most appropriate management?",
      image: "images/p55-x137.jpg",
      image_caption: "Photograph of her back",
      options: {
        A: "Oral terbinafine for 4 weeks",
        B: "Intramuscular benzathine benzylpenicillin",
        C: "Oral phenoxymethylpenicillin for 10 days",
        D: "Reassurance and emollients, explaining that the rash usually settles on its own within 6-12 weeks",
        E: "Potent topical steroid and referral for methotrexate",
      },
      answer: "D",
      rationale_correct:
        "This is pityriasis rosea. Typical features:\n- A single larger \"herald patch\" (often mistaken for ringworm), followed 1-2 weeks later by a widespread eruption of smaller oval patches.\n- A fine \"collarette\" of scale just inside the edge of each patch (in tinea the scale is at the advancing edge).\n- Patches lined up along the skin cleavage lines of the back, giving a \"Christmas tree\" pattern.\n- Young adults, sometimes after a mild viral illness, with little or no itch.\n\nIt is thought to be caused by reactivation of human herpesvirus 6 and 7 (HHV-6/HHV-7). It is self-limiting, usually clearing within 6-12 weeks without scarring (though it can leave temporary pigment changes in darker skin). Management is reassurance, emollients, and a mild-to-moderate topical steroid or antihistamine for itch if needed.\n\nPityriasis rosea in early pregnancy has been linked to a higher risk of miscarriage, so pregnant women should be referred, hence the pregnancy test in the stem.",
      rationale_distractors: {
        A: "Terbinafine treats tinea corporis. A single herald patch looks like ringworm, but the secondary eruption, collarette scale and no response to antifungal cream make tinea unlikely. Scrapings for mycology would help if in doubt.",
        B: "Benzathine penicillin treats secondary syphilis, the key mimic. Syphilis usually involves the palms and soles, often with mucosal lesions and lymphadenopathy, and there is no herald patch. If there is any doubt (risk factors, palm/sole involvement), check syphilis serology.",
        C: "Phenoxymethylpenicillin treats strep throat, the trigger for guttate psoriasis (small \"raindrop\" papules after a sore throat).",
        E: "There is no role for systemic immunosuppression in a self-limiting viral rash.",
      },
    },

    // 11. Liver Q2
    {
      type: "sba",
      group: "Liver",
      topic: "Wilson disease",
      stem: "A 19-year-old university student is brought to the GP by her flatmate because of a 4-month history of declining grades, irritability and low mood. Her flatmate has also noticed that her handwriting has become illegible, she drools, and her speech is \"slurred, like she's drunk\", although she does not drink alcohol. Her paternal cousin died of \"liver failure\" as a teenager. On examination, she has mild scleral icterus and dysarthria. When she holds her arms outstretched there is a coarse, flapping tremor of the arms.\n\nLaboratory studies:\nHaemoglobin | 95 g/L\nReticulocyte count | 6% (raised)\nDirect antiglobulin (Coombs) test | Negative\nALT | 140 U/L\nAST | 190 U/L\nTotal bilirubin | 62 µmol/L (mainly unconjugated)\nINR | 1.4\n\nInspection of her cornea is shown below.\n\nWhich of the following combinations of laboratory findings is most likely in this patient?",
      image: "images/p47-x117.jpg",
      image_caption: "Corneal inspection",
      options: {
        A: "Raised alkaline phosphatase; raised total serum copper",
        B: "Reduced alkaline phosphatase; raised total serum copper",
        C: "Reduced alkaline phosphatase; reduced total serum copper",
        D: "Raised alkaline phosphatase; reduced total serum copper",
        E: "Normal alkaline phosphatase; raised serum caeruloplasmin",
      },
      answer: "C",
      rationale_correct:
        "The image shows a Kayser-Fleischer ring, a golden-brown ring of copper deposited in Descemet's membrane at the edge of the cornea. Together with liver disease, neuropsychiatric features (personality change, depression, dysarthria, drooling, \"wing-beating\" tremor), Coombs-negative haemolytic anaemia and a young patient, this is Wilson disease (hepatolenticular degeneration).\n\nWilson disease is autosomal recessive (ATP7B, chromosome 13). ATP7B normally loads copper onto caeruloplasmin and pumps excess copper into bile. When it fails, copper builds up in the liver and then spills into the blood, basal ganglia (putamen), cornea and kidneys. Free copper released from damaged hepatocytes causes the haemolysis.\n\nWhy is total serum copper LOW? About 90% of copper in the blood is carried on caeruloplasmin. In Wilson disease, copper cannot be loaded onto caeruloplasmin, so the unloaded protein (apo-caeruloplasmin) is quickly broken down and caeruloplasmin is low. Total serum copper therefore falls too. What is raised is the free (non-caeruloplasmin-bound) copper. This is the toxic fraction, and it is why 24-hour urinary copper is raised. (Exception: in fulminant Wilsonian liver failure, massive hepatocyte necrosis can release enough copper to make total serum copper high.)\n\nWhy is ALP LOW? A strikingly low ALP is a classic clue in Wilson disease, especially with haemolysis. The likely reason is that copper displaces zinc, which ALP needs as a cofactor.\n\nWhat do you need to know?\n- Investigations: low serum caeruloplasmin, raised 24-hour urinary copper, raised hepatic copper on biopsy, slit-lamp for KF rings, ATP7B genetics. MRI brain: \"face of the giant panda\" sign in the midbrain.\n- Treatment: chelation with penicillamine or trientine; zinc reduces copper absorption (induces metallothionein in enterocytes); liver transplant for fulminant failure.\n- Compare Menkes disease (ATP7A, X-linked recessive): copper deficiency, kinky hair, neurodegeneration in infant boys.",
      rationale_distractors: {
        A: "Raised total serum copper is the common misconception. It is the free copper and urinary copper that are raised. A raised alkaline phosphatase also suggests a cholestatic picture and is not typical of Wilson disease.",
        B: "Raised total serum copper is the common misconception. It is the free copper and urinary copper that are raised, while total serum copper falls because caeruloplasmin is low.",
        D: "A raised ALP suggests a cholestatic picture (PBC, PSC, biliary obstruction) and is not typical of Wilson disease.",
        E: "Caeruloplasmin is low in Wilson disease. Beware: it is an acute-phase protein, so inflammation or pregnancy can push it into the normal range and give a false reassurance.",
      },
    },

    // 12. Neuro Q4
    {
      type: "sba",
      group: "Neurology",
      topic: "Cryptococcal meningitis diagnosis",
      stem: "A 38-year-old man with newly diagnosed HIV presents with 3 weeks of progressive headache, fever, nausea and, over the last 2 days, confusion. He has mild neck stiffness but no focal deficit. CT head is normal. Lumbar puncture opening pressure is high. CSF shows 12 lymphocytes/µL, protein 0.7 g/L, and glucose 2.4 mmol/L (serum 5.8 mmol/L). The Gram stain is negative.\n\nWhich test is the most sensitive and rapid for confirming the diagnosis?",
      options: {
        A: "KOH mount of the CSF",
        B: "Ziehl-Neelsen stain of the CSF",
        C: "Serum beta-D-glucan",
        D: "CSF and serum cryptococcal antigen lateral flow assay",
        E: "CSF PCR for JC virus",
      },
      answer: "D",
      rationale_correct:
        "This patient is presenting with cryptococcal meningitis. The clinical vignette here suggests meningism and an immunocompromised state (typically a CD4 count below 100 can predispose you to cryptococcal meningitis) and unimpressive CSF inflammation (few cells, mildly raised protein, low or normal glucose).\n\nThere are several diagnostic tests for this condition, namely:\n- Cryptococcal antigen (CrAg) lateral flow assay on CSF and serum: the most sensitive test, often used first line\n- India ink stain: shows encapsulated yeast with a clear halo\n- Fungal culture on Sabouraud dextrose agar: the gold standard for diagnostic testing",
      rationale_distractors: {
        A: "KOH mounts are usually used for superficial dermatophyte, nail and skin infections, not CSF.",
        B: "Ziehl-Neelsen staining is used to detect acid-fast bacilli (TB). Whilst it can be used for tuberculous meningitis as a differential, the history is primarily pointing towards cryptococcal meningitis.",
        C: "Cryptococcus species produce very little beta-D-glucan. If you were to use serum beta-D-glucan it would often come up as negative, and it is unreliable in cryptococcal disease.",
        E: "Whilst JC virus can cause neurological conditions, it would usually present as progressive multifocal leukoencephalopathy (PML) rather than meningitis.",
      },
    },

    // 13. Cardio Q3
    {
      type: "sba",
      group: "Cardiology",
      topic: "Ebstein's anomaly and lithium",
      stem: "A 15-year-old girl is brought to the emergency department after suddenly feeling her heart racing and becoming lightheaded during a netball match. On arrival her heart rate is 190 bpm and regular. Her rhythm is successfully terminated, and a repeat ECG shows a short PR interval with a slurred upstroke to the QRS complex.\n\nOn examination, you hear widely split first and second heart sounds and a pansystolic murmur at the left lower sternal border that gets louder on inspiration. A chest X-ray shows marked cardiomegaly with a \"box-shaped\" heart. Her mother mentions that she was on long-term medication for her mood before and during the pregnancy, and that her daughter was \"a bit blue\" for a few days after birth.\n\nExposure to which medication in utero is most strongly associated with this patient's underlying diagnosis?",
      options: {
        A: "Sodium valproate",
        B: "Isotretinoin",
        C: "Phenytoin",
        D: "Warfarin",
        E: "Lithium",
      },
      answer: "E",
      rationale_correct:
        "This patient has Ebstein's anomaly. The septal and posterior leaflets of the tricuspid valve are displaced apically into the right ventricle, which \"atrialises\" part of the ventricle and leaves a smaller functional right ventricle. This causes tricuspid regurgitation, seen here as the pansystolic murmur that is louder on inspiration (Carvallo's sign). It also causes massive right atrial enlargement, which gives the classic \"box-shaped\" or \"wall-to-wall\" heart on chest X-ray. The split heart sounds come from delayed closure of the abnormal tricuspid valve and right bundle branch delay.\n\nEbstein's is strongly associated with accessory pathways, such as Wolff-Parkinson-White syndrome, which explains her SVT and the delta wave on her post-conversion ECG. With high right atrial pressure, blood can shunt right to left, which explains her neonatal cyanosis.\n\nLithium exposure in the first trimester is the classic association with Ebstein's anomaly.",
      rationale_distractors: {
        A: "Sodium valproate can be used as a mood stabiliser, but it is not the drug linked to Ebstein's anomaly. Its classic effects on the fetus are neural tube defects such as spina bifida, along with facial dysmorphism and neurodevelopmental problems.",
        B: "Isotretinoin is a treatment for severe acne, not a medication for mood, and it is not linked to Ebstein's anomaly. It is highly teratogenic and causes craniofacial, central nervous system and outflow tract heart defects.",
        C: "Phenytoin is an antiepileptic rather than a medication for mood, and it is not linked to Ebstein's anomaly. In utero exposure causes fetal hydantoin syndrome, with cleft lip and palate, small nails and fingertips and growth restriction.",
        D: "Warfarin is an anticoagulant, not a medication for mood, and it is not linked to Ebstein's anomaly. In utero exposure causes fetal warfarin syndrome, with nasal hypoplasia and stippled epiphyses.",
      },
    },

    // 14. Derm Q1
    {
      type: "sba",
      group: "Dermatology",
      topic: "Pemphigus vulgaris",
      stem: "A 48-year-old man of South Asian descent comes to the dermatology clinic because of a 3-month history of painful sores in his mouth. Eating and brushing his teeth have become so painful that he has lost 5 kg. His dentist treated him for \"ulcers\" without improvement. Over the past 3 weeks, he has also developed painful lesions on his scalp, chest and back. Firm sideways pressure on apparently normal skin next to a lesion causes the top layer of skin to shear off. An image of his back is shown below. A perilesional biopsy is sent for direct immunofluorescence.\n\nWhich of the following direct immunofluorescence findings is most likely?",
      image: "images/p50-x124.jpg",
      image_caption: "Photograph of his back",
      options: {
        A: "Linear IgG and C3 along the basement membrane zone",
        B: "Granular IgA in the tips of the dermal papillae",
        C: "Intercellular IgG and C3 on the surface of keratinocytes throughout the epidermis",
        D: "Linear IgA along the basement membrane zone",
        E: "Granular IgG, IgM and C3 along the dermo-epidermal junction",
      },
      answer: "C",
      rationale_correct:
        "This is pemphigus vulgaris: painful oral erosions that usually come first (often months before any skin lesions), then flaccid blisters that rupture easily into painful erosions, and a positive Nikolsky sign (normal-looking skin shears off with sideways pressure).\n\nIgG autoantibodies target desmoglein 3 (and desmoglein 1 in mucocutaneous disease), cadherin proteins in the desmosomes that hold keratinocytes together. When the desmosomes fail, keratinocytes fall apart (acantholysis) and a split forms just above the basal layer (suprabasal). The basal cells stay stuck to the basement membrane by their hemidesmosomes, giving the classic \"row of tombstones\" on histology. Because the blister roof is so thin, blisters are flaccid and rupture easily.\n\nOn direct immunofluorescence, IgG (and C3) coats the surface of every keratinocyte, giving an intercellular \"fishnet\" or \"chicken-wire\" pattern through the epidermis. Indirect immunofluorescence or ELISA can detect circulating anti-desmoglein antibodies, and their level tracks disease activity.\n\nTreatment: high-dose oral prednisolone plus rituximab (anti-CD20) as first line, with steroid-sparing agents such as azathioprine or mycophenolate. Mouth care and treating secondary infection matter. Before steroids, pemphigus vulgaris was usually fatal.\n\nWhat do you need to know?\n- Pemphigus = intraepidermal = flaccid, mucosa involved, Nikolsky positive, middle-aged. Pemphigoid = subepidermal = tense, older, no mucosa, Nikolsky negative.\n- Pemphigus is more common in people of Ashkenazi Jewish, Mediterranean and South Asian descent (HLA-DR4). Triggers include drugs with thiol groups (penicillamine, captopril). Paraneoplastic pemphigus is linked to lymphoma and CLL.",
      rationale_distractors: {
        A: "Linear IgG and C3 along the basement membrane zone is the pattern of bullous pemphigoid (BP180/BP230, subepidermal, tense blisters, elderly, little mucosal involvement, Nikolsky negative).",
        B: "Granular IgA in the dermal papillae is the pattern of dermatitis herpetiformis (coeliac disease).",
        D: "Linear IgA along the basement membrane zone is the pattern of linear IgA disease (\"string of pearls\" blisters; can be triggered by vancomycin).",
        E: "Granular immunoglobulin and complement along the dermo-epidermal junction is the \"lupus band\" of SLE.",
      },
    },

    // 15. Nephro Q6
    {
      type: "sba",
      group: "Nephrology",
      topic: "Atherosclerotic renovascular disease",
      stem: "A 74-year-old smoker with peripheral vascular disease has had two admissions with sudden pulmonary oedema despite a normal echo. His creatinine rose by 45% within a week of starting ramipril. On ultrasound, the left kidney is 8.1 cm and the right is 10.9 cm.\n\nWhat is the most likely diagnosis?",
      options: {
        A: "Atherosclerotic renovascular disease",
        B: "Fibromuscular dysplasia",
        C: "Cholesterol embolisation syndrome",
        D: "Hypertensive nephrosclerosis",
        E: "Chronic pyelonephritis",
      },
      answer: "A",
      rationale_correct:
        "The clues are an arteriopath, flash pulmonary oedema, a creatinine rise of more than 30% on an ACE inhibitor, and kidneys differing in size by more than 1.5 cm.",
      rationale_distractors: {
        B: "Fibromuscular dysplasia affects young women.",
        C: "Cholesterol emboli follow angiography or anticoagulation and cause livedo, eosinophilia and low complement.",
        D: "Hypertensive nephrosclerosis gives small kidneys that are the same size on both sides and doesn't cause flash oedema.",
        E: "Chronic pyelonephritis can make one kidney smaller, but it doesn't explain the ACE inhibitor response or the flash oedema.",
      },
    },

    // 16. Neuro Q6
    {
      type: "sba",
      group: "Neurology",
      topic: "Vasculitic mononeuritis multiplex",
      stem: "A 61-year-old woman has had 6 weeks of progressive, painful neurological symptoms. She first noticed a right wrist drop, followed two weeks later by a left foot drop with numbness over the lateral left calf and dorsum of the foot, and most recently by numbness in the left ulnar distribution. Symptoms came over days in a stepwise manner. She has lost 6 kg, has low-grade fevers, and has a palpable purpuric rash over the shins. She has no bladder or bowel symptoms, and no visual loss.\n\nExamination shows a right wrist drop, a left foot drop with sensory loss in the common peroneal distribution, and reduced sensation over the left fourth and fifth fingers. Reflexes are absent only in the affected limbs and are otherwise normal. There is no sensory level.\n\nESR is 94 mm/h, CRP is 110 mg/L, Hb is 102 g/L, eosinophils are raised, and p-ANCA (MPO) is positive. Nerve conduction studies show asymmetric, reduced-amplitude motor and sensory responses in separate nerves, with relatively preserved conduction velocities. HbA1c and B12 are normal.\n\nWhat is the most likely diagnosis?",
      options: {
        A: "Mononeuritis multiplex",
        B: "Subacute combined degeneration of the spinal cord",
        C: "Multiple sclerosis",
        D: "Diabetic distal symmetrical polyneuropathy",
        E: "Chronic inflammatory demyelinating polyneuropathy (CIDP)",
      },
      answer: "A",
      rationale_correct:
        "This is a diagnosis of mononeuritis multiplex (mononeuropathy multiplex), which is characterised by sequential, asymmetrical involvement of two or more separate peripheral nerves that develops over days to months. It has a painful onset alongside systemic features, and an axonal pattern on nerve conduction studies (preserved velocities but low amplitude).\n\nThe presence of p-ANCA and eosinophilia would suggest a systemic vasculitis, which is usually the main aetiology for mononeuritis multiplex. Vasculitic occlusion of the vasa nervorum is the cause of the ischaemic axonal damage seen in this condition.",
      rationale_distractors: {
        B: "Subacute combined degeneration of the spinal cord results in symmetrical dorsal column loss, and the clinical features would usually involve symmetrical loss of vibration and proprioception, and potentially sensory ataxia as well. There would also be hints of B12 deficiency such as megaloblastic anaemia or the use of nitrous oxide (which can inactivate vitamin B12).",
        C: "Multiple sclerosis is a central demyelinating disease rather than a peripheral one, hence it would have UMN signs (e.g. brisk reflexes, upgoing plantars). Optic neuritis is usually another significant finding that they will mention in the exam, alongside sensory levels and autonomic involvement (e.g. bladder).",
        D: "Although diabetes can also cause mononeuritis multiplex, HbA1c is normal here, and diabetic distal symmetrical polyneuropathy usually presents as a gradual, symmetrical, length-dependent \"stocking-glove\" sensory loss with absent ankle jerks.",
        E: "CIDP is a demyelinating condition that causes symmetrical proximal and distal weakness, and the nerve conduction studies would show a demyelinating pattern (reduced conduction velocities but preserved amplitude), alongside albuminocytological dissociation (elevated protein levels paired with a normal or minimally elevated WBC count) in CSF studies.",
      },
    },

    // 17. ID Q3
    {
      type: "sba",
      group: "Infectious disease",
      topic: "Lassa fever",
      stem: "A 34-year-old aid worker returns to the UK from a rural area of Nigeria, where he lived for 3 months in a mud-walled house infested with rats. He had no contact with sick people, funerals or ticks. On day 9 of a gradual illness he has fever of 39.2 °C, malaise, exudative pharyngitis, retrosternal chest pain, vomiting and mild diarrhoea. Examination shows facial puffiness, conjunctival injection, a small right pleural effusion and mild gum bleeding.\n\nBloods: AST 410 U/L, ALT 190 U/L, platelets 95 × 10⁹/L, lymphopenia, and 3+ proteinuria.\n\nThree malaria films are negative, and blood cultures are pending.\n\nWhich is the most likely diagnosis?",
      options: {
        A: "Ebola virus disease",
        B: "Lassa fever",
        C: "Crimean-Congo haemorrhagic fever (CCHF)",
        D: "Dengue haemorrhagic fever",
        E: "Yellow fever",
      },
      answer: "B",
      rationale_correct:
        "Lassa fever is caused by an arenavirus transmitted from the multimammate rat (Mastomys natalensis) through contamination of food and household surfaces with rodent urine and faeces, or by person-to-person contact with body fluids. It is endemic in West Africa.\n\nThe typical picture is a gradual onset after an incubation of 3-21 days, with pharyngitis with exudate, retrosternal pain, facial and neck oedema, pleural effusion, proteinuria, a high AST (greater than ALT), and bleeding in only about 15-20%. Sensorineural deafness occurs in up to about a quarter of survivors, and is a classic exam fact.",
      rationale_distractors: {
        A: "Ebola has a short incubation, severe vomiting and diarrhoea, hiccups and dramatic haemorrhage, with a link to bats, funerals or contact with infected patients. It does not usually cause pharyngitis with exudate.",
        C: "Crimean-Congo haemorrhagic fever is tick-borne, with severe thrombocytopenia, ecchymoses and hepatic dysfunction, found in the Balkans, Middle East, Africa and Asia.",
        D: "Dengue causes breakbone pain, rash and a rising haematocrit with plasma leakage at defervescence, not pharyngitis and proteinuria.",
        E: "Yellow fever causes jaundice, a biphasic illness and Faget's sign (relative bradycardia), and has a mosquito vector.",
      },
    },

    // 18. GI Q4
    {
      type: "sba",
      group: "Gastroenterology",
      topic: "Acute severe ulcerative colitis",
      stem: "A 24-year-old man comes to the emergency department because of a 10-day history of bloody diarrhoea. He is opening his bowels 8 times a day, with urgency, tenesmus and crampy lower abdominal pain. He has no recent travel or antibiotic use.\n\nFor the past 18 months he has had low back and buttock pain that is worst in the early morning, with stiffness lasting over an hour. It improves with exercise and gets worse with rest, and it often wakes him in the second half of the night. Last year he had an episode of a painful red eye with photophobia that settled with steroid eye drops. Rheumatology found him to be HLA-B27 positive, and MRI showed bilateral sacroiliac joint bone marrow oedema. He was started on regular naproxen 4 months ago.\n\nTemperature is 37.9°C, pulse is 104/min and blood pressure is 112/70 mmHg. The abdomen is mildly tender in the left iliac fossa with no guarding.\n\nLaboratory studies:\nHaemoglobin | 98 g/L\nCRP | 64 mg/L\nESR | 42 mm/hr\nAlbumin | 29 g/L\nStool culture and C. difficile toxin | Negative\n\nA flexible sigmoidoscopy shows continuous inflammation extending proximally from the rectum. An image from the sigmoid colon is shown below.\n\nWhich of the following scoring systems is most appropriate to assess the severity of this patient's current presentation?",
      image: "images/p43-x108.jpg",
      image_caption: "Flexible sigmoidoscopy, sigmoid colon",
      options: {
        A: "Truelove and Witts criteria",
        B: "Montreal classification",
        C: "Glasgow-Blatchford score",
        D: "Marsh classification",
        E: "TNM staging",
      },
      answer: "A",
      rationale_correct:
        "This young man has HLA-B27-positive axial spondyloarthritis (inflammatory back pain, sacroiliitis on MRI, anterior uveitis) and now presents with ulcerative colitis: bloody diarrhoea, urgency, tenesmus and continuous inflammation from the rectum. The image shows inflammatory pseudopolyps, islands of regenerating mucosa left between areas of ulceration after repeated inflammation. They are not neoplastic.\n\nSpondyloarthritis and IBD are closely linked through a shared gut-joint axis (IL-23/IL-17 pathway). A large proportion of people with axial SpA have subclinical gut inflammation, and a minority go on to develop overt IBD. NSAIDs (his naproxen) can also trigger an IBD flare. Note that axial SpA activity does not follow gut activity, unlike peripheral (type 1, large-joint) enteropathic arthritis.\n\nThe Truelove and Witts criteria grade the severity of a UC flare and decide whether the patient needs admission:\n- Mild: < 4 bloody stools a day, with normal temperature, pulse and haemoglobin, and ESR < 30.\n- Moderate: 4-6 bloody stools a day, with normal temperature, pulse and haemoglobin, and ESR ≤ 30.\n- Severe: ≥ 6 bloody stools a day PLUS at least one of temperature > 37.8°C, pulse > 90/min, haemoglobin < 105 g/L, or ESR > 30 (CRP > 30).\n\nHe has ≥ 6 bloody stools a day plus fever, tachycardia, anaemia and a raised ESR: acute severe ulcerative colitis. This needs admission, IV hydrocortisone, VTE prophylaxis, stopping the NSAID, and an abdominal X-ray to look for toxic megacolon (colon > 6 cm). If there is no response by around day 3, rescue therapy (infliximab or ciclosporin) or colectomy is considered.\n\nWhat do you need to know?\n- Extraintestinal manifestations of IBD: axial SpA/sacroiliitis, peripheral arthritis, anterior uveitis, episcleritis, erythema nodosum, pyoderma gangrenosum, primary sclerosing cholangitis (mainly UC).\n- Anti-TNF drugs (infliximab, adalimumab) treat both axial SpA and IBD. IL-17 inhibitors (e.g. secukinumab), used for axial SpA, can worsen IBD, so avoid them here.",
      rationale_distractors: {
        B: "The Montreal classification classifies the disease phenotype: for Crohn's, age at diagnosis, location and behaviour (A/L/B); for UC, mainly extent (E1-E3). It describes the disease. It is not the tool used to decide how sick a patient is in an acute flare.",
        C: "The Glasgow-Blatchford score is used for risk stratification in upper GI bleeding (need for intervention).",
        D: "The Marsh classification grades duodenal histology in coeliac disease.",
        E: "TNM staging stages malignancy (e.g. colorectal cancer) by tumour, nodes and metastases. It says nothing about the severity of an inflammatory flare. (For Crohn's disease activity, the Harvey-Bradshaw index is used.)",
      },
    },

    // 19. Nephro Q5
    {
      type: "sba",
      group: "Nephrology",
      topic: "Tolvaptan in ADPKD",
      stem: "A 38-year-old woman with ADPKD has an eGFR of 52 that is falling by about 5 per year. Her kidneys are markedly enlarged on MRI, and her BP is controlled on ramipril.\n\nWhich drug is most likely to slow her disease progression?",
      options: {
        A: "Dapagliflozin",
        B: "Everolimus",
        C: "Octreotide",
        D: "Spironolactone",
        E: "Tolvaptan",
      },
      answer: "E",
      rationale_correct:
        "Tolvaptan is a V2 receptor antagonist that lowers cAMP and slows cyst growth. NICE recommends it for rapidly progressing ADPKD at CKD stages 2-3.",
      rationale_distractors: {
        A: "Dapagliflozin is an SGLT2 inhibitor. ADPKD patients were excluded from the SGLT2 kidney trials, so there's no evidence for it here.",
        B: "Everolimus is an mTOR inhibitor. mTOR inhibitors were trialled in ADPKD and didn't work.",
        C: "Octreotide is a somatostatin analogue. Somatostatin analogues are used for polycystic liver disease and aren't standard for the kidneys.",
        D: "Spironolactone helps with BP but has no specific effect on cysts.",
      },
    },

    // 20. Resp Q4
    {
      type: "sba",
      group: "Respiratory",
      topic: "Obstructive spirometry in alpha-1-antitrypsin deficiency",
      stem: "A 38-year-old man with alpha-1-antitrypsin deficiency sees his GP about worsening breathlessness. His GP arranges spirometry to assess whether the condition has begun to affect his lungs.\n\nWhich set of spirometry results is most likely in this patient?",
      options: {
        A: "FEV₁ 74% predicted, FEV₁/FVC 0.67",
        B: "FEV₁ 81% predicted, FEV₁/FVC 0.80",
        C: "FEV₁ 72% predicted, FEV₁/FVC 0.82",
        D: "FEV₁ 86% predicted, FEV₁/FVC 0.83",
        E: "FEV₁ 66% predicted, FEV₁/FVC 0.85",
      },
      answer: "A",
      rationale_correct:
        "Alpha-1-antitrypsin deficiency can cause emphysema, which limits airflow during expiration. FEV₁ is the volume of air exhaled in the first second of a forced breath, and FVC is the total volume forcibly exhaled after a full inspiration. With airflow obstruction, the patient exhales a smaller proportion of that total volume in the first second, so the FEV₁/FVC ratio falls. The correct set of results shows this pattern, with an FEV₁ of 74% predicted and an FEV₁/FVC ratio of 0.67.",
      rationale_distractors: {
        B: "An FEV₁ of 81% predicted with an FEV₁/FVC ratio of 0.80 is normal spirometry. It does not show the airflow obstruction expected once emphysema has started to make him breathless.",
        C: "An FEV₁ of 72% predicted with an FEV₁/FVC ratio of 0.82 is a reduced FEV₁ with a preserved ratio. That suggests a restrictive problem, such as pulmonary fibrosis, rather than the obstruction caused by emphysema.",
        D: "An FEV₁ of 86% predicted with an FEV₁/FVC ratio of 0.83 is normal spirometry, with both values comfortably in the normal range. Emphysema would lower the ratio.",
        E: "An FEV₁ of 66% predicted with an FEV₁/FVC ratio of 0.85 is a clearly reduced FEV₁ with a high ratio, which is a restrictive pattern. In emphysema the ratio falls because the airways collapse during forced expiration.",
      },
    },

    // 21. Cardio Q2
    {
      type: "sba",
      group: "Cardiology",
      topic: "Kartagener's syndrome",
      stem: "A 24-year-old presents to primary care complaining that she has got sinusitis. She says she knows this as she has suffered from recurrent episodes multiple times a year, and has done so since she was young. As she is a new patient, you were unable to find her medical records, but she says she has previously been admitted for lower respiratory infections in the past.\n\nUpon auscultation, her lungs are clear, but you are alarmed to find that her heart sounds are absent at the sternal borders and left fifth intercostal space, and accentuation manoeuvres have not rectified this.\n\nWhat is the pathophysiology of the most likely cause of her presenting complaint?",
      options: {
        A: "F508del mutation resulting in misfolded CFTR proteins",
        B: "Incomplete maturation of fetal circulation resulting in a patent ductus arteriosus",
        C: "Defect in genes coding for fibrillin",
        D: "Dynein arm defect",
        E: "Kinesin arm defect",
      },
      answer: "D",
      rationale_correct:
        "This patient has Kartagener's syndrome, caused by a defect or absence of dynein arms, which are ATP-dependent motor proteins that are integral for ciliary and flagellar motility. When the cilia become immotile, this can result in poor mucus clearance, which causes chronic sinusitis, recurrent respiratory infections and bronchiectasis. Furthermore, Kartagener's is associated with situs inversus, which commonly presents as dextrocardia, where the heart is on the opposite side of the chest cavity.",
      rationale_distractors: {
        A: "An F508del mutation resulting in misfolded CFTR proteins is the mechanism of cystic fibrosis, characterised by thickened secretions. It generally presents in childhood with recurrent respiratory infections and meconium ileus and, later in life, cystic fibrosis-related diabetes. Cystic fibrosis is usually discovered in the neonate with the newborn heel-prick test.",
        B: "A patent ductus arteriosus commonly presents in the neonate with a continuous, machine-like murmur on auscultation. It would not explain absent heart sounds on the left or recurrent sinus and chest infections.",
        C: "A defect in the genes coding for fibrillin is the mechanism behind Marfan's syndrome, a connective tissue disorder. It does not cause recurrent sinusitis or a heart on the opposite side of the chest.",
        E: "Kinesins are another type of motor protein, though dysregulation in these tends to cause neurodevelopmental disorders rather than immotile cilia.",
      },
    },

    // 22. ID Q6
    {
      type: "sba",
      group: "Infectious disease",
      topic: "Legionnaires' disease",
      stem: "A 62-year-old smoker develops a high fever, dry cough and confusion 6 days after returning from a holiday where he stayed in a hotel with a hot tub. He has had no response to 3 days of amoxicillin. His temperature is 39.8 °C, with a pulse of 72 beats/min. Chest X-ray shows bilateral patchy consolidation. Sputum Gram stain shows many neutrophils but no organisms.\n\nWhich set of findings would you most expect to find on further evaluation?",
      options: {
        A: "Cold agglutinins, haemolytic anaemia and erythema multiforme",
        B: "Splenomegaly, Horder's spots and exposure to parakeets",
        C: "Hyponatraemia, deranged liver function tests, raised CK, and relative bradycardia",
        D: "Lobar consolidation with rusty sputum and herpes labialis",
        E: "Granulomatous hepatitis and a recent history of lambing",
      },
      answer: "C",
      rationale_correct:
        "Legionnaires' disease (Legionella pneumophila) is acquired from inhaling aerosols from contaminated water systems (hot tubs, cooling towers, air conditioning, hotel showers). The characteristic findings would include:\n- Hyponatraemia (in about 50% of cases, attributed to SIADH and/or renal salt wasting)\n- Deranged liver function tests (raised transaminases, mild hyperbilirubinaemia)\n- Raised CK (and sometimes rhabdomyolysis and acute kidney injury)\n- Diarrhoea, abdominal pain, nausea and vomiting\n- Confusion, headache and other neurological features\n- Relative bradycardia (a pulse that is disproportionately slow for the fever)\n- Lymphopenia, hypophosphataemia and raised CRP and LDH",
      rationale_distractors: {
        A: "Cold agglutinins, haemolytic anaemia and erythema multiforme point to Mycoplasma pneumoniae, which is also associated with Stevens-Johnson syndrome and Guillain-Barré syndrome.",
        B: "Splenomegaly, Horder's spots and exposure to parakeets point to Chlamydia psittaci (psittacosis), which follows bird exposure.",
        D: "Lobar consolidation with rusty sputum and herpes labialis points to Streptococcus pneumoniae (lobar pneumonia).",
        E: "Granulomatous hepatitis and a recent history of lambing point to Coxiella burnetii (Q fever), which follows farm and lambing exposure and also causes culture-negative endocarditis.",
      },
    },

    // 23. MSK Q3
    {
      type: "sba",
      group: "Musculoskeletal",
      topic: "Septic arthritis",
      stem: "A 66-year-old man with type 2 diabetes mellitus presents to the emergency department with a two-day history of severe right knee pain and swelling. He is febrile at 38.4°C. Examination reveals a hot, swollen knee with severely restricted active and passive movements. He is haemodynamically stable. Blood tests reveal a white cell count of 16.8 × 10⁹/L and a CRP of 186 mg/L.\n\nWhich of the following is the most appropriate next diagnostic step?",
      options: {
        A: "Measure serum urate concentration",
        B: "Perform an MRI of the knee",
        C: "Urgent joint aspiration for microscopy, culture and crystal analysis",
        D: "Measure rheumatoid factor and anti-CCP antibodies",
        E: "Perform an intra-articular corticosteroid injection",
      },
      answer: "C",
      rationale_correct:
        "Septic arthritis is an orthopaedic emergency because bacterial infection within a joint can rapidly cause irreversible cartilage destruction. Synovial fluid should be obtained for Gram staining, microscopy, culture, sensitivity testing, white cell count and crystal analysis. Blood cultures should also be obtained.\n\nIn a clinically stable patient, samples should ideally be obtained before commencing empirical intravenous antibiotics. Antibiotics must not be delayed in patients with sepsis or haemodynamic instability. Urgent orthopaedic assessment is required for joint drainage or surgical washout. Antibiotic selection depends on local microbiology guidance and subsequent culture results.",
      rationale_distractors: {
        A: "Serum urate cannot reliably differentiate between gout and septic arthritis.",
        B: "MRI may identify complications but should not delay joint aspiration.",
        D: "Autoimmune serology such as rheumatoid factor and anti-CCP antibodies is less relevant in an acute febrile monoarthritis.",
        E: "Intra-articular corticosteroids may worsen an untreated joint infection.",
      },
    },

    // 24. Neuro Q7
    {
      type: "sba",
      group: "Neurology",
      topic: "Triptan contraindications in migraine",
      stem: "A 56-year-old man has had migraines without aura since his twenties, now with severe attacks 3-4 times a month. Each lasts 12-24 hours with throbbing unilateral headache, nausea and photophobia. Oral paracetamol alone no longer works. His past history includes a non-ST-elevation myocardial infarction 18 months ago. He also has hypertension, controlled on ramipril and amlodipine. He is now pain-free, on aspirin, atorvastatin and bisoprolol, and he has no chest pain. His BP is 128/78 mmHg, and examination and ECG are unremarkable. His neurological examination is normal, and the headaches have not changed in character. He asks his GP for sumatriptan, which a friend takes for migraine.\n\nWhich is the most appropriate response?",
      options: {
        A: "Prescribe sumatriptan 50 mg with an antiemetic",
        B: "Prescribe sumatriptan 50 mg, with the first dose given in hospital for monitoring",
        C: "Avoid sumatriptan and prescribe an NSAID with an antiemetic",
        D: "Avoid sumatriptan and prescribe an opiate",
        E: "Avoid sumatriptan and prescribe ergotamine",
      },
      answer: "C",
      rationale_correct:
        "A previous MI is a contraindication for sumatriptan use because the medication can cause coronary vasoconstriction, so sumatriptan is avoided and an NSAID with an antiemetic is prescribed instead.\n\nOther contraindications would include:\n- Previous stroke or TIA\n- Peripheral vascular disease\n- Uncontrolled or moderate-to-severe hypertension\n- Hemiplegic or basilar-type migraine (some guidelines)\n- Severe hepatic impairment\n- Concurrent or recent MAOI or ergotamine use (additive vasoconstriction)",
      rationale_distractors: {
        A: "Sumatriptan is contraindicated because of his previous myocardial infarction, so it should not be prescribed, with or without an antiemetic.",
        B: "Sumatriptan is contraindicated, and hospital monitoring doesn't remove that contraindication. A monitored first dose can, however, be the management option if the patient doesn't have known coronary disease but has multiple risk factors.",
        D: "Opioids are generally not recommended for migraine. They are poorly effective, and they commonly cause nausea and vomiting (which worsens migraines).",
        E: "Ergotamine is also a vasoconstrictor and is contraindicated in ischaemic heart disease as well.",
      },
    },

    // 25. ID Q2
    {
      type: "sba",
      group: "Infectious disease",
      topic: "Sexually transmitted shigellosis",
      stem: "A 32-year-old man presents with 3 days of fever, severe lower abdominal cramps, tenesmus and frequent small-volume stools containing blood and mucus. Four days before symptom onset he attended a chemsex party with several new male partners. He is living with HIV, on stable antiretroviral therapy with an undetectable viral load. He has not travelled abroad. His temperature is 38.6 °C, pulse 108, and BP 112/70. There is diffuse lower abdominal tenderness without peritonism. Sigmoidoscopy shows diffusely inflamed, friable, ulcerated rectosigmoid mucosa. His WCC is 14 × 10⁹/L, and CRP is 140 mg/L. Stool culture grows a non-motile Gram-negative bacillus, which is pale on MacConkey agar.\n\nWhich organism is most likely responsible?",
      options: {
        A: "Shigella sonnei",
        B: "Entamoeba histolytica",
        C: "Shigella dysenteriae type 1",
        D: "Shigella boydii",
        E: "Campylobacter jejuni",
      },
      answer: "A",
      rationale_correct:
        "Outbreaks of shigellosis in MSM are well described, driven by oro-anal and anal sex, group sex, chemsex and HIV infection. The infectious dose is very low, so faecal-oral transmission through sexual contact is efficient. Both S. sonnei and S. flexneri are common organisms that circulate in this population, and extensively drug-resistant strains have emerged.",
      rationale_distractors: {
        B: "Entamoeba histolytica is also sexually transmitted in MSM and causes amoebic colitis with bloody diarrhoea. It is a protozoan, diagnosed by stool microscopy (trophozoites with ingested red cells), antigen or PCR, and it would not grow as a Gram-negative bacillus on culture.",
        C: "Shigella dysenteriae type 1 is group A and produces Shiga toxin, causing HUS. It is rare in the UK and associated with travel to endemic regions.",
        D: "Shigella boydii is less common overall and is often linked to travel or endemic settings outside high-income countries.",
        E: "Campylobacter jejuni is a curved, oxidase-positive organism. It is associated with poultry and causes Guillain-Barré syndrome.",
      },
    },

    // 26. Endo Q6
    {
      type: "sba",
      group: "Endocrinology",
      topic: "Euglycaemic DKA with SGLT2 inhibitor",
      stem: "A 58-year-old with type 2 diabetes takes metformin and dapagliflozin. Two days after a laparoscopic cholecystectomy, during which she ate very little, she has abdominal pain, vomiting and is breathing deeply. Glucose 11.2 mmol/L, pH 7.14, HCO₃⁻ 9, blood ketones 5.6 mmol/L, lactate 1.4, serum osmolality 296.\n\nWhat is the most likely diagnosis?",
      options: {
        A: "Hyperosmolar hyperglycaemic state",
        B: "Metformin-associated lactic acidosis",
        C: "Euglycaemic diabetic ketoacidosis",
        D: "Starvation ketosis",
        E: "Alcoholic ketoacidosis",
      },
      answer: "C",
      rationale_correct:
        "SGLT2 inhibitors make the kidneys excrete glucose, so DKA can happen with near-normal glucose. Surgery, fasting and dehydration are the classic triggers. It still meets the DKA criteria: ketones above 3, pH below 7.3 and HCO₃⁻ below 15.\n\nTreatment is the DKA protocol plus dextrose, and the SGLT2 inhibitor is stopped.",
      rationale_distractors: {
        A: "Hyperosmolar hyperglycaemic state needs glucose above 30 and osmolality above 320, without significant acidosis.",
        B: "Her lactate is normal, which does not fit metformin-associated lactic acidosis.",
        D: "Starvation ketosis causes only mild acidosis, and her ketones and pH are far too abnormal for it.",
        E: "There's no alcohol history to suggest alcoholic ketoacidosis, and the SGLT2 inhibitor plus surgery is the obvious cause.",
      },
    },

    // 27. Resp Q5
    {
      type: "sba",
      group: "Respiratory",
      topic: "Pleural effusion, first investigation",
      stem: "A 56-year-old man is admitted to the respiratory ward after 5 weeks of worsening breathlessness and chest pain. His medical history includes hypertension, type 2 diabetes and stage 3 chronic kidney disease.\n\nHis temperature is 36.5°C, pulse is 106 beats/min and blood pressure is 104/69 mmHg. His oxygen saturation is 97% on room air.\n\nHis chest X-ray is shown below.\n\nGiven the most likely diagnosis, what is the most appropriate next step in management?",
      image: "images/p15-x45.jpg",
      image_caption: "Chest X-ray",
      options: {
        A: "Insert a chest drain",
        B: "Start intravenous antibiotics",
        C: "Perform needle decompression",
        D: "Perform pleural aspiration",
        E: "Arrange urgent bronchoscopy",
      },
      answer: "D",
      rationale_correct:
        "This patient's chest X-ray (CXR) demonstrates a large dense opacification throughout the majority of the left lung with only a small volume of the left lung apex visible. The opacification obscures the left heart border and diaphragm and there is a visible meniscus between the opacification and the left apex. These findings are in keeping with a pleural effusion.\n\nA pleural aspirate is often the first step to determine the origin of a pleural effusion. Several markers are tested including pH, protein levels, glucose and amylase. Samples of pleural fluid are also sent for microscopy, culture and sensitivity, and for cytology if there is a concern regarding malignancy.",
      rationale_distractors: {
        A: "A chest drain may be indicated for a patient with a pleural effusion, particularly if the pleural tap shows evidence of pleural infection (e.g. pH < 7.2 or turbid pleural fluid). However, unless there are increasing oxygen requirements that may warrant immediate drainage of contents, a pleural aspirate is the next most appropriate step in managing a patient with a pleural effusion.",
        B: "Intravenous antibiotics would be indicated if there were signs of a pleural infection (e.g. raised serum or pleural white cell count, or the presence of fever). However, as there are numerous causes of a pleural effusion, in the absence of fever or signs of an infection, a pleural aspirate would be more appropriate in the first instance.",
        C: "Needle decompression would be indicated if the diagnosis was a pneumothorax. A pneumothorax appears as an absence of lung markings in the pleural space. This CXR demonstrates a dense opacification in the left lung field, which is more likely to represent a pleural effusion.",
        E: "Urgent bronchoscopy can be used for investigation or management purposes. It can help to biopsy soft tissues for diagnosis (e.g. malignancy) and can facilitate the removal of mucus plugs or secretions that may obstruct the airways, causing lung collapse (atelectasis). However, looking closely at the CXR, there is a visible meniscus at the superior margin of the opacification that is more in keeping with a pleural effusion than lung collapse. Therefore, the most appropriate investigation is a pleural aspirate.",
      },
    },

    // 28. Haem Q3
    {
      type: "sba",
      group: "Haematology",
      topic: "Von Willebrand disease",
      stem: "A 19-year-old woman attends a pre-operative assessment clinic before having her impacted wisdom teeth removed under general anaesthetic. When asked about bleeding, she mentions that her periods have always been very heavy, lasting 8 days. She often needs to double up on sanitary protection and has flooded through her clothes at school. She gets nosebleeds a few times a month, lasting up to 20 minutes, and bruises easily. When she had her tonsils removed aged 7, she needed to return to theatre for bleeding.\n\nShe takes ibuprofen for period pain and is on no other medications. Her mother also has heavy periods and once needed a blood transfusion after giving birth. There is no known family history of joint bleeds.\n\nOn examination, she has a few small bruises on her shins and forearms. There are no petechiae and no joint swelling, and her joints are not hypermobile. Her investigations are shown below.\n\nInvestigations:\nHb | 112 g/L | 115-165 g/L\nMCV | 78 fL | 80-100 fL\nPlatelets | 245 × 10⁹/L | 150-400 × 10⁹/L\nFerritin | 12 µg/L | 15-150 µg/L\nPT | 12 s | 10-14 s\nAPTT | 39 s | 25-35 s\nFibrinogen | 2.9 g/L | 1.5-4.0 g/L\nvWF antigen | 32 IU/dL | 50-150 IU/dL\nvWF activity | 30 IU/dL | 50-150 IU/dL\nFactor VIII | 45 IU/dL | 50-150 IU/dL\nBlood group | O RhD positive\n\nWhat is the most appropriate way to reduce her bleeding risk during the procedure?",
      options: {
        A: "Desmopressin",
        B: "Recombinant factor VIII concentrate",
        C: "Platelet transfusion",
        D: "Vitamin K",
        E: "Fresh frozen plasma",
      },
      answer: "A",
      rationale_correct:
        "This patient has von Willebrand disease, type 1, the commonest inherited bleeding disorder. It is usually autosomal dominant, which fits her mother's history of heavy periods and postpartum haemorrhage. The investigations show:\n- Normal platelet count, normal PT and normal fibrinogen\n- Mildly prolonged APTT, because vWF normally carries and protects factor VIII. When vWF is low, factor VIII is broken down faster, so it is also mildly low\n- vWF antigen and activity both low\n- Iron deficiency anaemia from her heavy periods\n- Blood group O, which naturally lowers vWF levels by about 25%\n\nVon Willebrand factor helps platelets stick to exposed collagen (via GpIb), so a deficiency causes mucocutaneous bleeding, i.e. heavy periods, nosebleeds, bruising and bleeding after surgery such as her tonsillectomy. Haemophilia, by contrast, typically causes bleeding into joints and muscles.\n\nDesmopressin (DDAVP) releases stored vWF and factor VIII from Weibel-Palade bodies in endothelial cells. This works in type 1, because the vWF she makes functions normally. It is often given with tranexamic acid. A trial dose is usually done first to confirm she responds. The main side effect is hyponatraemia, so fluids are restricted afterwards. She should also stop ibuprofen, as NSAIDs impair platelet function, and her iron deficiency should be treated.",
      rationale_distractors: {
        B: "Recombinant factor VIII is used in haemophilia A. It contains no vWF, so it doesn't fix the platelet adhesion issue.",
        C: "Her platelet count is normal, so a platelet transfusion would not help.",
        D: "Vitamin K corrects deficiencies of factors II, VII, IX and X (e.g. warfarin, liver disease, malabsorption), which would prolong the PT.",
        E: "Fresh frozen plasma does contain vWF, but it would take large volumes, which carries risks of fluid overload and transfusion reactions.",
      },
    },

    // 29. Neuro Q3
    {
      type: "sba",
      group: "Neurology",
      topic: "Myasthenic crisis management",
      stem: "A 52-year-old woman with generalised myasthenia gravis on pyridostigmine and prednisolone develops a chest infection. Over 24 hours she becomes breathless, with a weak voice, difficulty swallowing and pooling of secretions, and she cannot count to 15 in one breath. She is using accessory muscles, her forced vital capacity has fallen to 1.0 L (about 14 mL/kg), and her negative inspiratory force is -25 cmH₂O. Her arterial CO₂ is rising and she is transferred to the intensive care unit for ventilatory support.\n\nWhich treatment should be started to induce a rapid improvement in neuromuscular function?",
      options: {
        A: "High-dose IV methylprednisolone as monotherapy",
        B: "Plasma exchange or IV immunoglobulin",
        C: "Double the dose of pyridostigmine",
        D: "Urgent thymectomy",
        E: "IV edrophonium infusion",
      },
      answer: "B",
      rationale_correct:
        "This is a myasthenic crisis, and plasma exchange (PLEX) or IV immunoglobulin (IVIG) is the treatment started for a rapid improvement.\n\nMyasthenic crisis is a life-threatening exacerbation with respiratory or bulbar failure, often triggered by infection, surgery, pregnancy, or drugs (aminoglycosides, fluoroquinolones, macrolides, magnesium, beta-blockers, neuromuscular blockers).\n\nFeatures indicating impending respiratory failure:\n- FVC below 20 mL/kg\n- NIF weaker than -30 cmH₂O\n- Bulbar weakness",
      rationale_distractors: {
        A: "High-dose corticosteroids can cause an initial transient worsening (usually days 5-10), so they are not used as monotherapy in a crisis, but they are added alongside PLEX or IVIG once the airway is secure.",
        C: "More pyridostigmine increases secretions and is dangerous in an intubated patient. Many units withhold it during ventilation. Excessive dosing can cause a cholinergic crisis instead.",
        D: "Thymectomy is an elective procedure for generalised AChR-positive myasthenia gravis patients and is performed when the patient is stable.",
        E: "Edrophonium (the Tensilon test) is usually used as a diagnostic test and not for therapeutic interventions. Even then, it is now rarely used due to the risk of arrhythmias.",
      },
    },

    // 30. Cardio Q1
    {
      type: "sba",
      group: "Cardiology",
      topic: "Kawasaki disease and aspirin",
      stem: "An 8-year-old boy has been referred by his GP, presenting with his father after feeling unwell for a few days. He has had a fever for the last six days that has not alleviated despite the use of ibuprofen and paracetamol. You notice the child's eyes are red and he looks as though he's been crying, along with cracked lips. On examination of the mouth, you find that his tongue contains numerous raised bumps, and his palms have a rash that is starting to peel.\n\nHe is given the appropriate treatment and is referred for a subsequent echocardiogram to screen for further complications from his diagnosis.\n\nWhich complication should you be wary of, that can arise from his management?",
      options: {
        A: "Left ventricular hypertrophy",
        B: "Coronary artery aneurysm",
        C: "Encephalopathy",
        D: "Ventricular septal defect",
        E: "Febrile seizures",
      },
      answer: "C",
      rationale_correct:
        "This child is suffering from Kawasaki disease, as characterised by his high-grade fever that has not responded to antipyretics, lasting more than 5 days, alongside conjunctivitis, cracked lips, a peeling rash on the palmar surfaces and a characteristic 'strawberry tongue'. Other signs might include cervical lymphadenopathy.\n\nThe management for Kawasaki disease consists of aspirin and IV immunoglobulin therapy. It is one of the few conditions that necessitate aspirin use in children. Aspirin is otherwise avoided in children as it is a major risk factor for Reye's syndrome, which is a severe encephalopathy accompanied by fatty infiltration of the pancreas, liver and kidney. Encephalopathy is therefore the complication of his management to be wary of.",
      rationale_distractors: {
        A: "Left ventricular hypertrophy is not a common association with Kawasaki disease or with aspirin use. It develops over years in response to pressure overload, such as hypertension or aortic stenosis, or in hypertrophic cardiomyopathy.",
        B: "Coronary artery aneurysm is a common cardiac complication of Kawasaki disease, which is why he needs an echocardiogram. However, it arises from the disease itself, and this question is asking about a complication that can arise due to his management.",
        D: "A ventricular septal defect is not a common association with Kawasaki disease or with aspirin use. It is usually a congenital heart defect present from birth, or occasionally a complication of myocardial infarction.",
        E: "Febrile seizures are not a common association with Kawasaki disease or with aspirin use. They are triggered by fever itself, typically in children aged 6 months to 5 years, and are not a complication of treatment.",
      },
    },

    // 31. Resp Q3
    {
      type: "sba",
      group: "Respiratory",
      topic: "Vertebral level of the carina",
      stem: "A 68-year-old man attends the emergency department 2 hours after a sudden bout of coughing while eating dinner at a restaurant, where he had also drunk several glasses of wine. He says it felt as though some food \"went down the wrong way\". The coughing has eased but not settled, and he now feels short of breath. He has since been able to drink water.\n\nHis temperature is 36.8°C, pulse rate 96 bpm, BP 138/84 mmHg, respiratory rate 22 breaths per minute and oxygen saturation 94% breathing room air. He is speaking in full sentences and there is no stridor. A wheeze is heard on auscultation of the chest.\n\nA chest X-ray is shown.\n\nAt which vertebral level is the carina most likely to be found in this man?",
      image: "images/p13-x40.jpg",
      image_caption: "Chest X-ray",
      options: {
        A: "T4",
        B: "T1",
        C: "T5/T6",
        D: "T3/T4",
        E: "T4/T5",
      },
      answer: "E",
      rationale_correct:
        "The trachea bifurcates at the carina at the level of the intervertebral disc between T4 and T5. This corresponds to the sternal angle (angle of Louis) anteriorly, where the second costal cartilages meet the sternum, and the horizontal plane joining the two is called the transverse thoracic plane.\n\nThe level matters clinically in this case because of what happens just below it. The right main bronchus is wider, shorter and more vertical than the left, so inhaled foreign bodies in adults most often lodge on the right.\n\nOther events at the T4/T5 plane, which are often tested alongside the carina:\n- The aortic arch begins and ends\n- The azygos vein drains into the superior vena cava\n- The pulmonary trunk bifurcates\n- The left recurrent laryngeal nerve loops under the aortic arch\n- The superior mediastinum meets the inferior mediastinum",
      rationale_distractors: {
        A: "T4 is close, but the plane passes through the disc below the T4 body, so T4/T5 is the better answer.",
        B: "T1 is far too high. This is the level of the thoracic inlet. The trachea begins at C6 and is still a single tube here.",
        C: "The carina descends to about T5/T6 on deep inspiration in an upright patient, but this is not its classically described position.",
        D: "T3/T4 is one level above the transverse thoracic plane, where the trachea has not yet divided.",
      },
    },

    // 32. Derm Q5
    {
      type: "sba",
      group: "Dermatology",
      topic: "Guttate psoriasis",
      stem: "An 18-year-old man comes to the GP because of a rash that appeared suddenly 1 week ago. Three weeks ago he had a sore throat with a high fever and swollen, painful neck glands, which settled without treatment. He now has more than 100 small, round, pink, scaly papules, 2-10 mm across, scattered over his trunk and upper arms and thighs. There is no single larger patch. His mother has chronic plaque psoriasis. He is otherwise well.\n\nInfection with which of the following organisms most likely triggered this patient's rash?",
      options: {
        A: "Epstein-Barr virus",
        B: "Staphylococcus aureus",
        C: "Streptococcus pyogenes",
        D: "Human herpesvirus 7",
        E: "Treponema pallidum",
      },
      answer: "C",
      rationale_correct:
        "This is guttate psoriasis (\"guttate\" = drop-like): a sudden shower of many small, scaly, pink papules over the trunk and proximal limbs, typically 2-3 weeks after a streptococcal throat infection (Streptococcus pyogenes, Group A beta-haemolytic Strep), in a child or young adult, often with a family history of psoriasis.\n\nThe likely mechanism is molecular mimicry. Streptococcal proteins (such as the M protein) share structural similarity with keratinocyte proteins (such as keratin 17), so T cells activated against the bacteria cross-react with the skin in genetically predisposed people (e.g. HLA-Cw6). Strep superantigens may also activate T cells non-specifically.\n\nInvestigations: throat swab and antistreptolysin O titre (ASOT) can confirm recent strep infection.\n\nManagement: it often clears on its own over about 3-4 months. Treat with emollients, topical vitamin D analogues, mild topical steroids or coal tar. Narrowband UVB phototherapy works very well for widespread disease. Antibiotics are only needed if there is ongoing strep infection. A significant proportion of patients go on to develop chronic plaque psoriasis.\n\nWhat do you need to know?\n- Other psoriasis triggers: trauma (Koebner), drugs (lithium, beta-blockers, antimalarials, NSAIDs, ACE inhibitors, steroid withdrawal), HIV, stress, alcohol, smoking.",
      rationale_distractors: {
        A: "Epstein-Barr virus causes glandular fever (also sore throat and lymphadenopathy). It causes a widespread rash if the patient is given amoxicillin, not a scaly guttate eruption.",
        B: "Staph aureus causes impetigo, folliculitis and cellulitis, and can trigger flares of atopic eczema, but it is not the classic trigger of guttate psoriasis.",
        D: "HHV-6/7 is linked to pityriasis rosea (herald patch first, oval patches with collarette scale along cleavage lines). There is no herald patch here.",
        E: "Treponema pallidum causes secondary syphilis, which gives non-itchy, copper-coloured papules typically on the palms and soles, with mucosal lesions and systemic upset.",
      },
    },

    // 33. Nephro Q4
    {
      type: "sba",
      group: "Nephrology",
      topic: "Cryoglobulinaemic glomerulonephritis",
      stem: "A 48-year-old man with untreated hepatitis C has 2 months of arthralgia and a palpable purpuric rash on his legs. Creatinine 210 µmol/L (baseline 85). Dipstick shows blood 3+ and protein 3+. C3 is mildly low and C4 is markedly low.\n\nWhat is the most likely diagnosis?",
      options: {
        A: "IgA vasculitis",
        B: "ANCA-associated vasculitis",
        C: "Cryoglobulinaemic glomerulonephritis",
        D: "Lupus nephritis",
        E: "Post-infectious glomerulonephritis",
      },
      answer: "C",
      rationale_correct:
        "Hepatitis C, purpura, arthralgia and nephritis with a very low C4 is the classic picture. These cryoglobulins activate the classical complement pathway, which uses up C4.",
      rationale_distractors: {
        A: "IgA vasculitis gives purpura and nephritis, but complement is normal and it isn't linked to HCV.",
        B: "Complement is normal in ANCA-associated vasculitis.",
        D: "Lupus lowers both C3 and C4, but there's nothing else here suggesting lupus, and HCV points elsewhere.",
        E: "Post-infectious GN mainly lowers C3 (alternative pathway), with normal C4.",
      },
    },

    // 34. GPM Q1
    {
      type: "sba",
      group: "General pathological mechanisms",
      topic: "Chronic granulomatous disease",
      stem: "A 4-year-old boy is brought to the paediatric clinic because of recurrent infections. At 10 months he needed surgical drainage of a Staphylococcus aureus perianal abscess, and at 2 years he was admitted with Serratia marcescens pneumonia. He now has a 1-week history of fever and right upper quadrant pain. His maternal uncle died in early childhood after \"repeated chest infections\". Temperature is 38.6°C. There is tender hepatomegaly and enlarged, firm cervical lymph nodes.\n\nUltrasound shows a liver abscess, and the aspirate grows Staphylococcus aureus. A cervical lymph node biopsy shows non-caseating granulomas.\n\nLaboratory studies:\nWhite cell count | 14.2 × 10⁹/L\nNeutrophils | 10.1 × 10⁹/L\nImmunoglobulins (IgG, IgA, IgM) | Normal to raised\nCD4 and CD8 counts | Normal\n\nA nitroblue tetrazolium (NBT) test is performed. After stimulation, the patient's neutrophils remain yellow and do not turn blue.\n\nThis patient's neutrophils are most likely unable to carry out which of the following reactions?",
      options: {
        A: "Conversion of O₂ to superoxide",
        B: "Conversion of superoxide to hydrogen peroxide (H₂O₂)",
        C: "Conversion of H₂O₂ and Cl⁻ to hypochlorous acid or bleach (HOCl)",
        D: "Conversion of H₂O₂ to H₂O and O₂",
        E: "Conversion of glucose-6-phosphate to 6-phosphogluconolactone",
      },
      answer: "A",
      rationale_correct:
        "This boy has chronic granulomatous disease (CGD): recurrent, deep infections with catalase-positive organisms (Staph aureus liver abscess, Serratia pneumonia), granulomas, and a maternal uncle affected (X-linked inheritance). Neutrophil numbers are normal. The problem is that they cannot kill what they eat.\n\nCGD is caused by a defect in NADPH oxidase, the enzyme that starts the oxidative (respiratory) burst. The most common form is X-linked (CYBB, gp91phox); the rest are autosomal recessive.\n\nThe oxidative burst inside the phagolysosome:\n- Step 1: O₂ is converted to superoxide (O₂•⁻) by NADPH oxidase (defective in CGD).\n- Step 2: superoxide is converted to H₂O₂ by superoxide dismutase.\n- Step 3: H₂O₂ and Cl⁻ are converted to HOCl (\"bleach\") by myeloperoxidase (MPO).\n- NADPH supply: glucose-6-phosphate is converted to 6-phosphogluconolactone (which generates NADPH) by G6PD (pentose phosphate pathway).\n\nWhy catalase-positive organisms? Catalase-negative bacteria (e.g. streptococci) release their own H₂O₂, which the CGD neutrophil can \"borrow\" and feed into MPO to make bleach. Catalase-positive organisms break down their own H₂O₂, so the neutrophil has nothing to work with. Key organisms: Staph aureus, Serratia, Burkholderia cepacia, Nocardia and Aspergillus (the commonest cause of death).\n\nGranulomas form because microbes that cannot be killed persist inside phagocytes, driving chronic inflammation.\n\nNBT test: normal neutrophils produce superoxide, which reduces the yellow NBT dye to a dark blue formazan. In CGD there is no superoxide, so the cells stay yellow (NBT negative). Today, dihydrorhodamine (DHR) flow cytometry is the preferred test as it is more sensitive and can also identify X-linked carrier mothers.\n\nWhat do you need to know?\n- CGD management: lifelong co-trimoxazole and itraconazole prophylaxis, interferon-γ, and haematopoietic stem cell transplant (curative).\n- Compare: LAD1 (CD18 integrin defect, with delayed umbilical cord separation, no pus and a very high neutrophil count) and Chédiak-Higashi (LYST, with giant granules, albinism and neuropathy).",
      rationale_distractors: {
        B: "The conversion of superoxide to hydrogen peroxide is carried out by superoxide dismutase (SOD). No classic immunodeficiency results from SOD deficiency in neutrophils. In any case, without the first step (making superoxide from O₂) there is no superoxide for it to act on.",
        C: "The conversion of H₂O₂ and Cl⁻ to hypochlorous acid is carried out by myeloperoxidase. Myeloperoxidase deficiency is the most common inherited phagocyte defect but is usually asymptomatic; some get Candida infections, especially if diabetic. Superoxide and H₂O₂ are still made, so infections are far milder than in CGD.",
        D: "The breakdown of H₂O₂ to H₂O and O₂ is carried out by catalase. This is the reaction the bacteria perform to protect themselves. It is why catalase-positive organisms are dangerous in CGD, not the patient's defect.",
        E: "The conversion of glucose-6-phosphate to 6-phosphogluconolactone is carried out by G6PD. Severe G6PD deficiency can rarely reduce NADPH supply enough to mimic CGD, but it would present with haemolysis (e.g. after fava beans, infections, oxidant drugs). This boy has no haemolysis, and the family history fits X-linked CGD.",
      },
    },

    // 35. Genetics Q2
    {
      type: "sba",
      group: "Genetics",
      topic: "Marfan syndrome inheritance",
      stem: "A 19-year-old man is seen in clinic after a pre-participation screening for his university basketball team. He is 1.98 m tall and his arm span is greater than his height. He has long, slender fingers, and both the thumb sign and the wrist sign are positive. Examination also shows pectus excavatum, a high-arched palate, flat feet and stretch marks over his lower back. He has severe myopia, and slit-lamp examination shows bilateral upward and outward (superotemporal) displacement of the lenses. Echocardiography shows dilatation of the aortic root and mitral valve prolapse. He has normal intelligence and no history of blood clots. Plasma homocysteine is normal.\n\nHis father died suddenly at the age of 38 from \"a tear in his main artery\". His paternal grandmother was also very tall and had a lens operation in her 30s.\n\nWhat is the most likely mode of inheritance of this patient's condition?",
      options: {
        A: "Autosomal dominant",
        B: "Autosomal recessive",
        C: "X-linked dominant",
        D: "X-linked recessive",
        E: "Mitochondrial",
      },
      answer: "A",
      rationale_correct:
        "This patient has Marfan syndrome: tall stature with long limbs (arm span > height), arachnodactyly (positive thumb and wrist signs), pectus excavatum, high-arched palate, upward lens dislocation (ectopia lentis), aortic root dilatation and mitral valve prolapse. His father most likely died from aortic dissection.\n\nMarfan syndrome is autosomal dominant. It is caused by mutations in FBN1 on chromosome 15, which codes for fibrillin-1, a glycoprotein that forms microfibrils around elastin. Faulty fibrillin also leads to excess TGF-β signalling, which contributes to aortic root dilatation. About 25% of cases are de novo mutations.\n\nPedigree clues: affected individuals in every generation, males and females affected, and father-to-son transmission, which rules out any X-linked pattern (a father passes his Y, not his X, to his son).\n\nGenetic terms to know: Marfan shows pleiotropy (one gene, many organ systems) and variable expressivity (severity varies even within one family), with high penetrance.\n\nWhat do you need to know?\n- Management: β-blocker or losartan to slow aortic root dilatation, avoid contact and isometric sports, regular echo surveillance, and prophylactic aortic root surgery when the root reaches the size threshold (lower if there is a family history of dissection).\n- Other differentials: Ehlers-Danlos syndrome (collagen, hypermobile joints, stretchy skin), Loeys-Dietz syndrome (TGFBR mutations, bifid uvula, widely spaced eyes), MEN2B (Marfanoid habitus).",
      rationale_distractors: {
        B: "Autosomal recessive inheritance would fit homocystinuria (cystathionine β-synthase deficiency), which is the classic mimic. It gives a Marfanoid body shape, but the lenses dislocate downward (inferonasally), with intellectual disability, thromboembolism and raised homocysteine. This patient has none of these.",
        C: "X-linked dominant conditions include hypophosphataemic (vitamin D-resistant) rickets and Rett syndrome. Affected fathers pass it to all daughters and no sons.",
        D: "X-linked recessive conditions include Duchenne muscular dystrophy and haemophilia A/B. Mainly males are affected, and there is never father-to-son transmission.",
        E: "Mitochondrial inheritance means maternal transmission only. Here the condition is passed down from the father.",
      },
    },

    // 36. Endo Q5
    {
      type: "sba",
      group: "Endocrinology",
      topic: "Tertiary hyperparathyroidism",
      stem: "A 52-year-old was on haemodialysis for 7 years and had a renal transplant 2 years ago. The graft works well (eGFR 65), and he no longer takes alfacalcidol. Ca²⁺ is 2.84, phosphate 0.68 and PTH 46 pmol/L (normal 1.6-6.9).\n\nWhat is the most likely diagnosis?",
      options: {
        A: "Secondary hyperparathyroidism",
        B: "Tertiary hyperparathyroidism",
        C: "Vitamin D toxicity",
        D: "Hypercalcaemia caused by calcineurin inhibitors",
        E: "Familial hypocalciuric hypercalcaemia",
      },
      answer: "B",
      rationale_correct:
        "Years of CKD drove parathyroid hyperplasia, and the glands now secrete PTH on their own. That gives high Ca²⁺, high PTH and low phosphate even though the transplant works. It's treated with cinacalcet or parathyroidectomy.",
      rationale_distractors: {
        A: "Secondary hyperparathyroidism has low or normal Ca²⁺.",
        C: "Vitamin D toxicity would suppress PTH, and he has stopped the alfacalcidol anyway.",
        D: "Calcineurin inhibitors cause high K⁺ and low Mg²⁺, not high calcium.",
        E: "Familial hypocalciuric hypercalcaemia means a lifelong mild rise in calcium with low urinary calcium, and the history doesn't fit.",
      },
    },

    // 37. fGU Q2
    {
      type: "sba",
      group: "Female genitourinary",
      topic: "Uterine leiomyosarcoma",
      stem: "A 61-year-old postmenopausal woman presents with pelvic pressure, lower abdominal discomfort and vaginal bleeding. Pelvic examination identifies an enlarged uterus. MRI demonstrates a large, heterogeneous intramural uterine mass with areas of haemorrhage and necrosis. Following hysterectomy, histological examination reveals spindle-shaped cells with marked nuclear atypia, increased mitotic activity and coagulative tumour cell necrosis.\n\nWhich of the following best describes the origin of this tumour?",
      options: {
        A: "Malignant transformation of endometrial glandular epithelial cells",
        B: "Benign monoclonal proliferation of myometrial smooth muscle cells",
        C: "Malignant proliferation of endometrial stromal cells",
        D: "Malignant transformation of cervical squamous epithelial cells",
        E: "Malignant proliferation of myometrial smooth muscle cells",
      },
      answer: "E",
      rationale_correct:
        "Uterine leiomyosarcoma is a malignant tumour originating from uterine smooth muscle cells. Characteristic histological features include significant cytological atypia, increased mitotic activity and coagulative tumour cell necrosis. Most leiomyosarcomas arise de novo rather than through malignant transformation of pre-existing leiomyomas. They may spread haematogenously, particularly to the lungs.",
      rationale_distractors: {
        A: "Malignant transformation of endometrial glandular epithelial cells describes endometrial adenocarcinoma.",
        B: "Benign monoclonal proliferation of myometrial smooth muscle cells describes a leiomyoma, a benign smooth muscle tumour commonly known as a fibroid.",
        C: "Malignant proliferation of endometrial stromal cells describes an endometrial stromal sarcoma.",
        D: "Malignant transformation of cervical squamous epithelial cells describes cervical squamous cell carcinoma.",
      },
    },

    // 38. Endo Q4
    {
      type: "sba",
      group: "Endocrinology",
      topic: "Premature ovarian insufficiency diagnosis",
      stem: "A 36-year-old woman hasn't had a period for 8 months and has hot flushes. Pregnancy test is negative, and her FSH is 48 IU/L.\n\nWhat is the most appropriate next step?",
      options: {
        A: "Measure anti-Müllerian hormone",
        B: "Pelvic ultrasound",
        C: "Measure a single serum oestradiol",
        D: "Start HRT without further tests",
        E: "Repeat FSH in 4-6 weeks",
      },
      answer: "E",
      rationale_correct:
        "Premature ovarian insufficiency is diagnosed under age 40 with symptoms plus a raised FSH on two samples taken 4-6 weeks apart.",
      rationale_distractors: {
        A: "NICE doesn't recommend anti-Müllerian hormone alone to diagnose premature ovarian insufficiency.",
        B: "A pelvic ultrasound doesn't confirm ovarian insufficiency.",
        C: "A single oestradiol varies too much to rely on.",
        D: "Starting HRT without further tests is the rule for women over 45. She's 36, so confirm first, then start HRT or the COCP.",
      },
    },

    // 39. Resp Q2
    {
      type: "sba",
      group: "Respiratory",
      topic: "Occupational asthma (flour dust)",
      stem: "A 34-year-old woman attends her GP with a 4-month history of cough, wheeze and chest tightness that wakes her in the early hours, particularly towards the end of the week. For the past year she has had sneezing and a runny nose, which she attributed to her two cats. She has had the cats for 6 years. She had hay fever as a child.\n\nShe smokes 10 cigarettes per day and takes ibuprofen most months for period pain. She left an office job 3 years ago to work in a bakery. She has painted with acrylics in a spare room at home for many years, and felt well throughout two weeks of annual leave last month, which she spent at home finishing several canvases.\n\nThere is scattered expiratory wheeze on auscultation of the chest.\n\nSpirometry shows an FEV₁/FVC ratio of 0.65, with a 16% improvement in FEV₁ after inhaled salbutamol.\n\nWhich is the most likely cause of her asthma?",
      options: {
        A: "Cat dander",
        B: "Flour dust",
        C: "Cigarette smoke",
        D: "Ibuprofen",
        E: "Paint fumes",
      },
      answer: "B",
      rationale_correct:
        "This is occupational asthma caused by flour dust (baker's asthma). Flour is one of the most common causes of occupational asthma in the UK, and any adult presenting with new-onset asthma should be asked about their work. Four features in the stem point to it:\n- Latent period: symptoms began about 3 years after she started at the bakery. Flour is a high molecular weight allergen that causes IgE-mediated sensitisation, which takes months to years of exposure to develop.\n- Preceding rhinitis: occupational rhinitis usually comes before the asthma with high molecular weight allergens. She has blamed this on the cats, which is the intended trap.\n- Work-related pattern: her symptoms build towards the end of the working week.\n- Improvement away from work, but not away from home: she was well for two weeks of leave, during which she was still living with the cats, painting and smoking. This is the key discriminator, as it separates the workplace exposure from every home exposure.\n\nHer childhood hay fever indicates atopy, which increases the risk of sensitisation to flour.",
      rationale_distractors: {
        A: "Cat dander is a common cause of allergic asthma and the strongest distractor, because it also explains the rhinitis. However, she has had the cats for 6 years, and she was well during two weeks spent at home with them.",
        C: "Smoking worsens asthma control and increases the risk of occupational sensitisation, but cigarette smoke would not produce a pattern that follows the working week or resolves on leave while she continues to smoke.",
        D: "NSAID-exacerbated respiratory disease causes bronchospasm within a few hours of a dose and is often associated with nasal polyps. Her symptoms follow the working week, not her monthly ibuprofen use.",
        E: "Some paints can cause asthma (classically isocyanates in spray paints, and acrylates), but she has painted for many years and was well during a fortnight of daily painting, so paint fumes are unlikely to be the cause.",
      },
    },

    // 40. Neuro Q1
    {
      type: "sba",
      group: "Neurology",
      topic: "Siponimod mechanism of action",
      stem: "A 49-year-old woman was diagnosed with relapsing-remitting MS 14 years ago and has been on interferon beta for the past 8 years. She has had no clinical relapses for 3 years, but over the last 2 years she has noticed progressive difficulty walking. Her walking distance has fallen from about 500 m to 150 m. Her spasticity and bladder symptoms are worse. Her latest MRI, compared with the previous year, shows two new T2 lesions and one gadolinium-enhancing lesion. She was later diagnosed with active secondary progressive MS (SPMS), and switching to siponimod is recommended.\n\nWhich statement best describes the mechanism of action of siponimod?",
      options: {
        A: "Monoclonal antibody that depletes CD20-positive B cells",
        B: "Dihydroorotate dehydrogenase inhibitor",
        C: "Selective sphingosine-1-phosphate (S1P) receptor modulator",
        D: "Antibody against α4-integrin that blocks lymphocyte migration across the blood-brain barrier",
        E: "A purine analogue that selectively depletes lymphocytes",
      },
      answer: "C",
      rationale_correct:
        "Siponimod is a selective S1P receptor antagonist and is currently the first line treatment of secondary progressive multiple sclerosis. It works by first activating the receptor, then causing it to be internalised and degraded, which causes lymphocytes to be trapped within the lymph nodes. This results in fewer lymphocytes entering the circulation and entering the CNS.",
      rationale_distractors: {
        A: "There are multiple examples of monoclonal antibodies that deplete CD20-positive B cells, such as ocrelizumab, rituximab and ofatumumab. They kill B cells by antibody-dependent cytotoxicity and complement. Ocrelizumab is licensed for relapsing MS and primary progressive MS. Siponimod does not deplete cells, because it only redistributes lymphocytes.",
        B: "A dihydroorotate dehydrogenase inhibitor describes teriflunomide and leflunomide. It blocks de novo pyrimidine synthesis, so rapidly dividing activated lymphocytes cannot proliferate. It is used for relapsing-remitting MS.",
        D: "An antibody against α4-integrin describes natalizumab. It blocks α4β1 integrin binding to VCAM-1 on the endothelium, so lymphocytes cannot cross the blood-brain barrier. It is primarily used for relapsing-remitting MS as well.",
        E: "A purine analogue that selectively depletes lymphocytes describes cladribine. It is phosphorylated by deoxycytidine kinase, accumulates in lymphocytes and causes DNA damage and apoptosis.",
      },
    },

    // 41. ID Q4
    {
      type: "sba",
      group: "Infectious disease",
      topic: "Löffler's syndrome from hookworm",
      stem: "A 28-year-old volunteer returns to the UK after 6 weeks building a school in rural Tanzania, where he often walked barefoot. He recalls an itchy, red, papular rash on both feet about 10 days after arriving, which resolved within a week. Two weeks later, he developed a dry cough, wheeze, mild breathlessness and low-grade fever (37.9 °C). Chest examination shows scattered expiratory wheeze.\n\nBloods: Hb 138 g/L, with associated eosinophilia. IgE markedly raised.\n\nChest X-ray shows bilateral, patchy, peripheral infiltrates, which have changed in distribution on a repeat film 4 days later. Three stool samples show no ova, cysts or parasites. Malaria films are negative.\n\nWhich is the best explanation of the pathophysiology of his lung disease?",
      options: {
        A: "Adult worms attached to the jejunal mucosa cause chronic blood loss, leading to anaemia and high-output hypoxia",
        B: "Schistosome eggs embolise to the pulmonary capillaries and provoke a granulomatous reaction",
        C: "Immune complex deposition within small pulmonary vessels causes an ANCA-associated vasculitis",
        D: "Adult worms invade the alveolar epithelium directly, causing a necrotising pneumonia",
        E: "Larvae migrating through the alveolar capillaries into the airways trigger an IgE-mediated, eosinophilic hypersensitivity reaction, before adult worms have started to produce eggs",
      },
      answer: "E",
      rationale_correct:
        "Löffler's syndrome (simple pulmonary eosinophilia) is transient, migratory pulmonary infiltrates with peripheral eosinophilia and mild respiratory symptoms, here due to the pulmonary phase of hookworm infection (Necator americanus or Ancylostoma duodenale).",
      rationale_distractors: {
        A: "Adult worms attached to the jejunal mucosa describes the intestinal phase (chronic blood loss and iron-deficiency anaemia), which develops weeks to months later. His Hb is normal here.",
        B: "Schistosome eggs embolising to the pulmonary capillaries describes chronic schistosomiasis with pulmonary hypertension and granulomas. Acute schistosomiasis (Katayama fever) is a hypersensitivity illness 4-8 weeks after fresh water exposure, with fever, urticaria and eosinophilia, but the history here (barefoot walking, ground itch) fits hookworm.",
        C: "An ANCA-associated vasculitis would be eosinophilic granulomatosis with polyangiitis (EGPA, sometimes referred to as Churg-Strauss syndrome). This is a vasculitis in patients with asthma, with ANCA positivity in about 40%, neuropathy and sinus disease, and a different history.",
        D: "Adult hookworms live in the small intestine and do not invade the lungs.",
      },
    },

    // 42. fGU Q1
    {
      type: "sba",
      group: "Female genitourinary",
      topic: "Ovarian endometrioma",
      stem: "A 32-year-old woman presents with worsening dysmenorrhoea, deep dyspareunia and cyclical pain on defecation. She has been trying to conceive for two years without success. Transvaginal ultrasound identifies a 4 cm ovarian cyst containing homogeneous, low-level internal echoes. Subsequent laparoscopy reveals extensive pelvic adhesions and an ovarian endometrioma.\n\nWhich of the following best describes the mechanism responsible for the formation of the ovarian endometrioma?",
      options: {
        A: "Failure of the dominant follicle to rupture during ovulation",
        B: "Excessive stimulation of ovarian follicles by hCG",
        C: "Repeated haemorrhage from ectopic endometrial-like tissue within the ovary",
        D: "Abnormal proliferation of ovarian epithelial cells",
        E: "Haemorrhage into the corpus luteum following ovulation",
      },
      answer: "C",
      rationale_correct:
        "Endometriosis is an oestrogen-dependent inflammatory condition characterised by the presence of endometrial-like tissue outside the uterus. Repeated cyclical haemorrhage within ovarian endometriotic lesions results in the accumulation of degraded blood, forming an endometrioma, commonly referred to as a chocolate cyst. Chronic inflammation also contributes to fibrosis, adhesions and subfertility.",
      rationale_distractors: {
        A: "Failure of the dominant follicle to rupture during ovulation describes the formation of a follicular cyst.",
        B: "Excessive stimulation of ovarian follicles by hCG describes the formation of theca lutein cysts, which are associated with elevated hCG levels.",
        D: "Abnormal proliferation of ovarian epithelial cells describes the underlying process of epithelial ovarian neoplasia.",
        E: "Haemorrhage into the corpus luteum following ovulation describes the formation of a haemorrhagic corpus luteal cyst.",
      },
    },

    // 43. Derm Q2
    {
      type: "sba",
      group: "Dermatology",
      topic: "Basal cell carcinoma",
      stem: "A 72-year-old retired farmer comes to the GP because of a lesion on the side of his nose that has been slowly getting bigger for about 18 months and occasionally bleeds. He has never had it treated. There is no regional lymphadenopathy. The lesion is shown below. An incisional biopsy is taken.\n\nWhich of the following histological features is most likely to be seen?",
      image: "images/p52-x129.jpg",
      image_caption: "Photograph of the lesion",
      options: {
        A: "Peripheral palisading of nuclei with clefts separating tumour nests from the surrounding stroma",
        B: "Islands of atypical squamous cells invading the dermis with keratin pearls",
        C: "Full-thickness atypia of the epidermis with an intact basement membrane",
        D: "Atypical melanocytes in nests and as single cells scattered upwards through the epidermis",
        E: "A cup-shaped crater filled with a central keratin plug, lined by well-differentiated squamous epithelium",
      },
      answer: "A",
      rationale_correct:
        "This is a nodular basal cell carcinoma (BCC), a slow-growing, pearly, translucent papule with a rolled edge, surface telangiectasia and a central ulcer that bleeds, crusts and partly heals (the classic \"rodent ulcer\"). BCC is the most common cancer in the UK. It is linked to chronic UV exposure (outdoor work) and usually affects the face, especially the nose, around the eyes and the ears.\n\nHistology: BCC arises from basal cells of the epidermis and hair follicles. It forms nests or islands of small, darkly staining basaloid cells with scanty cytoplasm. Their outermost cells line up in a neat row like a fence, which is peripheral palisading. As the tissue shrinks during processing, a gap (retraction artefact or \"clefting\") appears between the tumour nests and the surrounding fibromyxoid stroma. Both features are characteristic.\n\nBCC is locally invasive and can destroy deep structures (cartilage, bone, eye) if neglected, but it almost never metastasises. Many BCCs are driven by activation of the Hedgehog signalling pathway (often PTCH1 mutations).\n\nManagement: surgical excision with a clinical margin of about 4 mm for low-risk lesions. Mohs micrographic surgery is used for high-risk BCCs on the central face (the \"H-zone\"), recurrent or poorly defined lesions, to spare tissue. Other options: radiotherapy (if not fit for surgery), topical imiquimod or 5-fluorouracil and photodynamic therapy for superficial BCC, and vismodegib (Hedgehog inhibitor) for advanced or metastatic disease.\n\nWhat do you need to know?\n- Suspected BCC: routine referral (NICE) unless there is concern about site, size or rapid growth. Suspected SCC or melanoma: urgent suspected-cancer referral.\n- Gorlin syndrome (naevoid BCC syndrome, PTCH1, autosomal dominant): multiple BCCs from a young age, jaw keratocysts, palmar pits and calcified falx cerebri.",
      rationale_distractors: {
        B: "Keratin pearls with invasive atypical squamous cells are the histology of squamous cell carcinoma. Clinically it is a keratotic, often tender, faster-growing nodule that can metastasise.",
        C: "Full-thickness atypia with an intact basement membrane is Bowen disease (SCC in situ): a slowly enlarging, well-defined, red scaly plaque, often on the lower legs of older women.",
        D: "Atypical melanocytes with upward (pagetoid) spread are the histology of melanoma.",
        E: "A keratin-filled crater is a keratoacanthoma, which grows rapidly over weeks and may regress spontaneously, but it is treated like SCC because the two are hard to tell apart.",
      },
    },

    // 44. MSK Q2
    {
      type: "sba",
      group: "Musculoskeletal",
      topic: "Avascular necrosis of the femoral head",
      stem: "A 38-year-old man with Crohn's disease presents with gradually worsening left-sided groin pain over the past six months. He has received several prolonged courses of oral prednisolone over the past three years. His pain is aggravated by weight-bearing, and examination reveals restricted internal rotation of the hip. Plain radiographs are unremarkable, but MRI demonstrates a characteristic double-line sign within the femoral head.\n\nWhich of the following best describes the underlying pathological process?",
      options: {
        A: "Autoimmune-mediated destruction of articular cartilage",
        B: "Bacterial invasion of the subchondral bone",
        C: "Excessive osteoclastic activity due to elevated parathyroid hormone",
        D: "Disruption of the blood supply to the femoral head resulting in osteocyte death",
        E: "Defective mineralisation of newly formed osteoid",
      },
      answer: "D",
      rationale_correct:
        "Avascular necrosis, also known as osteonecrosis, occurs when the blood supply to bone is compromised, resulting in the death of osteocytes and bone marrow cells. Progressive structural weakening can result in subchondral fractures, collapse of the femoral head and secondary osteoarthritis. Long-term corticosteroid use is an important risk factor. Other risk factors include excessive alcohol consumption, displaced intracapsular femoral neck fractures and sickle cell disease. MRI is particularly useful for detecting early disease when plain radiographs may still appear normal.",
      rationale_distractors: {
        A: "Autoimmune-mediated destruction of articular cartilage describes inflammatory joint destruction, as seen in RA.",
        B: "Bacterial invasion of the subchondral bone describes osteomyelitis.",
        C: "Excessive osteoclastic activity due to elevated parathyroid hormone describes the increased bone resorption associated with hyperparathyroidism.",
        E: "Defective mineralisation of newly formed osteoid describes osteomalacia, commonly associated with vitamin D deficiency.",
      },
    },

    // 45. Derm Q6
    {
      type: "sba",
      group: "Dermatology",
      topic: "Acrodermatitis enteropathica",
      stem: "A 7-month-old boy is brought to the GP because of a rash and diarrhoea. He was exclusively breastfed until 6 weeks ago, when he was switched to formula and started on solids. Since then he has developed a red, raw, crusted rash around his mouth, nose and nappy area and on his hands and feet, with some small blisters and pustules. His hair has become thin and patchy, he has frequent loose stools, and he is very irritable. Treatment with emollients and hydrocortisone cream, and later nystatin cream, has not helped. On examination, there are sharply demarcated, eroded, crusted plaques around the mouth, nostrils and anus and on the fingers and toes, with swollen nail folds.\n\nLaboratory studies:\nAlkaline phosphatase | 65 U/L (low for age)\nAlbumin | 37 g/L\n\nWhich of the following is the most likely underlying cause of this patient's condition?",
      options: {
        A: "Atopic dermatitis with secondary Candida infection",
        B: "Dietary deficiency of niacin",
        C: "Biotinidase deficiency",
        D: "X-linked recessive mutation in a copper-transporting ATPase",
        E: "Autosomal recessive mutation in an intestinal zinc transporter",
      },
      answer: "E",
      rationale_correct:
        "This is acrodermatitis enteropathica, an inherited zinc deficiency. It is autosomal recessive, caused by mutations in SLC39A4, which codes for ZIP4, the zinc transporter on the brush border of small intestine enterocytes. Without it, dietary zinc cannot be absorbed properly.\n\nThe classic triad is:\n- Dermatitis that is acral (hands, feet) and periorificial (around the mouth, nose, eyes, anus/nappy area): red, eroded, crusted, sometimes vesicular or pustular, with paronychia.\n- Alopecia.\n- Diarrhoea.\n\nInfants are often irritable, fail to thrive and get secondary Candida and bacterial infections. Symptoms typically start soon after weaning off breast milk, because breast milk contains a zinc-binding ligand that improves absorption and partly compensates for the faulty transporter.\n\nLow ALP is a useful clue: ALP is a zinc-dependent enzyme (zinc is its cofactor, the same link seen in Wilson disease, where copper displaces zinc).\n\nTreatment: lifelong oral zinc supplements. The response is dramatic, with the skin improving within days.\n\nWhat do you need to know?\n- Acquired zinc deficiency looks the same and occurs with alcohol excess, Crohn's disease and malabsorption, parenteral nutrition without trace elements, bariatric surgery, chronic kidney disease and in premature infants.\n- Other skin signs of nutritional deficiency: scurvy (vitamin C, with perifollicular haemorrhages, corkscrew hairs and bleeding gums), iron deficiency (koilonychia, angular cheilitis).",
      rationale_distractors: {
        A: "Eczema with Candida would usually respond at least partly to treatment and would not explain the low zinc, alopecia and diarrhoea.",
        B: "Niacin (B3) deficiency causes pellagra: dermatitis on sun-exposed skin (including Casal necklace on the neck), diarrhoea and dementia. It is seen with alcohol excess, carcinoid syndrome, isoniazid and Hartnup disease. It would not cause low zinc.",
        C: "Biotinidase deficiency can look very similar (periorificial dermatitis, alopecia), but usually has prominent neurological features (seizures, hypotonia, hearing loss) and normal zinc. It is on the newborn screening programme in some countries.",
        D: "A mutation in the copper-transporting ATPase ATP7A causes Menkes disease: copper deficiency with kinky, brittle hair, hypotonia and neurodegeneration in boys.",
      },
    },

    // 46. Resp Q6
    {
      type: "sba",
      group: "Respiratory",
      topic: "Lung adenocarcinoma with HPOA",
      stem: "A 57-year-old man attends his GP with a 3-month history of dry cough and breathlessness on exertion. He has lost 5 kg in weight without trying. For the past 6 weeks he has had aching and swelling of both wrists and ankles, which he attributes to long hours standing in his job as a hairdresser. He has smoked 2 to 3 cigarettes per day since his thirties.\n\nHis temperature is 36.7°C, pulse rate 82 bpm, BP 128/84 mmHg, respiratory rate 16 breaths per minute and oxygen saturation 95% breathing room air. He has finger clubbing and tender swelling over the distal forearms and shins. There is a firm, non-tender left supraclavicular lymph node.\n\nInvestigations:\nSodium | 137 mmol/L | 135-146\nAdjusted calcium | 2.45 mmol/L | 2.2-2.6\n\nChest X-ray shows a 3 cm opacity in the right lung.\n\nX-ray of the wrists shows periosteal new bone formation along the distal radius and ulna.\n\nWhich is the most likely histological type of lung cancer?",
      options: {
        A: "Adenocarcinoma",
        B: "Carcinoid tumour",
        C: "Large cell carcinoma",
        D: "Small cell carcinoma",
        E: "Squamous cell carcinoma",
      },
      answer: "A",
      rationale_correct:
        "Adenocarcinoma is the most common type of lung cancer overall and is by far the most likely type in people who have never smoked or have smoked only lightly. No single finding in the stem gives the answer, but three features together point to it:\n- Light smoking history: about 4 pack-years. Squamous cell and small cell carcinoma are strongly linked to heavy smoking.\n- Hypertrophic pulmonary osteoarthropathy: clubbing with painful wrists and ankles and periosteal new bone formation. This occurs with non-small cell lung cancer, most often adenocarcinoma, and is rare in small cell carcinoma.\n- Normal sodium and calcium: there is no SIADH to suggest small cell carcinoma and no hypercalcaemia to suggest squamous cell carcinoma.",
      rationale_distractors: {
        B: "Carcinoid tumour is tempting because it is not related to smoking, but it usually presents in younger patients with wheeze, haemoptysis or recurrent pneumonia. It is slow-growing, so weight loss and supraclavicular nodal spread would be unusual.",
        C: "Large cell carcinoma is the strongest distractor, as nothing in the stem excludes it outright. It is much less common than adenocarcinoma and more strongly associated with smoking.",
        D: "Small cell carcinoma occurs almost exclusively in heavy smokers and is associated with SIADH (low sodium), ectopic ACTH and Lambert-Eaton syndrome. Clubbing and hypertrophic pulmonary osteoarthropathy are rare.",
        E: "Squamous cell carcinoma is associated with heavy smoking and with hypercalcaemia from PTHrP secretion. Older textbooks link it with hypertrophic pulmonary osteoarthropathy, which makes it a deliberate pull, but the light smoking history and normal calcium count against it.",
      },
    },

    // 47. Haem Q5
    {
      type: "sba",
      group: "Haematology",
      topic: "Tumour lysis syndrome prophylaxis",
      stem: "A 58-year-old man is admitted to the haematology ward to start chemotherapy. He first presented 6 weeks ago with rapidly enlarging lumps in his neck and armpits, drenching night sweats, fevers and 8 kg of unintentional weight loss. A lymph node biopsy confirmed diffuse large B-cell lymphoma. A staging CT showed widespread lymphadenopathy above and below the diaphragm, including a 12 cm abdominal nodal mass. He is due to start R-CHOP tomorrow.\n\nHis past medical history includes gout, for which he takes allopurinol 100 mg once daily, and hypertension, for which he takes ramipril. His ramipril was held on admission. He drinks around 14 units of alcohol a week and is an ex-smoker.\n\nOn examination, he has bulky, rubbery, non-tender lymphadenopathy in his neck and both axillae, and a large, firm mass is palpable in his central abdomen. He is euvolaemic, his urine output has been adequate, and his observations are within normal limits. His pre-chemotherapy bloods are shown below.\n\nPre-chemotherapy bloods:\nHb | 112 g/L | 130-180 g/L\nWCC | 9.8 × 10⁹/L | 4.0-11.0 × 10⁹/L\nPlatelets | 210 × 10⁹/L | 150-400 × 10⁹/L\nSodium | 138 mmol/L | 133-146 mmol/L\nPotassium | 4.9 mmol/L | 3.5-5.3 mmol/L\nUrea | 9.2 mmol/L | 2.5-7.8 mmol/L\nCreatinine | 132 µmol/L | 60-110 µmol/L\nUrate | 0.56 mmol/L | 0.20-0.43 mmol/L\nPhosphate | 1.42 mmol/L | 0.80-1.50 mmol/L\nAdjusted calcium | 2.31 mmol/L | 2.20-2.60 mmol/L\nLDH | 2,450 U/L | 135-225 U/L\nG6PD activity | 10.4 U/g Hb | 4.6-13.5 U/g Hb\n\nHis creatinine 3 months ago was 85 µmol/L.\n\nIn addition to aggressive IV hydration, what other additional treatment should he receive?",
      options: {
        A: "Increase the dose of allopurinol",
        B: "IV rasburicase",
        C: "Switch allopurinol to oral febuxostat",
        D: "IV sodium bicarbonate to alkalinise the urine",
        E: "IV furosemide",
      },
      answer: "B",
      rationale_correct:
        "Tumour lysis syndrome (TLS) happens when large numbers of tumour cells break down, usually 12-72 hours after starting treatment, and release their contents into the blood. That causes:\n- Hyperkalaemia\n- Hyperphosphataemia\n- Hyperuricaemia\n\nThis patient is at high risk of TLS because he has:\n- A high-grade lymphoma\n- Bulky disease: a 12 cm mass (bulky is >10 cm)\n- A very high LDH, reflecting a high tumour burden and fast cell turnover\n- Pre-existing renal impairment: creatinine 132 µmol/L\n- Hyperuricaemia before treatment\n\nHigh-risk patients should get IV rasburicase plus aggressive IV hydration. Rasburicase is a recombinant urate oxidase. It converts existing uric acid into allantoin, which is much more water-soluble and easily excreted, so it lowers urate within hours. His allopurinol should be stopped while he's on rasburicase. He should also be monitored closely with regular bloods, fluid balance and cardiac monitoring once chemotherapy starts.\n\nRasburicase produces hydrogen peroxide as a by-product, so it's contraindicated in G6PD deficiency, where it can cause severe haemolysis and methaemoglobinaemia. That's why his G6PD activity was checked first, and it's normal.",
      rationale_distractors: {
        A: "Allopurinol is a xanthine oxidase inhibitor. It stops new uric acid from forming but doesn't clear uric acid that's already there. It's used for low to intermediate risk patients. His urate is already high on allopurinol, and a higher dose wouldn't lower it quickly enough. Blocking xanthine oxidase can also cause xanthine to build up and crystallise in the kidneys.",
        C: "Febuxostat is also a xanthine oxidase inhibitor, used when allopurinol isn't tolerated. It has the same limitation: it doesn't remove existing uric acid.",
        D: "Urine alkalinisation is no longer recommended. It does make uric acid more soluble, but it makes calcium phosphate more likely to precipitate in the kidneys, which can worsen the AKI.",
        E: "Furosemide isn't used as prophylaxis. It's only given if the patient becomes fluid overloaded despite adequate hydration. Giving it to a euvolaemic patient risks dehydration and worse renal function.",
      },
    },

    // 48. Nephro Q2
    {
      type: "sba",
      group: "Nephrology",
      topic: "Lupus nephritis",
      stem: "A 30-year-old lady presents to her GP with a sudden unexplained swelling of her feet, ankles and hands. She also reports a 3-day history of increasing frequency of passing urine and says that her urine is appearing foamy. She has had mild breathlessness for 5 years now. Her medical history includes ischaemic heart disease, systemic lupus erythematosus and type 2 diabetes. A pregnancy test is positive and she tells you that she is roughly 8 weeks pregnant. Her blood pressure is 140/80 mmHg, her HbA1c measured 2 months ago was 42 mmol/mol (6.0%) and a urine dipstick performed today tests positive for protein.\n\nWhich one of the following diagnoses is likely to be responsible for this presentation?",
      options: {
        A: "Pre-eclampsia",
        B: "UTI",
        C: "Heart failure",
        D: "Lupus nephritis",
        E: "Diabetic nephropathy",
      },
      answer: "D",
      rationale_correct:
        "All patients with lupus nephritis will have proteinuria on urinalysis, making this a good non-invasive marker to monitor patients with. The other symptoms are typical of lupus nephritis and her history of systemic lupus erythematosus should make you consider this.",
      rationale_distractors: {
        A: "Pre-eclampsia cannot occur before 20 weeks of pregnancy, which rules this out as the diagnosis. If this were to be later on in pregnancy it could be difficult to differentiate between the two conditions.",
        B: "A UTI would usually present with dysuria and less commonly with oedema. It would also typically have more infective urine dipstick findings.",
        C: "The patient has not had any new worsening of breathlessness or chest symptoms to indicate that this is cardiac related, making heart failure less likely than lupus nephritis.",
        E: "Diabetic nephropathy is unlikely in this patient based on her diagnosis of type 2 diabetes, which seems to be well controlled, and the symptoms, which are not typical of diabetic nephropathy.",
      },
    },

    // 49. MSK Q4
    {
      type: "sba",
      group: "Musculoskeletal",
      topic: "Allopurinol mechanism of action",
      stem: "A 59-year-old man presents with his third episode of acute gout within the past 12 months. He has a history of stage 3 chronic kidney disease and hypertension. Synovial fluid analysis previously demonstrated needle-shaped, negatively birefringent crystals. His current flare is treated with a short course of oral corticosteroids. His GP subsequently recommends commencing allopurinol.\n\nWhich of the following best describes the mechanism of action of allopurinol?",
      options: {
        A: "Inhibition of cyclooxygenase-mediated prostaglandin synthesis",
        B: "Inhibition of microtubule polymerisation within neutrophils",
        C: "Increased renal excretion of uric acid through inhibition of tubular reabsorption",
        D: "Inhibition of xanthine oxidase, reducing uric acid production",
        E: "Enzymatic conversion of uric acid into allantoin",
      },
      answer: "D",
      rationale_correct:
        "Allopurinol inhibits xanthine oxidase, the enzyme involved in converting hypoxanthine to xanthine and subsequently xanthine to uric acid. Reducing serum urate concentrations prevents further monosodium urate crystal deposition and promotes the gradual dissolution of existing deposits.\n\nUrate-lowering therapy is particularly indicated in patients with recurrent flares, tophi, chronic gouty arthritis or significant chronic kidney disease. It is usually initiated 2-4 weeks after an acute flare has settled, although it may be started during a flare in patients experiencing frequent attacks. Colchicine prophylaxis may be offered during initiation and dose titration.",
      rationale_distractors: {
        A: "Inhibition of cyclooxygenase-mediated prostaglandin synthesis describes NSAIDs, such as naproxen.",
        B: "Inhibition of microtubule polymerisation within neutrophils describes colchicine, which reduces neutrophil-mediated inflammation.",
        C: "Increased renal excretion of uric acid through inhibition of tubular reabsorption describes uricosuric drugs, such as probenecid.",
        E: "Enzymatic conversion of uric acid into allantoin describes uricase-based treatments, such as rasburicase.",
      },
    },

    // 50. Cardio Q4
    {
      type: "sba",
      group: "Cardiology",
      topic: "Warfarin reversal in major bleeding",
      stem: "A 78-year-old man is brought to the emergency department after a fall at home. He hit his head and has since developed a worsening headache and two episodes of vomiting. His GCS on arrival is 13. His wife says he had \"heart valve surgery\" many years ago and goes to a clinic every few weeks for blood tests. Last week his GP prescribed him clarithromycin for a chest infection.\n\nA CT head shows an acute subdural haematoma, and his INR is 7.8.\n\nWhat is the most appropriate immediate management of his anticoagulation?",
      options: {
        A: "Withhold warfarin and give 1-5 mg oral vitamin K",
        B: "Withhold warfarin and give 1-3 mg IV vitamin K",
        C: "Withhold warfarin, give 5 mg IV vitamin K and fresh frozen plasma",
        D: "Withhold warfarin and give prothrombin complex concentrate",
        E: "Withhold warfarin, give 5 mg IV vitamin K and prothrombin complex concentrate",
      },
      answer: "E",
      rationale_correct:
        "This patient is on warfarin after receiving a mechanical heart valve. The clarithromycin prescribed by his GP inhibits CYP450 enzymes, and so his warfarin is broken down more slowly, predisposing him to bleeds. As he has a subdural haematoma, this is a major bleed.\n\nThe guidance on stopping warfarin in the case of bleeds and a raised INR is as follows:\n- Major bleeding (e.g. variceal haemorrhage, intracranial haemorrhage): stop warfarin, give intravenous vitamin K 5 mg and give prothrombin complex concentrate (if not available then FFP).\n- INR > 8.0 with minor bleeding: stop warfarin and give intravenous vitamin K 1-3 mg. Repeat the dose of vitamin K if the INR is still too high after 24 hours. Restart warfarin when the INR is < 5.0.\n- INR > 8.0 with no bleeding: stop warfarin and give vitamin K 1-5 mg by mouth, using the intravenous preparation orally. Repeat the dose of vitamin K if the INR is still too high after 24 hours. Restart when the INR is < 5.0.\n- INR 5.0-8.0 with minor bleeding: stop warfarin and give intravenous vitamin K 1-3 mg. Restart when the INR is < 5.0.\n- INR 5.0-8.0 with no bleeding: withhold 1 or 2 doses of warfarin and reduce the subsequent maintenance dose.",
      rationale_distractors: {
        A: "Withholding warfarin and giving 1-5 mg of oral vitamin K is the guidance for an INR above 8.0 with no bleeding. He has an intracranial haemorrhage, which is a major bleed and needs rapid reversal.",
        B: "Withholding warfarin and giving 1-3 mg of IV vitamin K is the guidance for a raised INR with minor bleeding. A subdural haematoma is a major bleed, so he needs 5 mg of IV vitamin K together with prothrombin complex concentrate.",
        C: "Fresh frozen plasma with 5 mg of IV vitamin K is only used for major bleeding when prothrombin complex concentrate is not available. Prothrombin complex concentrate is preferred.",
        D: "Prothrombin complex concentrate is part of the treatment for major bleeding, but it should not be given on its own. The guidance is to give 5 mg of intravenous vitamin K as well, because the effect of the concentrate wears off and vitamin K is needed for lasting reversal.",
      },
    },

    // 51. Neuro Q5
    {
      type: "sba",
      group: "Neurology",
      topic: "Frontotemporal dementia with MND",
      stem: "A 57-year-old man is brought by his wife because of a 2-year change in personality. He has become apathetic, tactless and impulsive, has started stealing from shops, and eats voraciously, craving sweets. He shows little insight. Over the last 6 months he has developed muscle twitching and weakness in the right hand, with tongue fasciculations and wasting of the first dorsal interosseous. His father died aged 61 with \"dementia and motor neurone disease\". Memory is relatively preserved, and MRI shows bilateral frontal and anterior temporal atrophy. Genetic testing confirms a C9orf72 repeat expansion.\n\nWhich statement best describes the pathophysiology of the neuronal changes seen in this condition?",
      options: {
        A: "Infarction or chronic ischaemia to the subcortical matter and/or in the small penetrating arteries",
        B: "Extracellular β-amyloid deposition triggers secondary tau hyperphosphorylation and neurofibrillary tangle formation",
        C: "Misfolded cellular prion protein (PrPᶜ) converts to a protease-resistant form, causing spongiform change",
        D: "Loss of TDP-43 from the nucleus with its accumulation in the cytoplasm as phosphorylated, ubiquitinated inclusions, impairing RNA processing and causing toxic aggregation",
        E: "α-Synuclein aggregation in cortical and limbic neurons",
      },
      answer: "D",
      rationale_correct:
        "Frontotemporal lobar degeneration (FTLD) with TDP-43 pathology is one of the leading pathological subtypes of frontotemporal dementia. Some clues that point towards FTLD would be a younger onset (between 40-60) and an early presentation of behavioural changes, and eventually motor deficits and widespread cognitive decline.\n\nAn important association you should know is that the condition has a very high association with motor neurone disease.",
      rationale_distractors: {
        A: "Infarction or chronic ischaemia describes vascular dementia, which may present with abrupt cognitive decline and stepwise deterioration, and there would be a history that would suggest high cardiovascular risk. Brain imaging would also show lacunar infarctions and white matter lesions.",
        B: "β-amyloid deposition with tau tangles is seen in Alzheimer's disease. The age of onset is usually later, and it would show a much more gradual decline, with a focused mention of recent memory loss. Brain imaging would usually show a diffuse cortical atrophy rather than frontal and temporal portions specifically.",
        C: "Misfolded prion protein with spongiform change is Creutzfeldt-Jakob disease (CJD), a type of prion disease. The hallmark of CJD is the combination of rapidly progressive dementia and myoclonic jerks, but other features such as cerebellar disturbances and prodromal sleep disorders can occur as well.",
        E: "α-Synuclein aggregation is Lewy body dementia, which like Alzheimer's disease also has a gradual and steady decline (though rapid progression is possible). A significant feature seen in Lewy body dementia is the presence of visual hallucinations and parkinsonian motor disorders.",
      },
    },

    // 52. Endo Q3
    {
      type: "sba",
      group: "Endocrinology",
      topic: "Pretibial myxoedema in Graves'",
      stem: "A 34-year-old woman has weight loss, tremor and proptosis. She also has raised, waxy, orange-peel plaques on both shins.\n\nWhat is the mechanism of the skin lesions?",
      options: {
        A: "TSH-receptor antibodies stimulate dermal fibroblasts to deposit glycosaminoglycans",
        B: "Thyroid hormone deficiency reduces the breakdown of dermal mucin",
        C: "Collagen degeneration with surrounding granulomatous inflammation",
        D: "Lipid-laden macrophages infiltrate the dermis",
        E: "Inflammation of the subcutaneous fat septa",
      },
      answer: "A",
      rationale_correct:
        "Pretibial myxoedema happens in Graves' disease. TSH-receptor antibodies activate fibroblasts, which lay down hyaluronic acid. It usually comes with eye disease.",
      rationale_distractors: {
        B: "Thyroid hormone deficiency is the trap. The name sounds like hypothyroidism, which causes generalised myxoedema, not the pretibial kind.",
        C: "Collagen degeneration with surrounding granulomatous inflammation is necrobiosis lipoidica, which is seen in diabetes.",
        D: "Lipid-laden macrophages infiltrating the dermis describes xanthomas, which are seen in hyperlipidaemia.",
        E: "Inflammation of the subcutaneous fat septa is erythema nodosum (a septal panniculitis).",
      },
    },

    // 53. Resp Q1
    {
      type: "sba",
      group: "Respiratory",
      topic: "Pasteurella multocida pneumonia",
      stem: "A 68-year-old man attends the emergency department with a 2-day history of productive cough, breathlessness and fever. He has chronic obstructive pulmonary disease and lives alone with two cats. Four days ago his GP started oral flucloxacillin for a red, swollen right hand, which had developed overnight after one of the cats bit him. The hand has not improved.\n\nHis temperature is 38.6°C, pulse rate 108 bpm, BP 118/70 mmHg, respiratory rate 24 breaths per minute and oxygen saturation 90% breathing room air. There is erythema over the dorsum of the right hand extending to the forearm. There are coarse crackles at the right lung base.\n\nA chest X-ray is shown here.\n\nWhich is the most likely causative organism?",
      image: "images/p11-x35.jpg",
      image_caption: "Chest X-ray",
      options: {
        A: "Bartonella henselae",
        B: "Haemophilus influenzae",
        C: "Pasteurella multocida",
        D: "Staphylococcus aureus",
        E: "Streptococcus pneumoniae",
      },
      answer: "C",
      rationale_correct:
        "Pasteurella multocida is carried in the mouths of most cats and is the most common organism isolated from infected cat bites. Three features in the stem point to it:\n- Speed of onset: the cellulitis developed overnight. Pasteurella typically causes infection within 12-24 hours of the bite, faster than staphylococcal or streptococcal cellulitis.\n- Failure of flucloxacillin: Pasteurella responds poorly to flucloxacillin, so the hand has not improved after four days. This is why co-amoxiclav is first-line for animal bites.\n- Respiratory spread in chronic lung disease: the respiratory tract is the classic secondary site of Pasteurella infection, and pneumonia occurs mainly in patients with underlying lung disease such as COPD.",
      rationale_distractors: {
        A: "Bartonella henselae causes cat scratch disease, which presents 1-3 weeks after exposure with a papule at the site and tender regional lymphadenopathy. It does not cause overnight cellulitis or lobar pneumonia.",
        B: "Haemophilus influenzae is a common cause of infective exacerbations and pneumonia in COPD, so it is tempting on the respiratory findings alone. It is not a cat-bite organism and does not explain the hand.",
        D: "Staphylococcus aureus is a recognised cause of bite cellulitis that can seed the lungs, making it the strongest distractor. However, onset is usually slower (2-3 days) and the cellulitis would be expected to improve on flucloxacillin.",
        E: "Streptococcus pneumoniae is the most common cause of community-acquired pneumonia overall, and is the answer for students who anchor on the chest X-ray. It does not explain the rapid-onset cellulitis after the bite.",
      },
    },

    // 54. GI Q2
    {
      type: "sba",
      group: "Gastroenterology",
      topic: "Hyposplenism in coeliac disease",
      stem: "A 34-year-old woman comes to the GP because of a 3-month history of fatigue. She was diagnosed with coeliac disease 8 years ago on duodenal biopsy, but admits that she \"hasn't really bothered\" with a gluten-free diet for the past few years. She has had two chest infections this year. She has no other past medical history and takes no medications. Vital signs are within normal limits and physical examination is unremarkable.\n\nLaboratory studies:\nHaemoglobin | 106 g/L\nMCV | 84 fL\nPlatelets | 520 × 10⁹/L (raised)\nWhite cell count | 7.8 × 10⁹/L\nFerritin | 9 µg/L (low)\nSerum folate | Low\n\nAbdominal ultrasound shows a small spleen (6.5 cm). A peripheral blood film is shown below.\n\nThe same process that causes the finding shown on this blood film makes this patient most susceptible to infection with which of the following?",
      image: "images/p40-x101.jpg",
      image_caption: "Peripheral blood film (arrow)",
      options: {
        A: "Streptococcus pneumoniae",
        B: "Pneumocystis jirovecii",
        C: "Cytomegalovirus",
        D: "Aspergillus fumigatus",
        E: "Pseudomonas aeruginosa",
      },
      answer: "A",
      rationale_correct:
        "The arrow shows a Howell-Jolly body, a small, round, purple nuclear (DNA) remnant inside a red cell. The spleen normally removes these by \"pitting\" as red cells squeeze through the red pulp. Seeing them (with thrombocytosis) means the spleen is not working: hyposplenism.\n\nCoeliac disease is a well-recognised cause of functional hyposplenism and splenic atrophy (small spleen on ultrasound). It is commoner in long-standing disease, in poor adherence to a gluten-free diet, and in complicated coeliac disease. Other autoimmune conditions (e.g. dermatitis herpetiformis) and IBD can also cause it.\n\nWhy this matters: the spleen is the main site that clears encapsulated bacteria from the blood. Its marginal zone B cells make IgM against polysaccharide capsules without T-cell help, and its macrophages clear opsonised bacteria. Without a working spleen, patients are at risk of overwhelming post-splenectomy infection (OPSI), which is most often caused by Streptococcus pneumoniae, followed by Haemophilus influenzae type b and Neisseria meningitidis.\n\nManagement: pneumococcal, Hib/MenC, MenACWY and MenB vaccination plus annual influenza vaccine; consider antibiotic prophylaxis or a standby supply; travel advice (malaria). And get her back on a gluten-free diet.\n\nWhat do you need to know?\n- Howell-Jolly bodies = no working spleen: post-splenectomy, sickle cell disease (autosplenectomy), coeliac disease.\n- Encapsulated organisms: Strep pneumoniae, Haemophilus influenzae type b, Neisseria meningitidis.",
      rationale_distractors: {
        B: "Pneumocystis jirovecii infection is a feature of T-cell deficiency (HIV with CD4 < 200, high-dose steroids, chemotherapy), not of hyposplenism.",
        C: "Cytomegalovirus disease is a feature of T-cell deficiency, especially after transplant and in advanced HIV.",
        D: "Aspergillus infection is seen with prolonged neutropenia, chronic steroids and chronic granulomatous disease.",
        E: "Pseudomonas infection is seen with neutropenia, cystic fibrosis, burns and in ventilated patients.",
      },
    },

    // 55. MSK Q5
    {
      type: "sba",
      group: "Musculoskeletal",
      topic: "Giant cell arteritis",
      stem: "A 74-year-old woman presents with a three-week history of right-sided temporal headaches, scalp tenderness and pain in her jaw when chewing. She has also experienced fatigue and stiffness affecting both shoulders. Earlier that morning, she experienced a five-minute episode of complete visual loss in her right eye, which subsequently resolved.\n\nBlood tests demonstrate an ESR of 89 mm/hour and a CRP of 76 mg/L.\n\nWhich of the following is the most appropriate immediate management?",
      options: {
        A: "Arrange a temporal artery biopsy before commencing treatment",
        B: "Commence low-dose oral prednisolone",
        C: "Commence methotrexate monotherapy",
        D: "Arrange routine outpatient ophthalmology assessment",
        E: "Commence immediate high-dose glucocorticoids and arrange urgent specialist assessment",
      },
      answer: "E",
      rationale_correct:
        "Giant cell arteritis (GCA) is a granulomatous large-vessel vasculitis that commonly affects branches of the external carotid artery. Involvement of the arterial supply to the optic nerve can result in irreversible visual loss. This patient's transient monocular visual loss represents amaurosis fugax and suggests sight-threatening GCA. Immediate high-dose glucocorticoids are required. IV methylprednisolone may be used in patients with acute or intermittent visual loss, followed by oral prednisolone. Temporal artery ultrasound and/or biopsy can support the diagnosis, but treatment must not be delayed whilst awaiting investigations.",
      rationale_distractors: {
        A: "Arranging a temporal artery biopsy before commencing treatment delays glucocorticoids, and delaying glucocorticoid treatment increases the risk of permanent blindness.",
        B: "Low-dose prednisolone is inadequate for sight-threatening GCA.",
        C: "Methotrexate may be used as a steroid-sparing agent but is not appropriate as immediate monotherapy.",
        D: "Visual symptoms require emergency specialist assessment rather than routine outpatient follow-up.",
      },
    },

    // 56. fGU Q4
    {
      type: "sba",
      group: "Female genitourinary",
      topic: "Stage IA1 cervical cancer",
      stem: "A 29-year-old woman is diagnosed with cervical squamous cell carcinoma following investigation of persistent postcoital bleeding. Histological examination demonstrates stromal invasion to a depth of 2 mm, with no lymphovascular space invasion. MRI demonstrates no evidence of parametrial involvement or lymph node metastases. Her cancer is classified as FIGO stage IA1. She has no children and wishes to preserve her fertility.\n\nWhich of the following is the most appropriate management option?",
      options: {
        A: "Radical hysterectomy with pelvic lymph node dissection",
        B: "Cervical cone biopsy with clear surgical margins",
        C: "Concurrent chemotherapy and radiotherapy",
        D: "Radical trachelectomy with pelvic lymph node dissection",
        E: "Total hysterectomy with bilateral salpingo-oophorectomy",
      },
      answer: "B",
      rationale_correct:
        "Stage IA1 cervical cancer is a microscopic invasive carcinoma with a depth of stromal invasion of 3 mm or less. In patients without lymphovascular space invasion who wish to preserve their fertility, cervical conisation with clear surgical margins can provide definitive treatment. Conisation involves removing a cone-shaped section of the cervix containing the malignant tissue whilst preserving the uterus and reproductive potential.",
      rationale_distractors: {
        A: "Radical hysterectomy is unnecessarily extensive for this stage and would prevent future pregnancy.",
        C: "Chemoradiotherapy is primarily used for locally advanced cervical cancer.",
        D: "Radical trachelectomy is a fertility-sparing procedure that may be considered for selected patients with more extensive early-stage cervical cancer but is unnecessarily radical in this case.",
        E: "Hysterectomy would prevent future pregnancy, and removal of the ovaries is not routinely required in this setting.",
      },
    },

    // 57. MSK Q6
    {
      type: "sba",
      group: "Musculoskeletal",
      topic: "Osteosarcoma histology",
      stem: "A 17-year-old boy presents with progressively worsening pain and swelling around his left knee over the past three months. Initially, the pain occurred during exercise, but it is now present at rest and occasionally wakes him at night. Examination reveals a firm, tender swelling over the distal femur.\n\nPlain radiographs demonstrate an aggressive metaphyseal bone lesion with a sunburst periosteal reaction and a Codman triangle.\n\nWhich of the following histological findings is most characteristic of the suspected diagnosis?",
      options: {
        A: "Sheets of small round blue cells containing abundant glycogen",
        B: "Malignant mesenchymal cells producing osteoid",
        C: "Multinucleated giant cells within a background of mononuclear stromal cells",
        D: "Malignant chondrocytes producing a cartilaginous matrix",
        E: "Monoclonal proliferation of malignant plasma cells",
      },
      answer: "B",
      rationale_correct:
        "Osteosarcoma is a primary malignant bone tumour characterised by the production of osteoid by malignant mesenchymal cells. It most commonly affects adolescents and young adults, particularly around the knee, involving the metaphysis of the distal femur or proximal tibia.\n\nCharacteristic radiological findings include a sunburst periosteal reaction and a Codman triangle, although neither is exclusively associated with osteosarcoma. Patients require urgent referral to a specialist bone sarcoma service. Management typically involves chemotherapy and surgical resection. Haematogenous metastases most commonly occur in the lungs.",
      rationale_distractors: {
        A: "Sheets of small round blue cells containing abundant glycogen describe Ewing sarcoma, which commonly affects the diaphysis of long bones.",
        C: "Multinucleated giant cells within a background of mononuclear stromal cells describe a giant cell tumour, typically arising in the epiphysis of long bones in skeletally mature patients.",
        D: "Malignant chondrocytes producing a cartilaginous matrix describe chondrosarcoma, which is more common in older adults.",
        E: "A monoclonal proliferation of malignant plasma cells describes multiple myeloma, which can produce multiple lytic bone lesions.",
      },
    },

    // 58. Nephro Q1
    {
      type: "sba",
      group: "Nephrology",
      topic: "Anti-GBM disease",
      stem: "A 58-year-old man presents with 10 days of dry cough that has now produced streaks of blood, followed by 3 days of passing very little urine. He is a car mechanic who often uses solvents and has smoked 30 pack-years. He has no rash, joint pain, sore throat, sinus symptoms or recent infection. Blood pressure is 152/94 mmHg, heart rate 102/min, respiratory rate 24/min and oxygen saturation 91% on air, with bibasal crackles.\n\nLaboratory studies:\nHaemoglobin | 86 g/L\nWhite cell count | 11.2 × 10⁹/L\nPlatelets | 310 × 10⁹/L\nCreatinine | 482 µmol/L (90 µmol/L six months ago)\nUrea | 28 mmol/L\nPotassium | 5.4 mmol/L\nC3 and C4 | normal\nANCA, ANA and anti-dsDNA | negative\nAnti-glomerular basement membrane (anti-GBM) antibody | strongly positive\nHepatitis B and C serology, and ASO titre | negative\n\nUrinalysis shows blood 3+ and protein 2+. Urine microscopy shows dysmorphic red cells and red cell casts. Chest X-ray shows bilateral patchy alveolar shadowing. Transfer factor for carbon monoxide (KCO) is raised. A renal biopsy is performed.\n\nWhich of the following biopsy findings is expected?",
      options: {
        A: "Linear deposition of IgG along the glomerular basement membrane on immunofluorescence, with crescent formation",
        B: "Granular \"lumpy-bumpy\" deposits of IgG and C3 with subepithelial \"humps\" on electron microscopy",
        C: "Necrotising crescentic glomerulonephritis with no immune deposits (pauci-immune)",
        D: "Mesangial deposition of IgA",
        E: "\"Spike and dome\" appearance on silver stain with subepithelial deposits",
      },
      answer: "A",
      rationale_correct:
        "This is anti-GBM disease (Goodpasture's disease): pulmonary haemorrhage and rapidly progressive glomerulonephritis with a positive anti-GBM antibody. It is a type II hypersensitivity reaction. Autoantibodies are directed against the non-collagenous (NC1) domain of the alpha-3 chain of type IV collagen, which is present in both the glomerular and alveolar basement membranes. Because the antibodies coat the membrane evenly, immunofluorescence shows a smooth linear ribbon of IgG, in contrast to the granular pattern of immune-complex diseases. The crescents are proliferating epithelial cells and macrophages filling Bowman's space and are the histological hallmark of any rapidly progressive GN.\n\nThe clues: haemoptysis with renal failure (a pulmonary-renal syndrome), a smoker and solvent exposure (both expose the hidden alveolar epitope and are recognised triggers), red cell casts and dysmorphic red cells, and a raised KCO (the haemoglobin of blood in the alveoli binds carbon monoxide). Negative ANCA and normal complement narrow the differential.\n\nThis is a medical emergency. The sooner treatment starts, the better the kidney outcome. Patients who present with a creatinine above about 500 µmol/L, oliguria or already needing dialysis rarely recover kidney function.",
      rationale_distractors: {
        B: "Granular \"lumpy-bumpy\" deposits with subepithelial humps are post-infectious (post-streptococcal) glomerulonephritis. It follows a throat or skin infection by 1 to 3 weeks, with low C3 and a raised ASO titre. None of that is present.",
        C: "Pauci-immune necrotising GN is ANCA-associated vasculitis (granulomatosis with polyangiitis, microscopic polyangiitis). ANCA is negative here, and the anti-GBM antibody is positive. About 30% of anti-GBM patients are also ANCA positive, but this man is not.",
        D: "Mesangial IgA deposition is IgA nephropathy (and Henoch-Schönlein purpura), which causes visible haematuria 1 to 2 days after an upper respiratory tract infection. It does not cause pulmonary haemorrhage.",
        E: "\"Spike and dome\" is membranous nephropathy, which presents with nephrotic syndrome rather than a nephritic pulmonary-renal picture.",
      },
    },

    // 59. Endo Q1
    {
      type: "sba",
      group: "Endocrinology",
      topic: "Insulinoma investigation",
      stem: "A 42-year-old woman has episodes of sweating and confusion before breakfast, which resolve when she eats. She has gained 6 kg. During one episode her capillary glucose was 2.4.\n\nWhat is the most appropriate investigation to confirm the diagnosis?",
      options: {
        A: "CT pancreas",
        B: "Oral glucose tolerance test",
        C: "Supervised 72-hour fast",
        D: "Random serum insulin",
        E: "HbA1c",
      },
      answer: "C",
      rationale_correct:
        "This is Whipple's triad, and the supervised fast is the gold standard for an insulinoma. You look for hypoglycaemia with inappropriately high insulin and C-peptide.",
      rationale_distractors: {
        A: "A CT of the pancreas comes later. You confirm the diagnosis biochemically before trying to find the tumour on imaging.",
        B: "The oral glucose tolerance test tests for diabetes, and reactive hypoglycaemia is a different problem.",
        D: "A random insulin level is meaningless unless it's taken during a hypo.",
        E: "HbA1c doesn't help diagnose hypoglycaemia.",
      },
    },

    // 60. Liver Q1
    {
      type: "sba",
      group: "Liver",
      topic: "Hereditary haemochromatosis",
      stem: "A 49-year-old man originally from Donegal comes to the clinic because of a 1-year history of fatigue, low libido, erectile dysfunction and breathlessness when climbing two flights of stairs. He also has pain and stiffness in both hands and recurrent swelling of his right knee. He was diagnosed with type 2 diabetes 6 months ago. He drinks 6 units of alcohol per week.\n\nOn examination, the skin has a grey-bronze tinge, body hair is reduced and the testes are small and soft. The liver edge is palpable 3 cm below the right costal margin. The 2nd and 3rd metacarpophalangeal joints are tender bilaterally and there is a right knee effusion. JVP is raised by 4 cm. ECG shows sinus rhythm. Knee aspiration shows rhomboid-shaped, weakly positively birefringent crystals.\n\nLaboratory studies:\nSerum ferritin | 2400 µg/L (raised)\nTransferrin saturation | 81% (raised)\nALT | 92 U/L\nHbA1c | 60 mmol/mol\nTestosterone | 5.1 nmol/L | 8.6-29\nLH | 1.2 IU/L (low-normal)\nFSH | 1.0 IU/L (low-normal)\n\nX-ray of the hands shows hook-like osteophytes at the 2nd and 3rd MCP joints with chondrocalcinosis. Echocardiography shows a non-dilated left ventricle with mildly thickened walls, LVEF 61%, and an enlarged left atrium.\n\nWhich of the following findings is most likely to be heard on cardiac auscultation?",
      options: {
        A: "Third heart sound (S3) in early diastole",
        B: "Fourth heart sound (S4) just before S1",
        C: "Early diastolic decrescendo murmur at the left sternal border",
        D: "Pansystolic murmur at the apex radiating to the axilla",
        E: "Pericardial friction rub",
      },
      answer: "B",
      rationale_correct:
        "This patient has hereditary haemochromatosis (autosomal recessive, usually HFE C282Y; common in people of Celtic descent). Low hepcidin leads to unregulated ferroportin, which leads to iron overload deposited in organs:\n- Pituitary: hypogonadotrophic (secondary) hypogonadism, with low testosterone and inappropriately low/normal LH and FSH. This is the commonest endocrine feature after diabetes. (Primary testicular failure would give high LH/FSH.)\n- Joints: iron inhibits pyrophosphatase, causing calcium pyrophosphate (CPPD) deposition: chondrocalcinosis and pseudogout (rhomboid, weakly positively birefringent crystals), and the classic hook-like osteophytes at the 2nd/3rd MCP joints.\n- Pancreas (diabetes), skin (bronze), liver (hepatomegaly, then cirrhosis, then HCC).\n- Heart: iron-overload cardiomyopathy.\n\nWhy S4? Early iron cardiomyopathy causes diastolic dysfunction with a preserved ejection fraction. The ventricle is stiff and does not relax properly (on echo this shows as an impaired relaxation pattern with a reversed E/A ratio, where most filling depends on the atrial \"kick\"). The S4 is the sound of the atrium contracting forcefully into this stiff, non-compliant ventricle, just before S1. It needs atrial contraction, so the patient must be in sinus rhythm.\n\nThis is why he is breathless and fatigued despite an EF of 61%: heart failure with preserved ejection fraction. A normal EF does not mean a normal heart. If untreated, iron cardiomyopathy progresses to a dilated cardiomyopathy with reduced EF. It is one of the few cardiomyopathies that is reversible with venesection or chelation. Cardiac MRI T2* is used to measure myocardial iron.\n\nWhat do you need to know?\n- First-line tests: transferrin saturation (earliest marker) + ferritin. Treatment: venesection. Screen first-degree relatives.\n- Pseudogout crystals: rhomboid, positively birefringent. Gout crystals: needle-shaped, negatively birefringent.\n- Other causes of CPPD: hyperparathyroidism, hypomagnesaemia, hypophosphataemia, Wilson disease.",
      rationale_distractors: {
        A: "A third heart sound comes from rapid early filling into a volume-overloaded or dilated ventricle (dilated cardiomyopathy, HFrEF, severe MR). It would appear in late haemochromatosis once the LV dilates. It can be normal in young people and in pregnancy.",
        C: "An early diastolic decrescendo murmur at the left sternal border is aortic regurgitation, seen for example with aortic dissection, a bicuspid valve or Marfan syndrome.",
        D: "A pansystolic murmur at the apex radiating to the axilla is mitral regurgitation. It can develop when a dilated LV stretches the mitral annulus, again a late-stage feature. The LV is not dilated here.",
        E: "A pericardial friction rub is heard in pericarditis, which gives pleuritic chest pain relieved by sitting forward and saddle-shaped ST elevation.",
      },
    },

    // 61. Cardio Q6
    {
      type: "sba",
      group: "Cardiology",
      topic: "Hypokalaemia during DKA treatment",
      stem: "A 19-year-old woman with type 1 diabetes presents to the emergency department with two days of vomiting and abdominal pain. She is tachypnoeic with deep, sighing breaths.\n\nHer venous blood gas shows:\npH | 7.08\nBlood ketones | 5.8 mmol/L\nGlucose | 28 mmol/L\nPotassium | 5.9 mmol/L\n\nShe is started on IV 0.9% sodium chloride and a fixed-rate insulin infusion. No potassium is added to her initial fluids.\n\nSix hours later, she complains of palpitations and muscle cramps. Her repeat potassium has been sent to the lab and is awaited. A 12-lead ECG is performed and is shown below.\n\nWhat is the most appropriate next step in managing her ECG findings?",
      image: "images/p08-x28.jpg",
      image_caption: "12-lead ECG",
      options: {
        A: "Give 30 ml of 10% calcium gluconate IV",
        B: "Increase the rate of the fixed-rate insulin infusion",
        C: "Give potassium chloride IV",
        D: "Start an insulin-dextrose infusion",
        E: "Stop the fixed-rate insulin infusion",
      },
      answer: "C",
      rationale_correct:
        "The ECG shows hypokalaemia, with flattened T waves, prominent U waves and ST depression, with a long QT interval. Palpitations and muscle cramps are common findings in this presentation.\n\nOnce insulin is started in DKA management, it activates the Na⁺/K⁺-ATPase pump and drives potassium back into the cells, so serum potassium can fall quickly. It is therefore integral that it is monitored closely. UK guidance for potassium replacement in the IV fluids is:\n- >5.5 mmol/L: no potassium added\n- 3.5-5.5 mmol/L: 40 mmol/L added\n- <3.5 mmol/L: senior review, as more potassium is needed\n\nHer potassium was above 5.5 on admission, so none was added initially. The ECG now shows that it has dropped and needs replacing. Peripheral IV potassium should be given no faster than 10 mmol/hour, with faster rates only via a central line in a monitored setting.",
      rationale_distractors: {
        A: "Calcium gluconate is given to stabilise the heart muscle in hyperkalaemia with ECG changes (peaked T waves, a wide QRS). Her ECG shows the opposite problem, a low potassium.",
        B: "Increasing the insulin rate would push even more potassium into the cells and make the hypokalaemia worse.",
        D: "Insulin-dextrose is a treatment for hyperkalaemia. It would lower her potassium further.",
        E: "Stopping the insulin may be tempting because insulin caused the drop, but the fixed-rate insulin infusion must continue until the ketoacidosis has resolved.",
      },
    },

    // 62. fGU Q3
    {
      type: "sba",
      group: "Female genitourinary",
      topic: "Ovarian torsion",
      stem: "A 23-year-old woman presents to the emergency department with sudden-onset, severe right-sided lower abdominal pain associated with nausea and vomiting. She was previously diagnosed with a 7 cm mature cystic teratoma during investigation of intermittent pelvic discomfort. Her pregnancy test is negative. Transvaginal ultrasound demonstrates an enlarged right ovary with peripheral displacement of the follicles and reduced venous blood flow.\n\nWhich of the following is the most appropriate next step in management?",
      options: {
        A: "Repeat ultrasound in six weeks",
        B: "Intravenous broad-spectrum antibiotics",
        C: "Ultrasound-guided aspiration of the ovarian cyst",
        D: "Emergency laparotomy and bilateral oophorectomy",
        E: "Urgent diagnostic laparoscopy with ovarian detorsion",
      },
      answer: "E",
      rationale_correct:
        "The sudden onset of unilateral pelvic pain, vomiting and ultrasound findings are suggestive of ovarian torsion. Larger ovarian masses, including mature cystic teratomas, increase the risk of torsion. Twisting of the ovarian vascular pedicle initially compromises venous and lymphatic drainage, resulting in ovarian oedema. Continued torsion can compromise arterial supply, leading to ischaemia and necrosis. Urgent laparoscopy and detorsion are required to preserve ovarian function wherever possible.",
      rationale_distractors: {
        A: "Repeating the ultrasound in six weeks delays treatment, which risks irreversible ovarian ischaemia.",
        B: "Antibiotics may be appropriate for pelvic inflammatory disease but do not treat torsion.",
        C: "Aspiration of the cyst does not correct the twisted vascular pedicle.",
        D: "Bilateral oophorectomy is unnecessarily radical, particularly in a young woman wishing to preserve fertility.",
      },
    },

    // 63. Haem Q2
    {
      type: "sba",
      group: "Haematology",
      topic: "Multiple myeloma imaging",
      stem: "A 71-year-old man presents to his GP with a 3-month history of worsening lower back pain. The pain is constant, worse at night and not relieved by rest or regular paracetamol. He also reports increasing tiredness, constant thirst, constipation and about 4 kg of unintentional weight loss. He has had two chest infections needing antibiotics in the past 6 months.\n\nHis past medical history includes type 2 diabetes, controlled with metformin, and benign prostatic hyperplasia. Routine bloods a year ago showed normal renal function. He is an ex-smoker with a 20 pack-year history and drinks around 10 units of alcohol a week.\n\nOn examination, he looks pale. There is tenderness over the lower lumbar spine. Neurological examination of the lower limbs is normal, with normal tone, power, reflexes and sensation, and he has no urinary or bowel symptoms. Digital rectal examination reveals a smooth, symmetrically enlarged prostate. His investigations are shown below.\n\nInvestigations:\nHb | 96 g/L | 130-180 g/L\nMCV | 88 fL | 80-100 fL\nWCC | 5.2 × 10⁹/L | 4.0-11.0 × 10⁹/L\nPlatelets | 168 × 10⁹/L | 150-400 × 10⁹/L\nSodium | 137 mmol/L | 133-146 mmol/L\nUrea | 12.4 mmol/L | 2.5-7.8 mmol/L\nCreatinine | 168 µmol/L | 60-110 µmol/L\nAdjusted calcium | 2.95 mmol/L | 2.20-2.60 mmol/L\nTotal protein | 98 g/L | 60-80 g/L\nAlbumin | 35 g/L | 35-50 g/L\nALP | 82 U/L | 30-130 U/L\nESR | 98 mm/hr | <35 mm/hr (age-adjusted)\nPSA | 2.1 µg/L | <5.3 µg/L (age-adjusted)\nHbA1c | 52 mmol/mol | <48 mmol/mol\n\nSerum protein electrophoresis shows monoclonal bands.\n\nWhich imaging should be considered first to assess his bone disease?",
      options: {
        A: "Isotope bone scan",
        B: "DEXA scan",
        C: "Whole-body MRI",
        D: "MRI of the lumbar spine",
        E: "Skeletal survey (plain radiographs)",
      },
      answer: "C",
      rationale_correct:
        "This patient has multiple myeloma, with CRAB features:\n- Calcium raised: adjusted calcium 2.95 mmol/L\n- Renal impairment: creatinine 168 µmol/L\n- Anaemia: Hb 96 g/L, normocytic\n- Bone pain: constant back pain, worse at night, with spinal tenderness\n\nOther clues are the raised total protein (98 g/L) with an albumin at the bottom of the normal range (35 g/L). There are also a very high ESR (98 mm/hr) and a monoclonal band on electrophoresis. His recurrent chest infections reflect immunoparesis, where normal antibody production is suppressed.\n\nHis ALP is normal (82 U/L) despite the bone disease. Myeloma cells stimulate osteoclasts (via RANKL) and suppress osteoblasts, so the bone lesions are purely lytic, with no new bone formation to raise the ALP. Prostate metastases are typically sclerotic and raise the ALP, and his PSA and prostate examination are normal. His diabetes and smoking history are red herrings.\n\nNICE recommends considering whole-body MRI as first-line imaging, and whole-body low-dose CT if MRI is unsuitable. A skeletal survey should only be done if neither is possible. The diagnosis is confirmed with a bone marrow biopsy, alongside serum free light chains and urine Bence Jones protein.",
      rationale_distractors: {
        A: "An isotope bone scan relies on osteoblast activity, so it can be falsely negative in myeloma. Lytic lesions don't take up the tracer, for the same reason the ALP is normal.",
        B: "DEXA measures bone density for osteoporosis. It doesn't detect lytic lesions.",
        D: "MRI of the lumbar spine is urgent if cord compression is suspected. His neurological examination is normal and he has no bladder or bowel symptoms, though, and imaging one area doesn't assess the rest of the skeleton.",
        E: "A skeletal survey misses lesions until a large amount of bone has been lost. It has been replaced by cross-sectional imaging.",
      },
    },

    // 64. ID Q5
    {
      type: "sba",
      group: "Infectious disease",
      topic: "Syphilitic aortitis",
      stem: "A 58-year-old man presents with 3 months of progressive exertional dyspnoea and a dull retrosternal chest discomfort. He recalls a painless genital sore about 25 years ago that resolved on its own, and he never sought treatment. On examination, his blood pressure is 158/52 mmHg, with bounding pulses and a high-pitched, early diastolic decrescendo murmur at the left sternal border. Chest X-ray shows a dilated ascending aorta with thin linear calcification of its wall. Histology of the aortic wall from a later surgical specimen shows obliteration of the vasa vasorum with a perivascular plasma cell and lymphocyte infiltrate. There is no fever, and blood cultures are negative.\n\nWhich organism is responsible for both his current condition and his earlier genital sore?",
      options: {
        A: "Haemophilus ducreyi",
        B: "Staphylococcus aureus",
        C: "Treponema pallidum",
        D: "Chlamydia trachomatis (serovars L1-L3)",
        E: "Klebsiella granulomatis",
      },
      answer: "C",
      rationale_correct:
        "This is syphilitic (luetic) aortitis, a manifestation of tertiary syphilis that appears 10-30 years after the primary infection. The painless, self-resolving genital sore was the primary chancre. Left untreated, the spirochaetes disseminate and later infect the vasa vasorum of the ascending aorta, causing endarteritis obliterans with a plasma cell-rich infiltrate. Ischaemia of the media destroys elastic tissue and leaves scarring, producing the wrinkled \"tree-bark\" intima. This leads to aortic root dilation and aortic regurgitation (wide pulse pressure, bounding pulses, early diastolic murmur), aneurysm formation, and possibly coronary ostial stenosis causing angina.",
      rationale_distractors: {
        A: "Haemophilus ducreyi causes chancroid. The ulcer is painful, soft and purulent, which doesn't match this man's painless sore. The infection stays confined to the genital skin and regional lymph nodes and has no chronic or tertiary phase. It never causes vascular disease.",
        B: "Staphylococcus aureus is the classic cause of acute infective endocarditis and of mycotic aneurysms. It presents with fever, bacteraemia and positive blood cultures, and the course is rapid rather than over decades. Histology would show neutrophilic, suppurative inflammation, not a plasma cell-rich obliterative endarteritis.",
        D: "Chlamydia trachomatis serovars L1-L3 cause lymphogranuloma venereum (LGV). The primary lesion can be painless and transient, which makes this a tempting distractor. However, the later stages involve inguinal bubo formation (with the \"groove sign\") or, if untreated, proctocolitis, rectal strictures and genital elephantiasis. It does not affect the aorta or vasa vasorum.",
        E: "Klebsiella granulomatis causes donovanosis. This also produces a painless ulcer, but it is beefy red and progressive rather than self-resolving. It causes chronic local tissue destruction with scarring and pseudobuboes, and it shows Donovan bodies on biopsy. It has no systemic or cardiovascular tertiary phase.",
      },
    },

    // 65. Liver Q3
    {
      type: "sba",
      group: "Liver",
      topic: "Hepatitis B serology",
      stem: "A 28-year-old nursing student attends occupational health for screening before starting her clinical placements. Six years ago, while travelling in South-East Asia, she had an illness with fever, nausea and yellowing of the skin that resolved on its own over several weeks. She cannot remember whether she has ever been vaccinated against hepatitis B. She feels well and physical examination is unremarkable. Liver function tests are normal.\n\nHepatitis B serology:\nHBsAg | Negative\nAnti-HBs | Positive\nAnti-HBc IgG (total) | Positive\nAnti-HBc IgM | Negative\nHBeAg | Negative\nHBV DNA | Undetectable\n\nWhich of the following is the most accurate interpretation of these results?",
      options: {
        A: "Acute hepatitis B infection",
        B: "Chronic hepatitis B infection in a low-replicative phase",
        C: "Resolved past hepatitis B infection with natural immunity",
        D: "Immunity from hepatitis B vaccination only",
        E: "Window period of acute hepatitis B infection",
      },
      answer: "C",
      rationale_correct:
        "The key is anti-HBc. The hepatitis B vaccine contains only recombinant HBsAg, so vaccination produces anti-HBs alone. Anti-HBc can only be made after exposure to the whole virus, so a positive anti-HBc means she has been naturally infected.\n\nHBsAg is negative (no current infection), anti-HBs is positive (immune), and anti-HBc IgG is positive with IgM negative (past, not recent, infection). This is resolved past infection with natural immunity, which fits her self-limiting jaundice illness 6 years ago.\n\nThe serological patterns are:\n- Acute infection: HBsAg positive, anti-HBs negative, anti-HBc IgM positive, anti-HBc IgG negative or positive.\n- Window period: HBsAg negative, anti-HBs negative, anti-HBc IgM positive, anti-HBc IgG negative.\n- Chronic infection: HBsAg positive (>6 months), anti-HBs negative, anti-HBc IgM negative, anti-HBc IgG positive.\n- Resolved infection: HBsAg negative, anti-HBs positive, anti-HBc IgM negative, anti-HBc IgG positive.\n- Vaccinated: HBsAg negative, anti-HBs positive, anti-HBc IgM negative, anti-HBc IgG negative.\n\nClinical relevance: even with resolved infection, HBV DNA persists in hepatocytes and can reactivate with immunosuppression (e.g. rituximab, chemotherapy). Patients need monitoring or prophylaxis before starting these drugs.",
      rationale_distractors: {
        A: "Acute infection would be HBsAg positive with anti-HBc IgM.",
        B: "Chronic infection means HBsAg positive for more than 6 months.",
        D: "Vaccination does not produce anti-HBc.",
        E: "The window period is when HBsAg has cleared but anti-HBs has not yet appeared. Anti-HBc IgM is the only positive marker.",
      },
    },

    // 66. Haem Q4
    {
      type: "sba",
      group: "Haematology",
      topic: "Transfusion-associated circulatory overload",
      stem: "An 84-year-old woman is admitted from clinic with increasing tiredness and breathlessness on exertion over the past month. She has had intermittent dark stools, and a recent outpatient colonoscopy showed angiodysplasia in the caecum.\n\nHer past medical history includes heart failure with reduced ejection fraction (EF 35%), atrial fibrillation, chronic kidney disease stage 3 and osteoarthritis. Her regular medications are furosemide 40 mg OD, bisoprolol, ramipril and apixaban, which has been held on admission. She lives alone and walks with a frame. She weighs 48 kg.\n\nHer admission bloods are shown below.\n\nAdmission bloods:\nHb | 68 g/L | 115-165 g/L\nMCV | 72 fL | 80-100 fL\nPlatelets | 310 × 10⁹/L | 150-400 × 10⁹/L\nFerritin | 8 µg/L | 15-150 µg/L\nCreatinine | 142 µmol/L | 45-90 µmol/L\nAlbumin | 30 g/L | 35-50 g/L\n\nShe is prescribed two units of red cells, each over 90 minutes. Pre-transfusion checks are completed correctly, and the first unit is uneventful. Halfway through the second unit, she becomes acutely breathless and anxious and can't lie flat. Her observations are shown below.\n\nObservations (before transfusion, then now):\nRespiratory rate | 18/min | 30/min\nSpO₂ (on air) | 95% | 86%\nBP | 135/80 mmHg | 172/96 mmHg\nHR | 88 bpm | 112 bpm\nTemperature | 36.9°C | 37.4°C\n\nOn examination, she has a raised JVP, bibasal crackles and bilateral pitting ankle oedema. There is no rash, wheeze or facial swelling, and she has no back or loin pain. A portable chest X-ray shows cardiomegaly, upper lobe venous diversion and bilateral perihilar shadowing. Her NT-proBNP is markedly raised.\n\nWhat is the most likely diagnosis?",
      options: {
        A: "Transfusion-related acute lung injury",
        B: "Acute haemolytic transfusion reaction",
        C: "Anaphylaxis",
        D: "Transfusion-associated circulatory overload",
        E: "Febrile non-haemolytic transfusion reaction",
      },
      answer: "D",
      rationale_correct:
        "Transfusion-associated circulatory overload (TACO) is one of the commonest causes of serious transfusion-related harm in the UK. She has many risk factors:\n- Older age and low body weight (48 kg)\n- Heart failure (EF 35%) and chronic kidney disease (creatinine 142 µmol/L)\n- Low albumin (30 g/L), which lowers plasma oncotic pressure so fluid leaks into the tissues more easily\n- Two units given fairly quickly. Over 90 minutes each is standard for an average adult but fast for someone of her size and background.\n\nHer observations show the pattern of fluid overload:\n- Hypoxia and tachypnoea: SpO₂ fell from 95% to 86%, respiratory rate rose to 30\n- Hypertension: BP rose from 135/80 to 172/96 mmHg\n- Tachycardia: HR rose from 88 to 112 bpm\n- No fever: her temperature (37.4°C) is still within normal range, which helps rule out TRALI and a haemolytic reaction\n\nThe raised JVP, crackles, oedema and orthopnoea, the chest X-ray (cardiomegaly, upper lobe diversion, perihilar shadowing) and the raised NT-proBNP all point to cardiogenic pulmonary oedema.\n\nManagement is to stop the transfusion, sit her up, give oxygen and give IV furosemide. It can be prevented by giving one unit at a time and reassessing, dosing red cells by weight in small patients, transfusing slowly, and considering furosemide before transfusion in high-risk patients. Her iron deficiency (MCV 72 fL, ferritin 8 µg/L) could also have been treated with IV iron to reduce the need for further transfusion.",
      rationale_distractors: {
        A: "Transfusion-related acute lung injury (TRALI) also causes sudden breathlessness and bilateral infiltrates on chest X-ray, but typically with hypotension and fever, a normal JVP, a normal BNP and no response to diuretics. Antibodies in the donor plasma activate the recipient's neutrophils in the lungs. Her rising BP, raised JVP and raised NT-proBNP point away from it.",
        B: "An acute haemolytic reaction, usually from ABO incompatibility, starts within minutes with fever, rigors, loin pain, hypotension and haemoglobinuria, and can progress to DIC. Her pre-transfusion checks were done correctly, and she has no loin pain.",
        C: "Anaphylaxis presents within minutes with hypotension, bronchospasm, angioedema and urticaria. She has no rash, wheeze or facial swelling. It's associated with IgA deficiency (anti-IgA antibodies).",
        E: "Febrile non-haemolytic reactions are the commonest transfusion reaction. They cause a temperature rise with or without rigors, but no respiratory compromise, and are managed by slowing the transfusion and giving paracetamol.",
      },
    },

    // 67. Neuro Q2
    {
      type: "sba",
      group: "Neurology",
      topic: "Lateral pontine syndrome",
      stem: "A 63-year-old man with hypertension and diabetes wakes with clumsiness and unsteadiness.\n\nExamination shows right-sided limb ataxia and a tendency to fall to the right, left arm and leg weakness with a brisk reflex and an upgoing plantar, reduced pain and temperature sensation in the left arm, trunk and leg, and dysarthria.\n\nThere is no vertigo, no hearing loss, no ipsilateral facial weakness, and no Horner's syndrome. MRI DWI shows an acute infarct in the right lateral pons.\n\nWhich artery is most likely affected?",
      options: {
        A: "Posterior inferior cerebellar artery",
        B: "Paramedian perforating branches of the basilar artery",
        C: "Long circumferential branch of the basilar artery",
        D: "Posterior cerebral artery",
        E: "Anterior spinal artery",
      },
      answer: "C",
      rationale_correct:
        "Lateral pontine syndrome (also known as Marie-Foix syndrome) causes ipsilateral cerebellar ataxia (middle cerebellar peduncle), contralateral hemiparesis (corticospinal fibres in the lateral pons) and contralateral loss of pain and temperature (spinothalamic tract). The lesion is in the lateral pons on the side of the ataxia. Apart from the basilar artery, the anterior inferior cerebellar artery (AICA) contributes to this condition as well.",
      rationale_distractors: {
        A: "Posterior inferior cerebellar artery (PICA) occlusion causes the lateral medullary (Wallenberg) syndrome (ipsilateral face and contralateral body sensory loss, Horner's, bulbar signs), with no hemiparesis.",
        B: "The paramedian perforating branches of the basilar artery supply the medial pons. Medial pontine infarcts cause hemiparesis without cerebellar ataxia, and cranial nerve involvement of the corticobulbar/medial lemniscus pattern. Sensory loss is of the vibration and proprioceptive type.",
        D: "Posterior cerebral artery occlusion causes homonymous hemianopia and thalamic or midbrain syndromes.",
        E: "The anterior spinal artery supplies the medial medulla and cord (medial medullary syndrome: contralateral hemiparesis, contralateral loss of proprioception, ipsilateral tongue weakness).",
      },
    },

    // 68. GI Q1
    {
      type: "sba",
      group: "Gastroenterology",
      topic: "Achalasia",
      stem: "A 38-year-old woman comes to the clinic because of a 9-month history of difficulty swallowing. She says that from the very beginning both solids and liquids have \"got stuck\" behind her lower sternum. She often wakes at night coughing and finds undigested food from the previous evening on her pillow. She has lost 4 kg over this period and describes vague retrosternal discomfort after meals. She has found that standing up straight and drinking large volumes of water helps food \"go down\". She does not smoke or drink alcohol and has never travelled outside the UK. Vital signs are within normal limits and physical examination is unremarkable.\n\nUpper GI endoscopy shows retained food in the oesophagus but no mucosal lesion or mass. A barium swallow shows a dilated oesophagus with an air-fluid level that tapers smoothly to a narrow outlet at the gastro-oesophageal junction. High-resolution manometry shows incomplete relaxation of the lower oesophageal sphincter and absent peristalsis in the oesophageal body.\n\nWhich of the following is the most likely underlying mechanism of this patient's condition?",
      options: {
        A: "Fibrosis and smooth muscle atrophy of the distal oesophagus",
        B: "Loss of inhibitory postganglionic neurons in the myenteric plexus",
        C: "Loss of cholinergic neurons in the submucosal plexus",
        D: "Simultaneous, uncoordinated high-amplitude contractions of the oesophageal body",
        E: "Eosinophilic infiltration of the oesophageal mucosa",
      },
      answer: "B",
      rationale_correct:
        "This patient has primary achalasia. The key clue is dysphagia to both solids and liquids from the onset, which points to a motility problem rather than a mechanical obstruction. Nocturnal regurgitation of undigested food, the smooth \"bird's beak\" tapering on barium swallow and the manometry findings (incomplete LES relaxation and aperistalsis) confirm it.\n\nThe pathology is loss of inhibitory postganglionic neurons in the myenteric (Auerbach) plexus that release nitric oxide (NO) and vasoactive intestinal peptide (VIP). Without this inhibitory input, the LES cannot relax on swallowing and the oesophageal body loses coordinated peristalsis. The excitatory cholinergic input is relatively spared, so LES tone stays high.\n\nEndoscopy is mandatory to exclude pseudoachalasia (usually a tumour at the cardia), especially in older patients with rapid weight loss. Secondary achalasia also occurs in Chagas disease (Trypanosoma cruzi), which is why travel history is given.\n\nWhat do you need to know?\n- Solids AND liquids from the start = motility disorder (achalasia). Solids first, then liquids = mechanical obstruction (think oesophageal cancer, stricture).\n- Management: pneumatic dilatation or laparoscopic Heller myotomy. Botulinum toxin injection is used for patients who are not fit for these.\n- Achalasia increases the risk of oesophageal squamous cell carcinoma.",
      rationale_distractors: {
        A: "Fibrosis and smooth muscle atrophy of the distal oesophagus is the mechanism in systemic sclerosis. It causes a weak, incompetent LES with severe reflux. That is the opposite of achalasia, where the LES fails to relax.",
        C: "The submucosal plexus mainly controls secretion and local blood flow, not oesophageal motility.",
        D: "Simultaneous, uncoordinated contractions of the oesophageal body describe diffuse oesophageal spasm, which causes intermittent chest pain and dysphagia, with a \"corkscrew\" oesophagus on barium swallow. The LES relaxes normally.",
        E: "Eosinophilic oesophagitis is typically seen in a young atopic man with solid-food bolus impaction. Endoscopy shows rings (\"trachealisation\"), furrows and white exudates.",
      },
    },

    // 69. Haem Q7
    {
      type: "sba",
      group: "Haematology",
      topic: "Hereditary spherocytosis",
      stem: "A 15-year-old boy is brought to his GP by his mother after an episode of yellowing of his eyes that started a few days after a sore throat. She says the same thing has happened several times before, usually when he's been unwell. He has also had a few episodes of pain in the upper right side of his abdomen after eating fatty meals. He otherwise feels well, apart from getting tired more easily than his friends when playing football.\n\nHe has no other past medical history and takes no regular medications. His father had his spleen removed in his twenties and needed his gallbladder removed at around the same time. His father's sister has a similar history.\n\nOn examination, he has mild scleral icterus. His abdomen is soft, and his spleen is palpable 3 cm below the left costal margin. There is no lymphadenopathy. His investigations are shown below.\n\nInvestigations:\nHb | 108 g/L | 130-180 g/L\nMCV | 86 fL | 80-100 fL\nMCHC | 378 g/L | 320-360 g/L\nWCC | 7.2 × 10⁹/L | 4.0-11.0 × 10⁹/L\nPlatelets | 254 × 10⁹/L | 150-400 × 10⁹/L\nReticulocytes | 8% | 0.5-2.5%\nBilirubin (unconjugated) | 45 µmol/L | 3-17 µmol/L\nALT | 24 U/L | 7-40 U/L\nLDH | 410 U/L | 135-225 U/L\nHaptoglobin | 0.1 g/L | 0.3-2.0 g/L\nDirect antiglobulin test | Negative | Negative\nEMA binding test | Reduced | Normal\n\nBlood film: numerous small, round red cells lacking central pallor.\n\nAbdominal ultrasound: multiple gallstones within the gallbladder, and splenomegaly.\n\nA defect in which protein is most likely responsible for his condition?",
      options: {
        A: "Ankyrin",
        B: "Glucose-6-phosphate dehydrogenase",
        C: "Pyruvate kinase",
        D: "Haemoglobin β-chain",
        E: "Glycosylphosphatidylinositol (GPI) anchor",
      },
      answer: "A",
      rationale_correct:
        "This patient has hereditary spherocytosis (HS), the most common inherited haemolytic anaemia in people of Northern European descent.\n\nHS is caused by defects in the proteins that link the red cell's outer membrane to its internal skeleton. Ankyrin is the most commonly affected, but spectrin, band 3 and protein 4.2 can also be involved. Without these links, the cell gradually loses pieces of membrane and becomes a small, round spherocyte instead of a flexible biconcave disc. Spherocytes can't squeeze through the narrow spaces in the spleen, so they get trapped and destroyed there. This is extravascular haemolysis, and it causes the splenomegaly.\n\nThe investigations show:\n- Haemolysis\n- Bone marrow response: reticulocytes of 8%\n- Raised MCHC. Spherocytes have lost membrane but not haemoglobin, so the haemoglobin is more concentrated. A raised MCHC is a classic clue to HS.\n- Non-immune cause: a negative DAT, which separates HS from autoimmune haemolytic anaemia (which also shows spherocytes)\n- Reduced EMA binding, the main diagnostic test. EMA is a dye that binds to band 3 and related membrane proteins, so it shows reduced binding when membrane protein is lost.\n- Gallstones: chronic haemolysis produces large amounts of bilirubin, which forms pigment gallstones. This explains his upper right abdominal pain and his father's gallbladder removal.\n\nHis jaundice flares with infection because infections speed up haemolysis. Parvovirus B19 is a particular risk, because it temporarily stops red cell production and can cause a severe aplastic crisis. Severe cases are treated with splenectomy, as his father had.",
      rationale_distractors: {
        B: "G6PD deficiency is X-linked and causes episodes of intravascular haemolysis triggered by oxidative stress (fava beans, certain drugs), with bite cells and Heinz bodies on the film, not spherocytes. It also wouldn't be passed from father to son.",
        C: "Pyruvate kinase deficiency is autosomal recessive and causes chronic haemolysis, with echinocytes (\"prickle cells\") on the film. It's an enzyme defect, not a membrane defect.",
        D: "A defect in the β-globin chain causes sickle cell disease or beta-thalassaemia. Sickle cell shows sickled cells on the film, and beta-thalassaemia causes a microcytic anaemia.",
        E: "Loss of the GPI anchor causes paroxysmal nocturnal haemoglobinuria (PNH). Red cells lose the complement-protecting proteins CD55 and CD59, causing intravascular haemolysis with dark morning urine and thrombosis. PNH is an acquired condition, not inherited.",
      },
    },

    // 70. Cardio Q5
    {
      type: "sba",
      group: "Cardiology",
      topic: "Brugada syndrome",
      stem: "A 28-year-old man is brought to the emergency department after collapsing while lying on the sofa at home. He regained consciousness within a minute with no confusion afterwards. He has had a flu-like illness for the past two days and his temperature on arrival is 39.2°C. He takes no regular medications, but admits to drinking heavily at a party the night before. His older brother died suddenly in his sleep at the age of 34, and no cause was found at post-mortem.\n\nHis observations are otherwise stable. A 12-lead ECG is performed.\n\nWhich ECG finding would confirm the most likely diagnosis?",
      options: {
        A: "Saddleback ST elevation in V2-V3 with upright T waves",
        B: "Epsilon waves and T-wave inversion in V1-V3",
        C: "Coved ST elevation ≥2 mm in V1-V2 followed by T-wave inversion",
        D: "rSR' pattern in V1 with QRS >120 ms and slurred S wave in V6",
        E: "J-point elevation with notching in the inferolateral leads",
      },
      answer: "C",
      rationale_correct:
        "This patient has Brugada syndrome. It is an inherited channelopathy, usually autosomal dominant, most commonly caused by a loss-of-function mutation in SCN5A, which encodes the cardiac sodium channel. The reduced sodium current mainly affects the epicardium of the right ventricular outflow tract.\n\nThe clues are:\n- Syncope at rest. Arrhythmias in Brugada typically happen at rest or during sleep, when vagal tone is high.\n- Fever and alcohol are both classic triggers that unmask the ECG pattern and provoke arrhythmias. Sodium channel blockers (flecainide), tricyclic antidepressants and cocaine are others.\n- Family history of unexplained sudden death in sleep in a young male relative. Brugada is more common in men, particularly those of Southeast Asian descent.\n\nThe main ECG finding for Brugada syndrome is the type 1 pattern, which shows ≥2 mm J-point elevation with a downsloping ST segment into an inverted T wave, in at least one of V1-V2. It can appear spontaneously or be provoked by a drug challenge with flecainide.\n\nManagement is an ICD for anyone with syncope or aborted cardiac arrest, plus avoiding triggers and treating fever promptly with antipyretics.",
      rationale_distractors: {
        A: "Saddleback ST elevation in V2-V3 with upright T waves is the type 2 Brugada pattern. It is suggestive but not diagnostic on its own, and needs a drug challenge to see whether it converts to type 1.",
        B: "Epsilon waves and T-wave inversion in V1-V3 are features of arrhythmogenic right ventricular cardiomyopathy (ARVC). ARVC also causes sudden death in young people, but typically during exercise rather than at rest.",
        D: "An rSR' pattern in V1 with a QRS over 120 ms and a slurred S wave in V6 is right bundle branch block. Brugada can look like a \"pseudo-RBBB\" in V1, but true RBBB has a broad QRS and a slurred S wave in the lateral leads, which Brugada lacks.",
        E: "J-point elevation with notching in the inferolateral leads is early repolarisation. It is usually benign and common in young, athletic men, although an inferolateral pattern has been linked to a small risk of VF.",
      },
    },

    // 71. Genetics Q1
    {
      type: "sba",
      group: "Genetics",
      topic: "MELAS and heteroplasmy",
      stem: "A 22-year-old man is brought to the emergency department because of a sudden headache, vomiting and loss of vision on his right side. Later that day he has a focal seizure. He has short stature and wears bilateral hearing aids for sensorineural hearing loss. MRI of the brain shows a cortical lesion in the left parieto-occipital region that does not correspond to any single arterial territory. Serum lactate is 5.8 mmol/L (raised) and CSF lactate is also raised. Muscle biopsy shows ragged red fibres on modified Gomori trichrome stain.\n\nGenetic testing identifies a pathogenic variant, and the geneticist explains that the condition shows mitochondrial inheritance. Family testing shows that his mother, his maternal aunt and his younger sister all carry the same mutation. His mother has only diabetes and mild hearing loss, his aunt has no symptoms at all, and his younger sister has exercise intolerance and migraines.\n\nWhich of the following best explains the differences in disease severity between the affected family members?",
      options: {
        A: "Anticipation due to trinucleotide repeat expansion across generations",
        B: "Genomic imprinting with parent-of-origin-specific gene expression",
        C: "Heteroplasmy",
        D: "Random X-inactivation in female carriers",
        E: "Uniparental disomy",
      },
      answer: "C",
      rationale_correct:
        "This patient has MELAS (Mitochondrial Encephalomyopathy, Lactic Acidosis and Stroke-like episodes). Clues: stroke-like episodes in a young person with lesions that don't follow a vascular territory, raised lactate, ragged red fibres, short stature, deafness and diabetes.\n\nHeteroplasmy: each cell contains hundreds to thousands of copies of mitochondrial DNA (mtDNA). In heteroplasmy, mutant and normal mtDNA exist together in the same cell. At each cell division, mitochondria are shared out randomly between daughter cells (mitotic segregation). There is also a \"bottleneck\" in the egg cell, where only a small number of mtDNA copies pass to the next generation. Each child of a carrier mother can therefore inherit a very different mutant load.\n\nThreshold effect: symptoms appear only when the proportion of mutant mtDNA in a tissue goes above a critical level. Tissues with high energy needs (brain, skeletal muscle, cochlea, pancreatic β-cells, heart) are affected first. This is why the mother has only diabetes and deafness, the aunt has no symptoms, and the patient has full-blown MELAS.\n\nMitochondrial inheritance: transmitted only through the mother (sperm mitochondria are destroyed after fertilisation). All children of an affected mother inherit the mutation (in variable amounts). Children of an affected father are never affected.\n\nWhat do you need to know?\n- Other mitochondrial disorders: MERRF (myoclonic epilepsy with ragged red fibres), LHON (Leber hereditary optic neuropathy, with sudden bilateral vision loss in young men), Kearns-Sayre (ophthalmoplegia, retinitis pigmentosa, heart block).\n- \"Variable expressivity\" describes what you see in this family. Heteroplasmy is why it happens.",
      rationale_distractors: {
        A: "In anticipation, the disease gets worse and starts earlier in each generation due to repeat expansion (e.g. Huntington disease, myotonic dystrophy, fragile X). Here the aunt (same generation as the mother) has no symptoms, and the variability does not follow generations.",
        B: "Genomic imprinting is seen in Prader-Willi and Angelman syndromes (chromosome 15). It concerns nuclear genes, not mtDNA.",
        D: "Random X-inactivation (lyonisation) explains variable severity in female carriers of X-linked conditions (e.g. DMD, G6PD deficiency). Our patient is male and the mutation is in mtDNA.",
        E: "In uniparental disomy, both copies of a chromosome come from one parent (e.g. some Prader-Willi/Angelman cases). It is not relevant to mtDNA.",
      },
    },

    // 72. Haem Q6
    {
      type: "sba",
      group: "Haematology",
      topic: "Haemophilia A inheritance",
      stem: "An 18-month-old boy is brought to the paediatric emergency department by his mother with a swollen, painful right knee. He has been refusing to walk on it since tripping over while playing yesterday. His mother says he has always bruised easily, with large bruises on his legs from crawling. He also bled for a long time after a heel-prick blood test as a baby.\n\nHe was born at term with no complications and is otherwise well, meeting all his developmental milestones. He takes no regular medications. His mother's brother has \"a bleeding problem\" and has had several bleeds into his joints. The boy's father is well and has no history of bleeding. He has a 4-year-old sister who is well.\n\nOn examination, his right knee is swollen, warm and tender, and he holds it slightly bent. There are several large bruises of different ages on his shins. There are no petechiae and no other injuries. After discussion with a senior, his injuries are felt to be consistent with the history given. His investigations are shown below.\n\nInvestigations:\nHb | 118 g/L | 105-135 g/L\nPlatelets | 310 × 10⁹/L | 150-450 × 10⁹/L\nPT | 12 s | 10-14 s\nAPTT | 58 s | 25-35 s\nFibrinogen | 2.6 g/L | 1.5-4.0 g/L\nFactor VIII | 3 IU/dL | 50-150 IU/dL\nFactor IX | 92 IU/dL | 50-150 IU/dL\nvWF antigen | 105 IU/dL | 50-150 IU/dL\n\nHis mother asks what the chance is that his 4-year-old sister is a carrier of the same condition.\n\nWhat is the probability that his sister is a carrier?",
      options: {
        A: "0%",
        B: "25%",
        C: "50%",
        D: "75%",
        E: "100%",
      },
      answer: "C",
      rationale_correct:
        "This patient has haemophilia A, a deficiency of clotting factor VIII. The investigations show:\n- Normal platelets and fibrinogen\n- Normal PT, which tests the extrinsic pathway (factor VII) and the common pathway\n- Prolonged APTT, which tests the intrinsic pathway (factors XII, XI, IX and VIII) and the common pathway\n- Very low factor VIII, with normal factor IX and vWF. A normal factor IX rules out haemophilia B, and a normal vWF rules out von Willebrand disease as the cause of the low factor VIII.\n\nHaemophilia A is X-linked recessive:\n- Males have one X chromosome, so a male with the faulty gene is affected.\n- Females have two X chromosomes, so a female with one faulty copy is usually a carrier.\n\nHis mother must be a carrier. She has an affected son, and her brother is affected too. His father is unaffected, so the father passes a normal X chromosome to every daughter. The sister gets one X from her father (normal) and one from her mother (50% chance it's the faulty one). So she has a 50% chance of being a carrier.",
      rationale_distractors: {
        A: "0% would be the answer if the mother were not a carrier, but she must be, since she has an affected son and an affected brother.",
        B: "25% is the chance that any child of a carrier mother and an unaffected father is an affected boy.",
        D: "75% doesn't come from any X-linked inheritance pattern.",
        E: "100% would be the answer if the father were affected. An affected father passes his only X chromosome to all his daughters, so they are all obligate carriers. He passes his Y chromosome to all his sons, so none of them are affected.",
      },
    },

    // 73. Breast Q1
    {
      type: "sba",
      group: "Breast",
      topic: "Intraductal papilloma",
      stem: "A 43-year-old woman comes to the GP because she has noticed blood-stained discharge from her right nipple on several occasions over the past 4 weeks, staining her bra. It occurs without any squeezing. She has no breast pain, has not noticed a lump, and has no history of breast trauma. She does not smoke. She is not breastfeeding, and her periods are regular. On examination, there is no palpable mass, skin change or nipple retraction, and the nipple skin is normal. Pressing at the 9 o'clock position at the edge of the areola produces a drop of red, blood-stained fluid from a single duct opening. The left breast and both axillae are normal. Mammography is normal.\n\nWhich of the following is the most likely diagnosis?",
      options: {
        A: "Duct ectasia",
        B: "Intraductal papilloma",
        C: "Paget disease of the nipple",
        D: "Fibroadenoma",
        E: "Hyperprolactinaemia",
      },
      answer: "B",
      rationale_correct:
        "This is an intraductal papilloma, the most common cause of blood-stained nipple discharge.\n\nKey features:\n- Spontaneous discharge from a single duct in one breast, often blood-stained (red or serosanguineous).\n- No palpable lump, or only a small lump under the areola.\n- Pressure at one point around the areola reproduces the discharge from one duct (\"trigger point\").\n- A small mass inside a dilated duct on ultrasound; mammography is often normal.\n\nPathology: a benign growth inside a duct, made of finger-like fibrovascular cores lined by two cell layers, luminal epithelium on the inside and myoepithelial cells on the outside. Its thin vessels twist or rupture easily, which causes the bleeding. Solitary central papillomas (near the nipple) are most common in women aged 35-55.\n\nEven though most are benign, blood-stained discharge always needs triple assessment, because DCIS and papillary carcinoma can present the same way. Atypia must be excluded. Treatment is usually excision of the affected duct (microdochectomy), which confirms the diagnosis and stops the discharge.\n\nWhat do you need to know?\n- Nipple discharge by colour: milky is galactorrhoea (pregnancy, prolactinoma, drugs such as antipsychotics and metoclopramide); green or brown is duct ectasia; bloody is intraductal papilloma (or carcinoma, which must be excluded).\n- Discharge worrying for cancer: blood-stained, spontaneous, single duct, one breast, age over 50, or with a lump.",
      rationale_distractors: {
        A: "Duct ectasia is dilated, inflamed ducts near the nipple in women around the menopause, often smokers. The discharge is typically green, brown or cheesy, often from several ducts and both breasts, with slit-like nipple retraction.",
        C: "Paget disease of the nipple is an eczema-like, red, scaly, itchy lesion that starts on the nipple and spreads to the areola. It almost always has underlying DCIS or invasive cancer. The nipple skin here is normal.",
        D: "A fibroadenoma is a smooth, rubbery, very mobile lump (\"breast mouse\") in younger women. It does not cause nipple discharge.",
        E: "Hyperprolactinaemia causes milky discharge (galactorrhoea) from multiple ducts in both breasts, often with irregular or absent periods. Her periods are regular and the discharge is bloody.",
      },
    },

    // 74. ID Q7
    {
      type: "sba",
      group: "Infectious disease",
      topic: "Chancroid",
      stem: "A 27-year-old man returns from a trip to Southeast Asia, where he had unprotected sex with a new partner. Ten days later he presents with a painful genital lesion that appeared 4 days ago. Examination shows a single, soft, non-indurated ulcer on the penile shaft with ragged, undermined edges and a grey, purulent base that bleeds easily when touched. He also has tender, unilateral inguinal lymphadenopathy, and one node feels fluctuant. Darkfield microscopy of the ulcer exudate shows no spirochaetes, and HSV PCR is negative.\n\nWhat is the most likely causative agent?",
      options: {
        A: "Treponema pallidum",
        B: "Haemophilus ducreyi",
        C: "Herpes simplex virus type 2",
        D: "Chlamydia trachomatis (serovars L1-L3)",
        E: "Klebsiella granulomatis",
      },
      answer: "B",
      rationale_correct:
        "This is the classic picture of chancroid. The ulcer is painful and soft, with ragged, undermined edges and a purulent, friable base. The short incubation (3-10 days), the tender unilateral suppurative bubo, and recent travel to an endemic area all fit. H. ducreyi is a Gram-negative coccobacillus that appears as \"school of fish\" or \"railroad track\" chains on Gram stain. Both negative tests in the stem (darkfield and HSV PCR) help exclude the main mimics.",
      rationale_distractors: {
        A: "Treponema pallidum causes primary syphilis. The chancre is classically painless and indurated with a clean base, and the lymphadenopathy is non-tender and rubbery rather than suppurative. The incubation is also longer (about 3 weeks). Darkfield microscopy was negative, and it would be expected to show spirochaetes.",
        C: "Herpes simplex virus type 2 causes genital herpes, which produces multiple painful vesicles that break down into shallow ulcers, often with a prodrome of tingling or burning, and frequently with systemic symptoms. It does not give a single deep ulcer with a purulent base or a fluctuant bubo. The negative HSV PCR argues strongly against it.",
        D: "Chlamydia trachomatis serovars L1-L3 cause lymphogranuloma venereum (LGV). The primary lesion is a small, transient, often unnoticed papule or ulcer that heals quickly. The hallmark is the later, prominent inguinal lymphadenopathy, with matted nodes and the \"groove sign\". The patient here has a persistent, obvious, painful ulcer from the start, which points away from LGV.",
        E: "Klebsiella granulomatis causes donovanosis (granuloma inguinale). This causes a painless, beefy-red, highly vascular ulcer that slowly enlarges. Lymphadenopathy is absent or minimal, with \"pseudobuboes\" caused by subcutaneous granulomas rather than true nodes. Biopsy shows Donovan bodies. It is also rare outside endemic areas, and its incubation period is longer.",
      },
    },

    // 75. MSK Q1
    {
      type: "sba",
      group: "Musculoskeletal",
      topic: "Rheumatoid arthritis serology",
      stem: "A 42-year-old woman presents with a four-month history of pain and swelling affecting both hands and wrists. She experiences morning stiffness lasting approximately 90 minutes, which improves throughout the day. Examination reveals symmetrical swelling of the metacarpophalangeal and proximal interphalangeal joints, with sparing of the distal interphalangeal joints. Her rheumatoid factor is negative, but her CRP and ESR are elevated.\n\nWhich of the following investigations is most specific for the suspected diagnosis?",
      options: {
        A: "Antinuclear antibodies (ANA)",
        B: "Anti-double-stranded DNA antibodies",
        C: "HLA-B27 testing",
        D: "Anti-cyclic citrullinated peptide antibodies (anti-CCP)",
        E: "Anti-neutrophil cytoplasmic antibodies (ANCA)",
      },
      answer: "D",
      rationale_correct:
        "Rheumatoid arthritis (RA) is a chronic autoimmune inflammatory condition primarily affecting synovial joints. It typically presents with symmetrical small-joint polyarthritis, prolonged morning stiffness and improvement with activity. Anti-CCP antibodies have greater specificity for RA than rheumatoid factor and are associated with an increased risk of erosive joint disease. Negative rheumatoid factor does not exclude RA. Patients with persistent synovitis should be referred to rheumatology without waiting for antibody results.",
      rationale_distractors: {
        A: "ANA is associated with several autoimmune connective tissue diseases, particularly SLE.",
        B: "Anti-dsDNA antibodies are relatively specific for SLE.",
        C: "HLA-B27 is associated with axial spondyloarthritis and reactive arthritis.",
        E: "ANCA is associated with certain small-vessel vasculitides, including granulomatosis with polyangiitis.",
      },
    },
  ],
};
