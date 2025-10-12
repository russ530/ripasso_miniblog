import { Injectable } from '@angular/core';
import { Post } from '../models/post';

@Injectable({
  providedIn: 'root'
})
export class PostService {
  private posts: Post[] = [
    {
      id: 1,
      titolo: 'Introduzione ad Angular',
      contenuto: 'Angular è un framework per costruire applicazioni web moderne. Combina template dichiarativi, dependency injection, tooling end-to-end e best practice integrate per risolvere le sfide dello sviluppo.',
      autore: 'Mario Rossi',
      dataCreazione: new Date('2024-01-15'),
      tags: ['angular', 'javascript', 'web']
    },
    {
      id: 2,
      titolo: 'Migliori Pratiche TypeScript',
      contenuto: 'TypeScript porta la tipizzazione statica a JavaScript, aiutandoti a catturare errori in anticipo e scrivere codice più mantenibile. Alcune best practice includono l\'uso della modalità strict, definizioni di tipo corrette e sfruttamento delle interfacce.',
      autore: 'Laura Bianchi',
      dataCreazione: new Date('2024-01-14'),
      tags: ['typescript', 'programmazione']
    },
    {
      id: 3,
      titolo: 'Trend Sviluppo Web 2024',
      contenuto: 'Il panorama dello sviluppo web continua ad evolversi rapidamente. Trend chiave per il 2024 includono integrazione AI, progressive web apps, architettura serverless e maggiore focus su accessibilità e performance web.',
      autore: 'Giuseppe Verdi',
      dataCreazione: new Date('2024-01-13'),
      tags: ['web', 'trend', 'sviluppo']
    },
    {
      id: 4,
      titolo: 'CSS Grid vs Flexbox',
      contenuto: 'Quando usare CSS Grid e quando usare Flexbox? Grid è perfetto per layout bidimensionali (righe e colonne), mentre Flexbox eccelle in layout monodimensionali (solo riga o solo colonna).',
      autore: 'Anna Neri',
      dataCreazione: new Date('2024-01-12'),
      tags: ['css', 'layout', 'web-design']
    },
    {
      id: 5,
      titolo: 'Pattern RxJS per Angular',
      contenuto: 'La programmazione reattiva con RxJS nelle applicazioni Angular fornisce pattern potenti per gestire operazioni asincrone. Impara osservabili, subject e operatori per costruire applicazioni responsive.',
      autore: 'Luca Gialli',
      dataCreazione: new Date('2024-01-11'),
      tags: ['rxjs', 'angular', 'reattivo']
    }
  ];

  private storageKey = 'mini-blog-posts';

  constructor() {
    this.caricaDaLocalStorage();
  }

  getPosts(): Post[] {
    return this.posts.sort((a, b) => new Date(b.dataCreazione).getTime() - new Date(a.dataCreazione).getTime());
  }

  getPostById(id: number): Post | undefined {
    return this.posts.find(post => post.id === id);
  }

  aggiungiPost(post: Omit<Post, 'id' | 'dataCreazione'>): void {
    const nuovoPost: Post = {
      ...post,
      id: this.generaId(),
      dataCreazione: new Date()
    };
    this.posts.push(nuovoPost);
    this.salvaInLocalStorage();
  }

  aggiornaPost(id: number, postAggiornato: Partial<Post>): void {
    const index = this.posts.findIndex(post => post.id === id);
    if (index !== -1) {
      this.posts[index] = { ...this.posts[index], ...postAggiornato };
      this.salvaInLocalStorage();
    }
  }

  eliminaPost(id: number): void {
    this.posts = this.posts.filter(post => post.id !== id);
    this.salvaInLocalStorage();
  }

  private generaId(): number {
    return this.posts.length > 0 ? Math.max(...this.posts.map(p => p.id)) + 1 : 1;
  }

  private salvaInLocalStorage(): void {
    localStorage.setItem(this.storageKey, JSON.stringify(this.posts));
  }

  private caricaDaLocalStorage(): void {
    const salvato = localStorage.getItem(this.storageKey);
    if (salvato) {
      this.posts = JSON.parse(salvato).map((post: any) => ({
        ...post,
        dataCreazione: new Date(post.dataCreazione)
      }));
    }
  }
}