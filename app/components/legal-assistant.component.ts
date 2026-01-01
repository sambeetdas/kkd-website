import { Component, ViewChild, ElementRef, AfterViewChecked } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IconComponent } from './icon.component';
import { ChatMessage } from '../types';

@Component({
  selector: 'app-legal-assistant',
  standalone: true,
  imports: [CommonModule, FormsModule, IconComponent],
  template: `
    <!-- Floating Action Button -->
    <button
      (click)="toggleOpen()"
      class="fixed bottom-6 right-6 z-50 p-4 rounded-full shadow-lg transition-all duration-300 hover:scale-105 flex items-center justify-center text-white"
      [ngClass]="isOpen ? 'bg-legal-800 rotate-90' : 'bg-legal-accent hover:bg-amber-500'"
      aria-label="Open Legal Assistant"
    >
      <app-icon [name]="isOpen ? 'x' : 'message-square'" [size]="28"></app-icon>
    </button>

    <!-- Chat Window -->
    <div *ngIf="isOpen" class="fixed bottom-24 right-6 z-40 w-[90vw] md:w-[400px] h-[500px] bg-white rounded-xl shadow-2xl flex flex-col border border-slate-200 animate-fade-in-up">
      <!-- Header -->
      <div class="bg-legal-900 text-white p-4 rounded-t-xl flex items-center gap-3 shadow-md">
        <div class="p-2 bg-legal-800 rounded-full border border-legal-700">
           <app-icon name="sparkles" [size]="20" className="text-legal-accent"></app-icon>
        </div>
        <div>
          <h3 class="font-serif font-bold text-lg">Legal Assistant</h3>
          <p class="text-xs text-slate-300">Powered by AI • Not Legal Advice</p>
        </div>
      </div>

      <!-- Messages Area -->
      <div class="flex-1 overflow-y-auto p-4 bg-slate-50 space-y-4" #messagesContainer>
        <div *ngFor="let msg of messages" 
             class="flex w-full" 
             [ngClass]="msg.role === 'user' ? 'justify-end' : 'justify-start'">
          <div class="max-w-[85%] p-3 rounded-2xl text-sm leading-relaxed shadow-sm"
               [ngClass]="msg.role === 'user' ? 'bg-legal-accent text-white rounded-br-none' : 'bg-white text-slate-800 border border-slate-200 rounded-bl-none'">
            
            <div *ngIf="msg.role === 'model'" class="flex items-center gap-1 mb-1 opacity-50">
              <app-icon name="bot" [size]="12"></app-icon>
              <span class="text-[10px] uppercase font-bold tracking-wider">Assistant</span>
            </div>
            
            <div class="whitespace-pre-wrap">{{ msg.text }}</div>
          </div>
        </div>

        <div *ngIf="isLoading" class="flex justify-start w-full">
          <div class="bg-white p-3 rounded-2xl rounded-bl-none border border-slate-200 shadow-sm flex items-center gap-2">
            <app-icon name="loader" [size]="16" className="animate-spin text-legal-accent"></app-icon>
            <span class="text-xs text-slate-500">Thinking...</span>
          </div>
        </div>
      </div>

      <!-- Input Area -->
      <div class="p-4 bg-white border-t border-slate-100 rounded-b-xl">
        <div class="flex gap-2 items-center">
          <input
            type="text"
            [(ngModel)]="input"
            (keydown.enter)="handleSend()"
            placeholder="Ask a legal question..."
            class="flex-1 p-3 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-legal-accent/50 text-sm text-slate-800 placeholder:text-slate-400"
          />
          <button
            (click)="handleSend()"
            [disabled]="!input.trim() || isLoading"
            class="p-3 bg-legal-900 text-white rounded-lg hover:bg-legal-800 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <app-icon name="send" [size]="18"></app-icon>
          </button>
        </div>
        <div class="text-[10px] text-center text-slate-400 mt-2">
          This AI tool provides information, not legal advice. Consult our lawyers for case specifics.
        </div>
      </div>
    </div>
  `
})
export class LegalAssistantComponent implements AfterViewChecked {
  @ViewChild('messagesContainer') private messagesContainer!: ElementRef;
  
  isOpen = false;
  input = '';
  isLoading = false;
  messages: ChatMessage[] = [
    {
      id: 'welcome',
      role: 'model',
      text: "Namaste! I am the virtual assistant for Kaushik Das & Associates. How can I assist you with your legal queries today?"
    }
  ];

  constructor() {}

  toggleOpen() {
    this.isOpen = !this.isOpen;
  }

  ngAfterViewChecked() {
    this.scrollToBottom();
  }

  scrollToBottom(): void {
    if (this.messagesContainer) {
      try {
        this.messagesContainer.nativeElement.scrollTop = this.messagesContainer.nativeElement.scrollHeight;
      } catch (err) { }
    }
  }

  async handleSend() {
    if (!this.input.trim() || this.isLoading) return;

    const userText = this.input.trim();
    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      text: userText
    };

    this.messages.push(userMessage);
    this.input = '';
    this.isLoading = true;

    try {
      // Display a placeholder message for the model response
      const modelMessageId = (Date.now() + 1).toString();
      const modelMessage: ChatMessage = {
        id: modelMessageId,
        role: 'model',
        text: "Thank you for reaching out to Kaushik Das & Associates. Please contact our office directly for legal assistance or visit our services page to learn more."
      };
      this.messages.push(modelMessage);
    } catch (error) {
      console.error("Error processing request:", error);
      this.messages.push({
        id: Date.now().toString(),
        role: 'model',
        text: "I apologize, but I'm currently unable to process your request. Please contact our office directly.",
        isError: true
      });
    } finally {
      this.isLoading = false;
    }
  }
}