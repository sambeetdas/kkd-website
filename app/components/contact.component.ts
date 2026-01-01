import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IconComponent } from './icon.component';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, IconComponent],
  template: `
    <section id="contact" class="py-24 bg-slate-50">
      <div class="container mx-auto px-6">
        <div class="text-center mb-16">
          <h2 class="text-legal-accent font-bold uppercase tracking-wider text-sm mb-3">Get in Touch</h2>
          <h3 class="font-serif text-4xl font-bold text-legal-900 mb-6">Schedule a Consultation</h3>
          <p class="text-slate-600 max-w-2xl mx-auto">
            Legal issues can be complex. Let us help you navigate them. Reach out to us today.
          </p>
        </div>

        <div class="flex flex-col lg:flex-row gap-12 max-w-6xl mx-auto">
          
          <!-- Contact Info -->
          <div class="lg:w-1/3 space-y-8">
            <div class="bg-white p-8 rounded-xl shadow-sm border border-slate-100">
               <div class="flex items-start gap-4">
                  <div class="bg-legal-50 p-3 rounded-lg text-legal-accent">
                    <app-icon name="map-pin" [size]="24"></app-icon>
                  </div>
                  <div>
                    <h4 class="font-bold text-legal-900 mb-2">Office Address</h4>
                    <p class="text-slate-600 text-sm leading-relaxed">
                      Plot No. 465,<br/>
                      Saheed Nagar,<br/>
                      Bhubaneswar - 751007
                    </p>
                  </div>
               </div>
            </div>

            <div class="bg-white p-8 rounded-xl shadow-sm border border-slate-100">
               <div class="flex items-start gap-4">
                  <div class="bg-legal-50 p-3 rounded-lg text-legal-accent">
                    <app-icon name="phone" [size]="24"></app-icon>
                  </div>
                  <div>
                    <h4 class="font-bold text-legal-900 mb-2">Phone</h4>
                    <p class="text-slate-600 text-sm hover:text-legal-accent transition-colors">
                      <a href="tel:+917504132636">+91 75041 32636</a>
                    </p>
                  </div>
               </div>
            </div>

            <div class="bg-white p-8 rounded-xl shadow-sm border border-slate-100">
               <div class="flex items-start gap-4">
                  <div class="bg-legal-50 p-3 rounded-lg text-legal-accent">
                    <app-icon name="mail" [size]="24"></app-icon>
                  </div>
                  <div>
                    <h4 class="font-bold text-legal-900 mb-2">Email</h4>
                    <p class="text-slate-600 text-sm hover:text-legal-accent transition-colors">
                      <a href="mailto:kaushik.das33@gmail.com">kaushik.das33@gmail.com</a>
                    </p>
                  </div>
               </div>
            </div>
            
            <div class="bg-white p-8 rounded-xl shadow-sm border border-slate-100">
               <div class="flex items-start gap-4">
                  <div class="bg-legal-50 p-3 rounded-lg text-legal-accent">
                    <app-icon name="clock" [size]="24"></app-icon>
                  </div>
                  <div>
                    <h4 class="font-bold text-legal-900 mb-2">Hours</h4>
                    <p class="text-slate-600 text-sm">
                      Mon - Sat: 10:00 AM - 7:00 PM<br/>
                      Sun: Closed
                    </p>
                  </div>
               </div>
            </div>
          </div>

          <!-- Form -->
          <div class="lg:w-2/3 bg-white p-8 md:p-12 rounded-xl shadow-lg border-t-4 border-legal-accent">
            <form class="space-y-6" (submit)="$event.preventDefault()">
              <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" class="block text-sm font-semibold text-slate-700 mb-2">Full Name</label>
                  <input type="text" id="name" class="w-full px-4 py-3 rounded-lg bg-slate-50 border border-slate-200 focus:border-legal-accent focus:ring-1 focus:ring-legal-accent focus:outline-none transition-all" placeholder="Manas Ranjan" />
                </div>
                <div>
                  <label htmlFor="phone" class="block text-sm font-semibold text-slate-700 mb-2">Phone Number</label>
                  <input type="tel" id="phone" class="w-full px-4 py-3 rounded-lg bg-slate-50 border border-slate-200 focus:border-legal-accent focus:ring-1 focus:ring-legal-accent focus:outline-none transition-all" placeholder="+91 9876543210" />
                </div>
              </div>
              
              <div>
                <label htmlFor="email" class="block text-sm font-semibold text-slate-700 mb-2">Email Address</label>
                <input type="email" id="email" class="w-full px-4 py-3 rounded-lg bg-slate-50 border border-slate-200 focus:border-legal-accent focus:ring-1 focus:ring-legal-accent focus:outline-none transition-all" placeholder="manas@example.com" />
              </div>

              <div>
                <label htmlFor="subject" class="block text-sm font-semibold text-slate-700 mb-2">Case Type</label>
                <select id="subject" class="w-full px-4 py-3 rounded-lg bg-slate-50 border border-slate-200 focus:border-legal-accent focus:ring-1 focus:ring-legal-accent focus:outline-none transition-all text-slate-600">
                  <option>Civil Litigation</option>
                  <option>Criminal Defense</option>
                  <option>Corporate Law</option>
                  <option>Family Dispute</option>
                  <option>Property Matter</option>
                  <option>Other</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" class="block text-sm font-semibold text-slate-700 mb-2">Brief details of your case</label>
                <textarea id="message" rows="4" class="w-full px-4 py-3 rounded-lg bg-slate-50 border border-slate-200 focus:border-legal-accent focus:ring-1 focus:ring-legal-accent focus:outline-none transition-all" placeholder="Please describe your legal issue..."></textarea>
              </div>

              <button class="w-full bg-legal-900 text-white font-bold py-4 rounded-lg hover:bg-legal-800 transition-colors shadow-lg shadow-slate-900/10">
                Send Message
              </button>
              
              <p class="text-xs text-slate-400 text-center mt-4">
                By submitting this form, you agree to our privacy policy. This does not create an attorney-client relationship.
              </p>
            </form>
          </div>

        </div>
      </div>
    </section>
  `
})
export class ContactComponent {}
