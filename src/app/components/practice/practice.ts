import { Component, ChangeDetectionStrategy, OnInit, signal, computed } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProblemService, Problem, ProblemSet } from '../../services/problem.service';

@Component({
  selector: 'app-practice',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './practice.html',
  styleUrl: './practice.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PracticeComponent implements OnInit {
  protected readonly score = signal(0);
  protected readonly problems = signal<Problem[]>([]);
  protected readonly currentIndex = signal(0);
  protected readonly userAnswer = signal('');
  protected readonly feedback = signal<{ type: 'success' | 'error' | null; message: string }>({ type: null, message: '' });
  protected readonly isComplete = signal(false);
  protected readonly set = signal<ProblemSet | null>(null);

  protected readonly currentProblem = computed(() => this.problems()[this.currentIndex()]);
  protected readonly progressPercentage = computed(() => {
    const total = this.problems().length;
    return total > 0 ? Math.round(((this.currentIndex() + 1) / total) * 100) : 0;
  });

  constructor(
    private problemService: ProblemService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit() {
    this.route.params.subscribe(params => {
      const set = params['set'] as ProblemSet;
      if (set && ['A', 'B', 'C', 'D'].includes(set)) {
        this.set.set(set);
        this.loadSet(set);
      } else {
        this.router.navigate(['/']);
      }
    });
  }

  private loadSet(set: ProblemSet) {
    this.score.set(0);
    this.currentIndex.set(0);
    this.userAnswer.set('');
    this.feedback.set({ type: null, message: '' });
    this.isComplete.set(false);
    this.problems.set(this.problemService.getProblems(set));
  }

  submitAnswer() {
    const answer = parseInt(this.userAnswer(), 10);
    const problem = this.currentProblem();

    if (isNaN(answer)) {
      this.feedback.set({ type: 'error', message: 'Please enter a valid number.' });
      return;
    }

    const correct = answer === problem.num1 * problem.num2;

    if (correct) {
      this.score.update(s => s + 1);
      this.feedback.set({ type: 'success', message: '🎉 Correct!' });

      setTimeout(() => {
        if (this.currentIndex() < this.problems().length - 1) {
          this.currentIndex.update(i => i + 1);
          this.userAnswer.set('');
          this.feedback.set({ type: null, message: '' });
        } else {
          this.isComplete.set(true);
        }
      }, 1000);
    } else {
      this.feedback.set({ type: 'error', message: '❌ Try again!' });
    }
  }

  tryAgain() {
    const currentSet = this.set();
    if (currentSet) {
      this.loadSet(currentSet);
    }
  }

  goHome() {
    this.router.navigate(['/']);
  }

  handleKeyPress(event: KeyboardEvent) {
    if (event.key === 'Enter') {
      this.submitAnswer();
    }
  }
}
