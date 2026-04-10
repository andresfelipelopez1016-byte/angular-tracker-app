import { Component } from '@angular/core';
import { trigger, transition, style, animate, query, stagger } from '@angular/animations';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss'],
  animations: [
    trigger('listStagger', [
      transition('* => *', [
        query(':enter', [
          style({ opacity: 0, transform: 'translateX(-20px)' }),
          stagger(80, animate('300ms ease-out', style({ opacity: 1, transform: 'translateX(0)' })))
        ], { optional: true })
      ])
    ])
  ]
})
export class HomeComponent {
  buttons = [
    { label: '🛒 Agregar al Carrito', tag: 'btn-cart' },
    { label: '❤️ Favoritos', tag: 'btn-favorite' },
    { label: '🔔 Notificaciones', tag: 'btn-notification' },
    { label: '🔍 Buscar', tag: 'btn-search' },
    { label: '📦 Ver Pedidos', tag: 'btn-orders' }
  ];
}
