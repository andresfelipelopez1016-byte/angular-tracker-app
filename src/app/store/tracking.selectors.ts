import { createFeatureSelector, createSelector } from '@ngrx/store';
import { TrackingState } from './tracking.reducer';

export const selectTrackingState = createFeatureSelector<TrackingState>('tracking');

export const selectAllCounts = createSelector(
  selectTrackingState,
  (state) => state.counts
);

export const selectCountsArray = createSelector(
  selectAllCounts,
  (counts) => Object.entries(counts).map(([tag, count]) => ({ tag, count }))
);

export const selectTotalClicks = createSelector(
  selectAllCounts,
  (counts) => Object.values(counts).reduce((a, b) => a + b, 0)
);
