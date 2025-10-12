import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {
  titolo = 'mini-blog';

  // Metodi per gestire i click nel footer
  onTwitterClick(event: Event): void {
    event.preventDefault();
    alert('Segui MiniBlog su Twitter!');
  }

  onGitHubClick(event: Event): void {
    event.preventDefault();
    alert('Visita il nostro GitHub!');
  }

  onLinkedInClick(event: Event): void {
    event.preventDefault();
    alert('Connettiti su LinkedIn!');
  }

  onInfoClick(event: Event): void {
    event.preventDefault();
    alert('Informazioni su MiniBlog:\n\nUna piattaforma di blogging moderna sviluppata con Angular e Bootstrap.');
  }

  onNewsletterClick(email: string): void {
    if (email) {
      alert(`Grazie ${email} per esserti iscritto alla nostra newsletter!`);
    } else {
      alert('Per favore inserisci la tua email per iscriverti.');
    }
  }

  onPrivacyClick(event: Event): void {
    event.preventDefault();
    alert('Privacy Policy:\n\nI tuoi dati sono al sicuro con noi. Rispettiamo la tua privacy.');
  }

  onTermsClick(event: Event): void {
    event.preventDefault();
    alert('Termini di Servizio:\n\nUtilizza MiniBlog responsabilmente e rispetta gli altri utenti.');
  }

  scrollToPosts(): void {
    const mainContent = document.getElementById('main-content');
    if (mainContent) {
      mainContent.scrollIntoView({ behavior: 'smooth' });
    }
  }
}