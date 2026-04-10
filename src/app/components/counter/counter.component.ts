import { Component, OnInit, Input, OnChanges, SimpleChanges } from '@angular/core';
import { trigger, state, style, animate, transition } from '@angular/animations';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { AppState } from '../../store/app.state';
import { selectCountsArray, selectTotalClicks } from '../../store/tracking.selectors';
import { resetTracking } from '../../store/tracking.actions';

@Component({
  selector: 'app-counter',
  templateUrl: './counter.component.html',
  styleUrls: ['./counter.component.scss'],
  animations: [
    trigger('countChange', [
      state('idle', style({ transform: 'scale(1)', color: '#e94560' })),
      state('active', style({ transform: 'scale(1.3)', color: '#ff6b35' })),
      transition('idle => active', animate('150ms ease-out')),
      transition('active => idle', animate('300ms ease-in'))
    ]),
    trigger('cardEnter', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateY(20px)' }),
        animate('400ms ease-out', style({ opacity: 1, transform: 'translateY(0)' }))
      ])
    ]),
    trigger('pulse', [
      state('normal', style({ transform: 'scale(1)' })),
      state('pulsed', style({ transform: 'scale(1.08)' })),
      transition('normal <=> pulsed', animate('200ms ease-in-out'))
    ])
  ]
})
export class CounterComponent implements OnInit, OnChanges {
  @Input() highlightTag: string = '';

  counts$!: Observable<{ tag: string; count: number }[]>;
  total$!: Observable<number>;

  animState: { [tag: string]: 'idle' | 'active' } = {};
  pulseState: 'normal' | 'pulsed' = 'normal';
  prevTotal = 0;

  constructor(private store: Store<AppState>) {}

  ngOnInit(): void {
    this.counts$ = this.store.select(selectCountsArray);
    this.total$ = this.store.select(selectTotalClicks);

    this.total$.subscribe(total => {
      if (total !== this.prevTotal) {
        this.prevTotal = total;
        this.pulseState = 'pulsed';
        setTimeout(() => (this.pulseState = 'normal'), 300);
      }
    });

    this.counts$.subscribe(counts => {
      counts.forEach(({ tag }) => {
        if (!this.animState[tag]) this.animState[tag] = 'idle';
        else {
          this.animState[tag] = 'active';
          setTimeout(() => (this.animState[tag] = 'idle'), 400);
        }
      });
    });
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['highlightTag'] && this.highlightTag) {
      this.animState[this.highlightTag] = 'active';
      setTimeout(() => (this.animState[this.highlightTag] = 'idle'), 400);
    }
  }

  reset(): void {
    this.store.dispatch(resetTracking());
  }

  trackByTag(_: number, item: { tag: string }): string {
    return item.tag;
  }
}
