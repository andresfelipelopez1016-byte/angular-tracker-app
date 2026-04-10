import { Component, OnInit, OnDestroy } from '@angular/core';
import { trigger, state, style, animate, transition } from '@angular/animations';

export interface MapMarker {
  id: number;
  lng: number;
  lat: number;
  label: string;
  description: string;
}

@Component({
  selector: 'app-map',
  templateUrl: './map.component.html',
  styleUrls: ['./map.component.scss'],
  animations: [
    trigger('popoverAnim', [
      transition(':enter', [
        style({ opacity: 0, transform: 'scale(0.8) translateY(10px)' }),
        animate('200ms ease-out', style({ opacity: 1, transform: 'scale(1) translateY(0)' }))
      ]),
      transition(':leave', [
        animate('150ms ease-in', style({ opacity: 0, transform: 'scale(0.8) translateY(10px)' }))
      ])
    ]),
    trigger('markerBounce', [
      state('normal', style({ transform: 'translateY(0)' })),
      state('active', style({ transform: 'translateY(-6px)' })),
      transition('normal <=> active', animate('200ms ease-in-out'))
    ])
  ]
})
export class MapComponent implements OnInit, OnDestroy {
  mapboxToken = 'pk.eyJ1IjoiZXhhbXBsZXVzZXIiLCJhIjoiY2xleGFtcGxlMDAwMDAwMDAwMDAwMDAwMCJ9.example';

  markers: MapMarker[] = [
    {
      id: 1,
      lng: -76.5225,
      lat: 3.4516,
      label: '📍 Cali, Colombia',
      description: 'Valle del Cauca — Ciudad de la Salsa 🎶'
    },
    {
      id: 2,
      lng: -74.0721,
      lat: 4.7110,
      label: '📍 Bogotá',
      description: 'Capital de Colombia, 2600m sobre el nivel del mar'
    },
    {
      id: 3,
      lng: -75.5636,
      lat: 6.2442,
      label: '📍 Medellín',
      description: 'La ciudad de la eterna primavera 🌸'
    }
  ];

  selectedMarker: MapMarker | null = null;
  markerStates: { [id: number]: 'normal' | 'active' } = {};

  mapCenter: [number, number] = [-76.5225, 3.4516];
  mapZoom = 5;

  ngOnInit(): void {
    this.markers.forEach(m => (this.markerStates[m.id] = 'normal'));
  }

  ngOnDestroy(): void {}

  onMarkerClick(marker: MapMarker): void {
    if (this.selectedMarker?.id === marker.id) {
      this.selectedMarker = null;
      this.markerStates[marker.id] = 'normal';
    } else {
      if (this.selectedMarker) {
        this.markerStates[this.selectedMarker.id] = 'normal';
      }
      this.selectedMarker = marker;
      this.markerStates[marker.id] = 'active';
    }
  }

  closePopover(): void {
    if (this.selectedMarker) {
      this.markerStates[this.selectedMarker.id] = 'normal';
      this.selectedMarker = null;
    }
  }
}
