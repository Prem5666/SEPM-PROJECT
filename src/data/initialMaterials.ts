import type { StudyMaterial } from '../types/index.ts';

export const INITIAL_MATERIALS: StudyMaterial[] = [
  {
    id: 'mat-001',
    title: 'KCET & JEE Physics Master Formula Sheet & Short Notes',
    subject: 'Physics',
    exam: 'KCET',
    category: 'Formula Sheet',
    description: 'Comprehensive high-yield formula compilation covering Electrostatics, Current Electricity, Magnetism, Optics, and Modern Physics with problem-solving shortcuts.',
    fileName: 'KCET_JEE_Physics_Formula_Book_2026.pdf',
    fileFormat: 'PDF',
    fileSize: '4.8 MB',
    pages: 4,
    uploadDate: '2026-02-15',
    uploadedBy: 'Admin (Prof. R. Hegde)',
    downloadCount: 1420,
    viewCount: 3890,
    allowDownload: true,
    tags: ['KCET', 'JEE', 'Physics', 'Electrostatics', 'Formulas'],
    contentPages: [
      `# CHAPTER 1: ELECTROSTATICS & GAUSS'S LAW

### 1.1 Coulomb's Law
The electrostatic force between two point charges $q_1$ and $q_2$ separated by distance $r$:
$$F = \\frac{1}{4\\pi\\varepsilon_0} \\cdot \\frac{|q_1 q_2|}{r^2}$$
* Where $\\varepsilon_0 = 8.854 \\times 10^{-12} \\text{ C}^2/\\text{N}\\cdot\\text{m}^2$
* In dielectric medium of constant $K$: $F_m = \\frac{F_{air}}{K}$

### 1.2 Electric Field & Dipole
* Point charge field: $E = \\frac{kq}{r^2}$
* Electric dipole moment: $\\vec{p} = q(2\\vec{a})$ (directed from $-q$ to $+q$)
* Axial Field ($r \\gg a$): $E_{axial} = \\frac{2kp}{r^3}$
* Equatorial Field ($r \\gg a$): $E_{equat} = \\frac{kp}{r^3}$
* Ratio $E_{axial} : E_{equat} = 2 : 1$ (High-frequency KCET question!)

### 1.3 Gauss's Theorem Applications
* Total flux $\\Phi_E = \\oint \\vec{E} \\cdot d\\vec{A} = \\frac{q_{enc}}{\\varepsilon_0}$
* Infinite line charge ($X$): $E = \\frac{\\lambda}{2\\pi\\varepsilon_0 r}$
* Infinite thin sheet ($A$): $E = \\frac{\\sigma}{2\\varepsilon_0}$ (Independent of distance!)`,

      `# CHAPTER 2: CURRENT ELECTRICITY & CIRCUITS

### 2.1 Drift Velocity and Ohm's Law
* Current equation: $I = n e A v_d$
* Drift velocity: $v_d = \\frac{e E \\tau}{m}$
* Resistivity $\\rho = \\frac{m}{n e^2 \\tau}$
* Temperature coefficient: $R_T = R_0(1 + \\alpha \\Delta T)$

### 2.2 Kirchhoff's Laws (KCL & KVL)
1. **Kirchhoff's Current Law (Junction Rule)**: $\\sum I = 0$ (Conservation of Charge)
2. **Kirchhoff's Voltage Law (Loop Rule)**: $\\sum \\Delta V = 0$ (Conservation of Energy)

### 2.3 Wheatstone Bridge & Meter Bridge
* Balanced condition: $\\frac{P}{Q} = \\frac{R}{S} \\implies I_G = 0$
* Meter Bridge unknown resistance: $S = \\left(\\frac{100 - l}{l}\\right) R$
* End correction in Meter Bridge: $\\alpha$ at zero end, $\\beta$ at 100cm end.

### 2.4 Potentiometer Principles
* Potential gradient $k = \\frac{V}{L} = \\left(\\frac{E}{R + R_h + r}\\right) \\cdot \\frac{R}{L}$
* Comparison of EMFs: $\\frac{E_1}{E_2} = \\frac{l_1}{l_2}$
* Internal resistance: $r = R\\left(\\frac{l_1}{l_2} - 1\\right)$`,

      `# CHAPTER 3: MAGNETISM & ELECTROMAGNETIC INDUCTION

### 3.1 Biot-Savart Law & Ampere's Law
* Magnetic field at center of circular coil: $B = \\frac{\\mu_0 N I}{2 R}$
* Magnetic field on axis of circular coil: $B = \\frac{\\mu_0 N I R^2}{2(R^2 + x^2)^{3/2}}$
* Long straight wire: $B = \\frac{\\mu_0 I}{2\\pi r}$
* Solenoid center: $B = \\mu_0 n I$ ($n = N/L$)

### 3.2 Lorentz Force & Cyclotron
* Total force: $\\vec{F} = q(\\vec{E} + \\vec{v} \\times \\vec{B})$
* Radius of circular path in transverse $B$: $r = \\frac{mv}{qB} = \\frac{\\sqrt{2mK}}{qB}$
* Time period: $T = \\frac{2\\pi m}{qB}$ (Independent of speed and radius!)

### 3.3 Faraday's & Lenz's Law
* Induced EMF: $\\varepsilon = -N \\frac{d\\Phi_B}{dt}$
* Motional EMF across moving rod of length $L$: $\\varepsilon = B v L \\sin\\theta$
* Rotating rod: $\\varepsilon = \\frac{1}{2} B \\omega L^2$
* Self-inductance of solenoid: $L = \\mu_0 n^2 A l$`,

      `# CHAPTER 4: MODERN PHYSICS & HIGH-SPEED SOLVER

### 4.1 Photoelectric Effect
* Einstein equation: $h\\nu = \\Phi_0 + K_{max} = \\Phi_0 + e V_0$
* De-Broglie wavelength: $\\lambda = \\frac{h}{p} = \\frac{h}{\\sqrt{2mE}}$
* For electron accelerated through $V$ volts:
$$\\lambda_e = \\frac{12.27}{\\sqrt{V}} \\text{ \\AA}$$

### 4.2 Bohr's Hydrogen Atom
* Radius of $n$-th orbit: $r_n = 0.529 \\cdot \\frac{n^2}{Z} \\text{ \\AA}$
* Velocity in $n$-th orbit: $v_n = 2.18 \\times 10^6 \\cdot \\frac{Z}{n} \\text{ m/s}$
* Energy in $n$-th orbit: $E_n = -13.6 \\cdot \\frac{Z^2}{n^2} \\text{ eV}$
* Rydberg formula: $\\frac{1}{\\lambda} = R Z^2 \\left(\\frac{1}{n_1^2} - \\frac{1}{n_2^2}\\right)$
  - Lyman series: $n_1 = 1$ (Ultraviolet)
  - Balmer series: $n_1 = 2$ (Visible)
  - Paschen series: $n_1 = 3$ (Infrared)`
    ]
  },
  {
    id: 'mat-002',
    title: 'NEET Biology Botany & Zoology High-Yield NCERT Crux',
    subject: 'Biology',
    exam: 'NEET',
    category: 'Comprehensive Notes',
    description: 'Line-by-line NCERT extracted notes covering Genetics, Molecular Basis of Inheritance, Ecology, Human Physiology, and Plant Physiology with diagram breakdowns.',
    fileName: 'NEET_Bio_NCERT_Masterclass_Crux.pdf',
    fileFormat: 'PDF',
    fileSize: '7.2 MB',
    pages: 3,
    uploadDate: '2026-02-18',
    uploadedBy: 'Admin (Dr. Ananya Sharma)',
    downloadCount: 2840,
    viewCount: 6520,
    allowDownload: true,
    tags: ['NEET', 'Botany', 'Zoology', 'Genetics', 'Human Physiology'],
    contentPages: [
      `# UNIT VII: GENETICS & MOLECULATION (360/360 CRUCIAL)

### 1. Principles of Inheritance & Variation
* **Father of Genetics**: Gregor Johann Mendel (worked on Garden Pea *Pisum sativum*, 1856-1863).
* 7 pairs of contrasting traits selected on chromosomes 1, 4, 5, 7.
* **Monohybrid Cross Ratios**:
  - Phenotypic ratio = 3 : 1 (Tall : Dwarf)
  - Genotypic ratio = 1 : 2 : 1 (TT : Tt : tt)
* **Incomplete Dominance**: *Mirabilis jalapa* (4 o'clock plant) & *Antirrhinum majus* (Snapdragon)
  - Phenotypic & Genotypic ratio both identical = 1 : 2 : 1 (Red : Pink : White).
* **Co-dominance**: ABO Blood groups in humans ($I^A, I^B, i$).
  - 3 alleles produce 6 possible genotypes and 4 phenotypes.

### 2. Chromosomal Theory of Inheritance
* Proposed by **Sutton and Boveri** (1902).
* Experimental verification by **Thomas Hunt Morgan** on *Drosophila melanogaster* (Fruit Fly).
* Why *Drosophila*? Simple culture on synthetic medium, 2-week life cycle, clear sexual dimorphism, single mating gives large progeny.`,

      `# MOLECULAR BASIS OF INHERITANCE

### 1. DNA Structure & Chargaff's Rule
* Length of human haploid DNA = $3.3 \\times 10^9$ bp (diploid = $6.6 \\times 10^9$ bp).
* Pitch of B-DNA helix = 3.4 nm (10 base pairs per turn, 0.34 nm distance between adjacent bp).
* **Erwin Chargaff's Rule**: In double-stranded DNA:
  - $[A] = [T]$ and $[G] = [C]$
  - Ratio $\\frac{A + G}{T + C} = 1$ (Purines = Pyrimidines).

### 2. Central Dogma of Molecular Biology
* Proposed by **Francis Crick**: DNA $\\xrightarrow{\\text{Transcription}}$ mRNA $\\xrightarrow{\\text{Translation}}$ Protein.
* Reverse Transcription discovered by Temin and Baltimore in retroviruses (RNA $\\rightarrow$ DNA).

### 3. Key Genetic Experiments Summary
* **Transforming Principle** (1928): Frederick Griffith using *Streptococcus pneumoniae* (S-strain virulent, R-strain avirulent).
* **Biochemical Characterization** (1944): Avery, MacLeod, McCarty proved DNA is the transforming agent.
* **Unequivocal Proof** (1952): Hershey and Chase using Bacteriophage T2 labeled with $^{35}S$ (capsid protein) and $^{32}P$ (DNA).`,

      `# HUMAN PHYSIOLOGY: RAPID MEMORY CAPSULES

### 1. Endocrine System & Hormone Functions
* **Anterior Pituitary**: GH, PRL, TSH, ACTH, LH, FSH.
* **Posterior Pituitary (Neurohypophysis)**: Stores & releases Oxytocin (milk let-down, uterine contraction) and Vasopressin / ADH (water reabsorption in DCT).
* **Adrenal Cortex**:
  - Zona glomerulosa $\\rightarrow$ Mineralocorticoids (Aldosterone)
  - Zona fasciculata $\\rightarrow$ Glucocorticoids (Cortisol - anti-inflammatory, immune suppressor)
  - Zona reticularis $\\rightarrow$ Androgenic steroids.

### 2. Neural Control & Coordination
* Resting membrane potential = $-70 \\text{ mV}$ (inside negative due to $Na^+/K^+$ pump: 3 $Na^+$ pumped out, 2 $K^+$ in).
* Depolarization threshold = $-55 \\text{ mV}$ (rapid influx of $Na^+$ through voltage-gated channels).
* Speed of conduction higher in myelinated fibers (Saltatory conduction via Nodes of Ranvier).`
    ]
  },
  {
    id: 'mat-003',
    title: 'Calculus & Coordinate Geometry Short Tricks & Solved PYQs',
    subject: 'Mathematics',
    exam: 'JEE Main',
    category: 'Revision Handbook',
    description: 'Instant tricks for limits, continuity, definite integration properties, tangents and normals, conic sections, and 3D vectors for JEE Main & COMEDK.',
    fileName: 'Calculus_Coordinate_Tricks_JEE_COMEDK.docx',
    fileFormat: 'DOCX',
    fileSize: '3.4 MB',
    pages: 3,
    uploadDate: '2026-02-22',
    uploadedBy: 'Admin (Prof. K. Venkatesh)',
    downloadCount: 1890,
    viewCount: 4120,
    allowDownload: true,
    tags: ['JEE', 'COMEDK', 'Calculus', 'Coordinate Geometry', 'Shortcuts'],
    contentPages: [
      `# CALCULUS SHORT TRICKS FOR RAPID EXAMINATION SOLVING

### 1. Instant Limits Evaluation (L'Hôpital & Series)
* Form $1^{\\infty}$: If $\\lim_{x \\to a} f(x) = 1$ and $\\lim_{x \\to a} g(x) = \\infty$:
$$\\lim_{x \\to a} [f(x)]^{g(x)} = e^{\\lim_{x \\to a} g(x)[f(x) - 1]}$$

* Expansion shortcuts ($x \\to 0$):
  - $\\sin x = x - \\frac{x^3}{6} + \\dots$
  - $\\cos x = 1 - \\frac{x^2}{2} + \\dots$
  - $e^x = 1 + x + \\frac{x^2}{2!} + \\dots$
  - $\\ln(1 + x) = x - \\frac{x^2}{2} + \\dots$

### 2. Definite Integral King's Property
$$\\int_{a}^{b} f(x)\\,dx = \\int_{a}^{b} f(a + b - x)\\,dx$$
* Special symmetric deduction:
$$\\int_{0}^{\\pi/2} \\frac{\\sin^n x}{\\sin^n x + \\cos^n x}\\,dx = \\frac{\\pi}{4} \\quad (\\forall n \\in \\mathbb{R})$$`,

      `# CONIC SECTIONS & RAPID TANGENTS (DOCX EXCLUSIVE)

### 1. Conic Recognition from General 2nd Degree Equation
$$a x^2 + 2 h x y + b y^2 + 2 g x + 2 f y + c = 0$$
* Calculate discriminant: $\\Delta = a b c + 2 f g h - a f^2 - b g^2 - c h^2$
* If $\\Delta \\neq 0$:
  - $h^2 - a b = 0 \\implies$ **Parabola**
  - $h^2 - a b < 0 \\implies$ **Ellipse** ($a \\neq b$), **Circle** ($a = b, h = 0$)
  - $h^2 - a b > 0 \\implies$ **Hyperbola** ($a + b = 0 \\implies$ Rectangular Hyperbola)

### 2. Standard Parabola Tangent Formula
For $y^2 = 4 a x$:
* Tangent at point $(x_1, y_1)$: $y y_1 = 2 a (x + x_1)$
* Tangent in slope form: $y = m x + \\frac{a}{m}$
* Director Circle for ellipse $\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1$: $x^2 + y^2 = a^2 + b^2$`,

      `# 3D GEOMETRY & VECTOR TRICKS

### 1. Shortest Distance Between Two Skew Lines
Lines $\\vec{r} = \\vec{a}_1 + \\lambda \\vec{b}_1$ and $\\vec{r} = \\vec{a}_2 + \\mu \\vec{b}_2$:
$$d = \\left| \\frac{(\\vec{a}_2 - \\vec{a}_1) \\cdot (\\vec{b}_1 \\times \\vec{b}_2)}{|\\vec{b}_1 \\times \\vec{b}_2|} \\right|$$
* If $d = 0$, lines are coplanar and intersect.

### 2. Coplanarity Condition
$$(\\vec{a}_2 - \\vec{a}_1) \\cdot (\\vec{b}_1 \\times \\vec{b}_2) = 0$$

### 3. Projection of Vector
Projection of $\\vec{a}$ on $\\vec{b} = \\frac{\\vec{a} \\cdot \\vec{b}}{|\\vec{b}|}$`
    ]
  },
  {
    id: 'mat-004',
    title: 'Organic Chemistry Named Reactions & Mechanism Quick Handbook',
    subject: 'Chemistry',
    exam: 'KCET',
    category: 'Short Notes',
    description: 'All 48 NCERT named reactions from Aldehydes, Ketones, Carboxylic acids, and Amines with reagents, intermediates, and memory mnemonics.',
    fileName: 'Organic_Chemistry_Named_Reactions_2026.pdf',
    fileFormat: 'PDF',
    fileSize: '5.1 MB',
    pages: 3,
    uploadDate: '2026-02-25',
    uploadedBy: 'Admin (Prof. R. Hegde)',
    downloadCount: 2130,
    viewCount: 5210,
    allowDownload: true,
    tags: ['KCET', 'NEET', 'Organic Chemistry', 'Named Reactions', 'Reagents'],
    contentPages: [
      `# HIGH-YIELD ORGANIC NAMED REACTIONS (ALDEHYDES & KETONES)

### 1. Aldol & Cross Aldol Condensation
* **Requirement**: Carbonyl compound having at least one $\\alpha$-hydrogen.
* **Reagent**: Dilute $\\text{NaOH}$ or $\\text{Ba(OH)}_2$.
* **Product**: $\\beta$-hydroxy aldehyde/ketone (Aldol) $\\xrightarrow{\\Delta}$ $\\alpha,\\beta$-unsaturated carbonyl compound.
* **Cross Aldol**: Two different aldehydes give 4 products unless one lacks $\\alpha$-H (e.g., Benzaldehyde + Acetaldehyde gives Cinnamaldehyde).

### 2. Cannizzaro Reaction
* **Requirement**: Aldehydes having **NO** $\\alpha$-hydrogen (e.g., Formaldehyde, Benzaldehyde).
* **Reagent**: Concentrated $50\\% \\text{ KOH}$ with heat.
* **Process**: Disproportionation (self redox): one molecule oxidised to carboxylic acid salt, one reduced to alcohol.
$$2 \\text{HCHO} + \\text{conc. NaOH} \\longrightarrow \\text{HCOONa} + \\text{CH}_3\\text{OH}$$`,

      `# KEY TESTS & DISTINGUISHING REAGENTS

### 1. Tollens' Test (Silver Mirror Test)
* **Reagent**: Ammoniacal Silver Nitrate $[\\text{Ag(NH}_3\\text{)}_2]^+\\text{OH}^-$.
* **Observation**: Formation of brilliant silver mirror on test tube walls.
* **Positive for**: All aldehydes (both aliphatic and aromatic) and Formic acid ($\\text{HCOOH}$).
* **Negative for**: Ketones.

### 2. Fehling's Test
* **Fehling A**: Aqueous $\\text{CuSO}_4$.
* **Fehling B**: Alkaline Sodium Potassium Tartrate (Rochelle Salt).
* **Observation**: Red precipitate of cuprous oxide $\\text{Cu}_2\\text{O}$.
* **Positive for**: Aliphatic aldehydes.
* **Negative for**: Aromatic aldehydes (Benzaldehyde does NOT reduce Fehling's solution!).

### 3. Iodoform Test (Haloform Reaction)
* **Reagent**: $\\text{I}_2 + \\text{NaOH}$ (Sodium hypoiodite $\\text{NaOI}$).
* **Observation**: Yellow crystalline precipitate of Iodoform $\\text{CHI}_3$ with characteristic antiseptic odour.
* **Positive for**: Compounds containing $\\text{CH}_3-\\text{C}=\\text{O}$ or $\\text{CH}_3-\\text{CH(OH)}-$ group.`
    ]
  },
  {
    id: 'mat-005',
    title: 'COMEDK Engineering Mathematics 10-Year Question Bank',
    subject: 'Mathematics',
    exam: 'COMEDK',
    category: 'Previous Year Questions',
    description: 'Chronological compilation of frequently repeated COMEDK questions with verified step-by-step solutions and speed-solving approaches.',
    fileName: 'COMEDK_Maths_10Year_Solved_Papers.doc',
    fileFormat: 'DOC',
    fileSize: '6.1 MB',
    pages: 2,
    uploadDate: '2026-03-01',
    uploadedBy: 'Admin (Prof. K. Venkatesh)',
    downloadCount: 980,
    viewCount: 2340,
    allowDownload: true,
    tags: ['COMEDK', 'Mathematics', 'PYQ', 'Solved Papers'],
    contentPages: [
      `# COMEDK MATHEMATICS: REPEATED PATTERNS & SOLUTIONS

### Question 1: Matrices & Determinants
* If $A$ is a non-singular square matrix of order $n$, then:
$$|\\text{adj}(A)| = |A|^{n-1}$$
$$|\\text{adj}(\\text{adj}(A))| = |A|^{(n-1)^2}$$
$$\\text{adj}(k A) = k^{n-1} \\text{adj}(A)$$

### Question 2: Probability & Bayes Theorem
* A box contains 3 red and 5 black balls. Two balls are drawn successively without replacement.
* $P(R_1 \\cap R_2) = \\frac{3}{8} \\times \\frac{2}{7} = \\frac{6}{56} = \\frac{3}{28}$.`,

      `# COMEDK SPEED TECHNIQUES FOR MATRICES & VECTORS

### Shortcut for Inverse of 2x2 Matrix:
$$A = \\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix} \\implies A^{-1} = \\frac{1}{ad - bc} \\begin{pmatrix} d & -b \\\\ -c & a \\end{pmatrix}$$

### Rapid Determinant Evaluation:
* Always apply row/column operations $R_1 \\to R_1 - R_2$ to generate consecutive zeros before expanding!
* For skew-symmetric matrix of odd order, determinant is **ALWAYS 0**.`
    ]
  }
];
