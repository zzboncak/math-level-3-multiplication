import { Injectable, signal } from '@angular/core';

export interface Problem {
  num1: number;
  num2: number;
}

export type ProblemSet = 'A' | 'B' | 'C' | 'D';

@Injectable({
  providedIn: 'root'
})
export class ProblemService {
  private readonly problemsBySet: Record<ProblemSet, Problem[]> = {
    A: [
      { num1: 3, num2: 3 }, { num1: 6, num2: 6 }, { num1: 5, num2: 3 }, { num1: 8, num2: 4 }, { num1: 8, num2: 8 },
      { num1: 3, num2: 4 }, { num1: 5, num2: 5 }, { num1: 9, num2: 9 }, { num1: 6, num2: 4 }, { num1: 3, num2: 5 },
      { num1: 4, num2: 8 }, { num1: 4, num2: 3 }, { num1: 4, num2: 6 }
    ],
    B: [
      { num1: 4, num2: 4 }, { num1: 4, num2: 5 }, { num1: 7, num2: 3 }, { num1: 7, num2: 4 }, { num1: 8, num2: 5 },
      { num1: 8, num2: 7 }, { num1: 9, num2: 3 }, { num1: 9, num2: 4 }, { num1: 9, num2: 5 }, { num1: 5, num2: 4 },
      { num1: 3, num2: 7 }, { num1: 4, num2: 7 }, { num1: 5, num2: 8 }, { num1: 7, num2: 8 }, { num1: 3, num2: 9 },
      { num1: 4, num2: 9 }, { num1: 5, num2: 9 }
    ],
    C: [
      { num1: 5, num2: 6 }, { num1: 5, num2: 7 }, { num1: 6, num2: 3 }, { num1: 6, num2: 8 }, { num1: 7, num2: 6 },
      { num1: 7, num2: 7 }, { num1: 7, num2: 9 }, { num1: 8, num2: 3 }, { num1: 9, num2: 6 }, { num1: 9, num2: 8 },
      { num1: 6, num2: 5 }, { num1: 7, num2: 5 }, { num1: 3, num2: 6 }, { num1: 8, num2: 6 }, { num1: 6, num2: 7 },
      { num1: 9, num2: 7 }, { num1: 3, num2: 8 }, { num1: 6, num2: 9 }, { num1: 8, num2: 9 }
    ],
    D: [
      { num1: 12, num2: 3 }, { num1: 12, num2: 4 }, { num1: 12, num2: 5 }, { num1: 12, num2: 6 }, { num1: 12, num2: 7 },
      { num1: 12, num2: 8 }, { num1: 12, num2: 9 }, { num1: 12, num2: 11 }, { num1: 12, num2: 12 }, { num1: 3, num2: 12 },
      { num1: 4, num2: 12 }, { num1: 5, num2: 12 }, { num1: 6, num2: 12 }, { num1: 7, num2: 12 }, { num1: 8, num2: 12 },
      { num1: 9, num2: 12 }, { num1: 11, num2: 12 }
    ]
  };

  getProblems(set: ProblemSet): Problem[] {
    return this.shuffleArray([...this.problemsBySet[set]]);
  }

  private shuffleArray<T>(array: T[]): T[] {
    for (let i = array.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
  }
}
