import { createReducer, on } from '@ngrx/store';
import { registerClick, resetTracking } from './tracking.actions';

export interface TrackingState {
  counts: { [tag: string]: number };
}

export const initialTrackingState: TrackingState = {
  counts: {}
};

export const trackingReducer = createReducer(
  initialTrackingState,
  on(registerClick, (state, { tag }) => ({
    ...state,
    counts: {
      ...state.counts,
      [tag]: (state.counts[tag] || 0) + 1
    }
  })),
  on(resetTracking, () => ({
    ...initialTrackingState
  }))
);
