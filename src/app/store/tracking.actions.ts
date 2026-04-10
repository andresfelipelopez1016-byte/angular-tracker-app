import { createAction, props } from '@ngrx/store';

export const registerClick = createAction(
  '[Tracker] Register Click',
  props<{ tag: string }>()
);

export const resetTracking = createAction(
  '[Tracker] Reset Tracking'
);
