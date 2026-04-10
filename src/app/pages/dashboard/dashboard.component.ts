import { Component, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { AppState } from '../../store/app.state';
import { selectCountsArray, selectTotalClicks } from '../../store/tracking.selectors';
import { trigger, transition, style, animate } from '@angular/animations';

export interface CountItem {
  tag: string;
  count: number;
}

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss'],
  animations: [
    trigger('fadeIn', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateY(30px)' }),
        animate('500ms ease-out', style({ opacity: 1, transform: 'translateY(0)' }))
      ])
    ]),
    trigger('barGrow', [
      transition(':enter', [
        style({ width: '0%' }),
        animate('600ms 200ms ease-out')
      ])
    ])
  ]
})
export class DashboardComponent implements OnInit {
  counts$!: Observable<CountItem[]>;
  total$!: Observable<number>;

  constructor(private store: Store<AppState>) {}

  ngOnInit(): void {
    this.counts$ = this.store.select(selectCountsArray);
    this.total$ = this.store.select(selectTotalClicks);
  }

  getMax(counts: CountItem[]): number {
    return Math.max(...counts.map(c => c.count), 1);
  }

  getTopTag(counts: CountItem[]): string {
    if (!counts || counts.length === 0) return '—';
    return [...counts].sort((a, b) => b.count - a.count)[0].tag;
  }
}
