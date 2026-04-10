import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit {
  title = 'angular-tracker-app';

  ngOnInit(): void {
    console.log('[AppComponent] ngOnInit — Ciclo de vida iniciado');
  }

  ngOnDestroy(): void {
    console.log('[AppComponent] ngOnDestroy — Componente destruido');
  }
}
