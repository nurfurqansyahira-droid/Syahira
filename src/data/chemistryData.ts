/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Definition, Formula, ExampleProblem, PracticeQuestion, BilingualText } from '../types';

export interface ChemChapter {
  id: number;
  title: BilingualText;
  subTitle: BilingualText;
  intro: BilingualText;
  definitions: Definition[];
  formulas: Formula[];
  examples: ExampleProblem[];
  questions: PracticeQuestion[];
}

export const chemistryChapters: ChemChapter[] = [
  {
    id: 1,
    title: { 
      en: 'Introduction to Chemistry', 
      ms: 'Pengenalan kepada Kimia' 
    },
    subTitle: { 
      en: 'Primary laboratory safety guidelines, reactive chemical storage rules, mercury spill protocols, and scientific variable design.', 
      ms: 'Garis panduan keselamatan utama, peraturan simpanan bahan reaktif, protokol tumpahan merkuri, dan rekaan pemboleh ubah.' 
    },
    intro: {
      en: 'Chemistry involves studying matter and its interactions. In high school laboratories, specialized safety apparatus and strict reactive chemical storage rules are used to prevent hazards.',
      ms: 'Kimia mengkaji komposisi dan interaksi jirim. Di dalam makmal sekolah, penyimpanan rapi logam reaktif serta prosedur membendung tumpahan merkuri mesti diamalkan selalu.'
    },
    definitions: [
      {
        term: { en: 'Chemistry', ms: 'Kimia' },
        meaning: {
          en: 'The branch of science that studies the composition, structure, properties, and interactions of matter.',
          ms: 'Cabang sains yang mengkaji tentang komposisi, struktur, sifat, dan interaksi antara jirim.'
        }
      },
      {
        term: { en: 'Hypothesis', ms: 'Hipotesis' },
        meaning: {
          en: 'A testable statement proposing a relationship between a manipulated variable and a responding variable.',
          ms: 'Satu pernyataan pintar yang boleh diuji, yang mencadangkan hubungan antara pemboleh ubah dimanipulasikan dan pemboleh ubah bergerak balas.'
        }
      },
      {
        term: { en: 'Fume Chamber', ms: 'Kebuk Wasap' },
        meaning: {
          en: 'A well-ventilated cabinet designed to vent hazardous, acidic, toxic, or volatile gases.',
          ms: 'Kabinet pengaliran udara khas yang direka untuk menyalurkan gas berasid, toksik, atau meruap dengan selamat.'
        }
      }
    ],
    formulas: [],
    examples: [
      {
        id: 'chem-ex1',
        title: { en: 'Designing a Scientific Investigation', ms: 'Merancang Satu Penyiasatan Saintifik' },
        problem: {
          en: 'A student wants to investigate how the temperature of water affects the rate of dissolution of table salt. Identify the variables for this scientific experiment.',
          ms: 'Seorang pelajar ingin mengkaji bagaimana suhu air mempengaruhi kadar keterlarutan garam meja. Kenal pasti pemboleh ubah bagi eksperimen ini.'
        },
        steps: [
          {
            en: 'Step 1: Identify the variable we change intentionally (Manipulated Variable): The temperature of the water.',
            ms: 'Langkah 1: Kenal pasti pemboleh ubah yang kita ubah secara sengaja (Pemboleh Ubah Dimanipulasikan): Suhu air.'
          },
          {
            en: 'Step 2: Identify the variable we measure as a result (Responding Variable): Time taken for salt to dissolve fully (or rate of dissolution).',
            ms: 'Langkah 2: Kenal pasti pemboleh ubah yang kita ukur kesannya (Pemboleh Ubah Bergerak Balas): Masa yang diambil untuk garam larut sepenuhnya.'
          },
          {
            en: 'Step 3: Identify variables that must remain identical throughout (Constant Variables): Mass of salt used, volume of water, and stirrer speed.',
            ms: 'Langkah 3: Kenal pasti pemboleh ubah yang dimalarkan (Pemboleh Ubah Dimalarkan): Jisim garam, isi padu air, dan kelajuan pengacauan.'
          }
        ],
        finalAnswer: {
          en: 'Manipulated: Water temperature. Responding: Dissolution time. Constant: Water volume.',
          ms: 'Dimanipulasi: Suhu air. Bergerak balas: Masa keterlarutan. Dimalarkan: Isi padu air.'
        }
      }
    ],
    questions: [
      {
        id: 'chem-q1',
        question: {
          en: 'Which chemical is correctly paired with its safe laboratory storage method?',
          ms: 'Bahan kimia manakah yang digandingkan dengan betul bersama kaedah penyimpanan selamatnya di dalam makmal?'
        },
        options: [
          { key: 'A', text: { en: 'Sodium metal - inside a dark brown bottle exposed to air', ms: 'Logam Natrium - di dalam botol perang gelap terdedah kepada udara' } },
          { key: 'B', text: { en: 'Reactive Potassium metal - fully submerged under paraffin oil', ms: 'Logam Kalium Reaktif - terendam sepenuhnya di bawah minyak parafin' } },
          { key: 'C', text: { en: 'Liquid ether - stored near an open Bunsen burner flame', ms: 'Cecair eter - disimpan berhampiran nyalaan penunu Bunsen yang terbuka' } },
          { key: 'D', text: { en: 'Lead compounds - inside open plastic open containers', ms: 'Sebatian plumbum - di dalam bekas plastik terbuka' } }
        ],
        correctAnswer: 'B',
        hint: {
          en: 'Alkali metals like Sodium/Potassium react violently with humidity and air. They must be submerged in non-oxidizing liquids.',
          ms: 'Logam alkali bertindak balas hebat dengan kelembapan udara. Mereka mesti ditenggelamkan ke dalam cecair bukan pengoksida.'
        },
        solution: {
          en: 'Storing Potassium fully submerged in Paraffin Oil isolates it from oxygen and moisture. Storing ether near open flames is highly explosive.',
          ms: 'Menyimpan Kalium terendam di bawah Minyak Parafin mengasinkannya daripada oksigen dan wap air. Menyimpan eter dekat api boleh mencetuskan letupan.'
        }
      },
      {
        id: 'chem-q2',
        question: {
          en: 'If mercury thermometer breaks and spills liquid mercury, what is the best first aid substance to sprinkle on it?',
          ms: 'Jika termometer merkuri pecah dan menumpahkan merkuri cecair, apakah bahan terbaik untuk ditaburkan ke atas tumpahan?'
        },
        options: [
          { key: 'A', text: { en: 'Hydrochloric acid', ms: 'Asid hidroklorik' } },
          { key: 'B', text: { en: 'Sodium carbonate powder', ms: 'Serbuk natrium karbonat' } },
          { key: 'C', text: { en: 'Sulfur powder', ms: 'Serbuk sulfur' } },
          { key: 'D', text: { en: 'Charcoal chunks', ms: 'Arang kayu' } }
        ],
        correctAnswer: 'C',
        hint: {
          en: 'Sprinkle yellow powder which chemically binds to liquid mercury.',
          ms: 'Taburkan serbuk kuning yang bertindak balas mengikat merkuri cair.'
        },
        solution: {
          en: 'Sprinkling sulfur powder onto mercury reacts chemically to yield solid Mercuric Sulfide (HgS), locking volatile toxic fumes.',
          ms: 'Menabur serbuk sulfur bertindak balas menghasilkan Merkuri Sulfida (HgS) berbentuk pepejal stabil untuk mengelakkan wap beracun naik.'
        }
      }
    ]
  },
  {
    id: 2,
    title: { 
      en: 'Matter and the Atomic Structure', 
      ms: 'Jirim dan Struktur Atom' 
    },
    subTitle: { 
      en: 'States of matter, phase change heat profiles, subatomic particles, atomic symbols, valency, and isotopes.', 
      ms: 'Keadaan jirim, profil graf pemanasan, zarah subatom, simbol nuklide, valensi, dan isotop.' 
    },
    intro: {
      en: 'Matter is made of tiny atoms comprising protons, neutrons, and electrons. Heating/cooling curves exhibit flat plateaus during state changes where heat energy is spent on breaking inter-particle bonds.',
      ms: 'Jirim terdiri daripada zarah atom yang kecil mengandungi proton, neutron, dan elektron. Lengkung pemanasan memaparkan fasa mendatar semasa pembekuan/peleburan.'
    },
    definitions: [
      {
        term: { en: 'Matter', ms: 'Jirim' },
        meaning: {
          en: 'Anything that has mass and occupies space.',
          ms: 'Sebarang bahan yang mempunyai jisim dan memenuhi ruang.'
        }
      },
      {
        term: { en: 'Isotopes', ms: 'Isotop' },
        meaning: {
          en: 'Atoms of the same element with the same number of protons but different numbers of neutrons.',
          ms: 'Atom-atom unsur yang sama yang mempunyai bilangan proton yang sama tetapi bilangan neutron yang berbeza.'
        }
      },
      {
        term: { en: 'Melting Point', ms: 'Takat Lebur' },
        meaning: {
          en: 'The constant temperature at which a solid substance changes into a liquid at a specific atmospheric pressure.',
          ms: 'Suhu tetap di mana pepejal bertukar menjadi cecair pada tekanan atmosfera tertentu.'
        }
      }
    ],
    formulas: [
      {
        title: { en: 'Nucleon Number', ms: 'Nombor Nukleon' },
        plainText: {
          en: 'Nucleon Number = Number of Protons + Number of Neutrons',
          ms: 'Nombor Nukleon = Bilangan Proton + Bilangan Neutron'
        },
        explanation: {
          en: 'Defines the total weight of the nucleus, written as the upper superscript index in nuclide notation.',
          ms: 'Mentakrifkan jumlah berat nukleus, ditulis sebagai indeks atas dalam notasi nuklid.'
        }
      }
    ],
    examples: [
      {
        id: 'chem-ex2',
        title: { en: 'Determining Subatomic Particles from Nuclide Symbol', ms: 'Menentukan Zarah Subatom daripada Simbol Nuklid' },
        problem: {
          en: 'Given the nuclide notation of a chlorine atom is 35-17 Cl. Calculate the number of protons, electrons, and neutrons in this stable atom.',
          ms: 'Diberi simbol nuklid bagi satu atom klorin ialah 35-17 Cl. Hitung bilangan proton, elektron, dan neutron di dalam atom stabil tersebut.'
        },
        steps: [
          {
            en: 'Step 1: The lower number representing the atomic number is the Proton Number.\nProton number = 17. Thus, there are 17 protons.',
            ms: 'Langkah 1: Angka di bawah mewakili nombor atom atau Nombor Proton.\nNombor proton = 17. Maka, terdapat 17 proton.'
          },
          {
            en: 'Step 2: In a neutral stable atom, the charge is neutral, meaning the number of electrons equals the number of protons.\nNumber of electrons = 17.',
            ms: 'Langkah 2: Bagi atom neutral, bilangan elektron mestilah sama dengan bilangan proton.\nBilangan elektron = 17.'
          },
          {
            en: 'Step 3: The upper number is the Nucleon Number (protons + neutrons).\nNeutrons = Nucleon Number - Proton Number = 35 - 17 = 18.',
            ms: 'Langkah 3: Angka di atas ialah Nombor Nukleon (proton + neutron).\nNeutron = Nombor Nukleon - Nombor Proton = 35 - 17 = 18.'
          }
        ],
        finalAnswer: {
          en: 'Protons: 17, Electrons: 17, Neutrons: 18.',
          ms: 'Proton: 17, Elektron: 17, Neutron: 18.'
        }
      }
    ],
    questions: [
      {
        id: 'chem-q3',
        question: {
          en: 'Why does the temperature remain constant during the melting process of naphthalene on a heating curve?',
          ms: 'Mengapakah suhu tidak berubah semasa proses peleburan naftalena dalam lengkung pemanasan?'
        },
        options: [
          { key: 'A', text: { en: 'Heat is lost to the surroundings rapidly', ms: 'Haba dibebaskan dengan sangat cepat ke persekitaran' } },
          { key: 'B', text: { en: 'Heat energy absorbed is used to overcome inter-particle forces', ms: 'Tenaga haba yang diserap digunakan untuk mengatasi daya tarikan antara zarah' } },
          { key: 'C', text: { en: 'The substance starts to decompose chemically', ms: 'Bahan tersebut mula terurai secara kimia' } },
          { key: 'D', text: { en: 'Zarah particles lose energy and contract', ms: 'Zarah-zarah kehilangan tenaga dan mengecut' } }
        ],
        correctAnswer: 'B',
        hint: {
          en: 'During a phase change, heat does not increase kinetic energy; it goes toward unlocking bonds.',
          ms: 'Semasa fasa bertukar, haba tidak meningkatkan tenaga kinetik jirim; ia diguna untuk meleraikan ikatan.'
        },
        solution: {
          en: 'All thermal energy absorbed is utilized solely to overcome the intermolecular forces holding naphthalene solid structure together, so the temperature is stagnant.',
          ms: 'Semua haba diserap digunakan untuk mengatasi daya tarikan antara zarah naftalena pepejal supaya mencair, maka suhu pemanasan mendatar.'
        }
      },
      {
        id: 'chem-q4',
        question: {
          en: 'An isotope Carbon-14 has a proton number of 6. How many neutrons exist in Carbon-14?',
          ms: 'Isotop Karbon-14 mempunyai nombor proton sebanyak 6. Berapakah bilangan neutron di dalam Karbon-14?'
        },
        options: [
          { key: 'A', text: { en: '6', ms: '6' } },
          { key: 'B', text: { en: '8', ms: '8' } },
          { key: 'C', text: { en: '14', ms: '14' } },
          { key: 'D', text: { en: '20', ms: '20' } }
        ],
        correctAnswer: 'B',
        hint: {
          en: 'The nucleon number is 14. Subtract proton number from nucleon number.',
          ms: 'Nombor nukleon ialah 14. Tolak nombor proton dari nombor nukleon.'
        },
        solution: {
          en: 'Neutrons = Nucleon Number (14) - Proton Number (6) = 8. Hence, Carbon-14 has 8 neutrons.',
          ms: 'Neutron = Nombor Nukleon (14) - Nombor Proton (6) = 8. Maka, Karbon-14 mengandungi 8 neutron.'
        }
      }
    ]
  },
  {
    id: 3,
    title: { 
      en: 'The Mole Concept, Chemical Formulae & Equations', 
      ms: 'Konsep Mol, Formula dan Persamaan Kimia' 
    },
    subTitle: { 
      en: 'Relating relative masses, mole conversions (Avogadro, gas volume, molar mass), and balancing ionic and stoichiometric chemical equations.', 
      ms: 'Kaitan jisim relatif, penukaran unit mol (Pemalar Avogadro, isi padu gas, jisim molar), dan mengimbangi persamaan kimia.' 
    },
    intro: {
      en: 'The mole acts as the central bridge in chemistry calculations. Empirical formulas show the simplest ratio of atoms, and chemical equations dictate reactant-to-product quantities.',
      ms: 'Konsep mol adalah jambatan pengiraan kimia. Formula empirik mentakrifkan nisbah atom teringkas, manakala persamaan seimbang memandu stoikiometri.'
    },
    definitions: [
      {
        term: { en: 'Mole', ms: 'Mol' },
        meaning: {
          en: 'The SI unit of amount of substance containing exactly 6.022 × 10^23 elementary particles.',
          ms: 'Unit SI bagi kuantiti bahan yang mengandungi tepat 6.022 × 10^23 zarah asas.'
        }
      },
      {
        term: { en: 'Empirical Formula', ms: 'Formula Empirik' },
        meaning: {
          en: 'A chemical formula that shows the simplest whole-number ratio of atoms of each element in a compound.',
          ms: 'Formula kimia yang menunjukkan nisbah nombor bulat teringkas bagi atom setiap unsur dalam sesuatu sebatian.'
        }
      },
      {
        term: { en: 'Molar Mass', ms: 'Jisim Molar' },
        meaning: {
          en: 'The mass of one mole of a substance, expressed in grams per mole (g/mol). Equals Relative Atomic Mass (RAM).',
          ms: 'Jisim bagi satu mol bahan, dinyatakan dalam unit gram per mol (g/mol). Nilainya bersamaan dengan Jisim Atom Relatif (JAR).'
        }
      }
    ],
    formulas: [
      {
        title: { en: 'Mole from Mass', ms: 'Mol dari Jisim' },
        plainText: {
          en: 'Number of Moles = Mass (g) / Molar Mass (g/mol)',
          ms: 'Bilangan Mol = Jisim (g) / Jisim Molar (g/mol)'
        },
        explanation: {
          en: 'Converts chemical weight directly to chemical amount (moles).',
          ms: 'Menukarkan berat fizikal bahan kimia kepada nilai kuantiti mol.'
        }
      },
      {
        title: { en: 'Mole from Gas Volume', ms: 'Mol dari Isi Padu Gas' },
        plainText: {
          en: 'Number of Moles = Gas Volume / Molar Volume (22.4 dm3 at STP or 24 dm3 at Room Temperature)',
          ms: 'Bilangan Mol = Isi Padu Gas / Isi Padu Molar (22.4 dm3 pada STP atau 24 dm3 pada Suhu Bilik)'
        },
        explanation: {
          en: 'Converts gas volume at specific parameters to standard moles.',
          ms: 'Menukarkan isi padu gas (dm3) kepada nilai kuantiti mol.'
        }
      }
    ],
    examples: [
      {
        id: 'chem-ex3',
        title: { en: 'Calculating Mass from Chemical Equation', ms: 'Mengira Jisim daripada Persamaan Kimia' },
        problem: {
          en: 'Copper(II) oxide reacts with hydrogen to yield copper and water: CuO + H2 -> Cu + H2O. Calculate the mass of Copper (Cu) formed when 8.0 g of Copper(II) Oxide is reduced fully. [RAM: Cu=64, O=16]',
          ms: 'Kuprum(II) oksida bertindak balas dengan hidrogen menghasilkan kuprum dan air: CuO + H2 -> Cu + H2O. Hitung jisim Kuprum (Cu) yang terhasil apabila 8.0 g Kuprum(II) Oksida diturunkan sepenuhnya. [JAR: Cu=64, O=16]'
        },
        steps: [
          {
            en: 'Step 1: Find the molar mass of CuO.\nMolar mass of CuO = 64 + 16 = 80 g/mol.',
            ms: 'Langkah 1: Cari jisim molar bagi CuO.\nJisim molar CuO = 64 + 16 = 80 g/mol.'
          },
          {
            en: 'Step 2: Convert the given mass (8.0 g) of CuO to moles.\nMoles of CuO = 8.0 g / 80 g/mol = 0.1 mol.',
            ms: 'Langkah 2: Tukarkan jisim CuO (8.0 g) kepada bilangan mol.\nBilangan mol CuO = 8.0 g / 80 g/mol = 0.1 mol.'
          },
          {
            en: 'Step 3: From stoichiometry ratio: 1 mol CuO reacts to form 1 mol Cu. Thus, 0.1 mol CuO gives 0.1 mol Cu.\nMass of Cu formed = 0.1 mol * 64 g/mol = 6.4 g.',
            ms: 'Langkah 3: Guna nisbah stoikiometri: 1 mol CuO menghasilkan 1 mol Cu. Maka, 0.1 mol CuO menghasilkan 0.1 mol Cu.\nJisim Cu = 0.1 mol * 64 g/mol = 6.4 g.'
          }
        ],
        finalAnswer: {
          en: 'The mass of copper formed is 6.4 g.',
          ms: 'Jisim kuprum yang terhasil ialah 6.4 g.'
        }
      }
    ],
    questions: [
      {
        id: 'chem-q5',
        question: {
          en: 'A compound consists of 75% carbon and 25% hydrogen by mass. What is its empirical formula? [RAM: C=12, H=1]',
          ms: 'Satu sebatian mengandungi 75% karbon dan 25% hidrogen mengikut jisim. Apakah formula empiriknya? [JAR: C=12, H=1]'
        },
        options: [
          { key: 'A', text: { en: 'CH', ms: 'CH' } },
          { key: 'B', text: { en: 'CH2', ms: 'CH2' } },
          { key: 'C', text: { en: 'CH3', ms: 'CH3' } },
          { key: 'D', text: { en: 'CH4', ms: 'CH4' } }
        ],
        correctAnswer: 'D',
        hint: {
          en: 'Find ratio: Moles of C = 75/12 = 6.25. Moles of H = 25/1 = 25. Divide both numbers by 6.25.',
          ms: 'Cari nisbah: Mol C = 75/12 = 6.25. Mol H = 25/1 = 25. Bahagikan kedua-dua nombor dengan 6.25.'
        },
        solution: {
          en: 'Ratio of C : H moles = (75/12) : (25/1) = 6.25 : 25. Divide by 6.25 to get simplest ratio = 1 : 4. Empirical formula is CH4 (Methane).',
          ms: 'Nisbah mol C : H = (75/12) : (25/1) = 6.25 : 25. Bahagikan dengan 6.25 untuk nisbah teringkas = 1 : 4. Formula empirik ialah CH4.'
        }
      },
      {
        id: 'chem-q6',
        question: {
          en: 'What are the coefficients (x, y) needed to balance this equation: x Fe + y O2 -> 2 Fe2O3 ?',
          ms: 'Apakah pekali (x, y) yang diperlukan untuk seimbangkan persamaan ini: x Fe + y O2 -> 2 Fe2O3 ?'
        },
        options: [
          { key: 'A', text: { en: 'x=2, y=3', ms: 'x=2, y=3' } },
          { key: 'B', text: { en: 'x=4, y=3', ms: 'x=4, y=3' } },
          { key: 'C', text: { en: 'x=1, y=2', ms: 'x=1, y=2' } },
          { key: 'D', text: { en: 'x=4, y=2', ms: 'x=4, y=2' } }
        ],
        correctAnswer: 'B',
        hint: {
          en: 'Count elements on product side: Fe = 4, O = 6. Reactant side must match.',
          ms: 'Kira bilangan unsur di bahagian hasil: Fe = 4, O = 6. Bahagian reaktan mesti sama.'
        },
        solution: {
          en: 'Product has 4 Fe atoms and 6 O atoms. To balance, we need x = 4 Iron atoms and y = 3 Oxygen molecules (yielding 6 Oxygen atoms). Balanced: 4 Fe + 3 O2 -> 2 Fe2O3.',
          ms: 'Hasil mempunyai 4 unsur Fe dan 6 unsur O. Bagi menyeimbangkan reaktan, kita perlukan x = 4 atom Besi dan y = 3 molekul Gas Oksigen (6 atom O). Seimbang: 4 Fe + 3 O2 -> 2 Fe2O3.'
        }
      }
    ]
  }
];

export const chemistryStorageRules = [
  {
    id: 'chem-s1',
    chemical: { en: 'Sodium & Potassium Metals', ms: 'Logam Natrium & Kalium' },
    danger: { en: 'Reacts violently with air moisture/oxygen to explode or burn.', ms: 'Bertindak balas cergas dengan kelembapan udara/oksigen hingga meletup atau terbakar.' },
    ruleCode: 'paraffin',
    ruleName: { en: 'Under Paraffin Oil', ms: 'Di bawah Minyak Parafin' },
    explanation: {
      en: 'Stored fully submerged under paraffin oil to completely isolate them from air and moisture.',
      ms: 'Disimpan terendam sepenuhnya di dalam minyak parafin untuk mengasingkannya sepenuhnya daripada udara dan kelembapan.'
    }
  },
  {
    id: 'chem-s2',
    chemical: { en: 'Concentrated Hydrogen Peroxide / Nitric Acid', ms: 'Hidrogen Peroksida / Asid Nitrik Pekat' },
    danger: { en: 'Decomposes easily when exposed to direct sunlight or ultraviolet light.', ms: 'Mudah terurai apabila didedahkan kepada cahaya matahari langsung atau cahaya ultraungu.' },
    ruleCode: 'amber',
    ruleName: { en: 'Dark Amber Bottle', ms: 'Botol Amber Gelap' },
    explanation: {
      en: 'Kept in dark amber glass bottles to block light rays, preventing chemical decomposition.',
      ms: 'Disimpan di dalam botol kaca amber gelap untuk menghalang sinaran cahaya, bagi mengelakkan penguraian kimia.'
    }
  },
  {
    id: 'chem-s3',
    chemical: { en: 'Alcohols & Ether (Hydrocarbons)', ms: 'Alkohol & Eter (Hidrokarbon)' },
    danger: { en: 'Highly volatile, combustible, and easily flammable at relatively low temperatures.', ms: 'Sangat mudah meruap, mudah terbakar, dan senang menyala pada suhu yang agak rendah.' },
    ruleCode: 'heat_away',
    ruleName: { en: 'Away from Heat & Flame', ms: 'Jauh daripada Haba & Punca Api' },
    explanation: {
      en: 'Must be stored in cool, well-ventilated cabinets far away from any electrical sockets, heat sources, and open burners.',
      ms: 'Mesti disimpan di dalam kabinet yang sejuk dan beraliran baik, jauh dari soket elektrik, sumber haba, dan penunu terbuka.'
    }
  },
  {
    id: 'chem-s4',
    chemical: { en: 'Lead, Mercury, Arsenic Compounds', ms: 'Sebatian Plumbum, Merkuri, Arsenik' },
    danger: { en: 'Highly toxic, poisonous, and environmental hazard.', ms: 'Sangat toxic, beracun, dan membahayakan alam sekitar.' },
    ruleCode: 'locked',
    ruleName: { en: 'Locked Poison Cabinet', ms: 'Kabinet Beracun Berkunci' },
    explanation: {
      en: 'Must be stored inside locked cabinets to prevent accidental ingestion, theft, or uncontrolled exposure.',
      ms: 'Mesti disimpan di dalam kabinet berkunci untuk mengelakkan tertelan secara tidak sengaja, kecurian, atau pendedahan tanpa kawalan.'
    }
  }
];

export const balancingEquations = [
  {
    id: 'bal-1',
    unbalanced: 'H2 + O2 -> H2O',
    hint: 'Balance oxygen first by placing 2 in front of H2O, then balance hydrogen.',
    balanced: '2 H2 + O2 -> 2 H2O',
    inputs: { c1: '2', c2: '1', c3: '2' },
    elements: ['H', 'O']
  },
  {
    id: 'bal-2',
    unbalanced: 'N2 + H2 -> NH3',
    hint: 'Balance nitrogen first by doubling NH3, then balance hydrogen.',
    balanced: 'N2 + 3 H2 -> 2 NH3',
    inputs: { c1: '1', c2: '3', c3: '2' },
    elements: ['N', 'H']
  },
  {
    id: 'bal-3',
    unbalanced: 'Mg + HCl -> MgCl2 + H2',
    hint: 'Notice chlorine and hydrogen are both doubled on the product side.',
    balanced: 'Mg + 2 HCl -> MgCl2 + H2',
    inputs: { c1: '1', c2: '2', c3: '1', c4: '1' },
    elements: ['Mg', 'H', 'Cl']
  }
];
