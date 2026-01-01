import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IconComponent } from './icon.component';
import { Service } from '../types';

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [CommonModule, IconComponent],
  template: `
    <section id="practice-areas" class="py-24 bg-white">
      <div class="container mx-auto px-6">
        <div class="text-center mb-16">
          <h2 class="text-legal-accent font-bold uppercase tracking-wider text-sm mb-3">Our Expertise</h2>
          <h3 class="font-serif text-4xl font-bold text-legal-900 mb-6">Comprehensive Legal Solutions</h3>
          <p class="text-slate-600 max-w-2xl mx-auto">
            Our team of experienced advocates offers a wide range of legal services tailored to meet the diverse needs of our clients.
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div *ngFor="let service of services" 
            class="group p-8 rounded-xl bg-slate-50 border border-slate-100 hover:border-legal-accent/30 hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
          >
            <div class="w-14 h-14 bg-white rounded-lg shadow-sm flex items-center justify-center text-legal-accent mb-6 group-hover:bg-legal-accent group-hover:text-white transition-colors duration-300">
              <app-icon [name]="service.icon" [size]="28"></app-icon>
            </div>
            <h4 class="font-serif text-xl font-bold text-legal-900 mb-3">{{ service.title }}</h4>
            <p class="text-slate-600 leading-relaxed text-sm">
              {{ service.description }}
            </p>
          </div>
        </div>
      </div>
    </section>
  `
})
export class ServicesComponent {
  services: Service[] = [
    {
      id: 'civil',
      title: 'Civil Litigation',
      description: 'Expert representation in property disputes, recovery suits, and breach of contract cases across all major courts.',
      icon: 'scale'
    },
    {
      id: 'criminal',
      title: 'Criminal Defense',
      description: 'Robust defense for individuals accused of criminal offenses, including bail matters and trials.',
      icon: 'shield'
    },
    {
      id: 'corporate',
      title: 'Corporate Law',
      description: 'Advisory services for mergers, acquisitions, compliance, and commercial dispute resolution.',
      icon: 'building'
    },
    {
      id: 'family',
      title: 'Family Law',
      description: 'Compassionate handling of divorce proceedings, child custody battles, and succession planning.',
      icon: 'users'
    },
    {
      id: 'constitutional',
      title: 'Constitutional Law',
      description: 'Filing Writs (Habeas Corpus, Mandamus, etc.) in High Courts and the Supreme Court of India.',
      icon: 'book'
    },
    {
      id: 'arbitration',
      title: 'Arbitration',
      description: 'Efficient alternative dispute resolution services to resolve commercial conflicts outside the courtroom.',
      icon: 'gavel'
    }
  ];
}
