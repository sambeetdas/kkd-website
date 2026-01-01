import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NavbarComponent } from './components/navbar.component';
import { HeroComponent } from './components/hero.component';
import { ServicesComponent } from './components/services.component';
import { AboutComponent } from './components/about.component';
import { ContactComponent } from './components/contact.component';
import { FooterComponent } from './components/footer.component';
import { LegalAssistantComponent } from './components/legal-assistant.component';
import { DomSanitizer } from '@angular/platform-browser';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    NavbarComponent,
    HeroComponent,
    ServicesComponent,
    AboutComponent,
    ContactComponent,
    FooterComponent,
    LegalAssistantComponent
  ],
  template: `
    <div class="min-h-screen bg-slate-50 text-slate-900">
      <app-navbar></app-navbar>
      <main>
        <app-hero></app-hero>
        <app-services></app-services>
        <app-about></app-about>
        <app-contact></app-contact>
      </main>
      <app-footer></app-footer>
      <app-legal-assistant></app-legal-assistant>
    </div>
  `
})
export class AppComponent {
  constructor() {}
}
