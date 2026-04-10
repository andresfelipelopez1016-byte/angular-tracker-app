import { trackingReducer, initialTrackingState, TrackingState } from './tracking.reducer';
import { registerClick, resetTracking } from './tracking.actions';

describe('trackingReducer — Pruebas Unitarias (Jasmine)', () => {

  // ─── Estado inicial ───────────────────────────────────────────────────────
  describe('estado inicial', () => {
    it('debe retornar el estado inicial cuando la acción es desconocida', () => {
      const action = { type: '__UNKNOWN__' } as any;
      const state = trackingReducer(undefined, action);
      expect(state).toEqual(initialTrackingState);
    });

    it('el estado inicial debe tener counts vacío', () => {
      expect(initialTrackingState.counts).toEqual({});
    });
  });

  // ─── registerClick ────────────────────────────────────────────────────────
  describe('registerClick', () => {
    it('debe agregar un nuevo tag con count 1 cuando no existía', () => {
      const action = registerClick({ tag: 'btn-cart' });
      const state = trackingReducer(initialTrackingState, action);

      expect(state.counts['btn-cart']).toBe(1);
    });

    it('debe incrementar en 1 el count de un tag existente', () => {
      const stateConTag: TrackingState = {
        counts: { 'btn-cart': 3 }
      };
      const action = registerClick({ tag: 'btn-cart' });
      const state = trackingReducer(stateConTag, action);

      expect(state.counts['btn-cart']).toBe(4);
    });

    it('debe mantener otros tags intactos al agregar uno nuevo', () => {
      const estadoPrevio: TrackingState = {
        counts: { 'nav-home': 5, 'btn-search': 2 }
      };
      const action = registerClick({ tag: 'btn-cart' });
      const state = trackingReducer(estadoPrevio, action);

      expect(state.counts['nav-home']).toBe(5);
      expect(state.counts['btn-search']).toBe(2);
      expect(state.counts['btn-cart']).toBe(1);
    });

    it('debe NO mutar el estado original (función pura)', () => {
      const original: TrackingState = { counts: { 'btn-cart': 1 } };
      const originalRef = original.counts;
      const action = registerClick({ tag: 'btn-cart' });

      trackingReducer(original, action);

      // El objeto original no debe haber cambiado
      expect(original.counts).toBe(originalRef);
      expect(original.counts['btn-cart']).toBe(1);
    });

    it('debe manejar múltiples tags distintos de forma independiente', () => {
      let state = initialTrackingState;
      state = trackingReducer(state, registerClick({ tag: 'A' }));
      state = trackingReducer(state, registerClick({ tag: 'B' }));
      state = trackingReducer(state, registerClick({ tag: 'A' }));
      state = trackingReducer(state, registerClick({ tag: 'A' }));

      expect(state.counts['A']).toBe(3);
      expect(state.counts['B']).toBe(1);
    });
  });

  // ─── resetTracking ────────────────────────────────────────────────────────
  describe('resetTracking', () => {
    it('debe reiniciar counts a un objeto vacío', () => {
      const estadoConDatos: TrackingState = {
        counts: { 'btn-cart': 5, 'nav-home': 12, 'marker-1': 3 }
      };
      const action = resetTracking();
      const state = trackingReducer(estadoConDatos, action);

      expect(state.counts).toEqual({});
    });

    it('debe retornar el estado inicial exacto después de reset', () => {
      const estadoConDatos: TrackingState = {
        counts: { 'any-tag': 99 }
      };
      const state = trackingReducer(estadoConDatos, resetTracking());

      expect(state).toEqual(initialTrackingState);
    });

    it('debe NO mutar el estado previo al resetear (función pura)', () => {
      const estadoPrevio: TrackingState = {
        counts: { 'btn-cart': 7 }
      };
      const refPrevia = estadoPrevio.counts;

      trackingReducer(estadoPrevio, resetTracking());

      expect(estadoPrevio.counts).toBe(refPrevia);
      expect(estadoPrevio.counts['btn-cart']).toBe(7);
    });
  });

  // ─── Verificación de inmutabilidad general ────────────────────────────────
  describe('inmutabilidad (funciones puras)', () => {
    it('cada acción debe retornar una NUEVA referencia de estado', () => {
      const prev: TrackingState = { counts: {} };
      const next = trackingReducer(prev, registerClick({ tag: 'x' }));
      expect(next).not.toBe(prev);
    });

    it('reset también debe retornar una nueva referencia', () => {
      const prev: TrackingState = { counts: { x: 1 } };
      const next = trackingReducer(prev, resetTracking());
      expect(next).not.toBe(prev);
    });
  });
});
