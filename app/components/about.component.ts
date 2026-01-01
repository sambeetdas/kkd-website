import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section id="about" class="py-24 bg-legal-900 text-white relative overflow-hidden">
      <div class="container mx-auto px-6 relative z-10">
        <div class="flex flex-col lg:flex-row items-center gap-16">
          
          <div class="lg:w-1/2">
             <div class="relative group">
                <div class="absolute -top-4 -left-4 w-24 h-24 border-t-4 border-l-4 border-legal-accent transition-all duration-500 group-hover:w-32 group-hover:h-32"></div>
                <img 
                  src="images/kaushik_das.jpg" 
                  alt="Kaushik Das, Advocate" 
                  class="rounded-lg shadow-2xl w-full max-w-md mx-auto relative z-10 object-cover aspect-[3/4] object-top grayscale hover:grayscale-0 transition-all duration-500" 
                />
                <div class="absolute -bottom-4 -right-4 w-24 h-24 border-b-4 border-r-4 border-legal-accent transition-all duration-500 group-hover:w-32 group-hover:h-32"></div>
             </div>
          </div>

          <div class="lg:w-1/2">
            <h2 class="text-legal-accent font-bold uppercase tracking-wider text-sm mb-3">About The Advocate</h2>
            <h3 class="font-serif text-4xl md:text-5xl font-bold mb-8">Kaushik Das</h3>
            <div class="space-y-6 text-slate-300 text-lg leading-relaxed font-light">
              <p>
                <strong>Kaushik Das</strong> is a dynamic and results-driven advocate making his mark in the Indian legal landscape. Known for his sharp legal acumen and modern approach to litigation, he specializes in delivering strategic solutions for complex legal challenges.
              </p>
              <p>
                At <em>Kaushik Das & Associates</em>, we believe in a client-first approach. Kaushik combines traditional legal values with contemporary efficiency to ensure that justice is not just sought, but delivered swiftly and effectively.
              </p>
              <blockquote class="border-l-4 border-legal-accent pl-6 italic text-white my-8">
                "Our mission is to make the law accessible and to fight relentlessly for the rights of our clients with unwavering integrity."
              </blockquote>
              <div class="grid grid-cols-2 gap-8 mt-8">
                <div>
                  <h4 class="font-bold text-4xl text-legal-accent mb-1">500+</h4>
                  <p class="text-sm uppercase tracking-wider text-slate-400">Consultations</p>
                </div>
                <div>
                  <h4 class="font-bold text-4xl text-legal-accent mb-1">98%</h4>
                  <p class="text-sm uppercase tracking-wider text-slate-400">Client Satisfaction</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  `
})
export class AboutComponent {}
