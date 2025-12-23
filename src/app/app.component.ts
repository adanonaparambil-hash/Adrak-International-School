import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HeaderComponent } from './components/header/header.component';
import { HeroSectionComponent } from './components/hero-section/hero-section.component';
import { AboutSectionComponent } from './components/about-section/about-section.component';
import { AcademicsSectionComponent } from './components/academics-section/academics-section.component';
import { AdmissionsSectionComponent } from './components/admissions-section/admissions-section.component';
// Removed: EventsSectionComponent - no longer needed
import { ContactSectionComponent } from './components/contact-section/contact-section.component';
import { FooterComponent } from './components/footer/footer.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    HeaderComponent,
    HeroSectionComponent,
    AboutSectionComponent,
    AcademicsSectionComponent,
    AdmissionsSectionComponent,
    // EventsSectionComponent removed
    ContactSectionComponent,
    FooterComponent
  ],
  template: `
    <div class="app-container">
      <app-header></app-header>
      <app-hero-section></app-hero-section>
      <app-about-section></app-about-section>
      <app-academics-section></app-academics-section>
      <app-admissions-section></app-admissions-section>
      <!-- Removed: app-events-section -->
      <app-contact-section></app-contact-section>
      <app-footer></app-footer>
    </div>
  `,
  styles: [`
    .app-container {
      position: relative;
      overflow-x: hidden;
    }
  `]
})
export class AppComponent {
  title = 'Adrak International School, Barka (AISB)';
}