import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IconComponent } from './icon.component';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CommonModule, IconComponent],
  template: `
    <div class="relative h-screen min-h-[600px] flex items-center justify-center text-white overflow-hidden" id="home">
      <!-- Background Image Overlay -->
      <div 
        class="absolute inset-0 bg-cover bg-center z-0"
        style="background-image: url('https://picsum.photos/1920/1080?grayscale&blur=2')"
      ></div>
      <div class="absolute inset-0 bg-legal-900/80 z-10"></div>

      <!-- Content -->
      <div class="relative z-20 container mx-auto px-6 text-center">
        <div class="inline-block p-2 px-4 border border-legal-accent/50 rounded-full mb-6 bg-legal-900/50 backdrop-blur-sm animate-fade-in">
            <span class="text-legal-accent uppercase tracking-widest text-xs font-bold">Bhubaneswar • India</span>
        </div>
        <h1 class="font-serif text-5xl md:text-7xl font-bold mb-6 leading-tight max-w-4xl mx-auto drop-shadow-xl">
          Justice Delivered with <br/> <span class="text-legal-accent">Integrity</span> & <span class="text-legal-accent">Excellence</span>
        </h1>
        <p class="text-lg md:text-xl text-slate-300 mb-10 max-w-2xl mx-auto font-light leading-relaxed">
          Kaushik Das & Associates provides top-tier legal representation across India. 
          We specialize in complex litigation, corporate law, and protecting your rights.
        </p>
        <div class="flex flex-col md:flex-row gap-4 justify-center items-center">
          <a 
            href="#contact" 
            class="group bg-legal-accent hover:bg-amber-500 text-white px-8 py-4 rounded-lg font-semibold transition-all duration-300 flex items-center gap-2 shadow-lg shadow-amber-900/20"
          >
            Schedule Consultation
            <app-icon name="arrow-right" [size]="20" className="group-hover:translate-x-1 transition-transform"></app-icon>
          </a>
          <a 
            href="#practice-areas" 
            class="px-8 py-4 rounded-lg font-semibold text-white border border-white/20 hover:bg-white/10 transition-all duration-300 backdrop-blur-sm"
          >
            Our Practice Areas
          </a>
        </div>
      </div>
    </div>
  `
})
export class HeroComponent {}
