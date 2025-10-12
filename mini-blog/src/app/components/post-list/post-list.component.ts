import { Component, OnInit } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Post } from '../../models/post';
import { PostService } from '../../services/post.service';

@Component({
  selector: 'app-post-list',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './post-list.component.html',
  styleUrls: ['./post-list.component.css']
})
export class PostListComponent implements OnInit {
  posts: Post[] = [];
  postsFiltrati: Post[] = [];
  termineRicerca: string = '';

  constructor(
    private postService: PostService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.caricaPosts();
  }

  caricaPosts(): void {
    this.posts = this.postService.getPosts();
    this.postsFiltrati = this.posts;
  }

  onRicerca(): void {
    if (!this.termineRicerca) {
      this.postsFiltrati = this.posts;
      return;
    }

    const termine = this.termineRicerca.toLowerCase();
    this.postsFiltrati = this.posts.filter(post =>
      post.titolo.toLowerCase().includes(termine) ||
      post.contenuto.toLowerCase().includes(termine) ||
      post.autore.toLowerCase().includes(termine) ||
      post.tags.some(tag => tag.toLowerCase().includes(termine))
    );
  }

  visualizzaPost(id: number): void {
    this.router.navigate(['/post', id]);
  }

  modificaPost(id: number): void {
    this.router.navigate(['/modifica', id]);
  }

  eliminaPost(id: number): void {
    if (confirm('Sei sicuro di voler eliminare questo post?')) {
      this.postService.eliminaPost(id);
      this.caricaPosts();
    }
  }

  getClasseTag(tag: string): string {
    const colori = ['primary', 'success', 'danger', 'warning', 'info', 'secondary'];
    const indice = tag.charCodeAt(0) % colori.length;
    return `badge bg-${colori[indice]}`;
  }

  // METODI PER I BOTTONI AGGIUNTIVI
  suInformazioni(): void {
    alert('MiniBlog - Una semplice applicazione per gestire post e articoli. Sviluppata con Angular e Bootstrap.');
  }

  suContatti(): void {
    alert('Contattaci all\'email: info@miniblog.it');
  }

  suAiuto(): void {
    alert('Guida: Clicca su "Nuovo Post" per creare un articolo, usa la barra di ricerca per trovare contenuti specifici.');
  }
}