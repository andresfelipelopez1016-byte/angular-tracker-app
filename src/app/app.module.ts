import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { StoreModule } from '@ngrx/store';
import { StoreDevtoolsModule } from '@ngrx/store-devtools';
import { NgxMapboxGLModule } from 'ngx-mapbox-gl';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { trackingReducer } from './store/tracking.reducer';
import { ClickTrackerDirective } from './directives/click-tracker.directive';
import { NavbarComponent } from './components/navbar/navbar.component';
import { MapComponent } from './components/map/map.component';
import { CounterComponent } from './components/counter/counter.component';
import { HomeComponent } from './pages/home/home.component';
import { DashboardComponent } from './pages/dashboard/dashboard.component';

@NgModule({
  declarations: [
    AppComponent,
    ClickTrackerDirective,
    NavbarComponent,
    MapComponent,
    CounterComponent,
    HomeComponent,
    DashboardComponent
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    CommonModule,
    RouterModule,
    AppRoutingModule,
    StoreModule.forRoot({ tracking: trackingReducer }),
    StoreDevtoolsModule.instrument({ maxAge: 25 }),
    NgxMapboxGLModule.withConfig({
      accessToken: 'TU_TOKEN_DE_MAPBOX_AQUI'
    })
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule {}
