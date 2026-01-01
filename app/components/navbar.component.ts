import { Component, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IconComponent } from './icon.component';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, IconComponent],
  template: `
    <nav class="fixed w-full z-50 transition-all duration-300" [ngClass]="{'bg-legal-900 shadow-lg py-3': isScrolled, 'bg-transparent py-6': !isScrolled}">
      <div class="container mx-auto px-6 flex justify-between items-center">
        <!-- Logo -->
        <a href="#" class="flex items-center gap-3 group">
          <img src="images/kd_logo.jpg" alt="Kaushik Das & Associates Logo" class="h-12 w-auto rounded group-hover:opacity-80 transition-opacity">
          <div class="text-white">
            <h1 class="font-serif font-bold text-lg leading-none tracking-wide">KAUSHIK DAS</h1>
            <span class="text-xs text-slate-300 uppercase tracking-widest group-hover:text-legal-accent transition-colors">& Associates</span>
          </div>
        </a>

        <!-- Desktop Nav -->
        <div class="hidden md:flex items-center gap-8">
          <a *ngFor="let link of navLinks" 
             [href]="link.href" 
             class="text-sm font-medium text-slate-300 hover:text-white hover:border-b-2 border-legal-accent pb-1 transition-all">
             {{ link.name }}
          </a>
          <a href="#contact" 
             class="bg-legal-accent hover:bg-amber-500 text-white px-5 py-2 rounded-md text-sm font-bold transition-colors shadow-lg shadow-amber-900/20">
            Consult Now
          </a>
        </div>

        <!-- Mobile Toggle -->
        <button class="md:hidden text-white" (click)="mobileMenuOpen = !mobileMenuOpen">
          <app-icon [name]="mobileMenuOpen ? 'x' : 'menu'" [size]="28"></app-icon>
        </button>
      </div>

      <!-- Mobile Menu -->
      <div *ngIf="mobileMenuOpen" class="md:hidden absolute top-full left-0 w-full bg-legal-900 border-t border-legal-800 shadow-xl">
        <div class="flex flex-col p-6 space-y-4">
          <a *ngFor="let link of navLinks" 
             [href]="link.href" 
             class="text-slate-300 hover:text-legal-accent text-lg font-medium"
             (click)="mobileMenuOpen = false">
             {{ link.name }}
          </a>
          <a href="#contact" 
             class="bg-legal-accent text-center text-white py-3 rounded-lg font-bold"
             (click)="mobileMenuOpen = false">
            Book Consultation
          </a>
        </div>
      </div>
    </nav>
  `
})
export class NavbarComponent {
  isScrolled = false;
  mobileMenuOpen = false;

  navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Practice Areas', href: '#practice-areas' },
    { name: 'About', href: '#about' },
    { name: 'Contact', href: '#contact' },
  ];

  @HostListener('window:scroll', [])
  onWindowScroll() {
    this.isScrolled = window.scrollY > 20;
  }
}
