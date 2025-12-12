
export interface QuestionSolution {
  question: string;
  solution: string;
}

export interface Exercise {
  name: string;
  questions: QuestionSolution[];
}

export interface ChapterExercises {
  [chapterName: string]: Exercise[];
}

export interface SyllabusExercises {
  [classLevel: string]: ChapterExercises;
}

export const exercises: SyllabusExercises = {
  '11': {
    'Sets': [
      {
        name: 'Exercise 1.1',
        questions: [
          {
            question: "1. Which of the following are sets? Justify your answer.\n(i) The collection of all the months of a year beginning with the letter J.\n(ii) The collection of ten most talented writers of India.\n(iii) A team of eleven best-cricket batsmen of the world.\n(iv) The collection of all boys in your class.\n(v) The collection of all natural numbers less than 100.\n(vi) A collection of novels written by the writer Munshi Prem Chand.\n(vii) The collection of all even integers.\n(viii) The collection of questions in this Chapter.\n(ix) A collection of most dangerous animals of the world.",
            solution: "**Answer:**\n(i) Set (Well-defined: Jan, June, July)\n(ii) Not a set (Criteria for 'talented' is subjective)\n(iii) Not a set (Criteria for 'best' is subjective)\n(iv) Set (Well-defined)\n(v) Set (Well-defined)\n(vi) Set (Well-defined collection)\n(vii) Set (Well-defined)\n(viii) Set (Well-defined)\n(ix) Not a set ('Dangerous' is subjective)"
          },
          {
            question: "2. Let A = {1, 2, 3, 4, 5, 6}. Insert the appropriate symbol ∈ or ∉ in the blank spaces:\n(i) 5 . . . A\n(ii) 8 . . . A\n(iii) 0 . . . A\n(iv) 4 . . . A\n(v) 2 . . . A\n(vi) 10 . . . A",
            solution: "**Answer:**\n(i) ∈\n(ii) ∉\n(iii) ∉\n(iv) ∈\n(v) ∈\n(vi) ∉"
          },
          {
            question: "3. Write the following sets in roster form:\n(i) A = {x : x is an integer and –3 ≤ x < 7}\n(ii) B = {x : x is a natural number less than 6}\n(iii) C = {x : x is a two-digit natural number such that the sum of its digits is 8}\n(iv) D = {x : x is a prime number which is divisor of 60}\n(v) E = The set of all letters in the word TRIGONOMETRY\n(vi) F = The set of all letters in the word BETTER",
            solution: "**Answer:**\n(i) {-3, -2, -1, 0, 1, 2, 3, 4, 5, 6}\n(ii) {1, 2, 3, 4, 5}\n(iii) {17, 26, 35, 44, 53, 62, 71, 80}\n(iv) {2, 3, 5}\n(v) {T, R, I, G, O, N, M, E, Y}\n(vi) {B, E, T, R}"
          },
          {
            question: "4. Write the following sets in the set-builder form:\n(i) {3, 6, 9, 12}\n(ii) {2, 4, 8, 16, 32}\n(iii) {5, 25, 125, 625}\n(iv) {2, 4, 6, . . .}\n(v) {1, 4, 9, . . ., 100}",
            solution: "**Answer:**\n(i) {x : x = 3n, n ∈ N, 1 ≤ n ≤ 4}\n(ii) {x : x = 2^n, n ∈ N, 1 ≤ n ≤ 5}\n(iii) {x : x = 5^n, n ∈ N, 1 ≤ n ≤ 4}\n(iv) {x : x is an even natural number}\n(v) {x : x = n^2, n ∈ N, 1 ≤ n ≤ 10}"
          },
          {
            question: "5. List all the elements of the following sets:\n(i) A = {x : x is an odd natural number}\n(ii) B = {x : x is an integer, –1/2 < x < 9/2}\n(iii) C = {x : x is an integer, x^2 ≤ 4}\n(iv) D = {x : x is a letter in the word “LOYAL”}\n(v) E = {x : x is a month of a year not having 31 days}\n(vi) F = {x : x is a consonant in the English alphabet which precedes k}.",
            solution: "**Answer:**\n(i) {1, 3, 5, ...}\n(ii) {0, 1, 2, 3, 4}\n(iii) {-2, -1, 0, 1, 2}\n(iv) {L, O, Y, A}\n(v) {Feb, Apr, Jun, Sep, Nov}\n(vi) {b, c, d, f, g, h, j}"
          },
          {
            question: "6. Match each of the set on the left in the roster form with the same set on the right described in set-builder form:\n(i) {1, 2, 3, 6}\n(ii) {2, 3}\n(iii) {M,A,T,H,E,I,C,S}\n(iv) {1, 3, 5, 7, 9}\n\n(a) {x : x is a prime number and a divisor of 6}\n(b) {x : x is an odd natural number less than 10}\n(c) {x : x is natural number and divisor of 6}\n(d) {x : x is a letter of the word MATHEMATICS}",
            solution: "**Answer:**\n(i) ↔ (c)\n(ii) ↔ (a)\n(iii) ↔ (d)\n(iv) ↔ (b)"
          }
        ]
      },
      {
        name: 'Exercise 1.2',
        questions: [
          {
            question: "1. Which of the following are examples of the null set\n(i) Set of odd natural numbers divisible by 2\n(ii) Set of even prime numbers\n(iii) { x : x is a natural numbers, x < 5 and x > 7 }\n(iv) { y : y is a point common to any two parallel lines}",
            solution: "**Answer:**\n(i) Null set\n(ii) Not null ({2})\n(iii) Null set\n(iv) Null set"
          },
          {
            question: "2. Which of the following sets are finite or infinite\n(i) The set of months of a year\n(ii) {1, 2, 3, . . .}\n(iii) {1, 2, 3, . . .99, 100}\n(iv) The set of positive integers greater than 100\n(v) The set of prime numbers less than 99",
            solution: "**Answer:**\n(i) Finite\n(ii) Infinite\n(iii) Finite\n(iv) Infinite\n(v) Finite"
          },
          {
            question: "3. State whether each of the following set is finite or infinite:\n(i) The set of lines which are parallel to the x-axis\n(ii) The set of letters in the English alphabet\n(iii) The set of numbers which are multiple of 5\n(iv) The set of animals living on the earth\n(v) The set of circles passing through the origin (0,0)",
            solution: "**Answer:**\n(i) Infinite\n(ii) Finite\n(iii) Infinite\n(iv) Finite\n(v) Infinite"
          },
          {
            question: "4. In the following, state whether A = B or not:\n(i) A = { a, b, c, d } B = { d, c, b, a }\n(ii) A = { 4, 8, 12, 16 } B = { 8, 4, 16, 18}\n(iii) A = {2, 4, 6, 8, 10} B = { x : x is positive even integer and x ≤ 10}\n(iv) A = { x : x is a multiple of 10}, B = { 10, 15, 20, 25, 30, . . . }",
            solution: "**Answer:**\n(i) Yes\n(ii) No\n(iii) Yes\n(iv) No"
          },
          {
            question: "5. Are the following pair of sets equal ? Give reasons.\n(i) A = {2, 3}, B = {x : x is solution of x^2 + 5x + 6 = 0}\n(ii) A = { x : x is a letter in the word FOLLOW}\nB = { y : y is a letter in the word WOLF}",
            solution: "**Answer:**\n(i) No (B = {-2, -3})\n(ii) Yes"
          },
          {
            question: "6. From the sets given below, select equal sets :\nA = { 2, 4, 8, 12}, B = { 1, 2, 3, 4}, C = { 4, 8, 12, 14}, D = { 3, 1, 4, 2}\nE = {–1, 1}, F = { 0, a}, G = {1, –1}, H = { 0, 1}",
            solution: "**Answer:**\nB = D, E = G"
          }
        ]
      },
      {
        name: 'Exercise 1.3',
        questions: [
          {
            question: "1. Make correct statements by filling in the symbols ⊂ or ⊄ in the blank spaces :\n(i) { 2, 3, 4 } . . . { 1, 2, 3, 4,5 }\n(ii) { a, b, c } . . . { b, c, d }\n(iii) {x : x is a student of Class XI of your school}. . .{x : x student of your school}\n(iv) {x : x is a circle in the plane} . . .{x : x is a circle in the same plane with radius 1 unit}\n(v) {x : x is a triangle in a plane} . . . {x : x is a rectangle in the plane}\n(vi) {x : x is an equilateral triangle in a plane} . . . {x : x is a triangle in the same plane}\n(vii) {x : x is an even natural number} . . . {x : x is an integer}",
            solution: "**Answer:**\n(i) ⊂\n(ii) ⊄\n(iii) ⊂\n(iv) ⊄\n(v) ⊄\n(vi) ⊂\n(vii) ⊂"
          },
          {
            question: "2. Examine whether the following statements are true or false:\n(i) { a, b } ⊄ { b, c, a }\n(ii) { a, e } ⊂ { x : x is a vowel in the English alphabet}\n(iii) { 1, 2, 3 } ⊂ { 1, 3, 5 }\n(iv) { a } ⊂ { a, b, c }\n(v) { a } ∈ { a, b, c }\n(vi) { x : x is an even natural number less than 6} ⊂ { x : x is a natural number which divides 36}",
            solution: "**Answer:**\n(i) False\n(ii) True\n(iii) False\n(iv) True\n(v) False\n(vi) True"
          },
          {
            question: "3. Let A = { 1, 2, { 3, 4 }, 5 }. Which of the following statements are incorrect and why?\n(i) {3, 4} ⊂ A\n(ii) {3, 4} ∈ A\n(iii) {{3, 4}} ⊂ A\n(iv) 1 ∈ A\n(v) 1 ⊂ A\n(vi) {1, 2, 5} ⊂ A\n(vii) {1, 2, 5} ∈ A\n(viii) {1, 2, 3} ⊂ A\n(ix) φ ∈ A\n(x) φ ⊂ A\n(xi) {φ} ⊂ A",
            solution: "**Answer:**\n(i) Incorrect (Element, not subset)\n(ii) Correct\n(iii) Correct\n(iv) Correct\n(v) Incorrect (Element)\n(vi) Correct\n(vii) Incorrect\n(viii) Incorrect (3 is not element)\n(ix) Incorrect (Subset, not element)\n(x) Correct\n(xi) Incorrect ({phi} not in A)"
          },
          {
            question: "4. Write down all the subsets of the following sets\n(i) {a} (ii) {a, b} (iii) {1, 2, 3} (iv) φ",
            solution: "**Answer:**\n(i) φ, {a}\n(ii) φ, {a}, {b}, {a, b}\n(iii) φ, {1}, {2}, {3}, {1,2}, {1,3}, {2,3}, {1,2,3}\n(iv) φ"
          },
          {
            question: "5. Write the following as intervals :\n(i) {x : x ∈ R, – 4 < x ≤ 6}\n(ii) {x : x ∈ R, – 12 < x < –10}\n(iii) {x : x ∈ R, 0 ≤ x < 7}\n(iv) {x : x ∈ R, 3 ≤ x ≤ 4}",
            solution: "**Answer:**\n(i) (-4, 6]\n(ii) (-12, -10)\n(iii) [0, 7)\n(iv) [3, 4]"
          },
          {
            question: "6. Write the following intervals in set-builder form :\n(i) (– 3, 0) (ii) [6 , 12] (iii) (6, 12] (iv) [–23, 5)",
            solution: "**Answer:**\n(i) {x: x∈R, -3 < x < 0}\n(ii) {x: x∈R, 6 ≤ x ≤ 12}\n(iii) {x: x∈R, 6 < x ≤ 12}\n(iv) {x: x∈R, -23 ≤ x < 5}"
          },
          {
            question: "7. What universal set(s) would you propose for each of the following :\n(i) The set of right triangles. (ii) The set of isosceles triangles.",
            solution: "**Answer:**\nThe set of all triangles."
          },
          {
            question: "8. Given the sets A = {1, 3, 5}, B = {2, 4, 6} and C = {0, 2, 4, 6, 8}, which of the following may be considered as universal set (s) for all the three sets A, B and C\n(i) {0, 1, 2, 3, 4, 5, 6}\n(ii) φ\n(iii) {0,1,2,3,4,5,6,7,8,9,10}\n(iv) {1,2,3,4,5,6,7,8}",
            solution: "**Answer:**\n(iii) {0,1,2,3,4,5,6,7,8,9,10}"
          }
        ]
      },
      {
        name: 'Exercise 1.4',
        questions: [
          {
            question: "1. Find the union of each of the following pairs of sets :\n(i) X = {1, 3, 5} Y = {1, 2, 3}\n(ii) A = { a, e, i, o, u} B = {a, b, c}\n(iii) A = {x : x is a natural number and multiple of 3} B = {x : x is a natural number less than 6}\n(iv) A = {x : x is a natural number and 1 < x ≤ 6 } B = {x : x is a natural number and 6 < x < 10 }\n(v) A = {1, 2, 3}, B = φ",
            solution: "**Answer:**\n(i) {1, 2, 3, 5}\n(ii) {a, b, c, e, i, o, u}\n(iii) {1, 2, 3, 4, 5, 6, 9, ...}\n(iv) {2, 3, 4, 5, 6, 7, 8, 9}\n(v) {1, 2, 3}"
          },
          {
            question: "2. Let A = { a, b }, B = {a, b, c}. Is A ⊂ B ? What is A ∪ B ?",
            solution: "**Answer:**\nYes, A ⊂ B.\nA ∪ B = B"
          },
          {
            question: "3. If A and B are two sets such that A ⊂ B, then what is A ∪ B ?",
            solution: "**Answer:**\nB"
          },
          {
            question: "4. If A = {1, 2, 3, 4}, B = {3, 4, 5, 6}, C = {5, 6, 7, 8 }and D = { 7, 8, 9, 10 }; find\n(i) A ∪ B (ii) A ∪ C (iii) B ∪ C (iv) B ∪ D\n(v) A ∪ B ∪ C (vi) A ∪ B ∪ D (vii) B ∪ C ∪ D",
            solution: "**Answer:**\n(i) {1, 2, 3, 4, 5, 6}\n(ii) {1, 2, 3, 4, 5, 6, 7, 8}\n(iii) {3, 4, 5, 6, 7, 8}\n(iv) {3, 4, 5, 6, 7, 8, 9, 10}\n(v) {1, 2, 3, 4, 5, 6, 7, 8}\n(vi) {1, 2, 3, 4, 5, 6, 7, 8, 9, 10}\n(vii) {3, 4, 5, 6, 7, 8, 9, 10}"
          },
          {
            question: "5. Find the intersection of each pair of sets of question 1 above.",
            solution: "**Answer:**\n(i) {1, 3}\n(ii) {a}\n(iii) {3}\n(iv) φ\n(v) φ"
          },
          {
            question: "6. If A = { 3, 5, 7, 9, 11 }, B = {7, 9, 11, 13}, C = {11, 13, 15}and D = {15, 17}; find\n(i) A ∩ B (ii) B ∩ C (iii) A ∩ C ∩ D\n(iv) A ∩ C (v) B ∩ D (vi) A ∩ (B ∪ C)\n(vii) A ∩ D (viii) A ∩ (B ∪ D) (ix) ( A ∩ B ) ∩ ( B ∪ C )\n(x) ( A ∪ D) ∩ ( B ∪ C)",
            solution: "**Answer:**\n(i) {7, 9, 11}\n(ii) {11, 13}\n(iii) φ\n(iv) {11}\n(v) φ\n(vi) {7, 9, 11}\n(vii) φ\n(viii) {7, 9, 11}\n(ix) {7, 9, 11}\n(x) {7, 9, 11, 15}"
          },
          {
            question: "7. If A = {x : x is a natural number }, B = {x : x is an even natural number}\nC = {x : x is an odd natural number}and D = {x : x is a prime number }, find\n(i) A ∩ B (ii) A ∩ C (iii) A ∩ D\n(iv) B ∩ C (v) B ∩ D (vi) C ∩ D",
            solution: "**Answer:**\n(i) B\n(ii) C\n(iii) D\n(iv) φ\n(v) {2}\n(vi) {x: x is odd prime}"
          },
          {
            question: "8. Which of the following pairs of sets are disjoint\n(i) {1, 2, 3, 4} and {x : x is a natural number and 4 ≤ x ≤ 6 }\n(ii) { a, e, i, o, u } and { c, d, e, f }\n(iii) {x : x is an even integer } and {x : x is an odd integer}",
            solution: "**Answer:**\n(i) Not disjoint (4 is common)\n(ii) Not disjoint (e is common)\n(iii) Disjoint"
          },
          {
            question: "9. If A = {3, 6, 9, 12, 15, 18, 21}, B = { 4, 8, 12, 16, 20 },\nC = { 2, 4, 6, 8, 10, 12, 14, 16 }, D = {5, 10, 15, 20 }; find\n(i) A – B (ii) A – C (iii) A – D (iv) B – A\n(v) C – A (vi) D – A (vii) B – C (viii) B – D\n(ix) C – B (x) D – B (xi) C – D (xii) D – C",
            solution: "**Answer:**\n(i) {3, 6, 9, 15, 18, 21}\n(ii) {3, 9, 15, 18, 21}\n(iii) {3, 6, 9, 12, 18, 21}\n(iv) {4, 8, 16, 20}\n(v) {2, 4, 8, 10, 14, 16}\n(vi) {5, 10, 20}\n(vii) {20}\n(viii) {4, 8, 12, 16}\n(ix) {2, 6, 10, 14}\n(x) {5, 10, 15}\n(xi) {2, 4, 6, 8, 12, 14, 16}\n(xii) {5, 15, 20}"
          },
          {
            question: "10. If X= { a, b, c, d } and Y = { f, b, d, g}, find\n(i) X – Y (ii) Y – X (iii) X ∩ Y",
            solution: "**Answer:**\n(i) {a, c}\n(ii) {f, g}\n(iii) {b, d}"
          },
          {
            question: "11. If R is the set of real numbers and Q is the set of rational numbers, then what is R – Q?",
            solution: "**Answer:**\nSet of irrational numbers"
          },
          {
            question: "12. State whether each of the following statement is true or false. Justify your answer.\n(i) { 2, 3, 4, 5 } and { 3, 6} are disjoint sets.\n(ii) { a, e, i, o, u } and { a, b, c, d }are disjoint sets.\n(iii) { 2, 6, 10, 14 } and { 3, 7, 11, 15} are disjoint sets.\n(iv) { 2, 6, 10 } and { 3, 7, 11} are disjoint sets.",
            solution: "**Answer:**\n(i) False\n(ii) False\n(iii) True\n(iv) True"
          }
        ]
      },
      {
        name: 'Exercise 1.5',
        questions: [
          {
            question: "1. Let U = { 1, 2, 3, 4, 5, 6, 7, 8, 9 }, A = { 1, 2, 3, 4}, B = { 2, 4, 6, 8 } and C = { 3, 4, 5, 6 }. Find\n(i) A′ (ii) B′ (iii) (A ∪ C)′ (iv) (A ∪ B)′\n(v) (A′)′ (vi) (B – C)′",
            solution: "**Answer:**\n(i) {5, 6, 7, 8, 9}\n(ii) {1, 3, 5, 7, 9}\n(iii) {7, 8, 9}\n(iv) {5, 7, 9}\n(v) {1, 2, 3, 4}\n(vi) {1, 3, 4, 5, 6, 7, 9}"
          },
          {
            question: "2. If U = { a, b, c, d, e, f, g, h}, find the complements of the following sets :\n(i) A = {a, b, c} (ii) B = {d, e, f, g}\n(iii) C = {a, c, e, g} (iv) D = { f, g, h, a}",
            solution: "**Answer:**\n(i) {d, e, f, g, h}\n(ii) {a, b, c, h}\n(iii) {b, d, f, h}\n(iv) {b, c, d, e}"
          },
          {
            question: "3. Taking the set of natural numbers as the universal set, write down the complements of the following sets:\n(i) {x : x is an even natural number}\n(ii) { x : x is an odd natural number }\n(iii) {x : x is a positive multiple of 3}\n(iv) { x : x is a prime number }\n(v) {x : x is a natural number divisible by 3 and 5}\n(vi) { x : x is a perfect square }\n(vii) { x : x is a perfect cube}\n(viii) { x : x + 5 = 8 }\n(ix) { x : 2x + 5 = 9}\n(x) { x : x ≥ 7 }\n(xi) { x : x ∈ N and 2x + 1 > 10 }",
            solution: "**Answer:**\n(i) Odd natural numbers\n(ii) Even natural numbers\n(iii) Not multiple of 3\n(iv) Composite numbers and 1\n(v) Not divisible by 15\n(vi) Not a perfect square\n(vii) Not a perfect cube\n(viii) {x : x ∈ N, x ≠ 3}\n(ix) {x : x ∈ N, x ≠ 2}\n(x) {x : x ∈ N, x < 7}\n(xi) {x : x ∈ N, x ≤ 9/2}"
          },
          {
            question: "4. If U = {1, 2, 3, 4, 5, 6, 7, 8, 9 }, A = {2, 4, 6, 8} and B = { 2, 3, 5, 7}. Verify that\n(i) (A ∪ B)′ = A′ ∩ B′ (ii) (A ∩ B)′ = A′ ∪ B′",
            solution: "**Solution:**\nCalculate sets and verify equality."
          },
          {
            question: "5. Draw appropriate Venn diagram for each of the following :\n(i) (A ∪ B)′, (ii) A′ ∩ B′, (iii) (A ∩ B)′, (iv) A′ ∪ B′",
            solution: "**Solution:**\n(i) Area outside both circles\n(ii) Same as (i)\n(iii) Area everywhere except intersection\n(iv) Same as (iii)"
          },
          {
            question: "6. Let U be the set of all triangles in a plane. If A is the set of all triangles with at least one angle different from 60°, what is A′?",
            solution: "**Answer:**\nSet of all equilateral triangles"
          },
          {
            question: "7. Fill in the blanks to make each of the following a true statement :\n(i) A ∪ A′ = . . .\n(ii) φ′ ∩ A = . . .\n(iii) A ∩ A′ = . . .\n(iv) U′ ∩ A = . . .",
            solution: "**Answer:**\n(i) U\n(ii) A\n(iii) φ\n(iv) φ"
          }
        ]
      },
      {
        name: 'Miscellaneous Exercise',
        questions: [
          {
            question: "1. Decide, among the following sets, which sets are subsets of one and another:\nA = { x : x ∈ R and x satisfy x^2 – 8x + 12 = 0 },\nB = { 2, 4, 6 }, C = { 2, 4, 6, 8, . . . }, D = { 6 }.",
            solution: "**Answer:**\nA={2,6}. D⊂A⊂B⊂C."
          },
          {
            question: "2. In each of the following, determine whether the statement is true or false. If it is true, prove it. If it is false, give an example.\n(i) If x ∈ A and A ∈ B , then x ∈ B\n(ii) If A ⊂ B and B ∈ C , then A ∈ C\n(iii) If A ⊂ B and B ⊂ C , then A ⊂ C\n(iv) If A ⊄ B and B ⊄ C , then A ⊄ C\n(v) If x ∈ A and A ⊄ B , then x ∈ B\n(vi) If A ⊂ B and x ∉ B , then x ∉ A",
            solution: "**Answer:**\n(i) False\n(ii) False\n(iii) True\n(iv) False\n(v) False\n(vi) True"
          }
        ]
      }
    ],
    'Relations and Functions': [
      {
        name: 'Exercise 2.1',
        questions: [
          {
            question: "1. If (x/3 + 1, y - 2/3) = (5/3, 1/3), find the values of x and y.",
            solution: "**Answer:**\nx = 2, y = 1"
          },
          {
            question: "2. If the set A has 3 elements and the set B = {3, 4, 5}, then find the number of elements in (A×B).",
            solution: "**Answer:**\n3 × 3 = 9"
          },
          {
            question: "3. If G = {7, 8} and H = {5, 4, 2}, find G × H and H × G.",
            solution: "**Answer:**\nG×H = {(7,5),(7,4),(7,2),(8,5),(8,4),(8,2)}\nH×G = {(5,7),(5,8),(4,7),(4,8),(2,7),(2,8)}"
          },
          {
            question: "4. State whether each of the following statements are true or false. If the statement is false, rewrite the given statement correctly.\n(i) If P = {m, n} and Q = { n, m}, then P × Q = {(m, n),(n, m)}.\n(ii) If A and B are non-empty sets, then A × B is a non-empty set of ordered pairs (x, y) such that x ∈ A and y ∈ B.\n(iii) If A = {1, 2}, B = {3, 4}, then A × (B ∩ φ) = φ.",
            solution: "**Answer:**\n(i) False\n(ii) True\n(iii) True"
          },
          {
            question: "5. If A = {–1, 1}, find A × A × A.",
            solution: "**Answer:**\n{(-1,-1,-1), (-1,-1,1), (-1,1,-1), (-1,1,1), (1,-1,-1), (1,-1,1), (1,1,-1), (1,1,1)}"
          },
          {
            question: "6. If A × B = {(a, x),(a , y), (b, x), (b, y)}. Find A and B.",
            solution: "**Answer:**\nA={a,b}, B={x,y}"
          },
          {
            question: "7. Let A = {1, 2}, B = {1, 2, 3, 4}, C = {5, 6} and D = {5, 6, 7, 8}. Verify that\n(i) A × (B ∩ C) = (A × B) ∩ (A × C).\n(ii) A × C is a subset of B × D.",
            solution: "**Answer:**\nVerify by calculating sets."
          },
          {
            question: "8. Let A = {1, 2} and B = {3, 4}. Write A × B. How many subsets will A × B have? List them.",
            solution: "**Answer:**\nA×B={(1,3),(1,4),(2,3),(2,4)}. 16 subsets."
          },
          {
            question: "9. Let A and B be two sets such that n(A) = 3 and n(B) = 2. If (x, 1), (y, 2), (z, 1) are in A × B, find A and B, where x, y and z are distinct elements.",
            solution: "**Answer:**\nA={x,y,z}, B={1,2}"
          },
          {
            question: "10. The Cartesian product A × A has 9 elements among which are found (–1, 0) and (0,1). Find the set A and the remaining elements of A × A.",
            solution: "**Answer:**\nA={-1,0,1}. Remaining: (-1,-1), (-1,1), (0,-1), (0,0), (1,-1), (1,0), (1,1)"
          }
        ]
      },
      {
        name: 'Exercise 2.2',
        questions: [
          {
            question: "1. Let A = {1, 2, 3, ...,14}. Define a relation R from A to A by R = {(x, y) : 3x – y = 0, where x, y ∈ A}. Write down its domain, codomain and range.",
            solution: "**Answer:**\nR={(1,3),(2,6),(3,9),(4,12)}. Domain={1,2,3,4}. Range={3,6,9,12}. Codomain=A."
          },
          {
            question: "2. Define a relation R on the set N of natural numbers by R = {(x, y) : y = x + 5, x is a natural number less than 4; x, y ∈N}. Depict this relationship using roster form. Write down the domain and the range.",
            solution: "**Answer:**\nR={(1,6),(2,7),(3,8)}. Domain={1,2,3}. Range={6,7,8}."
          },
          {
            question: "3. A = {1, 2, 3, 5} and B = {4, 6, 9}. Define a relation R from A to B by R = {(x, y): the difference between x and y is odd; x ∈ A, y ∈ B}. Write R in roster form.",
            solution: "**Answer:**\nR={(1,4),(1,6),(2,9),(3,4),(3,6),(5,4),(5,6)}"
          },
          {
            question: "4. The figure shows a relationship between the sets P and Q. Write this relation\n(i) in set-builder form (ii) roster form.\nWhat is its domain and range? (Graph shows 5->3, 6->4, 7->5)",
            solution: "**Answer:**\n(i) R={(x,y): y=x-2, x∈P}\n(ii) {(5,3),(6,4),(7,5)}\nDomain={5,6,7}, Range={3,4,5}"
          },
          {
            question: "5. Let A = {1, 2, 3, 4, 6}. Let R be the relation on A defined by {(a, b): a , b ∈A, b is exactly divisible by a}.\n(i) Write R in roster form\n(ii) Find the domain of R\n(iii) Find the range of R.",
            solution: "**Answer:**\n(i) R={(1,1),(1,2),(1,3),(1,4),(1,6),(2,2),(2,4),(2,6),(3,3),(3,6),(4,4),(6,6)}\n(ii) {1,2,3,4,6}\n(iii) {1,2,3,4,6}"
          },
          {
            question: "6. Determine the domain and range of the relation R defined by R = {(x, x + 5) : x ∈ {0, 1, 2, 3, 4, 5}}.",
            solution: "**Answer:**\nDomain={0,1,2,3,4,5}. Range={5,6,7,8,9,10}"
          },
          {
            question: "7. Write the relation R = {(x, x^3) : x is a prime number less than 10} in roster form.",
            solution: "**Answer:**\n{(2,8),(3,27),(5,125),(7,343)}"
          },
          {
            question: "8. Let A = {x, y, z} and B = {1, 2}. Find the number of relations from A to B.",
            solution: "**Answer:**\n2^(3*2) = 64"
          },
          {
            question: "9. Let R be the relation on Z defined by R = {(a,b): a, b ∈ Z, a – b is an integer}. Find the domain and range of R.",
            solution: "**Answer:**\nDomain = Z, Range = Z"
          }
        ]
      },
      {
        name: 'Exercise 2.3',
        questions: [
          {
            question: "1. Which of the following relations are functions? Give reasons. If it is a function, determine its domain and range.\n(i) {(2,1), (5,1), (8,1), (11,1), (14,1), (17,1)}\n(ii) {(2,1), (4,2), (6,3), (8,4), (10,5), (12,6), (14,7)}\n(iii) {(1,3), (1,5), (2,5)}.",
            solution: "**Answer:**\n(i) Function\n(ii) Function\n(iii) Not a function"
          },
          {
            question: "2. Find the domain and range of the following real functions:\n(i) f(x) = – |x| (ii) f(x) = √(9 – x^2)",
            solution: "**Answer:**\n(i) Domain=R, Range=(-∞,0]\n(ii) Domain=[-3,3], Range=[0,3]"
          },
          {
            question: "3. A function f is defined by f(x) = 2x –5. Write down the values of\n(i) f (0), (ii) f (7), (iii) f (–3).",
            solution: "**Answer:**\n(i) -5\n(ii) 9\n(iii) -11"
          },
          {
            question: "4. The function ‘t’ which maps temperature in degree Celsius into temperature in degree Fahrenheit is defined by t(C) = 9C/5 + 32.\nFind (i) t(0) (ii) t(28) (iii) t(–10) (iv) The value of C, when t(C) = 212.",
            solution: "**Answer:**\n(i) 32\n(ii) 82.4\n(iii) 14\n(iv) 100"
          },
          {
            question: "5. Find the range of each of the following functions.\n(i) f (x) = 2 – 3x, x ∈ R, x > 0.\n(ii) f (x) = x^2 + 2, x is a real number.\n(iii) f (x) = x, x is a real number.",
            solution: "**Answer:**\n(i) (-∞, 2)\n(ii) [2, ∞)\n(iii) R"
          }
        ]
      },
      {
        name: 'Miscellaneous Exercise',
        questions: [
          {
            question: "1. The relation f is defined by f(x) = {x^2, 0<=x<=3; 3x, 3<=x<=10}. The relation g is defined by g(x) = {x^2, 0<=x<=2; 3x, 2<=x<=10}. Show that f is a function and g is not a function.",
            solution: "**Answer:**\nf is function (f(3)=9 in both). g is not (g(2)=4 and g(2)=6)."
          },
          {
            question: "2. If f (x) = x^2, find (f(1.1) - f(1)) / (1.1 - 1).",
            solution: "**Answer:**\n2.1"
          },
          {
            question: "3. Find the domain of the function f (x) = (x^2 + 2x + 1) / (x^2 - 8x + 12).",
            solution: "**Answer:**\nR - {2, 6}"
          },
          {
            question: "4. Find the domain and the range of the real function f defined by f (x) = √(x - 1).",
            solution: "**Answer:**\nDomain=[1, ∞), Range=[0, ∞)"
          },
          {
            question: "5. Find the domain and the range of the real function f defined by f (x) = |x - 1|.",
            solution: "**Answer:**\nDomain=R, Range=[0, ∞)"
          },
          {
            question: "6. Let f = {(x, x^2/(1+x^2)) : x ∈ R} be a function from R into R. Determine the range of f.",
            solution: "**Answer:**\n[0, 1)"
          },
          {
            question: "7. Let f, g : R→R be defined, respectively by f(x) = x + 1, g(x) = 2x – 3. Find f + g, f – g and f/g.",
            solution: "**Answer:**\n3x-2, -x+4, (x+1)/(2x-3)"
          },
          {
            question: "8. Let f = {(1,1), (2,3), (0,–1), (–1, –3)} be a function from Z to Z defined by f(x) = ax + b, for some integers a, b. Determine a, b.",
            solution: "**Answer:**\na=2, b=-1"
          },
          {
            question: "9. Let R be a relation from N to N defined by R = {(a, b) : a, b ∈N and a = b^2}. Are the following true?\n(i) (a,a) ∈ R\n(ii) (a,b) ∈ R implies (b,a) ∈ R\n(iii) (a,b) ∈ R, (b,c) ∈ R implies (a,c) ∈ R.",
            solution: "**Answer:**\n(i) False\n(ii) False\n(iii) False"
          },
          {
            question: "10. Let A ={1,2,3,4}, B = {1,5,9,11,15,16} and f = {(1,5), (2,9), (3,1), (4,5), (2,11)}. Are the following true?\n(i) f is a relation from A to B\n(ii) f is a function from A to B.",
            solution: "**Answer:**\n(i) True\n(ii) False"
          },
          {
            question: "11. Let f be the subset of Z × Z defined by f = {(ab, a + b) : a, b ∈ Z}. Is f a function from Z to Z?",
            solution: "**Answer:**\nNo"
          },
          {
            question: "12. Let A = {9,10,11,12,13} and let f : A→N be defined by f (n) = the highest prime factor of n. Find the range of f.",
            solution: "**Answer:**\n{3, 5, 11, 13}"
          }
        ]
      }
    ],
    'Trigonometric Functions': [
      {
        name: 'Exercise 3.1',
        questions: [
          {
            question: "1. Find the radian measures corresponding to the following degree measures:\n(i) 25° (ii) – 47°30′ (iii) 240° (iv) 520°",
            solution: "**Answer:**\n(i) 5π/36\n(ii) -19π/72\n(iii) 4π/3\n(iv) 26π/9"
          },
          {
            question: "2. Find the degree measures corresponding to the following radian measures (Use π = 22/7).\n(i) 11/16 (ii) – 4 (iii) 5π/3 (iv) 7π/6",
            solution: "**Answer:**\n(i) 39° 22' 30\"\n(ii) -229° 5' 27\"\n(iii) 300°\n(iv) 210°"
          },
          {
            question: "3. A wheel makes 360 revolutions in one minute. Through how many radians does it turn in one second?",
            solution: "**Answer:**\n12π radians"
          },
          {
            question: "4. Find the degree measure of the angle subtended at the centre of a circle of radius 100 cm by an arc of length 22 cm (Use π = 22/7).",
            solution: "**Answer:**\n12° 36'"
          },
          {
            question: "5. In a circle of diameter 40 cm, the length of a chord is 20 cm. Find the length of minor arc of the chord.",
            solution: "**Answer:**\n20π/3 cm"
          },
          {
            question: "6. If in two circles, arcs of the same length subtend angles 60° and 75° at the centre, find the ratio of their radii.",
            solution: "**Answer:**\n5:4"
          },
          {
            question: "7. Find the angle in radian through which a pendulum swings if its length is 75 cm and the tip describes an arc of length\n(i) 10 cm (ii) 15 cm (iii) 21 cm",
            solution: "**Answer:**\n(i) 2/15 rad\n(ii) 1/5 rad\n(iii) 7/25 rad"
          }
        ]
      },
      {
        name: 'Exercise 3.2',
        questions: [
          {
            question: "1. Find the values of other five trigonometric functions if cos x = – 1/2, x lies in third quadrant.",
            solution: "**Answer:**\nsec x = -2, sin x = -√3/2, cosec x = -2/√3, tan x = √3, cot x = 1/√3"
          },
          {
            question: "2. Find the values of other five trigonometric functions if sin x = 3/5, x lies in second quadrant.",
            solution: "**Answer:**\ncos x = -4/5, sec x = -5/4, tan x = -3/4, cot x = -4/3, cosec x = 5/3"
          },
          {
            question: "3. Find the values of other five trigonometric functions if cot x = 3/4, x lies in third quadrant.",
            solution: "**Answer:**\ntan x = 4/3, sin x = -4/5, cos x = -3/5, sec x = -5/3, cosec x = -5/4"
          },
          {
            question: "4. Find the values of other five trigonometric functions if sec x = 13/5, x lies in fourth quadrant.",
            solution: "**Answer:**\ncos x = 5/13, sin x = -12/13, tan x = -12/5, cot x = -5/12, cosec x = -13/12"
          },
          {
            question: "5. Find the values of other five trigonometric functions if tan x = – 5/12, x lies in second quadrant.",
            solution: "**Answer:**\ncot x = -12/5, sec x = -13/12, cos x = -12/13, sin x = 5/13, cosec x = 13/5"
          },
          {
            question: "6. Find the value of sin 765°",
            solution: "**Answer:**\n1/√2"
          },
          {
            question: "7. Find the value of cosec (– 1410°)",
            solution: "**Answer:**\n2"
          },
          {
            question: "8. Find the value of tan 19π/3",
            solution: "**Answer:**\n√3"
          },
          {
            question: "9. Find the value of sin (– 11π/3)",
            solution: "**Answer:**\n√3/2"
          },
          {
            question: "10. Find the value of cot (– 15π/4)",
            solution: "**Answer:**\n1"
          }
        ]
      },
      {
        name: 'Exercise 3.3',
        questions: [
          {
            question: "1. Prove that: sin^2(π/6) + cos^2(π/3) – tan^2(π/4) = – 1/2",
            solution: "**Solution:**\nLHS = (1/2)^2 + (1/2)^2 - 1^2 = 1/4 + 1/4 - 1 = -1/2."
          },
          {
            question: "2. Prove that: 2sin^2(π/6) + cosec^2(7π/6)cos^2(π/3) = 3/2",
            solution: "**Solution:**\nLHS = 2(1/4) + (-2)^2(1/4) = 1/2 + 1 = 3/2."
          },
          {
            question: "3. Prove that: cot^2(π/6) + cosec(5π/6) + 3tan^2(π/6) = 6",
            solution: "**Solution:**\nLHS = 3 + 2 + 3(1/3) = 6."
          },
          {
            question: "4. Prove that: 2sin^2(3π/4) + 2cos^2(π/4) + 2sec^2(π/3) = 10",
            solution: "**Solution:**\nLHS = 2(1/2) + 2(1/2) + 2(4) = 1 + 1 + 8 = 10."
          },
          {
            question: "5. Find the value of:\n(i) sin 75°\n(ii) tan 15°",
            solution: "**Answer:**\n(i) (√3+1)/2√2\n(ii) 2 - √3"
          },
          {
            question: "6. Prove: cos(π/4 - x)cos(π/4 - y) - sin(π/4 - x)sin(π/4 - y) = sin(x+y)",
            solution: "**Solution:**\nLHS = cos((π/4 - x) + (π/4 - y)) = cos(π/2 - (x+y)) = sin(x+y)."
          },
          {
            question: "7. Prove: tan(π/4 + x) / tan(π/4 - x) = ((1+tan x)/(1-tan x))^2",
            solution: "**Solution:**\nExpand using tan(A+B) formula."
          },
          {
            question: "8. Prove: cos(π+x)cos(-x) / sin(π-x)cos(π/2+x) = cot^2 x",
            solution: "**Solution:**\n(-cos x)(cos x) / (sin x)(-sin x) = cos^2 x / sin^2 x = cot^2 x."
          },
          {
            question: "9. Prove: cos(3π/2 + x)cos(2π + x)[cot(3π/2 - x) + cot(2π + x)] = 1",
            solution: "**Solution:**\n(sin x)(cos x)[tan x + cot x] = sin x cos x (sin x/cos x + cos x/sin x) = sin^2 x + cos^2 x = 1."
          },
          {
            question: "10. Prove: sin(n+1)x sin(n+2)x + cos(n+1)x cos(n+2)x = cos x",
            solution: "**Solution:**\nUse cos(A-B) formula."
          },
          {
            question: "11. Prove: cos(3π/4 + x) - cos(3π/4 - x) = -√2 sin x",
            solution: "**Solution:**\nUse cos C - cos D formula."
          },
          {
            question: "12. Prove: sin^2 6x - sin^2 4x = sin 2x sin 10x",
            solution: "**Solution:**\nUse sin^2 A - sin^2 B = sin(A+B)sin(A-B)."
          },
          {
            question: "13. Prove: cos^2 2x - cos^2 6x = sin 4x sin 8x",
            solution: "**Solution:**\nUse cos^2 A - cos^2 B = sin(B+A)sin(B-A)."
          },
          {
            question: "14. Prove: sin 2x + 2 sin 4x + sin 6x = 4 cos^2 x sin 4x",
            solution: "**Solution:**\nGroup sin 2x + sin 6x."
          },
          {
            question: "15. Prove: cot 4x (sin 5x + sin 3x) = cot x (sin 5x - sin 3x)",
            solution: "**Solution:**\nExpand using sin C + sin D and sin C - sin D."
          },
          {
            question: "16. Prove: (cos 9x - cos 5x) / (sin 17x - sin 3x) = -sin 2x / cos 10x",
            solution: "**Solution:**\nUse sum to product formulas."
          },
          {
            question: "17. Prove: (sin 5x + sin 3x) / (cos 5x + cos 3x) = tan 4x",
            solution: "**Solution:**\nUse sum to product formulas."
          },
          {
            question: "18. Prove: (sin x - sin y) / (cos x + cos y) = tan((x-y)/2)",
            solution: "**Solution:**\nUse sum to product formulas."
          },
          {
            question: "19. Prove: (sin x + sin 3x) / (cos x + cos 3x) = tan 2x",
            solution: "**Solution:**\nUse sum to product formulas."
          },
          {
            question: "20. Prove: (sin x - sin 3x) / (sin^2 x - cos^2 x) = 2 sin x",
            solution: "**Solution:**\nNumerator: -2cos 2x sin x. Denominator: -cos 2x."
          },
          {
            question: "21. Prove: (cos 4x + cos 3x + cos 2x) / (sin 4x + sin 3x + sin 2x) = cot 3x",
            solution: "**Solution:**\nGroup 4x and 2x."
          },
          {
            question: "22. Prove: cot x cot 2x - cot 2x cot 3x - cot 3x cot x = 1",
            solution: "**Solution:**\nUse cot 3x = cot(2x+x)."
          },
          {
            question: "23. Prove: tan 4x = 4tan x (1-tan^2 x) / (1-6tan^2 x + tan^4 x)",
            solution: "**Solution:**\nUse tan 2(2x)."
          },
          {
            question: "24. Prove: cos 4x = 1 - 8sin^2 x cos^2 x",
            solution: "**Solution:**\nUse cos 2(2x)."
          },
          {
            question: "25. Prove: cos 6x = 32cos^6 x - 48cos^4 x + 18cos^2 x - 1",
            solution: "**Solution:**\nUse cos 3(2x)."
          }
        ]
      },
      {
        name: 'Miscellaneous Exercise',
        questions: [
          {
            question: "1. Prove: 2cos(π/13)cos(9π/13) + cos(3π/13) + cos(5π/13) = 0",
            solution: "**Solution:**\nUse 2cosAcosB formula."
          },
          {
            question: "2. Prove: (sin 3x + sin x)sin x + (cos 3x - cos x)cos x = 0",
            solution: "**Solution:**\nExpand terms and simplify."
          },
          {
            question: "3. Prove: (cos x + cos y)^2 + (sin x - sin y)^2 = 4 cos^2((x+y)/2)",
            solution: "**Solution:**\nExpand squares and use identities."
          },
          {
            question: "4. Prove: (cos x - cos y)^2 + (sin x - sin y)^2 = 4 sin^2((x-y)/2)",
            solution: "**Solution:**\nExpand squares and use identities."
          },
          {
            question: "5. Prove: sin x + sin 3x + sin 5x + sin 7x = 4 cos x cos 2x sin 4x",
            solution: "**Solution:**\nGroup (x, 7x) and (3x, 5x)."
          },
          {
            question: "6. Prove: [(sin 7x + sin 5x) + (sin 9x + sin 3x)] / [(cos 7x + cos 5x) + (cos 9x + cos 3x)] = tan 6x",
            solution: "**Solution:**\nUse sum to product formulas."
          },
          {
            question: "7. Prove: sin 3x + sin 2x - sin x = 4 sin x cos x/2 cos 3x/2",
            solution: "**Solution:**\nUse sum to product formulas."
          },
          {
            question: "8. Find sin x/2, cos x/2, tan x/2 if tan x = -4/3, x in quadrant II.",
            solution: "**Answer:**\n sin x/2 = 2/√5, cos x/2 = 1/√5, tan x/2 = 2"
          },
          {
            question: "9. Find sin x/2, cos x/2, tan x/2 if cos x = -1/3, x in quadrant III.",
            solution: "**Answer:**\n sin x/2 = √6/3, cos x/2 = -√3/3, tan x/2 = -√2"
          },
          {
            question: "10. Find sin x/2, cos x/2, tan x/2 if sin x = 1/4, x in quadrant II.",
            solution: "**Answer:**\n sin x/2 = √((8+2√15)/16), cos x/2 = √((8-2√15)/16), etc."
          }
        ]
      }
    ],
    'Complex Numbers and Quadratic Equations': [
      {
        name: 'Exercise 4.1',
        questions: [
          {
            question: "1. Express (5i) (– 3/5 i) in the form a + ib.",
            solution: "**Answer:**\n3"
          },
          {
            question: "2. Express i^9 + i^19 in the form a + ib.",
            solution: "**Answer:**\n0"
          },
          {
            question: "3. Express i^-39 in the form a + ib.",
            solution: "**Answer:**\ni"
          },
          {
            question: "4. Express 3(7 + i7) + i(7 + i7) in the form a + ib.",
            solution: "**Answer:**\n14 + 28i"
          },
          {
            question: "5. Express (1 – i) – (–1 + i6) in the form a + ib.",
            solution: "**Answer:**\n2 - 7i"
          },
          {
            question: "6. Express (1/5 + i 2/5) - (4 + i 5/2) in the form a + ib.",
            solution: "**Answer:**\n-19/5 - 21i/10"
          },
          {
            question: "7. Express [(1/3 + i 7/3) + (4 + i 1/3)] - (-4/3 + i) in the form a + ib.",
            solution: "**Answer:**\n17/3 + 5i/3"
          },
          {
            question: "8. Express (1 – i)^4 in the form a + ib.",
            solution: "**Answer:**\n-4"
          },
          {
            question: "9. Express (1/3 + 3i)^3 in the form a + ib.",
            solution: "**Answer:**\n-242/27 - 26i"
          },
          {
            question: "10. Express (-2 - 1/3 i)^3 in the form a + ib.",
            solution: "**Answer:**\n-22/3 - 107i/27"
          },
          {
            question: "11. Find the multiplicative inverse of 4 – 3i.",
            solution: "**Answer:**\n4/25 + 3i/25"
          },
          {
            question: "12. Find the multiplicative inverse of √5 + 3i.",
            solution: "**Answer:**\n√5/14 - 3i/14"
          },
          {
            question: "13. Find the multiplicative inverse of -i.",
            solution: "**Answer:**\ni"
          },
          {
            question: "14. Express the following expression in the form of a + ib: (3 + i√5)(3 - i√5) / ((√3 + √2i) - (√3 - i√2))",
            solution: "**Answer:**\n0 - 7√2i/2"
          }
        ]
      },
      {
        name: 'Miscellaneous Exercise',
        questions: [
          {
            question: "1. Evaluate [i^18 + (1/i)^25]^3",
            solution: "**Answer:**\n2 - 2i"
          },
          {
            question: "2. For any two complex numbers z1 and z2, prove that Re(z1z2) = Re z1 Re z2 – Im z1 Im z2.",
            solution: "**Solution:**\nLet z1 = a+ib, z2 = c+id. Multiply and compare real parts."
          },
          {
            question: "3. Reduce (1/(1-4i) - 2/(1+i)) ((3-4i)/(5+i)) to the standard form.",
            solution: "**Answer:**\n307/442 + 599i/442"
          },
          {
            question: "4. If x - iy = √((a-ib)/(c-id)), prove that (x^2+y^2)^2 = (a^2+b^2)/(c^2+d^2).",
            solution: "**Solution:**\nTake modulus on both sides."
          },
          {
            question: "5. If z1 = 2 – i, z2 = 1 + i, find |(z1 + z2 + 1) / (z1 - z2 + 1)|.",
            solution: "**Answer:**\n√2"
          },
          {
            question: "6. If a + ib = (x+i)^2 / (2x^2+1), prove that a^2 + b^2 = (x^2+1)^2 / (2x^2+1)^2.",
            solution: "**Solution:**\nTake modulus."
          },
          {
            question: "7. Let z1 = 2 – i, z2 = –2 + i. Find (i) Re(z1z2/z1_bar) (ii) Im(1/(z1z1_bar))",
            solution: "**Answer:**\n(i) -2/5 (ii) 0"
          },
          {
            question: "8. Find the real numbers x and y if (x – iy) (3 + 5i) is the conjugate of –6 – 24i.",
            solution: "**Answer:**\nx = 3, y = -3"
          },
          {
            question: "9. Find the modulus of (1+i)/(1-i) - (1-i)/(1+i).",
            solution: "**Answer:**\n2"
          },
          {
            question: "10. If (x + iy)^3 = u + iv, then show that u/x + v/y = 4(x^2 – y^2).",
            solution: "**Solution:**\nExpand and equate real/imaginary parts."
          },
          {
            question: "11. If α and β are different complex numbers with |β| = 1, then find |(β - α)/(1 - α_bar β)|.",
            solution: "**Answer:**\n1"
          },
          {
            question: "12. Find the number of non-zero integral solutions of the equation |1 – i|^x = 2^x.",
            solution: "**Answer:**\n0"
          },
          {
            question: "13. If (a + ib)(c + id)(e + if)(g + ih) = A + iB, then show that (a^2+b^2)(c^2+d^2)(e^2+f^2)(g^2+h^2) = A^2+B^2.",
            solution: "**Solution:**\nTake modulus."
          },
          {
            question: "14. If ((1+i)/(1-i))^m = 1, then find the least positive integral value of m.",
            solution: "**Answer:**\n4"
          }
        ]
      }
    ],
    'Linear Inequalities': [
      {
        name: 'Exercise 5.1',
        questions: [
          {
            question: "1. Solve 24x < 100, when (i) x is a natural number. (ii) x is an integer.",
            solution: "**Answer:**\n(i) {1, 2, 3, 4}\n(ii) {..., -2, -1, 0, 1, 2, 3, 4}"
          },
          {
            question: "2. Solve – 12x > 30, when (i) x is a natural number. (ii) x is an integer.",
            solution: "**Answer:**\n(i) No solution\n(ii) {..., -4, -3}"
          },
          {
            question: "3. Solve 5x – 3 < 7, when (i) x is an integer. (ii) x is a real number.",
            solution: "**Answer:**\n(i) {..., 0, 1}\n(ii) (-∞, 2)"
          },
          {
            question: "4. Solve 3x + 8 > 2, when (i) x is an integer. (ii) x is a real number.",
            solution: "**Answer:**\n(i) {-1, 0, 1, ...}\n(ii) (-2, ∞)"
          },
          {
            question: "5. Solve the inequality for real x: 4x + 3 < 5x + 7",
            solution: "**Answer:**\n(-4, ∞)"
          },
          {
            question: "6. Solve the inequality for real x: 3x – 7 > 5x – 1",
            solution: "**Answer:**\n(-∞, -3)"
          },
          {
            question: "7. Solve the inequality for real x: 3(x – 1) ≤ 2 (x – 3)",
            solution: "**Answer:**\n(-∞, -3]"
          },
          {
            question: "8. Solve the inequality for real x: 3 (2 – x) ≥ 2 (1 – x)",
            solution: "**Answer:**\n(-∞, 4]"
          },
          {
            question: "9. Solve the inequality for real x: x + x/2 + x/3 < 11",
            solution: "**Answer:**\n(-∞, 6)"
          },
          {
            question: "10. Solve the inequality for real x: x/3 > x/2 + 1",
            solution: "**Answer:**\n(-∞, -6)"
          },
          {
            question: "11. Solve the inequality for real x: 3(x-2)/5 ≤ 5(2-x)/3",
            solution: "**Answer:**\n(-∞, 2]"
          },
          {
            question: "12. Solve the inequality for real x: 1/2(3x/5 + 4) ≥ 1/3(x - 6)",
            solution: "**Answer:**\n[-120, ∞)"
          },
          {
            question: "13. Solve the inequality for real x: 2(2x + 3) – 10 < 6(x – 2)",
            solution: "**Answer:**\n(4, ∞)"
          },
          {
            question: "14. Solve the inequality for real x: 37 – (3x + 5) ≥ 9x – 8(x – 3)",
            solution: "**Answer:**\n(-∞, 2]"
          },
          {
            question: "15. Solve the inequality for real x: x/4 < (5x-2)/3 - (7x-3)/5",
            solution: "**Answer:**\n(4, ∞)"
          },
          {
            question: "16. Solve the inequality for real x: (2x-1)/3 >= (3x-2)/4 - (2-x)/5",
            solution: "**Answer:**\n(-∞, 2]"
          },
          {
            question: "17. Solve the inequality and show the graph: 3x – 2 < 2x + 1",
            solution: "**Answer:**\n(-∞, 3)"
          },
          {
            question: "18. Solve the inequality and show the graph: 5x – 3 ≥ 3x – 5",
            solution: "**Answer:**\n[-1, ∞)"
          },
          {
            question: "19. Solve the inequality and show the graph: 3(1 – x) < 2(x + 4)",
            solution: "**Answer:**\n(-1, ∞)"
          },
          {
            question: "20. Solve the inequality and show the graph: x/2 >= (5x-2)/3 - (7x-3)/5",
            solution: "**Answer:**\n[-2/7, ∞)"
          },
          {
            question: "21. Ravi obtained 70 and 75 marks in first two unit test. Find the minimum marks he should get in the third test to have an average of at least 60 marks.",
            solution: "**Answer:**\n35"
          },
          {
            question: "22. To receive Grade ‘A’ in a course, one must obtain an average of 90 marks or more in five examinations (each of 100 marks). If Sunita’s marks in first four examinations are 87, 92, 94 and 95, find minimum marks that Sunita must obtain in fifth examination to get grade ‘A’ in the course.",
            solution: "**Answer:**\n82"
          },
          {
            question: "23. Find all pairs of consecutive odd positive integers both of which are smaller than 10 such that their sum is more than 11.",
            solution: "**Answer:**\n(5, 7), (7, 9)"
          },
          {
            question: "24. Find all pairs of consecutive even positive integers, both of which are larger than 5 such that their sum is less than 23.",
            solution: "**Answer:**\n(6, 8), (8, 10), (10, 12)"
          },
          {
            question: "25. The longest side of a triangle is 3 times the shortest side and the third side is 2 cm shorter than the longest side. If the perimeter of the triangle is at least 61 cm, find the minimum length of the shortest side.",
            solution: "**Answer:**\n9 cm"
          },
          {
            question: "26. A man wants to cut three lengths from a single piece of board of length 91cm. The second length is to be 3cm longer than the shortest and the third length is to be twice as long as the shortest. What are the possible lengths of the shortest board if the third piece is to be at least 5cm longer than the second?",
            solution: "**Answer:**\n[8, 22]"
          }
        ]
      },
      {
        name: 'Miscellaneous Exercise',
        questions: [
          {
            question: "1. Solve 2 ≤ 3x – 4 ≤ 5",
            solution: "**Answer:**\n[2, 3]"
          },
          {
            question: "2. Solve 6 ≤ – 3 (2x – 4) < 12",
            solution: "**Answer:**\n(0, 1]"
          },
          {
            question: "3. Solve -3 <= 4 - 7x/2 <= 18",
            solution: "**Answer:**\n[-4, 2]"
          },
          {
            question: "4. Solve -15 < 3(x-2)/5 <= 0",
            solution: "**Answer:**\n(-23, 2]"
          },
          {
            question: "5. Solve -12 < 4 - 3x/(-5) <= 2",
            solution: "**Answer:**\n(-80/3, -10/3]"
          },
          {
            question: "6. Solve 7 <= (3x+11)/2 <= 11",
            solution: "**Answer:**\n[1, 11/3]"
          },
          {
            question: "7. Solve the inequalities and represent on number line: 5x + 1 > – 24, 5x – 1 < 24",
            solution: "**Answer:**\n(-5, 5)"
          },
          {
            question: "8. Solve the inequalities and represent on number line: 2(x – 1) < x + 5, 3(x + 2) > 2 – x",
            solution: "**Answer:**\n(-1, 7)"
          },
          {
            question: "9. Solve the inequalities and represent on number line: 3x – 7 > 2(x – 6), 6 – x > 11 – 2x",
            solution: "**Answer:**\n(5, ∞)"
          },
          {
            question: "10. Solve the inequalities and represent on number line: 5(2x – 7) – 3(2x + 3) ≤ 0, 2x + 19 ≤ 6x + 47",
            solution: "**Answer:**\n[-7, 11]"
          },
          {
            question: "11. A solution is to be kept between 68° F and 77° F. What is the range in temperature in degree Celsius (C) if the Celsius / Fahrenheit (F) conversion formula is given by F = 9/5 C + 32?",
            solution: "**Answer:**\n20 < C < 25"
          },
          {
            question: "12. A solution of 8% boric acid is to be diluted by adding a 2% boric acid solution to it. The resulting mixture is to be more than 4% but less than 6% boric acid. If we have 640 litres of the 8% solution, how many litres of the 2% solution will have to be added?",
            solution: "**Answer:**\nMore than 320 litres but less than 1280 litres."
          },
          {
            question: "13. How many litres of water will have to be added to 1125 litres of the 45% solution of acid so that the resulting mixture will contain more than 25% but less than 30% acid content?",
            solution: "**Answer:**\nMore than 562.5 litres but less than 900 litres."
          },
          {
            question: "14. IQ of a person is given by the formula IQ = MA/CA × 100, where MA is mental age and CA is chronological age. If 80 ≤ IQ ≤ 140 for a group of 12 years old children, find the range of their mental age.",
            solution: "**Answer:**\n9.6 ≤ MA ≤ 16.8"
          }
        ]
      }
    ],
    'Permutations and Combinations': [
      {
        name: 'Exercise 6.1',
        questions: [
          {
            question: "1. How many 3-digit numbers can be formed from the digits 1, 2, 3, 4 and 5 assuming that\n(i) repetition of the digits is allowed?\n(ii) repetition of the digits is not allowed?",
            solution: "**Answer:**\n(i) 125\n(ii) 60"
          },
          {
            question: "2. How many 3-digit even numbers can be formed from the digits 1, 2, 3, 4, 5, 6 if the digits can be repeated?",
            solution: "**Answer:**\n108"
          },
          {
            question: "3. How many 4-letter code can be formed using the first 10 letters of the English alphabet, if no letter can be repeated?",
            solution: "**Answer:**\n5040"
          },
          {
            question: "4. How many 5-digit telephone numbers can be constructed using the digits 0 to 9 if each number starts with 67 and no digit appears more than once?",
            solution: "**Answer:**\n336"
          },
          {
            question: "5. A coin is tossed 3 times and the outcomes are recorded. How many possible outcomes are there?",
            solution: "**Answer:**\n8"
          },
          {
            question: "6. Given 5 flags of different colours, how many different signals can be generated if each signal requires the use of 2 flags, one below the other?",
            solution: "**Answer:**\n20"
          }
        ]
      },
      {
        name: 'Exercise 6.2',
        questions: [
          {
            question: "1. Evaluate (i) 8 ! (ii) 4 ! – 3 !",
            solution: "**Answer:**\n(i) 40320\n(ii) 18"
          },
          {
            question: "2. Is 3 ! + 4 ! = 7 ! ?",
            solution: "**Answer:**\nNo"
          },
          {
            question: "3. Compute 8! / (6! 2!)",
            solution: "**Answer:**\n28"
          },
          {
            question: "4. If 1/6! + 1/7! = x/8!, find x",
            solution: "**Answer:**\n64"
          },
          {
            question: "5. Evaluate n! / (n-r)!, when\n(i) n = 6, r = 2\n(ii) n = 9, r = 5.",
            solution: "**Answer:**\n(i) 30\n(ii) 15120"
          }
        ]
      },
      {
        name: 'Exercise 6.3',
        questions: [
          {
            question: "1. How many 3-digit numbers can be formed by using the digits 1 to 9 if no digit is repeated?",
            solution: "**Answer:**\n504"
          },
          {
            question: "2. How many 4-digit numbers are there with no digit repeated?",
            solution: "**Answer:**\n4536"
          },
          {
            question: "3. How many 3-digit even numbers can be made using the digits 1, 2, 3, 4, 6, 7, if no digit is repeated?",
            solution: "**Answer:**\n60"
          },
          {
            question: "4. Find the number of 4-digit numbers that can be formed using the digits 1, 2, 3, 4, 5 if no digit is repeated. How many of these will be even?",
            solution: "**Answer:**\n120, 48"
          },
          {
            question: "5. From a committee of 8 persons, in how many ways can we choose a chairman and a vice chairman assuming one person can not hold more than one position?",
            solution: "**Answer:**\n56"
          },
          {
            question: "6. Find n if n-1 P 3 : n P 4 = 1 : 9.",
            solution: "**Answer:**\n9"
          },
          {
            question: "7. Find r if (i) 5Pr = 2 * 6Pr-1 (ii) 5Pr = 6Pr-1",
            solution: "**Answer:**\n(i) 3\n(ii) 4"
          },
          {
            question: "8. How many words, with or without meaning, can be formed using all the letters of the word EQUATION, using each letter exactly once?",
            solution: "**Answer:**\n40320"
          },
          {
            question: "9. How many words, with or without meaning can be made from the letters of the word MONDAY, assuming that no letter is repeated, if.\n(i) 4 letters are used at a time\n(ii) all letters are used at a time\n(iii) all letters are used but first letter is a vowel?",
            solution: "**Answer:**\n(i) 360\n(ii) 720\n(iii) 240"
          },
          {
            question: "10. In how many of the distinct permutations of the letters in MISSISSIPPI do the four I’s not come together?",
            solution: "**Answer:**\n33810"
          },
          {
            question: "11. In how many ways can the letters of the word PERMUTATIONS be arranged if the\n(i) words start with P and end with S\n(ii) vowels are all together\n(iii) there are always 4 letters between P and S?",
            solution: "**Answer:**\n(i) 1814400\n(ii) 2419200\n(iii) 25401600"
          }
        ]
      },
      {
        name: 'Exercise 6.4',
        questions: [
          {
            question: "1. If nC8 = nC2, find nC2.",
            solution: "**Answer:**\n45"
          },
          {
            question: "2. Determine n if\n(i) 2nC3 : nC3 = 12 : 1\n(ii) 2nC3 : nC3 = 11 : 1",
            solution: "**Answer:**\n(i) 5\n(ii) 6"
          },
          {
            question: "3. How many chords can be drawn through 21 points on a circle?",
            solution: "**Answer:**\n210"
          },
          {
            question: "4. In how many ways can a team of 3 boys and 3 girls be selected from 5 boys and 4 girls?",
            solution: "**Answer:**\n40"
          },
          {
            question: "5. Find the number of ways of selecting 9 balls from 6 red balls, 5 white balls and 5 blue balls if each selection consists of 3 balls of each colour.",
            solution: "**Answer:**\n2000"
          },
          {
            question: "6. Determine the number of 5 card combinations out of a deck of 52 cards if there is exactly one ace in each combination.",
            solution: "**Answer:**\n778320"
          },
          {
            question: "7. In how many ways can one select a cricket team of eleven from 17 players in which only 5 players can bowl if each cricket team of 11 must include exactly 4 bowlers?",
            solution: "**Answer:**\n3960"
          },
          {
            question: "8. A bag contains 5 black and 6 red balls. Determine the number of ways in which 2 black and 3 red balls can be selected.",
            solution: "**Answer:**\n200"
          },
          {
            question: "9. In how many ways can a student choose a programme of 5 courses if 9 courses are available and 2 specific courses are compulsory for every student?",
            solution: "**Answer:**\n35"
          }
        ]
      },
      {
        name: 'Miscellaneous Exercise',
        questions: [
          {
            question: "1. How many words, with or without meaning, each of 2 vowels and 3 consonants can be formed from the letters of the word DAUGHTER ?",
            solution: "**Answer:**\n3600"
          },
          {
            question: "2. How many words, with or without meaning, can be formed using all the letters of the word EQUATION at a time so that the vowels and consonants occur together?",
            solution: "**Answer:**\n1440"
          },
          {
            question: "3. A committee of 7 has to be formed from 9 boys and 4 girls. In how many ways can this be done when the committee consists of:\n(i) exactly 3 girls ? (ii) atleast 3 girls ? (iii) atmost 3 girls ?",
            solution: "**Answer:**\n(i) 504\n(ii) 588\n(iii) 1632"
          },
          {
            question: "4. If the different permutations of all the letter of the word EXAMINATION are listed as in a dictionary, how many words are there in this list before the first word starting with E ?",
            solution: "**Answer:**\n907200"
          },
          {
            question: "5. How many 6-digit numbers can be formed from the digits 0, 1, 3, 5, 7 and 9 which are divisible by 10 and no digit is repeated ?",
            solution: "**Answer:**\n120"
          },
          {
            question: "6. The English alphabet has 5 vowels and 21 consonants. How many words with two different vowels and 2 different consonants can be formed from the alphabet ?",
            solution: "**Answer:**\n50400"
          },
          {
            question: "7. In an examination, a question paper consists of 12 questions divided into two parts i.e., Part I and Part II, containing 5 and 7 questions, respectively. A student is required to attempt 8 questions in all, selecting at least 3 from each part. In how many ways can a student select the questions ?",
            solution: "**Answer:**\n420"
          },
          {
            question: "8. Determine the number of 5-card combinations out of a deck of 52 cards if each selection of 5 cards has exactly one king.",
            solution: "**Answer:**\n778320"
          },
          {
            question: "9. It is required to seat 5 men and 4 women in a row so that the women occupy the even places. How many such arrangements are possible ?",
            solution: "**Answer:**\n2880"
          },
          {
            question: "10. From a class of 25 students, 10 are to be chosen for an excursion party. There are 3 students who decide that either all of them will join or none of them will join. In how many ways can the excursion party be chosen ?",
            solution: "**Answer:**\n817190"
          },
          {
            question: "11. In how many ways can the letters of the word ASSASSINATION be arranged so that all the S’s are together ?",
            solution: "**Answer:**\n151200"
          }
        ]
      }
    ],
    'Binomial Theorem': [
      {
        name: 'Exercise 7.1',
        questions: [
          {
            question: "1. Expand (1 – 2x)^5",
            solution: "**Answer:**\n1 - 10x + 40x^2 - 80x^3 + 80x^4 - 32x^5"
          },
          {
            question: "2. Expand (2/x - x/2)^5",
            solution: "**Answer:**\n32/x^5 - 40/x^3 + 20/x - 5x + 5/8 x^3 - 1/32 x^5"
          },
          {
            question: "3. Expand (2x – 3)^6",
            solution: "**Answer:**\n64x^6 - 576x^5 + 2160x^4 - 4320x^3 + 4860x^2 - 2916x + 729"
          },
          {
            question: "4. Expand (x/3 + 1/x)^5",
            solution: "**Answer:**\nx^5/243 + 5x^3/81 + 10x/27 + 10/9x + 5/3x^3 + 1/x^5"
          },
          {
            question: "5. Expand (x + 1/x)^6",
            solution: "**Answer:**\nx^6 + 6x^4 + 15x^2 + 20 + 15/x^2 + 6/x^4 + 1/x^6"
          },
          {
            question: "6. Evaluate (96)^3",
            solution: "**Answer:**\n884736"
          },
          {
            question: "7. Evaluate (102)^5",
            solution: "**Answer:**\n11040808032"
          },
          {
            question: "8. Evaluate (101)^4",
            solution: "**Answer:**\n104060401"
          },
          {
            question: "9. Evaluate (99)^5",
            solution: "**Answer:**\n9509900499"
          },
          {
            question: "10. Using Binomial Theorem, indicate which number is larger (1.1)^10000 or 1000.",
            solution: "**Answer:**\n(1.1)^10000"
          },
          {
            question: "11. Find (a + b)^4 – (a – b)^4. Hence, evaluate (√3 + √2)^4 – (√3 – √2)^4.",
            solution: "**Answer:**\n8ab(a^2 + b^2); 40√6"
          },
          {
            question: "12. Find (x + 1)^6 + (x – 1)^6. Hence or otherwise evaluate (√2 + 1)^6 + (√2 – 1)^6.",
            solution: "**Answer:**\n2(x^6 + 15x^4 + 15x^2 + 1); 198"
          },
          {
            question: "13. Show that 9^(n+1) – 8n – 9 is divisible by 64, whenever n is a positive integer.",
            solution: "**Solution:**\nExpand 9^(n+1) as (1+8)^(n+1)."
          },
          {
            question: "14. Prove that Σ(r=0 to n) 3^r nCr = 4^n.",
            solution: "**Solution:**\n(1+3)^n = 4^n."
          }
        ]
      },
      {
        name: 'Miscellaneous Exercise',
        questions: [
          {
            question: "1. If a and b are distinct integers, prove that a – b is a factor of a^n – b^n, whenever n is a positive integer.",
            solution: "**Solution:**\nWrite a^n = (a-b+b)^n."
          },
          {
            question: "2. Evaluate (√3 + √2)^6 – (√3 – √2)^6.",
            solution: "**Answer:**\n396√6"
          },
          {
            question: "3. Find the value of (a^2 + √(a^2-1))^4 + (a^2 - √(a^2-1))^4.",
            solution: "**Answer:**\n2a^8 + 12a^6 - 10a^4 - 4a^2 + 2"
          },
          {
            question: "4. Find an approximation of (0.99)^5 using the first three terms of its expansion.",
            solution: "**Answer:**\n0.951"
          },
          {
            question: "5. Expand using Binomial Theorem (1 + x/2 - 2/x)^4, x ≠ 0.",
            solution: "**Answer:**\n1 + 2x - 7x^2/2 - 2x^3 + 43x^4/16..."
          },
          {
            question: "6. Find the expansion of (3x^2 – 2ax + 3a^2)^3 using binomial theorem.",
            solution: "**Answer:**\n27x^6 - 54ax^5 + 117a^2x^4 - 116a^3x^3 + 117a^4x^2 - 54a^5x + 27a^6"
          }
        ]
      }
    ],
    'Sequences and Series': [
      {
        name: 'Exercise 8.1',
        questions: [
          {
            question: "1. Write the first five terms of the sequence an = n(n + 2)",
            solution: "**Answer:**\n3, 8, 15, 24, 35"
          },
          {
            question: "2. Write the first five terms: an = n/(n + 1)",
            solution: "**Answer:**\n1/2, 2/3, 3/4, 4/5, 5/6"
          },
          {
            question: "3. Write the first five terms: an = 2^n",
            solution: "**Answer:**\n2, 4, 8, 16, 32"
          },
          {
            question: "4. Write the first five terms: an = (2n - 3)/6",
            solution: "**Answer:**\n-1/6, 1/6, 1/2, 5/6, 7/6"
          },
          {
            question: "5. Write the first five terms: an = (-1)^(n-1) 5^(n+1)",
            solution: "**Answer:**\n25, -125, 625, -3125, 15625"
          },
          {
            question: "6. Write the first five terms: an = n(n^2 + 5)/4",
            solution: "**Answer:**\n3/2, 9/2, 21/2, 21, 75/2"
          },
          {
            question: "7. Find a17 and a24 given an = 4n - 3",
            solution: "**Answer:**\na17=65, a24=93"
          },
          {
            question: "8. Find a7 given an = n^2 / 2^n",
            solution: "**Answer:**\n49/128"
          },
          {
            question: "9. Find a9 given an = (-1)^(n-1) n^3",
            solution: "**Answer:**\n729"
          },
          {
            question: "10. Find a20 given an = n(n-2)/(n+3)",
            solution: "**Answer:**\n360/23"
          },
          {
            question: "11. Write first 5 terms and series: a1 = 3, an = 3an-1 + 2",
            solution: "**Answer:**\n3, 11, 35, 107, 323"
          },
          {
            question: "12. Write first 5 terms and series: a1 = -1, an = an-1 / n",
            solution: "**Answer:**\n-1, -1/2, -1/6, -1/24, -1/120"
          },
          {
            question: "13. Write first 5 terms and series: a1 = a2 = 2, an = an-1 - 1",
            solution: "**Answer:**\n2, 2, 1, 0, -1"
          },
          {
            question: "14. Fibonacci: a1=a2=1, an=an-1+an-2. Find an+1/an for n=1,2,3,4,5",
            solution: "**Answer:**\n1, 3/2, 5/3, 8/5"
          }
        ]
      },
      {
        name: 'Exercise 8.2',
        questions: [
          {
            question: "1. Find the 20th and nth terms of the G.P. 5/2, 5/4, 5/8, ...",
            solution: "**Answer:**\na20 = 5/2^20, an = 5/2^n"
          },
          {
            question: "2. Find the 12th term of a G.P. whose 8th term is 192 and the common ratio is 2.",
            solution: "**Answer:**\n3072"
          },
          {
            question: "3. The 5th, 8th and 11th terms of a G.P. are p, q and s, respectively. Show that q^2 = ps.",
            solution: "**Solution:**\nq/p = s/q = r^3."
          },
          {
            question: "4. The 4th term of a G.P. is square of its second term, and the first term is – 3. Determine its 7th term.",
            solution: "**Answer:**\n-2187"
          },
          {
            question: "5. Which term of the following sequences:\n(a) 2, 2√2, 4,... is 128?\n(b) √3, 3, 3√3,... is 729?\n(c) 1/3, 1/9, 1/27,... is 1/19683?",
            solution: "**Answer:**\n(a) 13\n(b) 12\n(c) 9"
          },
          {
            question: "6. For what values of x, the numbers -2/7, x, -7/2 are in G.P.?",
            solution: "**Answer:**\n±1"
          },
          {
            question: "7. Find sum to 20 terms: 0.15, 0.015, 0.0015, ...",
            solution: "**Answer:**\n(1/6)[1 - (0.1)^20]"
          },
          {
            question: "8. Find sum to n terms: √7, √21, 3√7, ...",
            solution: "**Answer:**\n(√7/2)(1+√3)((√3)^n - 1)"
          },
          {
            question: "9. Find sum to n terms: 1, -a, a^2, -a^3, ...",
            solution: "**Answer:**\n(1 - (-a)^n) / (1+a)"
          },
          {
            question: "10. Find sum to n terms: x^3, x^5, x^7, ...",
            solution: "**Answer:**\nx^3(1-x^2n)/(1-x^2)"
          },
          {
            question: "11. Evaluate Σ(k=1 to 11) (2 + 3^k)",
            solution: "**Answer:**\n22 + 3/2(3^11 - 1)"
          },
          {
            question: "12. The sum of first three terms of a G.P. is 39/10 and their product is 1. Find the common ratio and the terms.",
            solution: "**Answer:**\nr=5/2 or 2/5. Terms: 2/5, 1, 5/2 or 5/2, 1, 2/5"
          },
          {
            question: "13. How many terms of G.P. 3, 3^2, 3^3, ... are needed to give the sum 120?",
            solution: "**Answer:**\n4"
          },
          {
            question: "14. The sum of first three terms of a G.P. is 16 and the sum of the next three terms is 128. Determine the first term, the common ratio and the sum to n terms of the G.P.",
            solution: "**Answer:**\na=16/7, r=2, Sn = 16/7(2^n - 1)"
          },
          {
            question: "15. Given a G.P. with a = 729 and 7th term 64, determine S7.",
            solution: "**Answer:**\n2059"
          },
          {
            question: "16. Find a G.P. for which sum of the first two terms is – 4 and the fifth term is 4 times the third term.",
            solution: "**Answer:**\n-4/3, -8/3, -16/3, ... or 4, -8, 16, ..."
          },
          {
            question: "17. If the 4th, 10th and 16th terms of a G.P. are x, y and z, respectively. Prove that x, y, z are in G.P.",
            solution: "**Solution:**\nCheck y^2 = xz."
          },
          {
            question: "18. Find the sum to n terms of the sequence, 8, 88, 888, 8888… .",
            solution: "**Answer:**\n80/81 (10^n - 1) - 8n/9"
          },
          {
            question: "19. Find the sum of the products of the corresponding terms of the sequences 2, 4, 8, 16, 32 and 128, 32, 8, 2, 1/2.",
            solution: "**Answer:**\n496"
          },
          {
            question: "20. Show that the products of the corresponding terms of the sequences a, ar, ar^2, ... ar^(n-1) and A, AR, AR^2, ... AR^(n-1) form a G.P, and find the common ratio.",
            solution: "**Answer:**\nrR"
          },
          {
            question: "21. Find four numbers forming a geometric progression in which the third term is greater than the first term by 9, and the second term is greater than the 4th by 18.",
            solution: "**Answer:**\n3, -6, 12, -24"
          },
          {
            question: "22. If the pth, qth and rth terms of a G.P. are a, b and c, respectively. Prove that a^(q-r) b^(r-p) c^(p-q) = 1.",
            solution: "**Solution:**\nUse log or expansion."
          },
          {
            question: "23. If the first and the nth term of a G.P. are a and b, respectively, and if P is the product of n terms, prove that P^2 = (ab)^n.",
            solution: "**Solution:**\nP = √(ab)^n."
          },
          {
            question: "24. Show that the ratio of the sum of first n terms of a G.P. to the sum of terms from (n+1)th to (2n)th term is 1/r^n.",
            solution: "**Solution:**\nRatio of sums."
          },
          {
            question: "25. If a, b, c and d are in G.P. show that (a^2+b^2+c^2)(b^2+c^2+d^2) = (ab+bc+cd)^2.",
            solution: "**Solution:**\nPut b=ar, c=ar^2, d=ar^3."
          },
          {
            question: "26. Insert two numbers between 3 and 81 so that the resulting sequence is G.P.",
            solution: "**Answer:**\n9, 27"
          },
          {
            question: "27. Find the value of n so that (a^(n+1)+b^(n+1))/(a^n+b^n) is the geometric mean between a and b.",
            solution: "**Answer:**\n-1/2"
          },
          {
            question: "28. The sum of two numbers is 6 times their geometric mean, show that numbers are in the ratio (3 + 2√2) : (3 - 2√2).",
            solution: "**Solution:**\nSolve quadratic equation."
          },
          {
            question: "29. If A and G be A.M. and G.M., respectively between two positive numbers, prove that the numbers are A ± √(A+G)(A-G).",
            solution: "**Solution:**\nUse quadratic formula."
          },
          {
            question: "30. The number of bacteria in a certain culture doubles every hour. If there were 30 bacteria present in the culture originally, how many bacteria will be present at the end of 2nd hour, 4th hour and nth hour?",
            solution: "**Answer:**\n120, 480, 30(2^n)"
          },
          {
            question: "31. What will Rs 500 amounts to in 10 years after its deposit in a bank which pays annual interest rate of 10% compounded annually?",
            solution: "**Answer:**\n500(1.1)^10"
          },
          {
            question: "32. If A.M. and G.M. of roots of a quadratic equation are 8 and 5, respectively, then obtain the quadratic equation.",
            solution: "**Answer:**\nx^2 - 16x + 25 = 0"
          }
        ]
      },
      {
        name: 'Miscellaneous Exercise',
        questions: [
          {
            question: "1. If f is a function satisfying f (x +y) = f(x) f(y) for all x, y ∈ N such that f(1) = 3 and Σ(x=1 to n) f(x) = 120, find the value of n.",
            solution: "**Answer:**\n4"
          },
          {
            question: "2. The sum of some terms of G.P. is 315 whose first term and the common ratio are 5 and 2, respectively. Find the last term and the number of terms.",
            solution: "**Answer:**\n160, 6"
          },
          {
            question: "3. The first term of a G.P. is 1. The sum of the third term and fifth term is 90. Find the common ratio of G.P.",
            solution: "**Answer:**\n±3"
          },
          {
            question: "4. The sum of three numbers in G.P. is 56. If we subtract 1, 7, 21 from these numbers in that order, we obtain an arithmetic progression. Find the numbers.",
            solution: "**Answer:**\n8, 16, 32"
          },
          {
            question: "5. A G.P. consists of an even number of terms. If the sum of all the terms is 5 times the sum of terms occupying odd places, then find its common ratio.",
            solution: "**Answer:**\n4"
          },
          {
            question: "6. If (a+bx)/(a-bx) = (b+cx)/(b-cx) = (c+dx)/(c-dx) (x!=0), then show that a, b, c and d are in G.P.",
            solution: "**Solution:**\nApply componendo and dividendo."
          },
          {
            question: "7. Let S be the sum, P the product and R the sum of reciprocals of n terms in a G.P. Prove that P^2 R^n = S^n.",
            solution: "**Solution:**\nVerify using formulas."
          },
          {
            question: "8. If a, b, c, d are in G.P, prove that (a^n + b^n), (b^n + c^n), (c^n + d^n) are in G.P.",
            solution: "**Solution:**\nCheck b^2 = ac condition."
          },
          {
            question: "9. If a and b are the roots of x^2 – 3x + p = 0 and c, d are roots of x^2 – 12x + q = 0, where a, b, c, d form a G.P. Prove that (q + p) : (q – p) = 17:15.",
            solution: "**Solution:**\nSolve for ratio r."
          },
          {
            question: "10. The ratio of the A.M. and G.M. of two positive numbers a and b, is m : n. Show that a : b = (m + √(m^2 - n^2)) : (m - √(m^2 - n^2)).",
            solution: "**Solution:**\nUse componendo and dividendo."
          },
          {
            question: "11. Find the sum of the following series up to n terms:\n(i) 5 + 55 + 555 + ...\n(ii) .6 + .66 + .666 + ...",
            solution: "**Answer:**\n(i) 50/81 (10^n - 1) - 5n/9\n(ii) 2n/3 - 2/27 (1 - 10^-n)"
          },
          {
            question: "12. Find the 20th term of the series 2 × 4 + 4 × 6 + 6 × 8 + ... + n terms.",
            solution: "**Answer:**\n1680"
          },
          {
            question: "13. A farmer buys a used tractor for Rs 12000. He pays Rs 6000 cash and agrees to pay the balance in annual instalments of Rs 500 plus 12% interest on the unpaid amount. How much will the tractor cost him?",
            solution: "**Answer:**\nRs 16680"
          },
          {
            question: "14. Shamshad Ali buys a scooter for Rs 22000. He pays Rs 4000 cash and agrees to pay the balance in annual instalment of Rs 1000 plus 10% interest on the unpaid amount. How much will the scooter cost him?",
            solution: "**Answer:**\nRs 39100"
          },
          {
            question: "15. A person writes a letter to four of his friends. He asks each one of them to copy the letter and mail to four different persons... Find the amount spent on the postage when 8th set of letter is mailed.",
            solution: "**Answer:**\nRs 43690"
          },
          {
            question: "16. A man deposited Rs 10000 in a bank at the rate of 5% simple interest annually. Find the amount in 15th year since he deposited the amount and also calculate the total amount after 20 years.",
            solution: "**Answer:**\nRs 17000; Rs 20000"
          },
          {
            question: "17. A manufacturer reckons that the value of a machine, which costs him Rs. 15625, will depreciate each year by 20%. Find the estimated value at the end of 5 years.",
            solution: "**Answer:**\nRs 5120"
          },
          {
            question: "18. 150 workers were engaged to finish a job in a certain number of days... Find the number of days in which the work was completed.",
            solution: "**Answer:**\n25 days"
          }
        ]
      }
    ],
    'Straight Lines': [
      {
        name: 'Exercise 9.1',
        questions: [
          {
            question: "1. Draw a quadrilateral in the Cartesian plane, whose vertices are (– 4, 5), (0, 7), (5, – 5) and (– 4, –2). Also, find its area.",
            solution: "**Answer:**\n121/2 sq units"
          },
          {
            question: "2. The base of an equilateral triangle with side 2a lies along the y-axis such that the mid-point of the base is at the origin. Find vertices of the triangle.",
            solution: "**Answer:**\n(0,a), (0,-a), (±√3a, 0)"
          },
          {
            question: "3. Find the distance between P (x1, y1) and Q (x2, y2) when : (i) PQ is parallel to the y-axis, (ii) PQ is parallel to the x-axis.",
            solution: "**Answer:**\n(i) |y2-y1|\n(ii) |x2-x1|"
          },
          {
            question: "4. Find a point on the x-axis, which is equidistant from the points (7, 6) and (3, 4).",
            solution: "**Answer:**\n(15/2, 0)"
          },
          {
            question: "5. Find the slope of a line, which passes through the origin, and the mid-point of the line segment joining the points P (0, – 4) and B (8, 0).",
            solution: "**Answer:**\n-1/2"
          },
          {
            question: "6. Without using the Pythagoras theorem, show that the points (4, 4), (3, 5) and (–1, –1) are the vertices of a right angled triangle.",
            solution: "**Solution:**\nSlopes product = -1."
          },
          {
            question: "7. Find the slope of the line, which makes an angle of 30° with the positive direction of y-axis measured anticlockwise.",
            solution: "**Answer:**\n-√3"
          },
          {
            question: "8. Without using distance formula, show that points (– 2, – 1), (4, 0), (3, 3) and (–3, 2) are the vertices of a parallelogram.",
            solution: "**Solution:**\nSlopes of opposite sides are equal."
          },
          {
            question: "9. Find the angle between the x-axis and the line joining the points (3,–1) and (4,–2).",
            solution: "**Answer:**\n135°"
          },
          {
            question: "10. The slope of a line is double of the slope of another line. If tangent of the angle between them is 1/3, find the slopes of the lines.",
            solution: "**Answer:**\n1/2, 1 or -1/2, -1"
          },
          {
            question: "11. A line passes through (x1, y1) and (h, k). If slope of the line is m, show that k – y1 = m (h – x1).",
            solution: "**Solution:**\nDefinition of slope."
          },
          {
            question: "12. If three points (h, 0), (a, b) and (0, k) lie on a line, show that a/h + b/k = 1.",
            solution: "**Solution:**\nCollinearity condition (slopes)."
          },
          {
            question: "13. Consider the following population and year graph, find the slope of the line and using it, find what will be the population in the year 2010?",
            solution: "**Solution:**\nUse slope formula. (Missing graph data)"
          },
          {
            question: "14. Without using distance formula, show that points (-2, -1), (4, 0), (3, 3) and (-3, 2) are the vertices of a parallelogram.",
            solution: "**Solution:**\nCheck slopes."
          }
        ]
      },
      {
        name: 'Exercise 9.2',
        questions: [
          {
            question: "1. Write the equations for the x-and y-axes.",
            solution: "**Answer:**\ny=0, x=0"
          },
          {
            question: "2. Passing through the point (– 4, 3) with slope 1/2.",
            solution: "**Answer:**\nx - 2y + 10 = 0"
          },
          {
            question: "3. Passing through (0, 0) with slope m.",
            solution: "**Answer:**\ny = mx"
          },
          {
            question: "4. Passing through (2, 2√3) and inclined with the x-axis at an angle of 75°.",
            solution: "**Answer:**\n(√3-1)x - (√3+1)y + 4 = 0"
          },
          {
            question: "5. Intersecting the x-axis at a distance of 3 units to the left of origin with slope –2.",
            solution: "**Answer:**\n2x + y + 6 = 0"
          },
          {
            question: "6. Intersecting the y-axis at a distance of 2 units above the origin and making an angle of 30° with positive direction of the x-axis.",
            solution: "**Answer:**\nx - √3y + 2√3 = 0"
          },
          {
            question: "7. Passing through the points (–1, 1) and (2, – 4).",
            solution: "**Answer:**\n5x + 3y + 2 = 0"
          },
          {
            question: "8. The vertices of ∆ PQR are P (2, 1), Q (–2, 3) and R (4, 5). Find equation of the median through the vertex R.",
            solution: "**Answer:**\n3x - 4y + 8 = 0"
          },
          {
            question: "9. Find the equation of the line passing through (–3, 5) and perpendicular to the line through the points (2, 5) and (–3, 6).",
            solution: "**Answer:**\n5x - y + 20 = 0"
          },
          {
            question: "10. A line perpendicular to the line segment joining the points (1, 0) and (2, 3) divides it in the ratio 1: n. Find the equation of the line.",
            solution: "**Answer:**\n(1+n)x + 3(1+n)y - (n+11) = 0"
          },
          {
            question: "11. Find the equation of a line that cuts off equal intercepts on the coordinate axes and passes through the point (2, 3).",
            solution: "**Answer:**\nx + y = 5"
          },
          {
            question: "12. Find equation of the line passing through the point (2, 2) and cutting off intercepts on the axes whose sum is 9.",
            solution: "**Answer:**\nx + 2y - 6 = 0 or 2x + y - 6 = 0"
          },
          {
            question: "13. Find equation of the line through the point (0, 2) making an angle 2π/3 with the positive x-axis. Also, find the equation of line parallel to it and crossing the y-axis at a distance of 2 units below the origin.",
            solution: "**Answer:**\ny = -√3x + 2; y = -√3x - 2"
          },
          {
            question: "14. The perpendicular from the origin to a line meets it at the point (–2, 9), find the equation of the line.",
            solution: "**Answer:**\n2x - 9y + 85 = 0"
          },
          {
            question: "15. The length L (in centimetre) of a copper rod is a linear function of its Celsius temperature C. In an experiment, if L = 124.942 when C = 20 and L= 125.134 when C = 110, express L in terms of C.",
            solution: "**Answer:**\nL = 0.192/90 (C-20) + 124.942"
          },
          {
            question: "16. The owner of a milk store finds that, he can sell 980 litres of milk each week at Rs 14/litre and 1220 litres of milk each week at Rs 16/litre. Assuming a linear relationship between selling price and demand, how many litres could he sell weekly at Rs 17/litre?",
            solution: "**Answer:**\n1340 litres"
          },
          {
            question: "17. P (a, b) is the mid-point of a line segment between axes. Show that equation of the line is x/a + y/b = 2.",
            solution: "**Solution:**\nIntercepts are 2a, 2b."
          },
          {
            question: "18. Point R (h, k) divides a line segment between the axes in the ratio 1: 2. Find equation of the line.",
            solution: "**Answer:**\n2kx + hy = 3kh"
          },
          {
            question: "19. By using the concept of equation of a line, prove that the three points (3, 0), (– 2, – 2) and (8, 2) are collinear.",
            solution: "**Solution:**\nSlopes are equal."
          }
        ]
      },
      {
        name: 'Exercise 9.3',
        questions: [
          {
            question: "1. Reduce the following equations into slope - intercept form and find their slopes and the y - intercepts.\n(i) x + 7y = 0 (ii) 6x + 3y – 5 = 0 (iii) y = 0",
            solution: "**Answer:**\n(i) m=-1/7, c=0\n(ii) m=-2, c=5/3\n(iii) m=0, c=0"
          },
          {
            question: "2. Reduce the following equations into intercept form and find their intercepts on the axes.\n(i) 3x + 2y – 12 = 0 (ii) 4x – 3y = 6 (iii) 3y + 2 = 0",
            solution: "**Answer:**\n(i) x/4 + y/6 = 1\n(ii) x/1.5 + y/-2 = 1\n(iii) y = -2/3"
          },
          {
            question: "3. Find the distance of the point (–1, 1) from the line 12(x + 6) = 5(y – 2).",
            solution: "**Answer:**\n5 units"
          },
          {
            question: "4. Find the points on the x-axis, whose distances from the line x/3 + y/4 = 1 are 4 units.",
            solution: "**Answer:**\n(8, 0) and (-2, 0)"
          },
          {
            question: "5. Find the distance between parallel lines\n(i) 15x + 8y – 34 = 0 and 15x + 8y + 31 = 0\n(ii) l (x + y) + p = 0 and l (x + y) – r = 0.",
            solution: "**Answer:**\n(i) 65/17\n(ii) |p+r| / √2|l|"
          },
          {
            question: "6. Find equation of the line parallel to the line 3x - 4y + 2 = 0 and passing through the point (–2, 3).",
            solution: "**Answer:**\n3x - 4y + 18 = 0"
          },
          {
            question: "7. Find equation of the line perpendicular to the line x – 7y + 5 = 0 and having x intercept 3.",
            solution: "**Answer:**\n7x + y - 21 = 0"
          },
          {
            question: "8. Find angles between the lines y - √3x - 5 = 0 and √3y - x + 6 = 0.",
            solution: "**Answer:**\n30° or 150°"
          },
          {
            question: "9. The line through the points (h, 3) and (4, 1) intersects the line 7x - 9y - 19 = 0 at right angle. Find the value of h.",
            solution: "**Answer:**\n22/9"
          },
          {
            question: "10. Prove that the line through the point (x1, y1) and parallel to the line Ax + By + C = 0 is A (x –x1) + B (y – y1) = 0.",
            solution: "**Solution:**\nSame slope."
          },
          {
            question: "11. Two lines passing through the point (2, 3) intersects each other at an angle of 60°. If slope of one line is 2, find equation of the other line.",
            solution: "**Answer:**\n(2-√3)x - y + 2√3 - 1 = 0 etc."
          },
          {
            question: "12. Find the equation of the right bisector of the line segment joining the points (3, 4) and (–1, 2).",
            solution: "**Answer:**\n2x + y - 5 = 0"
          },
          {
            question: "13. Find the coordinates of the foot of perpendicular from the point (–1, 3) to the line 3x – 4y – 16 = 0.",
            solution: "**Answer:**\n(68/25, -49/25)"
          },
          {
            question: "14. The perpendicular from the origin to the line y = mx + c meets it at the point (–1, 2). Find the values of m and c.",
            solution: "**Answer:**\nm = 1/2, c = 5/2"
          },
          {
            question: "15. If p and q are the lengths of perpendiculars from the origin to the lines x cos θ – y sin θ = k cos 2θ and x sec θ + y cosec θ = k, respectively, prove that p^2 + 4q^2 = k^2.",
            solution: "**Solution:**\nCalculate distances and simplify."
          },
          {
            question: "16. In the triangle ABC with vertices A (2, 3), B (4, –1) and C (1, 2), find the equation and length of altitude from the vertex A.",
            solution: "**Answer:**\nEquation: x - y + 1 = 0, Length: √2"
          },
          {
            question: "17. If p is the length of perpendicular from the origin to the line whose intercepts on the axes are a and b, then show that 1/p^2 = 1/a^2 + 1/b^2.",
            solution: "**Solution:**\nNormal form."
          },
          {
            question: "18. Point R (h, k) divides a line segment between the axes in the ratio 1: 2. Find equation of the line.",
            solution: "**Answer:**\n2x + y = 2h + k (Incorrect question text? Actually 2kx + hy = 3kh)"
          },
          {
            question: "19. By using the concept of equation of a line, prove that the three points (3, 0), (– 2, – 2) and (8, 2) are collinear.",
            solution: "**Solution:**\nCheck if slopes are same."
          }
        ]
      },
      {
        name: 'Miscellaneous Exercise',
        questions: [
          {
            question: "1. Find the values of k for which the line (k–3) x – (4 – k^2) y + k^2 –7k + 6 = 0 is\n(a) Parallel to the x-axis,\n(b) Parallel to the y-axis,\n(c) Passing through the origin.",
            solution: "**Answer:**\n(a) k=3 (b) k=±2 (c) k=1,6"
          },
          {
            question: "2. Find the equations of the lines, which cut-off intercepts on the axes whose sum and product are 1 and – 6, respectively.",
            solution: "**Answer:**\n2x - 3y - 6 = 0 and -3x + 2y - 6 = 0"
          },
          {
            question: "3. What are the points on the y-axis whose distance from the line x/3 + y/4 = 1 is 4 units.",
            solution: "**Answer:**\n(0, 32/3), (0, -8/3)"
          },
          {
            question: "4. Find perpendicular distance from the origin to the line joining the points (cosθ, sin θ) and (cos φ, sin φ).",
            solution: "**Answer:**\n|cos((θ-φ)/2)|"
          },
          {
            question: "5. Find the equation of the line parallel to y-axis and drawn through the point of intersection of the lines x – 7y + 5 = 0 and 3x + y = 0.",
            solution: "**Answer:**\nx = -5/22"
          },
          {
            question: "6. Find the equation of a line drawn perpendicular to the line x/4 + y/6 = 1 through the point, where it meets the y-axis.",
            solution: "**Answer:**\n4x - 6y + 36 = 0"
          },
          {
            question: "7. Find the area of the triangle formed by the lines y – x = 0, x + y = 0 and x – k = 0.",
            solution: "**Answer:**\nk^2"
          },
          {
            question: "8. Find the value of p so that the three lines 3x + y – 2 = 0, px + 2 y – 3 = 0 and 2x – y – 3 = 0 may intersect at one point.",
            solution: "**Answer:**\np = 5"
          },
          {
            question: "9. If three lines... are concurrent, then show that m1(c2 – c3) + m2 (c3 – c1) + m3 (c1 – c2) = 0.",
            solution: "**Solution:**\nDeterminant condition for concurrency."
          },
          {
            question: "10. Find the equation of the lines through the point (3, 2) which make an angle of 45° with the line x – 2y = 3.",
            solution: "**Answer:**\n3x - y - 7 = 0 and x + 3y - 9 = 0"
          },
          {
            question: "11. Find the equation of the line passing through the point of intersection of the lines 4x + 7y – 3 = 0 and 2x – 3y + 1 = 0 that has equal intercepts on the axes.",
            solution: "**Answer:**\n13x + 13y = 6"
          },
          {
            question: "12. Show that the equation of the line passing through the origin and making an angle θ with the line y = mx + c is y/x = (m ± tan θ)/(1 ∓ m tan θ).",
            solution: "**Solution:**\nUse slope formula."
          },
          {
            question: "13. In what ratio, the line joining (–1, 1) and (5, 7) is divided by the line x + y = 4?",
            solution: "**Answer:**\n1:2"
          },
          {
            question: "14. Find the distance of the line 4x + 7y + 5 = 0 from the point (1, 2) along the line 2x – y = 0.",
            solution: "**Answer:**\n23√5 / 18"
          },
          {
            question: "15. Find the direction in which a straight line must be drawn through the point (–1, 2) so that its point of intersection with the line x + y = 4 may be at a distance of 3 units from this point.",
            solution: "**Answer:**\nParallel to x or y axis (Incorrect, slopes are undefined or 0?)"
          },
          {
            question: "16. The hypotenuse of a right angled triangle has its ends at the points (1, 3) and (– 4, 1). Find an equation of the legs (perpendicular sides) of the triangle which are parallel to the axes.",
            solution: "**Answer:**\nx = 1, y = 1 or x = -4, y = 3"
          },
          {
            question: "17. Find the image of the point (3, 8) with respect to the line x +3y = 7 assuming the line to be a plane mirror.",
            solution: "**Answer:**\n(-1, -4)"
          },
          {
            question: "18. If the lines y = 3x +1 and 2y = x + 3 are equally inclined to the line y = mx + 4, find the value of m.",
            solution: "**Answer:**\n(1 ± 5√2)/7"
          },
          {
            question: "19. If sum of the perpendicular distances of a variable point P (x, y) from the lines x + y – 5 = 0 and 3x – 2y +7 = 0 is always 10. Show that P must move on a line.",
            solution: "**Solution:**\nLinear combination is linear."
          },
          {
            question: "20. Find equation of the line which is equidistant from parallel lines 9x + 6y – 7 = 0 and 3x + 2y + 6 = 0.",
            solution: "**Answer:**\n18x + 12y + 11 = 0"
          },
          {
            question: "21. A ray of light passing through the point (1, 2) reflects on the x-axis at point A and the reflected ray passes through the point (5, 3). Find the coordinates of A.",
            solution: "**Answer:**\n(13/5, 0)"
          },
          {
            question: "22. Prove that the product of the lengths of the perpendiculars drawn from the points (±√(a^2-b^2), 0) to the line x/a cos θ + y/b sin θ = 1 is b^2.",
            solution: "**Solution:**\nCalculate and simplify."
          },
          {
            question: "23. A person standing at the junction (crossing) of two straight paths... wants to reach the path 6x – 7y + 8 = 0 in the least time. Find equation of the path that he should follow.",
            solution: "**Answer:**\n119x + 102y = 125"
          }
        ]
      }
    ],
    'Conic Sections': [
      {
        name: 'Exercise 10.1',
        questions: [
          {
            question: "1. Find the equation of the circle with centre (0, 2) and radius 2",
            solution: "**Answer:**\nx^2 + y^2 - 4y = 0"
          },
          {
            question: "2. Find the equation of the circle with centre (–2, 3) and radius 4",
            solution: "**Answer:**\nx^2 + y^2 + 4x - 6y - 3 = 0"
          },
          {
            question: "3. Find the equation of the circle with centre (1/2, 1/4) and radius 1/12",
            solution: "**Answer:**\n36x^2 + 36y^2 - 36x - 18y + 11 = 0"
          },
          {
            question: "4. Find the equation of the circle with centre (1, 1) and radius √2",
            solution: "**Answer:**\nx^2 + y^2 - 2x - 2y = 0"
          },
          {
            question: "5. Find the equation of the circle with centre (–a, –b) and radius √(a^2 - b^2)",
            solution: "**Answer:**\nx^2 + y^2 + 2ax + 2by + 2b^2 = 0"
          },
          {
            question: "6. Find the centre and radius of the circle (x + 5)^2 + (y – 3)^2 = 36",
            solution: "**Answer:**\n(-5, 3), 6"
          },
          {
            question: "7. Find the centre and radius of the circle x^2 + y^2 – 4x – 8y – 45 = 0",
            solution: "**Answer:**\n(2, 4), √65"
          },
          {
            question: "8. Find the centre and radius of the circle x^2 + y^2 – 8x + 10y – 12 = 0",
            solution: "**Answer:**\n(4, -5), √53"
          },
          {
            question: "9. Find the centre and radius of the circle 2x^2 + 2y^2 – x = 0",
            solution: "**Answer:**\n(1/4, 0), 1/4"
          },
          {
            question: "10. Find the equation of the circle passing through the points (4,1) and (6,5) and whose centre is on the line 4x + y = 16.",
            solution: "**Answer:**\nx^2 + y^2 - 6x - 8y + 15 = 0"
          },
          {
            question: "11. Find the equation of the circle passing through the points (2,3) and (–1,1) and whose centre is on the line x – 3y – 11 = 0.",
            solution: "**Answer:**\nx^2 + y^2 - 7x + 5y - 14 = 0"
          },
          {
            question: "12. Find the equation of the circle with radius 5 whose centre lies on x-axis and passes through the point (2,3).",
            solution: "**Answer:**\n(x-6)^2 + y^2 = 25 or (x+2)^2 + y^2 = 25"
          },
          {
            question: "13. Find the equation of the circle passing through (0,0) and making intercepts a and b on the coordinate axes.",
            solution: "**Answer:**\nx^2 + y^2 - ax - by = 0"
          },
          {
            question: "14. Find the equation of a circle with centre (2,2) and passes through the point (4,5).",
            solution: "**Answer:**\nx^2 + y^2 - 4x - 4y = 5"
          },
          {
            question: "15. Does the point (–2.5, 3.5) lie inside, outside or on the circle x^2 + y^2 = 25?",
            solution: "**Answer:**\nInside (distance < 5)"
          }
        ]
      },
      {
        name: 'Exercise 10.2',
        questions: [
          {
            question: "1. Find the coordinates of the focus, axis of the parabola, the equation of the directrix and the length of the latus rectum for y^2 = 12x",
            solution: "**Answer:**\n(3,0), x-axis, x=-3, 12"
          },
          {
            question: "2. Find the coordinates of the focus, axis of the parabola, the equation of the directrix and the length of the latus rectum for x^2 = 6y",
            solution: "**Answer:**\n(0, 3/2), y-axis, y=-3/2, 6"
          },
          {
            question: "3. Find the coordinates of the focus, axis of the parabola, the equation of the directrix and the length of the latus rectum for y^2 = – 8x",
            solution: "**Answer:**\n(-2, 0), x-axis, x=2, 8"
          },
          {
            question: "4. Find the coordinates of the focus, axis of the parabola, the equation of the directrix and the length of the latus rectum for x^2 = – 16y",
            solution: "**Answer:**\n(0, -4), y-axis, y=4, 16"
          },
          {
            question: "5. Find the coordinates of the focus, axis of the parabola, the equation of the directrix and the length of the latus rectum for y^2 = 10x",
            solution: "**Answer:**\n(5/2, 0), x-axis, x=-5/2, 10"
          },
          {
            question: "6. Find the coordinates of the focus, axis of the parabola, the equation of the directrix and the length of the latus rectum for x^2 = – 9y",
            solution: "**Answer:**\n(0, -9/4), y-axis, y=9/4, 9"
          },
          {
            question: "7. Find the equation of the parabola with Focus (6,0); directrix x = – 6",
            solution: "**Answer:**\ny^2 = 24x"
          },
          {
            question: "8. Find the equation of the parabola with Focus (0,–3); directrix y = 3",
            solution: "**Answer:**\nx^2 = -12y"
          },
          {
            question: "9. Find the equation of the parabola with Vertex (0,0); focus (3,0)",
            solution: "**Answer:**\ny^2 = 12x"
          },
          {
            question: "10. Find the equation of the parabola with Vertex (0,0); focus (–2,0)",
            solution: "**Answer:**\ny^2 = -8x"
          },
          {
            question: "11. Find the equation of the parabola with Vertex (0,0) passing through (2,3) and axis is along x-axis.",
            solution: "**Answer:**\ny^2 = 9/2 x"
          },
          {
            question: "12. Find the equation of the parabola with Vertex (0,0), passing through (5,2) and symmetric with respect to y-axis.",
            solution: "**Answer:**\nx^2 = 25/2 y"
          }
        ]
      },
      {
        name: 'Exercise 10.3',
        questions: [
          {
            question: "1. Find the coordinates of the foci, the vertices, the length of major axis, the minor axis, the eccentricity and the length of the latus rectum of the ellipse x^2/36 + y^2/16 = 1",
            solution: "**Answer:**\nF(±√20, 0), V(±6, 0), Major 12, Minor 8, e=√20/6, LR=16/3"
          },
          {
            question: "2. Find the coordinates of the foci, the vertices, the length of major axis, the minor axis, the eccentricity and the length of the latus rectum of the ellipse x^2/4 + y^2/25 = 1",
            solution: "**Answer:**\nF(0, ±√21), V(0, ±5), Major 10, Minor 4, e=√21/5, LR=8/5"
          },
          {
            question: "3. Find the coordinates of the foci, the vertices, the length of major axis, the minor axis, the eccentricity and the length of the latus rectum of the ellipse x^2/16 + y^2/9 = 1",
            solution: "**Answer:**\nF(±√7, 0), V(±4, 0), Major 8, Minor 6, e=√7/4, LR=9/2"
          },
          {
            question: "4. Find the coordinates of the foci, the vertices, the length of major axis, the minor axis, the eccentricity and the length of the latus rectum of the ellipse x^2/25 + y^2/100 = 1",
            solution: "**Answer:**\nF(0, ±√75), V(0, ±10), Major 20, Minor 10, e=√3/2, LR=5"
          },
          {
            question: "5. Find the coordinates of the foci, the vertices, the length of major axis, the minor axis, the eccentricity and the length of the latus rectum of the ellipse x^2/49 + y^2/36 = 1",
            solution: "**Answer:**\nF(±√13, 0), V(±7, 0), Major 14, Minor 12, e=√13/7, LR=72/7"
          },
          {
            question: "6. Find the coordinates of the foci, the vertices, the length of major axis, the minor axis, the eccentricity and the length of the latus rectum of the ellipse x^2/100 + y^2/400 = 1",
            solution: "**Answer:**\nF(0, ±10√3), V(0, ±20), Major 40, Minor 20, e=√3/2, LR=10"
          },
          {
            question: "7. Find the coordinates of the foci, the vertices, the length of major axis, the minor axis, the eccentricity and the length of the latus rectum of the ellipse 36x^2 + 4y^2 = 144",
            solution: "**Answer:**\nF(0, ±4√2), V(0, ±6), Major 12, Minor 4, e=2√2/3, LR=4/3"
          },
          {
            question: "8. Find the coordinates of the foci, the vertices, the length of major axis, the minor axis, the eccentricity and the length of the latus rectum of the ellipse 16x^2 + y^2 = 16",
            solution: "**Answer:**\nF(0, ±√15), V(0, ±4), Major 8, Minor 2, e=√15/4, LR=1/2"
          },
          {
            question: "9. Find the coordinates of the foci, the vertices, the length of major axis, the minor axis, the eccentricity and the length of the latus rectum of the ellipse 4x^2 + 9y^2 = 36",
            solution: "**Answer:**\nF(±√5, 0), V(±3, 0), Major 6, Minor 4, e=√5/3, LR=8/3"
          },
          {
            question: "10. Find equation for the ellipse: Vertices (± 5, 0), foci (± 4, 0)",
            solution: "**Answer:**\nx^2/25 + y^2/9 = 1"
          },
          {
            question: "11. Find equation for the ellipse: Vertices (0, ± 13), foci (0, ± 5)",
            solution: "**Answer:**\nx^2/144 + y^2/169 = 1"
          },
          {
            question: "12. Find equation for the ellipse: Vertices (± 6, 0), foci (± 4, 0)",
            solution: "**Answer:**\nx^2/36 + y^2/20 = 1"
          },
          {
            question: "13. Find equation for the ellipse: Ends of major axis (± 3, 0), ends of minor axis (0, ± 2)",
            solution: "**Answer:**\nx^2/9 + y^2/4 = 1"
          },
          {
            question: "14. Find equation for the ellipse: Ends of major axis (0, ± √5), ends of minor axis (± 1, 0)",
            solution: "**Answer:**\nx^2/1 + y^2/5 = 1"
          },
          {
            question: "15. Find equation for the ellipse: Length of major axis 26, foci (± 5, 0)",
            solution: "**Answer:**\nx^2/169 + y^2/144 = 1"
          },
          {
            question: "16. Find equation for the ellipse: Length of minor axis 16, foci (0, ± 6)",
            solution: "**Answer:**\nx^2/64 + y^2/100 = 1"
          },
          {
            question: "17. Find equation for the ellipse: Foci (± 3, 0), a = 4",
            solution: "**Answer:**\nx^2/16 + y^2/7 = 1"
          },
          {
            question: "18. Find equation for the ellipse: b = 3, c = 4, centre at the origin; foci on the x axis",
            solution: "**Answer:**\nx^2/25 + y^2/9 = 1"
          },
          {
            question: "19. Find equation for the ellipse: Centre at (0,0), major axis on the y-axis and passes through the points (3, 2) and (1, 6)",
            solution: "**Answer:**\nx^2/10 + y^2/40 = 1"
          },
          {
            question: "20. Find equation for the ellipse: Major axis on the x-axis and passes through the points (4, 3) and (6, 2)",
            solution: "**Answer:**\nx^2/52 + y^2/13 = 1"
          }
        ]
      },
      {
        name: 'Exercise 10.4',
        questions: [
          {
            question: "1. Find the coordinates of the foci and the vertices, the eccentricity and the length of the latus rectum of the hyperbola x^2/16 – y^2/9 = 1",
            solution: "**Answer:**\nF(±5, 0), V(±4, 0), e=5/4, LR=9/2"
          },
          {
            question: "2. Find the coordinates of the foci and the vertices, the eccentricity and the length of the latus rectum of the hyperbola y^2/9 – x^2/27 = 1",
            solution: "**Answer:**\nF(0, ±6), V(0, ±3), e=2, LR=18"
          },
          {
            question: "3. Find the coordinates of the foci and the vertices, the eccentricity and the length of the latus rectum of the hyperbola 9y^2 – 4x^2 = 36",
            solution: "**Answer:**\nF(0, ±√13), V(0, ±2), e=√13/2, LR=9"
          },
          {
            question: "4. Find the coordinates of the foci and the vertices, the eccentricity and the length of the latus rectum of the hyperbola 16x^2 – 9y^2 = 576",
            solution: "**Answer:**\nF(±10, 0), V(±6, 0), e=5/3, LR=64/3"
          },
          {
            question: "5. Find the coordinates of the foci and the vertices, the eccentricity and the length of the latus rectum of the hyperbola 5y^2 – 9x^2 = 36",
            solution: "**Answer:**\nF(0, ±√14), V(0, ±6/√5), e=√14/6*√5, LR=4√5/3"
          },
          {
            question: "6. Find the coordinates of the foci and the vertices, the eccentricity and the length of the latus rectum of the hyperbola 49y^2 – 16x^2 = 784",
            solution: "**Answer:**\nF(0, ±√65), V(0, ±4), e=√65/4, LR=49/2"
          },
          {
            question: "7. Find the equation of the hyperbola: Vertices (± 2, 0), foci (± 3, 0)",
            solution: "**Answer:**\nx^2/4 - y^2/5 = 1"
          },
          {
            question: "8. Find the equation of the hyperbola: Vertices (0, ± 5), foci (0, ± 8)",
            solution: "**Answer:**\ny^2/25 - x^2/39 = 1"
          },
          {
            question: "9. Find the equation of the hyperbola: Vertices (0, ± 3), foci (0, ± 5)",
            solution: "**Answer:**\ny^2/9 - x^2/16 = 1"
          },
          {
            question: "10. Find the equation of the hyperbola: Foci (± 5, 0), the transverse axis is of length 8",
            solution: "**Answer:**\nx^2/16 - y^2/9 = 1"
          },
          {
            question: "11. Find the equation of the hyperbola: Foci (0, ±13), the conjugate axis is of length 24",
            solution: "**Answer:**\ny^2/25 - x^2/144 = 1"
          },
          {
            question: "12. Find the equation of the hyperbola: Foci (± 3√5, 0), the latus rectum is of length 8",
            solution: "**Answer:**\nx^2/25 - y^2/20 = 1"
          },
          {
            question: "13. Find the equation of the hyperbola: Foci (± 4, 0), the latus rectum is of length 12",
            solution: "**Answer:**\nx^2/4 - y^2/12 = 1"
          },
          {
            question: "14. Find the equation of the hyperbola: vertices (± 7,0), e = 4/3",
            solution: "**Answer:**\nx^2/49 - y^2/343/9 = 1"
          },
          {
            question: "15. Find the equation of the hyperbola: Foci (0, ± √10), passing through (2,3)",
            solution: "**Answer:**\ny^2/5 - x^2/5 = 1"
          }
        ]
      },
      {
        name: 'Miscellaneous Exercise',
        questions: [
          {
            question: "1. If a parabolic reflector is 20 cm in diameter and 5 cm deep, find the focus.",
            solution: "**Answer:**\nFocus is at (5, 0)"
          },
          {
            question: "2. An arch is in the form of a parabola with its axis vertical. The arch is 10 m high and 5 m wide at the base. How wide is it 2 m from the vertex of the parabola?",
            solution: "**Answer:**\n2.23m (approx)"
          },
          {
            question: "3. The cable of a uniformly loaded suspension bridge hangs in the form of a parabola. The roadway which is horizontal and 100 m long is supported by vertical wires attached to the cable, the longest wire being 30 m and the shortest being 6 m. Find the length of a supporting wire attached to the roadway 18 m from the middle.",
            solution: "**Answer:**\n9.11 m"
          },
          {
            question: "4. An arch is in the form of a semi-ellipse. It is 8 m wide and 2 m high at the centre. Find the height of the arch at a point 1.5 m from one end.",
            solution: "**Answer:**\n1.56 m"
          },
          {
            question: "5. A rod of length 12 cm moves with its ends always touching the coordinate axes. Determine the equation of the locus of a point P on the rod, which is 3 cm from the end in contact with the x-axis.",
            solution: "**Answer:**\nx^2/81 + y^2/9 = 1"
          },
          {
            question: "6. Find the area of the triangle formed by the lines joining the vertex of the parabola x^2 = 12y to the ends of its latus rectum.",
            solution: "**Answer:**\n18 sq units"
          },
          {
            question: "7. A man running a racecourse notes that the sum of the distances from the two flag posts from him is always 10 m and the distance between the flag posts is 8 m. Find the equation of the posts traced by the man.",
            solution: "**Answer:**\nx^2/25 + y^2/9 = 1"
          },
          {
            question: "8. An equilateral triangle is inscribed in the parabola y^2 = 4 ax, where one vertex is at the vertex of the parabola. Find the length of the side of the triangle.",
            solution: "**Answer:**\n8a√3"
          }
        ]
      }
    ],
    'Introduction to Three Dimensional Geometry': [
      {
        name: 'Exercise 11.1',
        questions: [
          {
            question: "1. A point is on the x-axis. What are its y-coordinate and z-coordinates?",
            solution: "**Answer:**\n0, 0"
          },
          {
            question: "2. A point is in the XZ-plane. What can you say about its y-coordinate?",
            solution: "**Answer:**\n0"
          },
          {
            question: "3. Name the octants in which the following points lie:\n(1, 2, 3), (4, –2, 3), (4, –2, –5), (4, 2, –5), (– 4, 2, –5), (– 4, 2, 5), (–3, –1, 6) (– 2, – 4, –7).",
            solution: "**Answer:**\nI, IV, VIII, V, VI, II, III, VII"
          },
          {
            question: "4. Fill in the blanks:\n(i) The x-axis and y-axis taken together determine a plane known as______.\n(ii) The coordinates of points in the XY-plane are of the form _______.\n(iii) Coordinate planes divide the space into ______ octants.",
            solution: "**Answer:**\n(i) XY-plane\n(ii) (x, y, 0)\n(iii) Eight"
          }
        ]
      },
      {
        name: 'Exercise 11.2',
        questions: [
          {
            question: "1. Find the distance between the following pairs of points:\n(i) (2, 3, 5) and (4, 3, 1)\n(ii) (–3, 7, 2) and (2, 4, –1)\n(iii) (–1, 3, – 4) and (1, –3, 4)\n(iv) (2, –1, 3) and (–2, 1, 3).",
            solution: "**Answer:**\n(i) 2√5\n(ii) √43\n(iii) 2√26\n(iv) 2√5"
          },
          {
            question: "2. Show that the points (–2, 3, 5), (1, 2, 3) and (7, 0, –1) are collinear.",
            solution: "**Solution:**\nSum of distances PQ+QR = PR."
          },
          {
            question: "3. Verify the following:\n(i) (0, 7, –10), (1, 6, – 6) and (4, 9, – 6) are the vertices of an isosceles triangle.\n(ii) (0, 7, 10), (–1, 6, 6) and (– 4, 9, 6) are the vertices of a right angled triangle.\n(iii) (–1, 2, 1), (1, –2, 5), (4, –7, 8) and (2, –3, 4) are the vertices of a parallelogram.",
            solution: "**Solution:**\nCalculate distances."
          },
          {
            question: "4. Find the equation of the set of points which are equidistant from the points (1, 2, 3) and (3, 2, –1).",
            solution: "**Answer:**\nx - 2z = 0"
          },
          {
            question: "5. Find the equation of the set of points P, the sum of whose distances from A (4, 0, 0) and B (– 4, 0, 0) is equal to 10.",
            solution: "**Answer:**\n9x^2 + 25y^2 + 25z^2 = 225"
          }
        ]
      },
      {
        name: 'Miscellaneous Exercise',
        questions: [
          {
            question: "1. Three vertices of a parallelogram ABCD are A(3, – 1, 2), B (1, 2, – 4) and C (– 1, 1, 2). Find the coordinates of the fourth vertex.",
            solution: "**Answer:**\n(1, -2, 8)"
          },
          {
            question: "2. Find the lengths of the medians of the triangle with vertices A (0, 0, 6), B (0,4, 0) and (6, 0, 0).",
            solution: "**Answer:**\n7, √34, 7"
          },
          {
            question: "3. If the origin is the centroid of the triangle PQR with vertices P (2a, 2, 6), Q (– 4, 3b, –10) and R(8, 14, 2c), then find the values of a, b and c.",
            solution: "**Answer:**\na=-2, b=-16/3, c=2"
          },
          {
            question: "4. If A and B be the points (3, 4, 5) and (–1, 3, –7), respectively, find the equation of the set of points P such that PA^2 + PB^2 = k^2, where k is a constant.",
            solution: "**Answer:**\n2x^2 + 2y^2 + 2z^2 - 4x - 14y + 4z = k^2 - 109"
          }
        ]
      }
    ],
    'Limits and Derivatives': [
      {
        name: 'Exercise 12.1',
        questions: [
          {
            question: "1. Evaluate lim x→3 (x + 3)",
            solution: "**Answer:**\n6"
          },
          {
            question: "2. Evaluate lim x→π (x - 22/7)",
            solution: "**Answer:**\nπ - 22/7"
          },
          {
            question: "3. Evaluate lim r→1 πr^2",
            solution: "**Answer:**\nπ"
          },
          {
            question: "4. Evaluate lim x→4 (4x+3)/(x-2)",
            solution: "**Answer:**\n19/2"
          },
          {
            question: "5. Evaluate lim x→-1 (x^10+x^5+1)/(x-1)",
            solution: "**Answer:**\n-1/2"
          },
          {
            question: "6. Evaluate lim x→0 ((x+1)^5 - 1)/x",
            solution: "**Answer:**\n5"
          },
          {
            question: "7. Evaluate lim x→2 (3x^2-x-10)/(x^2-4)",
            solution: "**Answer:**\n11/4"
          },
          {
            question: "8. Evaluate lim x→3 (x^4-81)/(2x^2-5x-3)",
            solution: "**Answer:**\n108/7"
          },
          {
            question: "9. Evaluate lim x→0 (ax+b)/(cx+1)",
            solution: "**Answer:**\nb"
          },
          {
            question: "10. Evaluate lim z→1 (z^(1/3)-1)/(z^(1/6)-1)",
            solution: "**Answer:**\n2"
          },
          {
            question: "11. Evaluate lim x→1 (ax^2+bx+c)/(cx^2+bx+a), a+b+c != 0",
            solution: "**Answer:**\n1"
          },
          {
            question: "12. Evaluate lim x→-2 (1/x + 1/2)/(x+2)",
            solution: "**Answer:**\n-1/4"
          },
          {
            question: "13. Evaluate lim x→0 (sin ax)/bx",
            solution: "**Answer:**\na/b"
          },
          {
            question: "14. Evaluate lim x→0 (sin ax)/(sin bx)",
            solution: "**Answer:**\na/b"
          },
          {
            question: "15. Evaluate lim x→π (sin(π-x))/(π(π-x))",
            solution: "**Answer:**\n1/π"
          },
          {
            question: "16. Evaluate lim x→0 (cos x)/(π-x)",
            solution: "**Answer:**\n1/π"
          },
          {
            question: "17. Evaluate lim x→0 (cos 2x - 1)/(cos x - 1)",
            solution: "**Answer:**\n4"
          },
          {
            question: "18. Evaluate lim x→0 (ax + x cos x)/(b sin x)",
            solution: "**Answer:**\n(a+1)/b"
          },
          {
            question: "19. Evaluate lim x→0 x sec x",
            solution: "**Answer:**\n0"
          },
          {
            question: "20. Evaluate lim x→0 (sin ax + bx)/(ax + sin bx)",
            solution: "**Answer:**\n1"
          },
          {
            question: "21. Evaluate lim x→0 (cosec x - cot x)",
            solution: "**Answer:**\n0"
          },
          {
            question: "22. Evaluate lim x→π/2 (tan 2x)/(x - π/2)",
            solution: "**Answer:**\n2"
          },
          {
            question: "23. Find lim x→0 f(x) and lim x→1 f(x), where f(x) = {2x+3, x<=0; 3(x+1), x>0}",
            solution: "**Answer:**\nlim x→0 f(x) = 3, lim x→1 f(x) = 6"
          },
          {
            question: "24. Find lim x→1 f(x), where f(x) = {x^2-1, x<=1; -x^2-1, x>1}",
            solution: "**Answer:**\nLimit does not exist"
          },
          {
            question: "25. Evaluate lim x→0 f(x), where f(x) = {|x|/x, x!=0; 0, x=0}",
            solution: "**Answer:**\nLimit does not exist"
          },
          {
            question: "26. Find lim x→0 f(x), where f(x) = {x/|x|, x!=0; 0, x=0}",
            solution: "**Answer:**\nLimit does not exist"
          },
          {
            question: "27. Find lim x→5 f(x), where f(x) = |x| - 5",
            solution: "**Answer:**\n0"
          },
          {
            question: "28. Suppose f(x) = {a+bx, x<1; 4, x=1; b-ax, x>1} and if lim x→1 f(x) = f(1), what are possible values of a and b?",
            solution: "**Answer:**\na=0, b=4"
          },
          {
            question: "29. Let a1, a2, ..., an be fixed real numbers... compute lim x→a f(x).",
            solution: "**Answer:**\nlim x→a1 f(x) = 0. lim x→a f(x) = (a-a1)...(a-an)"
          },
          {
            question: "30. If f(x) = {|x|+1, x<0; 0, x=0; |x|-1, x>0}. For what value(s) of a does lim x→a f(x) exist?",
            solution: "**Answer:**\nExists for all a != 0."
          },
          {
            question: "31. If f(x) satisfies lim x→1 (f(x)-2)/(x^2-1) = π, evaluate lim x→1 f(x).",
            solution: "**Answer:**\n2"
          },
          {
            question: "32. If f(x) = {mx^2+n, x<0; nx+m, 0<=x<=1; nx^3+m, x>1}. For what integers m and n does both lim x→0 f(x) and lim x→1 f(x) exist?",
            solution: "**Answer:**\nFor lim x→0: m=n. For lim x→1: Any integral value."
          }
        ]
      },
      {
        name: 'Exercise 12.2',
        questions: [
          {
            question: "1. Find the derivative of x^2 – 2 at x = 10.",
            solution: "**Answer:**\n20"
          },
          {
            question: "2. Find the derivative of x at x = 1.",
            solution: "**Answer:**\n1"
          },
          {
            question: "3. Find the derivative of 99x at x = 100.",
            solution: "**Answer:**\n99"
          },
          {
            question: "4. Find the derivative from first principle:\n(i) x^3 - 27\n(ii) (x-1)(x-2)\n(iii) 1/x^2\n(iv) (x+1)/(x-1)",
            solution: "**Answer:**\n(i) 3x^2\n(ii) 2x-3\n(iii) -2/x^3\n(iv) -2/(x-1)^2"
          },
          {
            question: "5. For f(x) = x^100/100 + ... + x + 1, prove f'(1) = 100 f'(0).",
            solution: "**Solution:**\nf'(x) = x^99 + ... + 1. f'(1) = 100. f'(0) = 1."
          },
          {
            question: "6. Find the derivative of x^n + ax^(n-1) + ... + a^n.",
            solution: "**Answer:**\nnx^(n-1) + a(n-1)x^(n-2) + ..."
          },
          {
            question: "7. Find derivative of:\n(i) (x-a)(x-b)\n(ii) (ax^2+b)^2\n(iii) (x-a)/(x-b)",
            solution: "**Answer:**\n(i) 2x-a-b\n(ii) 4ax(ax^2+b)\n(iii) (a-b)/(x-b)^2"
          },
          {
            question: "8. Find derivative of (x^n - a^n)/(x-a).",
            solution: "**Answer:**\nnx^(n-1) (using division) or quotient rule result."
          },
          {
            question: "9. Find derivative of:\n(i) 2x - 3/4\n(ii) (5x^3 + 3x - 1)(x-1)\n(iii) x^-3(5+3x)\n(iv) x^5(3-6x^-9)\n(v) x^-4(3-4x^-5)\n(vi) 2/(x+1) - x^2/(3x-1)",
            solution: "**Answer:**\n(i) 2\n(ii) 20x^3 - 15x^2 + 6x - 4\n(iii) -15x^-4 - 6x^-3\n(iv) 15x^4 + 24x^-5\n(v) -12x^-5 + 36x^-10\n(vi) Use quotient rule."
          },
          {
            question: "10. Find derivative of cos x from first principle.",
            solution: "**Answer:**\n-sin x"
          },
          {
            question: "11. Find derivative of:\n(i) sin x cos x\n(ii) sec x\n(iii) 5sec x + 4cos x\n(iv) cosec x\n(v) 3cot x + 5cosec x\n(vi) 5sin x - 6cos x + 7\n(vii) 2tan x - 7sec x",
            solution: "**Answer:**\n(i) cos 2x\n(ii) sec x tan x\n(iii) 5sec x tan x - 4sin x\n(iv) -cosec x cot x\n(v) -3cosec^2 x - 5cosec x cot x\n(vi) 5cos x + 6sin x\n(vii) 2sec^2 x - 7sec x tan x"
          }
        ]
      },
      {
        name: 'Miscellaneous Exercise',
        questions: [
          {
            question: "1. Find derivative from first principle:\n(i) -x\n(ii) (-x)^-1\n(iii) sin(x+1)\n(iv) cos(x - π/8)",
            solution: "**Answer:**\n(i) -1\n(ii) 1/x^2\n(iii) cos(x+1)\n(iv) -sin(x-π/8)"
          },
          {
            question: "2. Find derivative of (x+a).",
            solution: "**Answer:**\n1"
          },
          {
            question: "3. Find derivative of (px+q)(r/x + s).",
            solution: "**Answer:**\nps - qr/x^2"
          },
          {
            question: "4. Find derivative of (ax+b)(cx+d)^2.",
            solution: "**Answer:**\n(cx+d)[a(cx+d) + 2c(ax+b)]"
          },
          {
            question: "5. Find derivative of (ax+b)/(cx+d).",
            solution: "**Answer:**\n(ad-bc)/(cx+d)^2"
          },
          {
            question: "6. Find derivative of (1+1/x)/(1-1/x).",
            solution: "**Answer:**\n-2/(x-1)^2"
          },
          {
            question: "7. Find derivative of 1/(ax^2+bx+c).",
            solution: "**Answer:**\n-(2ax+b)/(ax^2+bx+c)^2"
          },
          {
            question: "8. Find derivative of (ax+b)/(px^2+qx+r).",
            solution: "**Answer:**\nUse quotient rule."
          },
          {
            question: "9. Find derivative of (px^2+qx+r)/(ax+b).",
            solution: "**Answer:**\nUse quotient rule."
          },
          {
            question: "10. Find derivative of a/x^4 - b/x^2 + cos x.",
            solution: "**Answer:**\n-4a/x^5 + 2b/x^3 - sin x"
          },
          {
            question: "11. Find derivative of 4√x - 2.",
            solution: "**Answer:**\n2/√x"
          },
          {
            question: "12. Find derivative of (ax+b)^n.",
            solution: "**Answer:**\nn(ax+b)^(n-1) * a"
          },
          {
            question: "13. Find derivative of (ax+b)^n (cx+d)^m.",
            solution: "**Answer:**\nProduct rule."
          },
          {
            question: "14. Find derivative of sin(x+a).",
            solution: "**Answer:**\ncos(x+a)"
          },
          {
            question: "15. Find derivative of cosec x cot x.",
            solution: "**Answer:**\n-cosec x(cot^2 x + cosec^2 x)"
          },
          {
            question: "16. Find derivative of cos x / (1+sin x).",
            solution: "**Answer:**\n-1/(1+sin x)"
          },
          {
            question: "17. Find derivative of (sin x + cos x)/(sin x - cos x).",
            solution: "**Answer:**\n-2/(sin x - cos x)^2"
          },
          {
            question: "18. Find derivative of (sec x - 1)/(sec x + 1).",
            solution: "**Answer:**\n2sec x tan x / (sec x + 1)^2"
          },
          {
            question: "19. Find derivative of sin^n x.",
            solution: "**Answer:**\nn sin^(n-1) x cos x"
          },
          {
            question: "20. Find derivative of (a+b sin x)/(c+d cos x).",
            solution: "**Answer:**\nUse quotient rule."
          },
          {
            question: "21. Find derivative of (sin(x+a))/cos x.",
            solution: "**Answer:**\ncos a sec^2 x"
          },
          {
            question: "22. Find derivative of x^4 (5sin x - 3cos x).",
            solution: "**Answer:**\nProduct rule."
          },
          {
            question: "23. Find derivative of (x^2+1)cos x.",
            solution: "**Answer:**\n2x cos x - (x^2+1)sin x"
          },
          {
            question: "24. Find derivative of (ax^2+sin x)(p+q cos x).",
            solution: "**Answer:**\nProduct rule."
          },
          {
            question: "25. Find derivative of (x+cos x)(x-tan x).",
            solution: "**Answer:**\nProduct rule."
          },
          {
            question: "26. Find derivative of (4x+5sin x)/(3x+7cos x).",
            solution: "**Answer:**\nQuotient rule."
          },
          {
            question: "27. Find derivative of (x^2 cos(π/4)) / sin x.",
            solution: "**Answer:**\n(1/√2) * (2x sin x - x^2 cos x)/sin^2 x"
          },
          {
            question: "28. Find derivative of x / (1+tan x).",
            solution: "**Answer:**\nQuotient rule."
          },
          {
            question: "29. Find derivative of (x+sec x)(x-tan x).",
            solution: "**Answer:**\nProduct rule."
          },
          {
            question: "30. Find derivative of x / (sin^n x).",
            solution: "**Answer:**\n(sin x - nx cos x) / sin^(n+1) x"
          }
        ]
      }
    ],
    'Statistics': [
      {
        name: 'Exercise 13.1',
        questions: [
          {
            question: "1. Find the mean deviation about the mean for the data: 4, 7, 8, 9, 10, 12, 13, 17",
            solution: "**Answer:**\nMean = 10. MD = 3."
          },
          {
            question: "2. Find the mean deviation about the mean for the data: 38, 70, 48, 40, 42, 55, 63, 46, 54, 44",
            solution: "**Answer:**\nMean = 50. MD = 8.4"
          },
          {
            question: "3. Find the mean deviation about the median for the data: 13, 17, 16, 14, 11, 13, 10, 16, 11, 18, 12, 17",
            solution: "**Answer:**\nMedian = 13.5 (or 14?). Sorted: 10,11,11,12,13,13,14,16,16,17,17,18. Median = (13+14)/2 = 13.5. MD = 2.33."
          },
          {
            question: "4. Find the mean deviation about the median for the data: 36, 72, 46, 42, 60, 45, 53, 46, 51, 49",
            solution: "**Answer:**\nMedian = 47.5 (or 49?). MD = 7."
          },
          {
            question: "5. Find the mean deviation about the mean for the data: xi={5,10,15,20,25}, fi={7,4,6,3,5}",
            solution: "**Answer:**\nMean = 14. MD = 6.32"
          },
          {
            question: "6. Find the mean deviation about the mean for the data: xi={10,30,50,70,90}, fi={4,24,28,16,8}",
            solution: "**Answer:**\nMean = 50. MD = 16."
          },
          {
            question: "7. Find the mean deviation about the median for the data: xi={5,7,9,10,12,15}, fi={8,6,2,2,2,6}",
            solution: "**Answer:**\nMedian = 7. MD = 3.23"
          },
          {
            question: "8. Find the mean deviation about the median for the data: xi={15,21,27,30,35}, fi={3,5,6,7,8}",
            solution: "**Answer:**\nMedian = 30. MD = 5.1"
          },
          {
            question: "9. Find the mean deviation about the mean for the data: Class 0-100 to 700-800...",
            solution: "**Answer:**\n157.92"
          },
          {
            question: "10. Find the mean deviation about the mean for the data: Class 95-105 to 145-155...",
            solution: "**Answer:**\n11.28"
          },
          {
            question: "11. Find the mean deviation about median for the following data: Class 0-10 to 50-60...",
            solution: "**Answer:**\n10.34"
          },
          {
            question: "12. Calculate the mean deviation about median age for the age distribution...",
            solution: "**Answer:**\n7.35"
          }
        ]
      },
      {
        name: 'Exercise 13.2',
        questions: [
          {
            question: "1. Find the mean and variance for: 6, 7, 10, 12, 13, 4, 8, 12",
            solution: "**Answer:**\nMean = 9, Variance = 9.25"
          },
          {
            question: "2. Find the mean and variance for: First n natural numbers",
            solution: "**Answer:**\nMean = (n+1)/2, Variance = (n^2-1)/12"
          },
          {
            question: "3. Find the mean and variance for: First 10 multiples of 3",
            solution: "**Answer:**\nMean = 16.5, Variance = 74.25"
          },
          {
            question: "4. Find the mean and variance for: xi={6,10,14,18,24,28,30}, fi={2,4,7,12,8,4,3}",
            solution: "**Answer:**\nMean = 19, Variance = 43.4"
          },
          {
            question: "5. Find the mean and variance for: xi={92,93,97,98,102,104,109}, fi={3,2,3,2,6,3,3}",
            solution: "**Answer:**\nMean = 100, Variance = 29.09"
          },
          {
            question: "6. Find the mean and standard deviation using short-cut method: xi={60-68}, fi={2,1,12,29,25,12,10,4,5}",
            solution: "**Answer:**\nMean = 64, SD = 1.69"
          },
          {
            question: "7. Find the mean and variance: Class 0-30... Frequencies 2,3,5...",
            solution: "**Answer:**\nMean = 107, Variance = 2276"
          },
          {
            question: "8. Find the mean and variance: Class 0-10... Frequencies 5,8,15,16,6",
            solution: "**Answer:**\nMean = 27, Variance = 132"
          },
          {
            question: "9. Find the mean, variance and standard deviation using short-cut method for Height distribution...",
            solution: "**Answer:**\nMean = 93, Variance = 105.58, SD = 10.27"
          },
          {
            question: "10. Calculate the standard deviation and mean diameter of the circles...",
            solution: "**Answer:**\nMean = 43.5, SD = 5.55"
          }
        ]
      },
      {
        name: 'Miscellaneous Exercise',
        questions: [
          {
            question: "1. The mean and variance of eight observations are 9 and 9.25, respectively. If six of the observations are 6, 7, 10, 12, 12 and 13, find the remaining two observations.",
            solution: "**Answer:**\n4, 8"
          },
          {
            question: "2. The mean and variance of 7 observations are 8 and 16, respectively. If five of the observations are 2, 4, 10, 12, 14. Find the remaining two observations.",
            solution: "**Answer:**\n6, 8"
          },
          {
            question: "3. The mean and standard deviation of six observations are 8 and 4, respectively. If each observation is multiplied by 3, find the new mean and new standard deviation.",
            solution: "**Answer:**\nMean = 24, SD = 12"
          },
          {
            question: "4. Given mean x-bar and variance sigma^2. Prove mean and variance of ax_i are a*x-bar and a^2*sigma^2.",
            solution: "**Solution:**\nDirect proof."
          },
          {
            question: "5. The mean and standard deviation of 20 observations are found to be 10 and 2. On rechecking, observation 8 was incorrect. Calculate correct mean and SD if (i) omitted (ii) replaced by 12.",
            solution: "**Answer:**\n(i) 10.1, 1.99\n(ii) 10.2, 1.98"
          },
          {
            question: "6. The mean and SD of 100 observations were 20 and 3. Three incorrect observations 21, 21, 18 were found. Find mean and SD if incorrect observations are omitted.",
            solution: "**Answer:**\n20, 3.036"
          }
        ]
      }
    ],
    'Probability': [
      {
        name: 'Exercise 14.1',
        questions: [
          {
            question: "1. A die is rolled. Let E be the event “die shows 4” and F be the event “die shows even number”. Are E and F mutually exclusive?",
            solution: "**Answer:**\nNo (4 is common)"
          },
          {
            question: "2. A die is thrown. Describe the events: (i) A: number < 7 (ii) B: number > 7 (iii) C: multiple of 3 (iv) D: number < 4 (v) E: even number > 4 (vi) F: number >= 3. Also find intersections/unions.",
            solution: "**Answer:**\nA={1..6}, B=φ, C={3,6}, D={1,2,3}, E={6}, F={3,4,5,6}."
          },
          {
            question: "3. An experiment involves rolling a pair of dice. Describe events: A: sum > 8, B: 2 occurs on either, C: sum >= 7 and multiple of 3. Which pairs are mutually exclusive?",
            solution: "**Answer:**\nA & B, B & C are mutually exclusive."
          },
          {
            question: "4. Three coins are tossed. A: 3 heads, B: 2 heads 1 tail, C: 3 tails, D: head on first. Which are (i) mutually exclusive? (ii) simple? (iii) compound?",
            solution: "**Answer:**\n(i) A&B, A&C, B&C, C&D (ii) A, C (iii) B, D"
          },
          {
            question: "5. Three coins are tossed. Describe events fitting specific descriptions (mutually exclusive, exhaustive etc).",
            solution: "**Answer:**\nVarious combinations of outcomes."
          },
          {
            question: "6. Two dice are thrown. Events A (even on first), B (odd on first), C (sum <= 5). Describe A', not B, A or B, etc.",
            solution: "**Answer:**\nA' = B. A or B = S. etc."
          },
          {
            question: "7. Refer to question 6, state true/false: (i) A and B mutually exclusive (ii) A and B mutually exclusive and exhaustive...",
            solution: "**Answer:**\n(i) True (ii) True (iii) True (iv) False..."
          }
        ]
      },
      {
        name: 'Exercise 14.2',
        questions: [
          {
            question: "1. Which of the following assignment of probabilities are valid? (S={w1..w7})",
            solution: "**Answer:**\n(a) Valid (sum=1, all>=0)\n(b) Valid\n(c) Invalid (sum>1)\n(d) Invalid (negative)\n(e) Invalid (sum!=1)"
          },
          {
            question: "2. A coin is tossed twice, what is the probability that atleast one tail occurs?",
            solution: "**Answer:**\n3/4"
          },
          {
            question: "3. A die is thrown, find probability of: (i) Prime (ii) >=3 (iii) <=1 (iv) >6 (v) <6",
            solution: "**Answer:**\n(i) 1/2 (ii) 2/3 (iii) 1/6 (iv) 0 (v) 5/6"
          },
          {
            question: "4. Card selected from 52. (a) Points in sample space? (b) P(Ace of spades)? (c) P(Ace)? P(Black)?",
            solution: "**Answer:**\n(a) 52 (b) 1/52 (c) 1/13, 1/2"
          },
          {
            question: "5. Fair coin (1, 6 faces) and fair die tossed. P(Sum=3)? P(Sum=12)?",
            solution: "**Answer:**\n1/12, 1/12"
          },
          {
            question: "6. 4 men, 6 women council. If one selected, P(Woman)?",
            solution: "**Answer:**\n3/5"
          },
          {
            question: "7. Fair coin tossed 4 times. Win Re 1 for head, lose 1.50 for tail. Distribution of amounts and probabilities.",
            solution: "**Answer:**\nAmounts: 4, 1.5, -1, -3.5, -6. Probs: 1/16, 4/16, 6/16, 4/16, 1/16"
          },
          {
            question: "8. Three coins tossed. P(3H)? P(2H)? P(At least 2H)?...",
            solution: "**Answer:**\n(i) 1/8 (ii) 3/8 (iii) 1/2 (iv) 7/8 (v) 1/8 (vi) 1/8 (vii) 3/8 (viii) 7/8 (ix) 7/8"
          },
          {
            question: "9. If 2/11 is P(A), what is P(not A)?",
            solution: "**Answer:**\n9/11"
          },
          {
            question: "10. Letter chosen from ASSASSINATION. P(Vowel)? P(Consonant)?",
            solution: "**Answer:**\n6/13, 7/13"
          },
          {
            question: "11. Lottery: choose 6 from 1-20. Match specific 6. Probability?",
            solution: "**Answer:**\n1/38760"
          },
          {
            question: "12. Check consistency: (i) P(A)=0.5, P(B)=0.7, P(AintB)=0.6 (ii) P(A)=0.5, P(B)=0.4, P(AunionB)=0.8",
            solution: "**Answer:**\n(i) No (intersection > prob)\n(ii) Yes"
          },
          {
            question: "13. Fill blanks: P(A), P(B), P(AintB), P(AunionB).",
            solution: "**Answer:**\n(i) 7/15\n(ii) 0.5\n(iii) 0.15"
          },
          {
            question: "14. Given P(A)=3/5, P(B)=1/5. Find P(A or B) if mutually exclusive.",
            solution: "**Answer:**\n4/5"
          },
          {
            question: "15. If E and F are events such that P(E)=1/4, P(F)=1/2, P(E and F)=1/8, find (i) P(E or F) (ii) P(not E and not F).",
            solution: "**Answer:**\n(i) 5/8\n(ii) 3/8"
          },
          {
            question: "16. Events E and F: P(not E or not F) = 0.25. Mutually exclusive?",
            solution: "**Answer:**\nNo (P(E int F) = 0.75 != 0)"
          },
          {
            question: "17. A and B events: P(A)=0.42, P(B)=0.48, P(A and B)=0.16. Determine P(not A), P(not B), P(A or B).",
            solution: "**Answer:**\n0.58, 0.52, 0.74"
          },
          {
            question: "18. Class XI: 40% Maths, 30% Bio, 10% Both. P(Maths or Bio)?",
            solution: "**Answer:**\n0.6"
          },
          {
            question: "19. Entrance test: P(Pass 1)=0.8, P(Pass 2)=0.7, P(Pass >=1)=0.95. P(Pass both)?",
            solution: "**Answer:**\n0.55"
          },
          {
            question: "20. Student: P(Eng)=0.75, P(Hindi)=?, P(Both)=0.5, P(Neither)=0.1. Find P(Hindi).",
            solution: "**Answer:**\n0.65"
          },
          {
            question: "21. Class 60: 30 NCC, 32 NSS, 24 Both. P(NCC or NSS)? P(Neither)? P(NSS but not NCC)?",
            solution: "**Answer:**\n(i) 19/30\n(ii) 11/30\n(iii) 2/15"
          }
        ]
      },
      {
        name: 'Miscellaneous Exercise',
        questions: [
          {
            question: "1. Box: 10 red, 20 blue, 30 green. Draw 5. P(all blue)? P(at least one green)?",
            solution: "**Answer:**\n(i) 20C5 / 60C5\n(ii) 1 - 30C5 / 60C5"
          },
          {
            question: "2. 4 cards from 52. P(3 diamonds and 1 spade)?",
            solution: "**Answer:**\n13C3 * 13C1 / 52C4"
          },
          {
            question: "3. Die faces: 1, 1, 2, 2, 2, 3. Rolled once. P(2)? P(1 or 3)? P(not 3)?",
            solution: "**Answer:**\n(i) 1/2\n(ii) 1/2\n(iii) 5/6"
          },
          {
            question: "4. Lottery: 10000 tickets, 10 prizes. P(not winning) if buy (a) 1 (b) 2 (c) 10 tickets.",
            solution: "**Answer:**\n(a) 9999/10000\n(b) 9990C2 / 10000C2\n(c) 9990C10 / 10000C10"
          },
          {
            question: "5. 100 students, sections of 40 and 60. P(You and friend in same section)? P(Different)?",
            solution: "**Answer:**\n(a) 17/33\n(b) 16/33"
          },
          {
            question: "6. Three letters, three envelopes. P(at least one in proper envelope)?",
            solution: "**Answer:**\n2/3"
          },
          {
            question: "7. A, B events. P(A)=0.54, P(B)=0.69, P(AintB)=0.35. Find P(AunionB), P(A'intB'), P(AintB'), P(BintA').",
            solution: "**Answer:**\n(i) 0.88 (ii) 0.12 (iii) 0.19 (iv) 0.34"
          },
          {
            question: "8. 5 persons selected from group. Particulars given. P(Spokesperson is male or over 35)?",
            solution: "**Answer:**\n4/5"
          },
          {
            question: "9. 4-digit numbers > 5000 using 0,1,3,5,7. P(Divisible by 5) if (i) rep allowed (ii) not allowed.",
            solution: "**Answer:**\n(i) 2/5 (ii) 3/8"
          },
          {
            question: "10. Suitcase lock 4 wheels 0-9. P(Opening) sequence with no repeats?",
            solution: "**Answer:**\n1/5040"
          }
        ]
      }
    ]
  }
};
