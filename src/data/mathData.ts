/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Definition, Formula, ExampleProblem, PracticeQuestion, BilingualText } from '../types';

export interface MathChapter {
  id: number;
  title: BilingualText;
  subTitle: BilingualText;
  intro: BilingualText;
  definitions: Definition[];
  formulas: Formula[];
  examples: ExampleProblem[];
  questions: PracticeQuestion[];
}

export const mathChapters: MathChapter[] = [
  {
    id: 1,
    title: { 
      en: 'Quadratic Functions and Equations in One Variable', 
      ms: 'Fungsi dan Persamaan Kuadratik dalam Satu Pemboleh Ubah' 
    },
    subTitle: { 
      en: 'Identifying quadratic expressions, solving equations using factoring, and identifying parabola vertices and symmetry lines.', 
      ms: 'Kenal pasti ungkapan kuadratik, selesaikan sistem pemfaktoran, dan hitung paksi simetri.' 
    },
    intro: {
      en: 'Quadratic functions have a highest power of 2 in one variable. They form a symmetrical parabola with a vertex representing the turning point.',
      ms: 'Fungsi kuadratik mempunyai bentuk am ax² + bx + c dengan kuasa tertinggi pemboleh ubah ialah 2. Punca persamaan adalah titik pintasan paksi-x.'
    },
    definitions: [
      {
        term: { en: 'Quadratic Equation', ms: 'Persamaan Kuadratik' },
        meaning: {
          en: 'A mathematical statement equating a quadratic expression to zero, written in general form as ax² + bx + c = 0.',
          ms: 'Suatu pernyataan matematik yang menyamakan ungkapan kuadratik dengan sifar, ditulis dalam bentuk am sebagai ax² + bx + c = 0.'
        }
      },
      {
        term: { en: 'Axis of Symmetry', ms: 'Paksi Simetri' },
        meaning: {
          en: 'A vertical straight line which divides a quadratic curve (parabola) into two perfectly symmetrical mirror halves.',
          ms: 'Satu garis lurus menegak yang membahagikan lengkung kuadratik (parabola) kepada dua bahagian bercermin yang seimbang.'
        }
      }
    ],
    formulas: [
      {
        title: { en: 'Axis of Symmetry Equation', ms: 'Persamaan Paksi Simetri' },
        plainText: {
          en: 'x = -b / (2a)',
          ms: 'x = -b / (2a)'
        },
        explanation: {
          en: 'Determines the vertical symmetry line passing through the maximum or minimum vertex of the parabola.',
          ms: 'Menentukan garis tegak seimbang yang memotong tepat pada bucu puncak/lembah graf.'
        }
      },
      {
        title: { en: 'General Form of Quadratic Function', ms: 'Bentuk Am Fungsi Kuadratik' },
        plainText: {
          en: 'f(x) = ax^2 + bx + c',
          ms: 'f(x) = ax^2 + bx + c'
        },
        explanation: {
          en: 'If a > 0, graph is U-shaped (minimum point). If a < 0, graph is n-shaped (maximum point).',
          ms: 'Jika a > 0, graf melengkung ke atas (U, titik minimum). Jika a < 0, graf melengkung ke bawah (n, titik maksimum).'
        }
      }
    ],
    examples: [
      {
        id: 'math-ex1',
        title: { en: 'Solving by Factorisation Method', ms: 'Menyelesaikan secara Kaedah Pemfaktoran' },
        problem: {
          en: 'Solve the quadratic equation: 2x² - 5x - 3 = 0',
          ms: 'Selesaikan persamaan kuadratik: 2x² - 5x - 3 = 0'
        },
        steps: [
          {
            en: 'Step 1: Write down the coefficients: a = 2, b = -5, c = -3. We look for factors of (a*c) = -6 that sum to b = -5. These are -6 and +1.',
            ms: 'Langkah 1: Tuliskan pekali: a = 2, b = -5, c = -3. Kita cari gandingan hasil darab -6 dan tambah mendapat -5. Gandingannya ialah -6 dan +1.'
          },
          {
            en: 'Step 2: Split and factorize: 2x² - 6x + x - 3 = 0 => 2x(x - 3) + 1(x - 3) = 0 => (2x + 1)(x - 3) = 0.',
            ms: 'Langkah 2: Pecahkan sebutan: 2x² - 6x + x - 3 = 0 => 2x(x - 3) + 1(x - 3) = 0 => (2x + 1)(x - 3) = 0.'
          },
          {
            en: 'Step 3: Equate each factor to zero to solve: x = -0.5 or x = 3.',
            ms: 'Langkah 3: Persamakan setiap satu faktor dengan sifar: x = -1/2 atau x = 3.'
          }
        ],
        finalAnswer: {
          en: 'The roots are x = -0.5 and x = 3.',
          ms: 'Punca-punca ialah x = -0.5 dan x = 3.'
        }
      }
    ],
    questions: [
      {
        id: 'math-q1',
        question: {
          en: 'Which of the following represents a quadratic expression in one variable?',
          ms: 'Antara berikut, yang manakah merupakan ungkapan kuadratik dalam satu pemboleh ubah?'
        },
        options: [
          { key: 'A', text: { en: '3x² + y - 4', ms: '3x² + y - 4' } },
          { key: 'B', text: { en: '5x³ - 2x + 1', ms: '5x³ - 2x + 1' } },
          { key: 'C', text: { en: 'x² + 5/x - 3', ms: 'x² + 5/x - 3' } },
          { key: 'D', text: { en: '4x² - 7x + 2', ms: '4x² - 7x + 2' } }
        ],
        correctAnswer: 'D',
        hint: {
          en: 'Check for single variable and highest power of exactly 2, and no fractional powers.',
          ms: 'Semak pemboleh ubah tunggal, kuasa tertinggi tepat 2, dan tiada pemboleh ubah di penyebut.'
        },
        solution: {
          en: 'Option D has one variable (x) with maximum power of 2, satisfying all criteria.',
          ms: 'Pilihan D ada satu pemboleh ubah sahaja (x) dengan kuasa tertingginya ialah 2.'
        }
      },
      {
        id: 'math-q2',
        question: {
          en: 'What is the equation of the axis of symmetry for the function f(x) = x² - 6x + 8?',
          ms: 'Apakah persamaan paksi simetri bagi fungsi f(x) = x² - 6x + 8?'
        },
        options: [
          { key: 'A', text: { en: 'x = 3', ms: 'x = 3' } },
          { key: 'B', text: { en: 'x = -3', ms: 'x = -3' } },
          { key: 'C', text: { en: 'x = 6', ms: 'x = 6' } },
          { key: 'D', text: { en: 'x = 4', ms: 'x = 4' } }
        ],
        correctAnswer: 'A',
        hint: {
          en: 'Apply formula x = -b / (2a) where a = 1, b = -6.',
          ms: 'Gunakan formula x = -b / (2a) di mana a = 1, b = -6.'
        },
        solution: {
          en: 'x = -(-6) / (2 * 1) = 6 / 2 = 3. Thus, the axis is x = 3.',
          ms: 'x = -(-6) / (2 * 1) = 6 / 2 = 3. Maka, garis simetri ialah x = 3.'
        }
      }
    ]
  },
  {
    id: 2,
    title: { 
      en: 'Number Bases', 
      ms: 'Asas Nombor' 
    },
    subTitle: { 
      en: 'Representing numbers in bases 2, 5, 8, and 10, calculations, and conversion workflows.', 
      ms: 'Mewakili nombor dalam asas 2, 5, 8, dan 10, kaedah hitung nilai, dan jalan kerja penukaran.' 
    },
    intro: {
      en: 'Number bases define what symbols we use. Base 2 (binary) uses 0 and 1; Base 8 (octal) uses 0 to 7. We can convert any base into Base 10 using place-value expansion.',
      ms: 'Asas nombor menentukan digit pelambangan. Asas 2 menggunakan digit 0 dan 1; Asas 8 menggunakan digit 0 hingga 7. Penukaran asas dimulakan dengan pendaraban nilai tempat.'
    },
    definitions: [
      {
        term: { en: 'Place Value', ms: 'Nilai Tempat' },
        meaning: {
          en: 'The value represented by a digit based on its position in a number, corresponding to powers of the base (e.g., base^0, base^1, etc.).',
          ms: 'Nilai gandaan kedudukan digit yang dikira mengikut kuasa turutan asas nombor berkenaan.'
        }
      },
      {
        term: { en: 'Denary (Base 10)', ms: 'Asas Sepuluh' },
        meaning: {
          en: 'Our standard counting system utilizing ten distinct digits (0 to 9).',
          ms: 'Sistem persepuluhan harian kita yang mempunyai sepuluh digit berbeza dari 0 hingga 9.'
        }
      }
    ],
    formulas: [],
    examples: [
      {
        id: 'math-ex2',
        title: { en: 'Converting Base 2 to Base 10', ms: 'Menukar Asas 2 kepada Asas 10' },
        problem: {
          en: 'Convert the binary number 1101_2 to Base 10.',
          ms: 'Tukarkan nombor perduaan 1101_2 kepada Asas 10.'
        },
        steps: [
          {
            en: 'Step 1: Write down the place values for each digit of 1101 from right to left:\nDigit 1 (rightmost): 2^0 = 1\nDigit 0: 2^1 = 2\nDigit 1: 2^2 = 4\nDigit 1 (leftmost): 2^3 = 8',
            ms: 'Langkah 1: Tuliskan nilai tempat bagi setiap digit dari kanan ke kiri untuk 1101:\nDigit 1 (paling kanan): 2^0 = 1\nDigit 0: 2^1 = 2\nDigit 1: 2^2 = 4\nDigit 1 (paling kiri): 2^3 = 8'
          },
          {
            en: 'Step 2: Multiply each digit by its place value:\n= (1 × 8) + (1 × 4) + (0 × 2) + (1 × 1)\n= 8 + 4 + 0 + 1',
            ms: 'Langkah 2: Darabkan setiap digit dengan nilai tempatnya:\n= (1 × 8) + (1 × 4) + (0 × 2) + (1 × 1)\n= 8 + 4 + 0 + 1'
          },
          {
            en: 'Step 3: Add the values together: 13.',
            ms: 'Langkah 3: Jumlahkan semua nilai: 13.'
          }
        ],
        finalAnswer: {
          en: '1101_2 = 13_10.',
          ms: '1101_2 = 13_10.'
        }
      }
    ],
    questions: [
      {
        id: 'math-q3',
        question: {
          en: 'What is the value of digit 4 in the number 243_5 ?',
          ms: 'Apakah nilai bagi digit 4 dalam nombor 243_5 ?'
        },
        options: [
          { key: 'A', text: { en: '4', ms: '4' } },
          { key: 'B', text: { en: '20', ms: '20' } },
          { key: 'C', text: { en: '40', ms: '40' } },
          { key: 'D', text: { en: '100', ms: '100' } }
        ],
        correctAnswer: 'B',
        hint: {
          en: 'In 243_5, place values from right are 5^0 = 1, 5^1 = 5, 5^2 = 25.',
          ms: 'Dalam 243_5, nilai tempat dari kanan ialah 5^0 = 1, 5^1 = 5, 5^2 = 25.'
        },
        solution: {
          en: 'Digit 4 is at the 5^1 position. Value = 4 × 5^1 = 20 (in base 10).',
          ms: 'Digit 4 berada di kedudukan 5^1. Nilai = 4 × 5 = 20.'
        }
      },
      {
        id: 'math-q4',
        question: {
          en: 'Express the denary number 25_10 in Base 2 (Binary).',
          ms: 'Nyatakan nombor persepuluhan 25_10 dalam Asas 2 (Perduaan).'
        },
        options: [
          { key: 'A', text: { en: '11001_2', ms: '11001_2' } },
          { key: 'B', text: { en: '10111_2', ms: '10111_2' } },
          { key: 'C', text: { en: '11100_2', ms: '11100_2' } },
          { key: 'D', text: { en: '10011_2', ms: '10011_2' } }
        ],
        correctAnswer: 'A',
        hint: {
          en: 'Use successive division by 2 or sum of powers: 16 (2^4) + 8 (2^3) + 1 (2^0).',
          ms: 'Gunakan kaedah bahagi berulang dengan 2 atau hasil tambah kuasa: 16 (2^4) + 8 (2^3) + 1 (2^0).'
        },
        solution: {
          en: '25 = 16 + 8 + 1 = 1*(2^4) + 1*(2^3) + 0*(2^2) + 0*(2^1) + 1*(1) => 11001_2.',
          ms: '25 = 16 + 8 + 1 = 1*(16) + 1*(8) + 0*(4) + 0*(2) + 1*(1) => 11001_2.'
        }
      }
    ]
  },
  {
    id: 3,
    title: { 
      en: 'Operations on Sets', 
      ms: 'Operasi Set' 
    },
    subTitle: { 
      en: 'Understanding intersections, unions, complements of sets, and drawing Venn diagrams.', 
      ms: 'Memahami persilangan, kesatuan, pelengkap bagi set, dan melukis gambar rajah Venn.' 
    },
    intro: {
      en: 'Sets represent collections of distinct objects. Standard operations include Intersection (common elements shared between sets) and Union (combining all elements from both sets).',
      ms: 'Set mengumpulkan objek-objek tersendiri. Operasi asas melibatkan Persilangan set (persamaan ahli dikongsi) dan Kesatuan set (penggabungan semua ahli).'
    },
    definitions: [
      {
        term: { en: 'Intersection of Sets', ms: 'Persilangan Set' },
        meaning: {
          en: 'A set containing all common elements shared simultaneously by two or more sets, written using the ∩ operator.',
          ms: 'Set yang mengandungi unsur-unsur sepunya yang dikongsi oleh dua atau lebih set, ditulis dengan simbol ∩.'
        }
      },
      {
        term: { en: 'Universal Set', ms: 'Set Semesta' },
        meaning: {
          en: 'The set that contains all elements under discussion for a specific problem, symbolized as ξ.',
          ms: 'Set keseluruhan yang merangkumi semua unsur di bawah perbincangan, dilambangkan dengan ξ.'
        }
      }
    ],
    formulas: [],
    examples: [
      {
        id: 'math-ex3',
        title: { en: 'Finding Union and Intersections', ms: 'Mencari Kesatuan dan Persilangan' },
        problem: {
          en: 'Given Set A = {1, 2, 3, 4} and Set B = {3, 4, 5, 6}. Find (a) A ∩ B and (b) A ∪ B.',
          ms: 'Diberi Set A = {1, 2, 3, 4} dan Set B = {3, 4, 5, 6}. Cari (a) A ∩ B dan (b) A ∪ B.'
        },
        steps: [
          {
            en: 'Step 1: For intersection (A ∩ B), list common elements found in BOTH sets.\nCommon elements are 3 and 4.',
            ms: 'Langkah 1: Untuk persilangan (A ∩ B), senaraikan unsur sepunya yang ada di dalam KEDUA-DUA set.\nUnsur sepunya ialah 3 dan 4.'
          },
          {
            en: 'Step 2: For union (A ∪ B), combine all elements from both sets, avoiding duplicates:\n= {1, 2, 3, 4, 5, 6}.',
            ms: 'Langkah 2: Untuk kesatuan (A ∪ B), gabungkan semua unsur daripada kedua-dua set tanpa menyalin ahli yang sama berulang kali:\n= {1, 2, 3, 4, 5, 6}.'
          }
        ],
        finalAnswer: {
          en: 'A ∩ B = {3, 4}; A ∪ B = {1, 2, 3, 4, 5, 6}.',
          ms: 'A ∩ B = {3, 4}; A ∪ B = {1, 2, 3, 4, 5, 6}.'
        }
      }
    ],
    questions: [
      {
        id: 'math-q5',
        question: {
          en: 'If Set P = {even numbers below 10} and Set Q = {multiples of 3 below 10}. List the elements of P ∩ Q.',
          ms: 'Jika Set P = {nombor genap kurang daripada 10} dan Set Q = {gandaan 3 kurang daripada 10}. Senaraikan unsur P ∩ Q.'
        },
        options: [
          { key: 'A', text: { en: '{3, 6, 9}', ms: '{3, 6, 9}' } },
          { key: 'B', text: { en: '{6}', ms: '{6}' } },
          { key: 'C', text: { en: '{2, 4, 6, 8}', ms: '{2, 4, 6, 8}' } },
          { key: 'D', text: { en: '{2, 3, 4, 6, 8, 9}', ms: '{2, 3, 4, 6, 8, 9}' } }
        ],
        correctAnswer: 'B',
        hint: {
          en: 'First write rosters: P = {2, 4, 6, 8} and Q = {3, 6, 9}. Locate overlap.',
          ms: 'Mula-mula tulis senarai: P = {2, 4, 6, 8} dan Q = {3, 6, 9}. Cari unsur kongsi.'
        },
        solution: {
          en: 'P = {2, 4, 6, 8}, Q = {3, 6, 9}. The only number present in both rosters is 6. Thus, P ∩ Q = {6}.',
          ms: 'P = {2, 4, 6, 8}, Q = {3, 6, 9}. Satu-satunya nombor sepunya ialah 6. Maka, P ∩ Q = {6}.'
        }
      }
    ]
  }
];
