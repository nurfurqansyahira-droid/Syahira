/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Definition, Formula, ExampleProblem, PracticeQuestion, BilingualText } from '../types';

export interface BioChapter {
  id: number;
  title: BilingualText;
  subTitle: BilingualText;
  intro: BilingualText;
  definitions: Definition[];
  formulas: Formula[];
  examples: ExampleProblem[];
  questions: PracticeQuestion[];
}

export const biologyChapters: BioChapter[] = [
  {
    id: 1,
    title: { 
      en: 'Introduction to Biology and Laboratory Rules', 
      ms: 'Pengenalan kepada Biologi dan Peraturan Makmal' 
    },
    subTitle: { 
      en: 'Primary fields of study, laboratory PPE, handling biological wastes, and specimen size calculations.', 
      ms: 'Sains kajian hayat, APD makmal, mengurus sisa biologi biobahaya, dan kira gandaan saiz spesimen.' 
    },
    intro: {
      en: 'Biology is the study of life. In the lab, safety is paramount. We must classify biological residues correctly and use appropriate protective gear.',
      ms: 'Biologi adalah kajian sains tentang hidupan. Di dalam makmal, keselamatan adalah perkara paling utama. Kita perlu mengelaskan sisa secara betul.'
    },
    definitions: [
      {
        term: { en: 'Biology', ms: 'Biologi' },
        meaning: {
          en: 'The scientific study of life and living organisms, including their structure, function, growth, origin, evolution, and distribution.',
          ms: 'Kajian saintifik tentang hidupan dan organisma hidup, termasuk struktur, fungsi, pertumbuhan, asal-usul, evolusi, dan taburannya.'
        }
      },
      {
        term: { en: 'Personal Protective Equipment', ms: 'Alat Pelindung Diri' },
        meaning: {
          en: 'Specialized clothing or equipment worn by an individual for protection against health and safety hazards in the laboratory.',
          ms: 'Pakaian atau peralatan khas yang dipakai oleh individu untuk perlindungan daripada bahaya kesihatan dan keselamatan dalam makmal.'
        }
      },
      {
        term: { en: 'Biological Waste', ms: 'Bahan Sisa Biologi' },
        meaning: {
          en: 'Waste substances originating from biological sources, such as blood, cell cultures, needles, and animal carcasses, which may pose biohazard risks.',
          ms: 'Bahan buangan yang berasal dari sumber biologi, seperti darah, kultur sel, jarum, dan bangkai haiwan, yang boleh mendatangkan risiko biobahaya.'
        }
      },
      {
        term: { en: 'Autoclaving', ms: 'Autoklaf' },
        meaning: {
          en: 'A sterilization method using high-pressure steam (121°C at 15 psi for 15-20 minutes) to destroy bacterial spores and microorganisms.',
          ms: 'Kaedah pensterilan menggunakan stim tekanan tinggi (121°C pada 15 psi selama 15-20 minit) untuk memusnahkan spora bakteria dan mikroorganisma.'
        }
      }
    ],
    formulas: [
      {
        title: { en: 'Magnification of a Drawing', ms: 'Pembesaran Lukisan' },
        latex: 'M = \\frac{\\text{Size of drawing}}{\\text{Actual size of specimen}}',
        plainText: {
          en: 'Magnification = Size of drawing / Actual size of specimen',
          ms: 'Pembesaran = Saiz lukisan / Saiz sebenar spesimen'
        },
        explanation: {
          en: 'Used in laboratory reports to calculate how many times larger a student\'s biological drawing is compared to the actual specimen.',
          ms: 'Digunakan dalam laporan makmal untuk mengira berapa kali ganda lukisan biologi pelajar lebih besar berbanding dengan spesimen sebenar.'
        }
      }
    ],
    examples: [
      {
        id: 'bio-ex1',
        title: { en: 'Calculating Biological Specimen magnification', ms: 'Mengira Pembesaran Spesimen Biologi' },
        problem: {
          en: 'A student makes a drawing of a red blood cell. The diameter of the cell in the drawing is 24 mm. If the actual diameter of the red blood cell is 8 μm, calculate the magnification of the drawing.',
          ms: 'Seorang pelajar membuat lukisan sel darah merah. Diameter sel tersebut dalam lukisan ialah 24 mm. Jika diameter sebenar sel darah merah tersebut ialah 8 μm, hitung pembesaran lukisan berkenaan.'
        },
        steps: [
          {
            en: 'Step 1: Convert both measurements to the same unit. Convert to micrometers (μm).\nDrawing size = 24 mm = 24 × 1000 μm = 24,000 μm\nActual size = 8 μm',
            ms: 'Langkah 1: Tukarkan kedua-dua ukuran kepada unit yang sama. Mari tukarkan kepada mikrometer (μm).\nSaiz lukisan = 24 mm = 24 × 1000 μm = 24,000 μm\nSaiz sebenar = 8 μm'
          },
          {
            en: 'Step 2: Apply the Magnification formula:\nMagnification = Size of drawing / Actual size of specimen',
            ms: 'Langkah 2: Guna formula Pembesaran:\nPembesaran = Saiz lukisan / Saiz sebenar spesimen'
          },
          {
            en: 'Step 3: Perform the calculation:\nMagnification = 24,000 / 8 = 3000',
            ms: 'Langkah 3: Lakukan jalan pengiraan:\nPembesaran = 24,000 / 8 = 3000'
          }
        ],
        finalAnswer: {
          en: 'The magnification is ×3,000.',
          ms: 'Pembesaran ialah sebanyak ×3,000.'
        }
      }
    ],
    questions: [
      {
        id: 'bio-q1',
        question: {
          en: 'Which of the following personal protective equipment (PPE) is used specifically to protect the respiratory system from hazardous dust or vapors in the laboratory?',
          ms: 'Antara alat pelindung diri (APD) berikut, yang manakah digunakan khusus untuk melindungi sistem pernafasan daripada habuk atau wap berbahaya di dalam makmal?'
        },
        options: [
          { key: 'A', text: { en: 'Safety goggles', ms: 'Gogal keselamatan' } },
          { key: 'B', text: { en: 'Face mask', ms: 'Topeng muka' } },
          { key: 'C', text: { en: 'Laboratory gloves', ms: 'Sarung tangan makmal' } },
          { key: 'D', text: { en: 'Lab coat', ms: 'Baju makmal' } }
        ],
        correctAnswer: 'B',
        hint: {
          en: 'Focus on breathing and inhalation of airborne substances.',
          ms: 'Fokus kepada sistem pernafasan dan penyedutan bahan di udara.'
        },
        solution: {
          en: 'A face mask protects our respiratory system (nose and mouth) from harmful dust, pathogens, particles, and mild chemical vapors.',
          ms: 'Topeng muka melindungi sistem pernafasan (hidung dan mulut) daripada habuk berbahaya, patogen, zarah, dan wap kimia ringan.'
        }
      },
      {
        id: 'bio-q2',
        question: {
          en: 'What is the correct sequence of actions to manage a biological agar spill?',
          ms: 'Apakah urutan tindakan yang betul untuk mengurus tumpahan biologi kultur agar?'
        },
        options: [
          {
            key: 'A',
            text: {
              en: 'Cover with tissue → Pour disinfectant → Leave for 15 mins → Scoop into biohazard bag',
              ms: 'Tutup dengan tisu → Tuang disinfektan → Biarkan 15 minit → Kaut ke dalam beg biobahaya'
            }
          },
          {
            key: 'B',
            text: {
              en: 'Wipe with wet cloth → Wash with soap → Inform teacher → Spray perfume',
              ms: 'Lap dengan kain basah → Basuh dengan sabun → Maklumkan guru → Sembur minyak wangi'
            }
          },
          {
            key: 'C',
            text: {
              en: 'Pour hot water → Scrub with brush → Bleach → Recycle the agar plate',
              ms: 'Tuang air panas → Sental dengan berus → Peluntur → Kitar semula piring agar'
            }
          },
          {
            key: 'D',
            text: {
              en: 'Leave it alone so the bacteria dies naturally → Warn friends → Clean tomorrow',
              ms: 'Biarkan sahaja supaya bakteria mati sendiri → Amaran kepada rakan → Bersihkan esok'
            }
          }
        ],
        correctAnswer: 'A',
        hint: {
          en: 'Contain the spill first, then apply disinfectant bleaching, and lastly dispose safely.',
          ms: 'Kawal tumpahan dulu, letakkan cecair disinfektan/nyahjangkit, dan buang dengan selamat.'
        },
        solution: {
          en: 'Covering containment prevents dispersion. Bleaching sanitizes, scoop & disposal prevents pathogen leakage.',
          ms: 'Membalut tumpahan mengurangkan jangkitan udara. Menuang disinfektan menyahkuman. Kaut & letak dalam beg kuning melunaskan sanitasi.'
        }
      }
    ]
  },
  {
    id: 2,
    title: { 
      en: 'Cell Biology and Organisation', 
      ms: 'Biologi Sel and Organisasi Sel' 
    },
    subTitle: { 
      en: 'Animal and plant cell structures, detailed organelle roles, and unicellular life adaptations (Amoeba and Paramecium).', 
      ms: 'Struktur sel haiwan & tumbuhan, tugasan terperinci organel, dan adaptasi kehidupan unisel (Amoeba & Paramecium).' 
    },
    intro: {
      en: 'Cells are the fundamental blocks of life containing specialized organelles. Unicellular organisms like Amoeba sp. depend on contractile vacuoles to survive freshwater osmotic pressure.',
      ms: 'Sel merupakan blok asas kehidupan yang mengandungi sferoid organel tertentu. Hidupan unisel seperti Amoeba sp. bergantung kepada vakuol mengecut untuk mengawal tekanan osmosis.'
    },
    definitions: [
      {
        term: { en: 'Organelle', ms: 'Organel' },
        meaning: {
          en: 'A specialized sub-cellular structure performing specific metabolic functions within a cell (e.g., mitochondria).',
          ms: 'Struktur seni di dalam sel yang menjalankan fungsi metabolik khusus (contoh: mitokondria).'
        }
      },
      {
        term: { en: 'Contractile Vacuole', ms: 'Vakuol Mengecut' },
        meaning: {
          en: 'An osmoregulatory organelle in unicellular organisms that fills with water and contracts to expel excess water out.',
          ms: 'Organel kawal atur osmosis dalam unisel yang mengumpul air dan mengecut untuk menyingkirkan lebihan air out.'
        }
      },
      {
        term: { en: 'Chloroplast', ms: 'Kloroplas' },
        meaning: {
          en: 'A double-membraned organelle containing green pigment chlorophyll which absorbs sunlight for photosynthesis.',
          ms: 'Organel dwi-membran yang mengandungi pigmen klorofil hijau untuk menyerap cahaya matahari bagi fotosintesis.'
        }
      }
    ],
    formulas: [],
    examples: [
      {
        id: 'bio-ex2',
        title: { en: 'Unicellular Organism Osmoregulation rate', ms: 'Kadar Pengosmokawalan Organisma Unisel' },
        problem: {
          en: 'An Amoeba sp. is moved from freshwater into sea water (hypertonic). Describe what happens to the rate of contraction of its contractile vacuole.',
          ms: 'Amoeba sp. dipindahkan daripada air tawar ke dalam air laut (hipertonik). Huraikan apa yang berlaku terhadap kadar pengecutan vakuol mengecutnya.'
        },
        steps: [
          {
            en: 'Step 1: Sea water has high salinity (hypertonic relative to inside the cell cytoplasm). Water will leave the cell by osmosis.',
            ms: 'Langkah 1: Air laut mempunyai kemasinan tinggi (hipertonik kepada sitoplasma sel). Air akan meresap keluar dari sel secara osmosis.'
          },
          {
            en: 'Step 2: Since water is leaving, less excess water enters the cell, meaning the contractile vacuole does not fill up as quickly.',
            ms: 'Langkah 2: Disebabkan air keluar dari sel, kurang lebihan air terkumpul di dalam sel. Vakuol mengecut tidak akan berisi dengan cepat.'
          },
          {
            en: 'Step 3: Hence, the rate of water expulsion/contraction decreases dramatically or stops.',
            ms: 'Langkah 3: Maka, kadar pengecutan untuk memancitkan air keluar berkurang atau terhenti sama sekali.'
          }
        ],
        finalAnswer: {
          en: 'The rate of contraction of the contractile vacuole decreases or ceases entirely.',
          ms: 'Kadar pengecutan vakuol mengecut berkurang atau terhenti sepenuhnya.'
        }
      }
    ],
    questions: [
      {
        id: 'bio-q3',
        question: {
          en: 'Which of the following organelles synthesizes proteins in both plant and animal cells?',
          ms: 'Antara organel berikut, yang manakah mensintesis protein dalam kedua-dua sel tumbuhan dan haiwan?'
        },
        options: [
          { key: 'A', text: { en: 'Mitochondria', ms: 'Mitokondria' } },
          { key: 'B', text: { en: 'Ribosome', ms: 'Ribosom' } },
          { key: 'C', text: { en: 'Golgi Apparatus', ms: 'Jasad Golgi' } },
          { key: 'D', text: { en: 'Lysosome', ms: 'Lisosom' } }
        ],
        correctAnswer: 'B',
        hint: {
          en: 'This tiny spherical organelle is either attached to the rough endoplasmic reticulum or floats free.',
          ms: 'Organel kecil berbentuk bulat ini sama ada melekat pada jalinan endoplasma kasar atau terapung bebas.'
        },
        solution: {
          en: 'Ribosomes are the site of protein synthesis. Mitochondria generate ATP energy, Golgi Apparatus packages proteins, and Lysosomes digest cellular waste.',
          ms: 'Ribosom ialah tapak sintesis protein. Mitokondria menjana tenaga ATP, Jasad Golgi membungkus protein, manakala Lisosom mencerna bahan buangan sel.'
        }
      },
      {
        id: 'bio-q4',
        question: {
          en: 'What will happen to Amoeba sp. if its contractile vacuole fails to operate in freshwater environment?',
          ms: 'Apakah yang akan terjadi kepada Amoeba sp. jika vakuol mengecutnya gagal berfungsi di dalam air tawar?'
        },
        options: [
          { key: 'A', text: { en: 'It will shrink and plasmolyse', ms: 'Ia akan mengecut dan mengalami plasmolisis' } },
          { key: 'B', text: { en: 'It will swell and eventually burst (lyse)', ms: 'Ia akan mengembang dan akhirnya pecah (lisis)' } },
          { key: 'C', text: { en: 'It will photosynthesize faster', ms: 'Ia akan melakukan fotosintesis dengan lebih cepat' } },
          { key: 'D', text: { en: 'Nothing will alter', ms: 'Tiada apa yang akan berubah' } }
        ],
        correctAnswer: 'B',
        hint: {
          en: 'Freshwater is hypotonic. Water continuously enters the cell. Contractile vacuole must pump it out.',
          ms: 'Air tawar adalah hipotonik. Air masuk secara berterusan. Vakuol mengecut bertugas mengepam air keluar.'
        },
        solution: {
          en: 'In freshwater, water enters Amoeba sp. via osmosis. Without vacuoles contracting to expel excess water, the cell swells and bursts.',
          ms: 'Di dalam air tawar, air meresap masuk secara osmosis. Tanpa tindakan vakuol mengecut mengepamnya keluar, sel akan kembung lalu pecah.'
        }
      }
    ]
  },
  {
    id: 3,
    title: { 
      en: 'Movement of Substances across a Plasma Membrane', 
      ms: 'Pergerakan Bahan Merentasi Membran Plasma' 
    },
    subTitle: { 
      en: 'Fluid mosaic model, active transport vs passive transport, and effects of hypotonic, hypertonic, and isotonic environments.', 
      ms: 'Model mozek bendalir, pengangkutan aktif lwn pasif, dan kesan persekitaran hipotonik, hipertonik, dan isotonik.' 
    },
    intro: {
      en: 'The plasma membrane is semi-permeable. Cell tonicity guides the passive flow of water: red blood cells swell and bust (hemolysis) in hypotonic fluids, but shrivel (crenation) in high salinity.',
      ms: 'Membran plasma adalah telap memilih. Tonisiti mengawal aliran air pasif: sel darah merah mengembang dan pecah (hemolisis) dalam hipotonik, mengecut (krenasi) dalam hipertonik.'
    },
    definitions: [
      {
        term: { en: 'Osmosis', ms: 'Osmosis' },
        meaning: {
          en: 'The net movement of water molecules from a region of higher water potential (low solute concentration) to a region of lower water potential (high solute concentration) across a selectively permeable membrane.',
          ms: 'Pergerakan bersih molekul air dari kawasan berkeupayaan air tinggi (konsentrasi zat terlarut rendah) ke berkeupayaan air rendah merentasi membran telap memilih.'
        }
      },
      {
        term: { en: 'Hemolysis', ms: 'Hemolisis' },
        meaning: {
          en: 'The bursting of a red blood cell when placed in a hypotonic solution due to excessive entry of water by osmosis.',
          ms: 'Keadaan pecahnya sel darah merah apabila diletakkan di dalam larutan hipotonik akibat kemasukan air yang berlebihan melalui osmosis.'
        }
      },
      {
        term: { en: 'Plasmolysis', ms: 'Plasmolisis' },
        meaning: {
          en: 'The shrinking of cytoplasm away from the plant cell wall when water leaves the cell because it is submerged in a hypertonic solution.',
          ms: 'Pengecutan sitoplasma menjauhi dinding sel tumbuhan apabila air meresap keluar kerana sel direndam di dalam larutan hipertonik.'
        }
      }
    ],
    formulas: [],
    examples: [
      {
        id: 'bio-ex3',
        title: { en: 'Determining Osmotic Balance Concentration of Plant Tissues', ms: 'Menentukan Kepekatan Imbangan Osmotik Tisu Tumbuhan' },
        problem: {
          en: 'In an experiment, potato strips are placed in sucrose solutions of 0.0M, 0.2M, 0.4M, 0.6M, 0.8M, and 1.0M. How do we determine the isotonic concentration of potato sap?',
          ms: 'Dalam satu eksperimen, jalur kentang diletakkan dalam larutan sukrosa 0.0M, 0.2M, 0.4M, 0.6M, 0.8M, dan 1.0M. Bagaimanakah kita menentukan kepekatan isotonik sap sel kentang?'
        },
        steps: [
          {
            en: 'Step 1: Calculate percentage change in mass: % change = ((Final Mass - Initial Mass) / Initial Mass) * 100%. Plot a graph of % change (y-axis) against Sucrose Concentration (x-axis).',
            ms: 'Langkah 1: Hitung peratusan perubahan jisim: % perubahan = ((Jisim Akhir - Jisim Awal) / Jisim Awal) * 100%. Lukis graf % perubahan (paksi-y) melawan Kepekatan Sukrosa (paksi-x).'
          },
          {
            en: 'Step 2: Locate the point of sucrose concentration where the curve intersects the y-intercept line at 0.0% mass change.',
            ms: 'Langkah 2: Kenal pasti nilai kepekatan sukrosa di mana graf memintas paksi-y pada nilai perubahan jisim 0.0%.'
          },
          {
            en: 'Step 3: At 0.0% mass/length change, there is no net movement of water. Therefore, the sucrose solution at this point is isotonic to the potato cell sap.',
            ms: 'Langkah 3: Pada takat 0.0% perubahan jisim, tiada pergerakan bersih air masuk/keluar. Oleh itu, kepekatan sukrosa pada titik ini adalah isotonik dengan sap sel jalur kentang.'
          }
        ],
        finalAnswer: {
          en: 'The sucrose concentration corresponding to 0.0% change in weight represents the isotonic water potential of potato cell sap.',
          ms: 'Kepekatan sukrosa pada kadar perubahan berat 0.0% mewakili nilai keupayaan air isotonik sap sel ubi kentang.'
        }
      }
    ],
    questions: [
      {
        id: 'bio-q5',
        question: {
          en: 'What happens to a flaccid plant cell when it is placed in a hypotonic solution like distilled water?',
          ms: 'Apakah yang terjadi kepada sel tumbuhan lembik apabila ia diletakkan di dalam larutan hipotonik seperti air suling?'
        },
        options: [
          { key: 'A', text: { en: 'Water leaves the vacuole, causing plasmolysis', ms: 'Air meresap keluar dari vakuol, mengakibatkan plasmolisis' } },
          { key: 'B', text: { en: 'Water enters the vacuole, making the cell turgid', ms: 'Air meresap masuk ke dalam vakuol, menjadikannya segah' } },
          { key: 'C', text: { en: 'The cell will expand and undergo hemolysis', ms: 'Sel akan mengembang lalu mengalami hemolisis' } },
          { key: 'D', text: { en: 'The cell wall dissolves due to water pressure', ms: 'Dinding sel melarut disebabkan tekanan air' } }
        ],
        correctAnswer: 'B',
        hint: {
          en: 'Distilled water has high water potential. Plant cells have rigid cellulose walls that do not tear easily.',
          ms: 'Air suling possesses keupayaan air tinggi. Sel tumbuhan memiliki dinding selulosa teguh yang tidak senang koyak.'
        },
        solution: {
          en: 'Water enters vacuoles via osmosis. Vacuole expands, pushing cytoplasm against the cell wall, building turgor pressure. This makes the plant cell turgid.',
          ms: 'Air masuk ke vakuol secara osmosis. Vakuol membesar, menolak sitoplasma ke dinding sel, membina tekanan segah. Ini menjadikan sel kentang/tumbuhan segah.'
        }
      },
      {
        id: 'bio-q6',
        question: {
          en: 'Which transport mechanism moves glucose molecules into the epithelial cells of the small intestine against their concentration gradient, requiring ATP?',
          ms: 'Mekanisme pengangkutan manakah yang memindahkan molekul glukosa ke dalam sel epitelium usus kecil menentang kecerunan kepekatan, memerlukan ATP?'
        },
        options: [
          { key: 'A', text: { en: 'Simple diffusion', ms: 'Resapan ringkas' } },
          { key: 'B', text: { en: 'Facilitated diffusion', ms: 'Resapan berbantu' } },
          { key: 'C', text: { en: 'Active transport', ms: 'Pengangkutan aktif' } },
          { key: 'D', text: { en: 'Osmosis', ms: 'Osmosis' } }
        ],
        correctAnswer: 'C',
        hint: {
          en: 'Moving solute "against the concentration gradient" with the expense of ATP fuel always points to...',
          ms: 'Memindahkan bahan larut "menentang kecerunan kepekatan" dengan menggunakan tenaga ATP sentiasa merujuk kepada...'
        },
        solution: {
          en: 'Active transport moves substances from light concentration to high density. It works through carrier proteins and consumes metabolic ATP energy.',
          ms: 'Pengangkutan aktif diguna untuk mengangkut bahan daripada kepekatan rendah ke tinggi. Ia memerlukan protein pembawa serta penggunaan tenaga ATP.'
        }
      }
    ]
  }
];

export const biologyWasteItems = [
  {
    id: 'w1',
    name: { en: 'Used Syringe Needles', ms: 'Jarum Syring Terpakai' },
    category: 'A',
    categoryName: { en: 'Sharp Waste', ms: 'Sisa Tajam' },
    action: {
      en: 'Place immediately into a puncture-resistant Sharp Waste Bin (yellow). Do not recap the needles. Do not autoclave directly.',
      ms: 'Letakkan terus ke dalam Bekas Sisa Tajam (kuning) yang kalis pancutan. Jangan sarungkan semula jarum. Jangan diautoklaf secara terus.'
    },
    color: 'border-rose-500 bg-rose-50/50'
  },
  {
    id: 'w2',
    name: { en: 'Used Nitrile Gloves & Agar Dishes', ms: 'Sarung Tangan Nitril & Piring Agar Terpakai' },
    category: 'B',
    categoryName: { en: 'Non-sharp Solid Waste', ms: 'Sisa Pepejal Bukan Tajam' },
    action: {
      en: 'Pack inside a Biohazard Autoclave Bag. Sterilize in the autoclave (121°C, 15 psi, 15 mins) first, then place in biohazard bin.',
      ms: 'Bungkus di dalam Beg Autoklaf Biobahaya. Sterilkan di dalam autoklaf (121°C, 15 psi, 15 minit) terlebih dahulu, kemudian letak di dalam tong biobahaya.'
    },
    color: 'border-orange-500 bg-orange-50/50'
  },
  {
    id: 'w3',
    name: { en: 'Dissected Rat Carcass & Tissue', ms: 'Bangkai Tikus & Tisu Pembedahan' },
    category: 'C',
    categoryName: { en: 'Animal Carcasses', ms: 'Bangkai Organisma' },
    action: {
      en: 'Wrap in absorbent paper, pack into a double plastic biohazard bag, and freeze at -20°C before disposal by waste contractors.',
      ms: 'Balut dalam kertas penyerap, bungkus ke dalam beg plastik biobahaya dua lapis, dan sejukbekukan pada suhu -20°C sebelum dilupus oleh kontraktor sisa.'
    },
    color: 'border-amber-500 bg-amber-50/50'
  },
  {
    id: 'w4',
    name: { en: 'Bacterial Liquid Culture Broth', ms: 'Kultur Cecair Bakteria' },
    category: 'D',
    categoryName: { en: 'Liquid Waste', ms: 'Sisa Cecair' },
    action: {
      en: 'Decontaminate with 10% disinfectant (e.g., bleach/chlorine solution) for at least 30 minutes, or autoclave, then flush down the sink with plenty of water.',
      ms: 'Nyahcemar menggunakan bahan disinfektan 10% (cth: larutan luntur/klorin) selama sekurang-kurangnya 30 minit, atau autoklaf, kemudian alirkan ke dalam sinki bersama air yang banyak.'
    },
    color: 'border-blue-500 bg-blue-50/50'
  }
];

export const cellOrganelles = [
  {
    id: 'o1',
    name: { en: 'Mitochondrion', ms: 'Mitokondria' },
    shape: 'Spherical/rod shaped with folded inner membrane.',
    role: { 
      en: 'Site of cellular respiration. Generates energy in the form of ATP.', 
      ms: 'Tapak respirasi sel. Menjana tenaga dalam bentuk ATP.' 
    },
    plantOnly: false
  },
  {
    id: 'o2',
    name: { en: 'Chloroplast', ms: 'Kloroplas' },
    shape: 'Lens-shaped, double membrane with thylakoids.',
    role: { 
      en: 'Contains chlorophyll dye. Absorbs light energy to perform photosynthesis.', 
      ms: 'Mengandungi pigmen klorofil. Menyerap cahaya untuk menjalankan fotosintesis.' 
    },
    plantOnly: true
  },
  {
    id: 'o3',
    name: { en: 'Lysosome', ms: 'Lisosom' },
    shape: 'Small round membranes containing hydrolytic enzymes.',
    role: { 
      en: 'Breaks down cellular waste, worn-out organelles, and ingested food particles.', 
      ms: 'Mencerna bahan buangan sel, organel yang rosak, dan zarah makanan.' 
    },
    plantOnly: false
  },
  {
    id: 'o4',
    name: { en: 'Ribosome', ms: 'Ribosom' },
    shape: 'Tiny dense granules composed of RNA and proteins.',
    role: { 
      en: 'Site of protein synthesis.', 
      ms: 'Tapak sintesis protein.' 
    },
    plantOnly: false
  },
  {
    id: 'o5',
    name: { en: 'Rough Endoplasmic Reticulum', ms: 'Jalinan Endoplasma Kasar' },
    shape: 'Flattened sacs studded with ribosomes.',
    role: { 
      en: 'Transports proteins synthesized by attached ribosomes throughout the cell.', 
      ms: 'Mengangkut protein yang disintesis oleh ribosom yang melekat ke seluruh sel.' 
    },
    plantOnly: false
  },
  {
    id: 'o6',
    name: { en: 'Golgi Apparatus', ms: 'Jasad Golgi' },
    shape: 'Stacks of flattened parallel fluid-filled membrane sacs.',
    role: { 
      en: 'Processes, modifies, packages, and transports proteins, glycogens, and lipids.', 
      ms: 'Memproses, mengubah suai, membungkus, dan mengangkut protein dan lipid.' 
    },
    plantOnly: false
  }
];
