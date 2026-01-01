import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IconComponent } from './icon.component';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule, IconComponent],
  template: `
    <footer class="bg-legal-900 text-white border-t border-legal-800">
      <div class="container mx-auto px-6 py-16">
        <div class="grid grid-cols-1 md:grid-cols-4 gap-12">
          
          <div class="col-span-1 md:col-span-1">
            <h2 class="font-serif text-2xl font-bold text-white mb-6">
              Kaushik Das <br/> <span class="text-legal-accent">& Associates</span>
            </h2>
            <p class="text-slate-400 text-sm leading-relaxed mb-6">
              Delivering justice with integrity, excellence, and dedication. Your trusted legal partners in India.
            </p>
            <div class="flex gap-4">
              <a href="#" class="text-slate-400 hover:text-white transition-colors"><app-icon name="facebook" [size]="20"></app-icon></a>
              <a href="#" class="text-slate-400 hover:text-white transition-colors"><app-icon name="twitter" [size]="20"></app-icon></a>
              <a href="#" class="text-slate-400 hover:text-white transition-colors"><app-icon name="linkedin" [size]="20"></app-icon></a>
              <a href="#" class="text-slate-400 hover:text-white transition-colors"><app-icon name="instagram" [size]="20"></app-icon></a>
            </div>
          </div>

          <div>
            <h4 class="font-bold text-lg mb-6">Practice Areas</h4>
            <ul class="space-y-3 text-sm text-slate-400">
              <li><a href="#practice-areas" class="hover:text-legal-accent transition-colors">Civil Litigation</a></li>
              <li><a href="#practice-areas" class="hover:text-legal-accent transition-colors">Criminal Defense</a></li>
              <li><a href="#practice-areas" class="hover:text-legal-accent transition-colors">Corporate Law</a></li>
              <li><a href="#practice-areas" class="hover:text-legal-accent transition-colors">Family Law</a></li>
              <li><a href="#practice-areas" class="hover:text-legal-accent transition-colors">Real Estate</a></li>
              <li><a href="#practice-areas" class="hover:text-legal-accent transition-colors">Intellectual Property</a></li>
            </ul>
          </div>

          <div>
            <h4 class="font-bold text-lg mb-6">Quick Links</h4>
            <ul class="space-y-3 text-sm text-slate-400">
              <li><a href="#home" class="hover:text-legal-accent transition-colors">Home</a></li>
              <li><a href="#about" class="hover:text-legal-accent transition-colors">About Us</a></li>
              <li><a href="#team" class="hover:text-legal-accent transition-colors">Our Team</a></li>
              <li><a href="#contact" class="hover:text-legal-accent transition-colors">Contact</a></li>
              <li><a href="#" class="hover:text-legal-accent transition-colors">Blog</a></li>
              <li><a href="#" class="hover:text-legal-accent transition-colors">Privacy Policy</a></li>
            </ul>
          </div>

          <div>
            <h4 class="font-bold text-lg mb-6">Newsletter</h4>
            <p class="text-slate-400 text-sm mb-4">Subscribe for latest legal updates and firm news.</p>
            <form class="flex gap-2" (submit)="$event.preventDefault()">
              <input 
                type="email" 
                placeholder="Your email" 
                class="bg-legal-800 border-none rounded-lg px-4 py-2 text-sm text-white focus:ring-2 focus:ring-legal-accent w-full"
              />
              <button class="bg-legal-accent px-4 py-2 rounded-lg text-white font-bold hover:bg-amber-500 transition-colors">
                Go
              </button>
            </form>
          </div>

        </div>
      </div>
      <div class="bg-legal-950 py-6 border-t border-legal-800">
        <div class="container mx-auto px-6 text-center text-slate-500 text-xs">
          &copy; {{ currentYear }} Kaushik Das & Associates. All rights reserved. <br class="md:hidden"/>
          Bar Council of India Rules Disclaimer: This website is for information only.
        </div>
      </div>
    </footer>
  `
})
export class FooterComponent {
  currentYear = new Date().getFullYear();
}
