import {
  Directive,
  ElementRef,
  OnInit,
  OnDestroy,
  Input
} from '@angular/core';
import { Store } from '@ngrx/store';
import { registerClick } from '../store/tracking.actions';
import { AppState } from '../store/app.state';

@Directive({
  selector: '[appClickTracker]'
})
export class ClickTrackerDirective implements OnInit, OnDestroy {
  @Input('appClickTracker') trackingTag: string = 'default';

  private clickHandler!: () => void;

  constructor(
    private el: ElementRef,
    private store: Store<AppState>
  ) {}

  ngOnInit(): void {
    this.clickHandler = () => {
      const tag = this.el.nativeElement.getAttribute('data-track-tag') || this.trackingTag || 'default';
      console.log(`[ClickTracker] Click registrado en tag: "${tag}"`);
      this.store.dispatch(registerClick({ tag }));
    };
    this.el.nativeElement.addEventListener('click', this.clickHandler);
  }

  ngOnDestroy(): void {
    this.el.nativeElement.removeEventListener('click', this.clickHandler);
  }
}
