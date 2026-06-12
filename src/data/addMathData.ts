/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Definition, Formula, ExampleProblem, PracticeQuestion, BilingualText } from '../types';

export interface AddMathChapter {
  id: number;
  title: BilingualText;
  subTitle: BilingualText;
  intro: BilingualText;
  definitions: Definition[];
  formulas: Formula[];
  examples: ExampleProblem[];
  questions: PracticeQuestion[];
}

export const addMathChapters: AddMathChapter[] = [
  {
    id: 1,
    title: { 
      en: 'Functions', 
      ms: 'Fungsi' 
    },
    subTitle: { 
      en: 'Relations, objects and images, composite function composition, and inverse function mappings.', 
      ms: 'Hubungan, objek dan imej, komposisi fungsi gubahan, dan pemetaan songsangan.' 
    },
    intro: {
      en: 'A function is a relation where every object in the domain has exactly one image in the codomain. Composite functions combine operations, while inverse functions reverse them.',
      ms: 'Fungsi merupakan hubungan satu-ke-satu atau banyak-ke-satu. Fungsi gubahan menggabungkan dua fungsi, manakala fungsi songsang menyongsangkan arah pemetaan.'
    },
    definitions: [
      {
        term: { en: 'Composite Function', ms: 'Fungsi Gubahan' },
        meaning: {
          en: 'A combination of two functions where the image of the first function becomes the input object for the second function.',
          ms: 'Gabungan dua buah fungsi di mana imej fungsi pertama disuapkan sebagai objek input kepada fungsi kedua.'
        }
      },
      {
        term: { en: 'Inverse Function', ms: 'Fungsi Songsang' },
        meaning: {
          en: 'A function that reverses the mapping of original function f, written as f⁻¹(x). Only 1-to-1 functions can have inverse representation.',
          ms: 'Fungsi songsang yang menyongsang anak panah pemetaan fungsi asal, ditanda dengan f⁻¹(x).'
        }
      }
    ],
    formulas: [
      {
        title: { en: 'Composite compositions', ms: 'Gubahan Fungsi' },
        plainText: {
          en: 'fg(x) = f(g(x))',
          ms: 'fg(x) = f(g(x))'
        },
        explanation: {
          en: 'Apply g first, then feed the result into f. Note that in general, fg(x) is not equal to gf(x).',
          ms: 'Larutkan g dahulu, kemudian masukkan pemboleh ubah ke f. Biasanya fg(x) tidak sama dengan gf(x).'
        }
      }
    ],
    examples: [
      {
        id: 'addmath-ex1',
        title: { en: 'Finding Composite Function gf(x)', ms: 'Mencari Fungsi Gubahan gf(x)' },
        problem: {
          en: 'Given f(x) = 2x + 3 and g(x) = x² - 1. Find the composite function expression gf(x).',
          ms: 'Diberi f(x) = 2x + 3 dan g(x) = x² - 1. Cari fungsi gubahan gf(x).'
        },
        steps: [
          {
            en: 'Step 1: Write gf(x) as g(f(x)). Substitute the expression of f(x) inside g: g(2x + 3).',
            ms: 'Langkah 1: Tulis gf(x) sebagai g(f(x)). Gantikan fungsi f(x) ke dalam g: g(2x + 3).'
          },
          {
            en: 'Step 2: Replace x in g(x) = x² - 1 with (2x + 3):\n= (2x + 3)² - 1.',
            ms: 'Langkah 2: Gantikan x dalam g(x) = x² - 1 dengan (2x + 3):\n= (2x + 3)² - 1.'
          },
          {
            en: 'Step 3: Expand the brackets and simplify:\n= (4x² + 12x + 9) - 1 = 4x² + 12x + 8.',
            ms: 'Langkah 3: Kembangkan kurungan gubahan dan ringkaskan:\n= (4x² + 12x + 9) - 1 = 4x² + 12x + 8.'
          }
        ],
        finalAnswer: {
          en: 'gf(x) = 4x² + 12x + 8.',
          ms: 'gf(x) = 4x² + 12x + 8.'
        }
      }
    ],
    questions: [
      {
        id: 'addmath-q1',
        question: {
          en: 'Given f(x) = 3x - 4 and g(x) = x + 2. Find the composite function fg(x).',
          ms: 'Diberi f(x) = 3x - 4 dan g(x) = x + 2. Cari fungsi gubahan fg(x).'
        },
        options: [
          { key: 'A', text: { en: 'fg(x) = 3x - 2', ms: 'fg(x) = 3x - 2' } },
          { key: 'B', text: { en: 'fg(x) = 3x + 2', ms: 'fg(x) = 3x + 2' } },
          { key: 'C', text: { en: 'fg(x) = 3x - 10', ms: 'fg(x) = 3x - 10' } },
          { key: 'D', text: { en: 'fg(x) = 3x² + 2', ms: 'fg(x) = 3x² + 2' } }
        ],
        correctAnswer: 'B',
        hint: {
          en: 'Substitute (x + 2) into the variable placeholder of f: 3(x + 2) - 4.',
          ms: 'Masukkan (x + 2) ke dalam ruang pemboleh ubah f: 3(x + 2) - 4.'
        },
        solution: {
          en: 'fg(x) = f(g(x)) = 3(x + 2) - 4 = 3x + 6 - 4 = 3x + 2.',
          ms: 'fg(x) = f(g(x)) = 3(x + 2) - 4 = 3x + 6 - 4 = 3x + 2.'
        }
      }
    ]
  },
  {
    id: 2,
    title: { 
      en: 'Quadratic Functions', 
      ms: 'Fungsi Kuadratik' 
    },
    subTitle: { 
      en: 'Analyzing the quadratic discriminant, solving inequalities, and identifying vertex turning points.', 
      ms: 'Analisis nilai diskriminan, penyelesaian ketaksamaan kuadratik, dan penentuan bucu turning point.' 
    },
    intro: {
      en: 'The discriminant b² - 4ac dictates the types of roots. Completing the square rewrites a quadratic function in vertex form f(x) = a(x - h)² + k, showing the turning coordinates (h, k).',
      ms: 'Nilai pembeza layan b² - 4ac menentukan jenis-jenis punca. Penyempurnaan kuasa dua menghasilkan bentuk bucu f(x) = a(x - h)² + k dengan koordinat pusingan (h, k).'
    },
    definitions: [
      {
        term: { en: 'Discriminant', ms: 'Pembeza Layan' },
        meaning: {
          en: 'The expression b² - 4ac under the square root of the quadratic equation, indicating how many real roots exist.',
          ms: 'Ungkapan b² - 4ac dalam rumus kuadratik, menentukan bilangan punca nyata bagi persamaan.'
        }
      },
      {
        term: { en: 'Vertex Form', ms: 'Bentuk Bucu' },
        meaning: {
          en: 'The form f(x) = a(x - h)² + k that displays the extreme maximum or minimum value and its x coordinate directly.',
          ms: 'Bentuk f(x) = a(x - h)² + k yang memudahkan pembaca melihat nilai ekstrem maksimum atau minimum serta koordinat bucunya.'
        }
      }
    ],
    formulas: [
      {
        title: { en: 'Discriminant Cases', ms: 'Kes-kes Pembeza Layan' },
        plainText: {
          en: 'b^2 - 4ac > 0 (Two real distinct roots); b^2 - 4ac = 0 (Real equal roots); b^2 - 4ac < 0 (No real roots)',
          ms: 'b^2 - 4ac > 0 (Dua punca nyata berbeza); b^2 - 4ac = 0 (Dua punca nyata sama); b^2 - 4ac < 0 (Tiada punca nyata)'
        },
        explanation: {
          en: 'Determines whether the parabola intersects the x-axis twice, touches it once, or floats above/below without touching.',
          ms: 'Menentukan sama ada graf memotong paksi-x pada dua tempat, menyentuh tepat sekali, atau langsung terapung terapung.'
        }
      }
    ],
    examples: [
      {
        id: 'addmath-ex2',
        title: { en: 'Determining Types of Roots', ms: 'Menentukan Jenis Punca' },
        problem: {
          en: 'Determine the types of roots for the quadratic equation x² - 4x + 4 = 0.',
          ms: 'Tentukan jenis-jenis punca bagi persamaan kuadratik x² - 4x + 4 = 0.'
        },
        steps: [
          {
            en: 'Step 1: Identify coefficients: a = 1, b = -4, c = 4.',
            ms: 'Langkah 1: Kenal pasti pekali: a = 1, b = -4, c = 4.'
          },
          {
            en: 'Step 2: Plug these into the discriminant formula: Discriminant = b² - 4ac = (-4)² - 4(1)(4) = 16 - 16 = 0.',
            ms: 'Langkah 2: Masukkan ke dalam rumus pembeza layan: b² - 4ac = (-4)² - 4(1)(4) = 16 - 16 = 0.'
          },
          {
            en: 'Step 3: Since discriminant = 0, the equation has two real and equal roots (touches the x-axis at one point).',
            ms: 'Langkah 3: Oleh sebab nilai pembeza layan = 0, persamaan ini memiliki dua punca nyata yang sama.'
          }
        ],
        finalAnswer: {
          en: 'Two real and equal roots.',
          ms: 'Dua punca nyata yang sama.'
        }
      }
    ],
    questions: [
      {
        id: 'addmath-q3',
        question: {
          en: 'Find the range of values of p if the quadratic equation x² - 6x + p = 0 has two distinct real roots.',
          ms: 'Cari julat nilai p jika persamaan kuadratik x² - 6x + p = 0 mempunyai dua punca nyata yang berbeza.'
        },
        options: [
          { key: 'A', text: { en: 'p < 9', ms: 'p < 9' } },
          { key: 'B', text: { en: 'p > 9', ms: 'p > 9' } },
          { key: 'C', text: { en: 'p < 36', ms: 'p < 36' } },
          { key: 'D', text: { en: 'p = 9', ms: 'p = 9' } }
        ],
        correctAnswer: 'A',
        hint: {
          en: 'Use the inequality discriminant b² - 4ac > 0 where a = 1, b = -6, c = p.',
          ms: 'Gunakan ketaksamaan pembeza layan b² - 4ac > 0 di mana a = 1, b = -6, c = p.'
        },
        solution: {
          en: 'b² - 4ac > 0 => (-6)² - 4(1)(p) > 0 => 36 - 4p > 0 => 36 > 4p => p < 9. Correct Choice: A.',
          ms: 'b² - 4ac > 0 => (-6)² - 4(1)(p) > 0 => 36 - 4p > 0 => 36 > 4p => p < 9. Pilihan betul ialah A.'
        }
      }
    ]
  },
  {
    id: 3,
    title: { 
      en: 'Systems of Equations', 
      ms: 'Sistem Persamaan' 
    },
    subTitle: { 
      en: 'Solving systems of simultaneous linear equations in three variables, and linear-nonlinear combinations.', 
      ms: 'Penyelesaian sistem persamaan serentak tiga pemboleh ubah linear, serta gabungan linear dan bukan linear.' 
    },
    intro: {
      en: 'Systems of equations let us solve for multiple unknown coordinates. We use chemical and algebraic substitution or elimination methods to reduce variables systematically.',
      ms: 'Sistem persamaan membenarkan kita mencari penyelesaian nilai anu berganda. Kita gunakan kaedah penggantian atau penghapusan algebra secara bersistem.'
    },
    definitions: [
      {
        term: { en: 'Substitution Method', ms: 'Kaedah Penggantian' },
        meaning: {
          en: 'Expressing one variable in terms of others from a linear equation, then substituting it into the second equation.',
          ms: 'Mengungkapkan satu pemboleh ubah dalam sebutan pemboleh ubah lain daripada persamaan linear, lalu menggantinya ke dalam persamaan kedua.'
        }
      }
    ],
    formulas: [],
    examples: [
      {
        id: 'addmath-ex3',
        title: { en: 'Solving Linear-Nonlinear System', ms: 'Menyelesaikan Sistem Linear-Bukan Linear' },
        problem: {
          en: 'Solve the simultaneous equations: x - y = 2 and x² + xy = 8.',
          ms: 'Selesaikan persamaan serentak: x - y = 2 dan x² + xy = 8.'
        },
        steps: [
          {
            en: 'Step 1: Express x from the linear equation: x = y + 2.',
            ms: 'Langkah 1: Ungkapkan x daripada persamaan linear: x = y + 2.'
          },
          {
            en: 'Step 2: Substitute x = y + 2 into the second equation:\n(y + 2)² + (y + 2)y = 8\ny² + 4y + 4 + y² + 2y = 8\n2y² + 6y - 4 = 0 => y² + 3y - 2 = 0.',
            ms: 'Langkah 2: Gantikan x = y + 2 ke dalam persamaan kedua:\n(y + 2)² + (y + 2)y = 8\ny² + 4y + 4 + y² + 2y = 8\n2y² + 6y - 4 = 0 => y² + 3y - 2 = 0.'
          },
          {
            en: 'Step 3: Solve for y: using the formula y = [-3 ± √(9 - 4(1)(-2))] / 2 = [-3 ± √17] / 2.\nFind corresponding x values using x = y + 2.',
            ms: 'Langkah 3: Cari nilai y: guna formula kuadratik untuk menyelesaikan y. Tukarkan ke perpuluhan untuk mendapat padanan x = y + 2.'
          }
        ],
        finalAnswer: {
          en: 'We get two pairs of coordinate solutions satisfying the curves intersection.',
          ms: 'Kita memperolehi dua gandingan pasangan penyelesaian koordinat yang memenuhi persilangan lengkung.'
        }
      }
    ],
    questions: [
      {
        id: 'addmath-q5',
        question: {
          en: 'Solve the pair of simultaneous equations: x + 2y = 5 and x - y = 2. Find the values.',
          ms: 'Selesaikan persamaan serentak: x + 2y = 5 dan x - y = 2. Cari nilainya.'
        },
        options: [
          { key: 'A', text: { en: 'x = 3, y = 1', ms: 'x = 3, y = 1' } },
          { key: 'B', text: { en: 'x = 1, y = 3', ms: 'x = 1, y = 3' } },
          { key: 'C', text: { en: 'x = 4, y = 2', ms: 'x = 4, y = 2' } },
          { key: 'D', text: { en: 'x = -1, y = 3', ms: 'x = -1, y = 3' } }
        ],
        correctAnswer: 'A',
        hint: {
          en: 'Subtract the two equations: (x + 2y) - (x - y) = 5 - 2 => 3y = 3.',
          ms: 'Tolak kedua-dua persamaan linear: (x + 2y) - (x - y) = 5 - 2 => 3y = 3.'
        },
        solution: {
          en: 'Subtracting equations gives 3y = 3, so y = 1. Substituting y = 1 into x - y = 2 gives x - 1 = 2, so x = 3.',
          ms: 'Sistem tolak memberi 3y = 3, maka y = 1. Gantikan balik y = 1 ke dalam x - y = 2 menghasilkan x - 1 = 2, maka x = 3.'
        }
      }
    ]
  }
];
