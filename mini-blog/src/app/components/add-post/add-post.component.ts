import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Post } from '../../models/post';
import { PostService } from '../../services/post.service';

@Component({
  selector: 'app-add-post',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './add-post.component.html',
  styleUrls: ['./add-post.component.css']
})
export class AddPostComponent implements OnInit {
  post: Partial<Post> = {
    titolo: '',
    contenuto: '',
    autore: '',
    tags: []
  };
  
  isModalitaModifica = false;
  tagCorrente = '';
  categorie: string[] = ['Tecnologia', 'Programmazione', 'Web Design', 'JavaScript', 'Angular', 'CSS', 'HTML', 'Sviluppo'];

  constructor(
    private postService: PostService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isModalitaModifica = true;
      const postEsistente = this.postService.getPostById(Number(id));
      if (postEsistente) {
        this.post = { ...postEsistente };
      }
    }
  }

  aggiungiTag(): void {
    if (this.tagCorrente.trim() && !this.post.tags!.includes(this.tagCorrente.trim())) {
      this.post.tags!.push(this.tagCorrente.trim());
      this.tagCorrente = '';
    }
  }

  rimuoviTag(tag: string): void {
    this.post.tags = this.post.tags!.filter(t => t !== tag);
  }

  onSubmit(): void {
    if (this.isFormValido()) {
      if (this.isModalitaModifica) {
        this.postService.aggiornaPost((this.post as Post).id, this.post);
        alert('Post aggiornato con successo!');
      } else {
        this.postService.aggiungiPost(this.post as Omit<Post, 'id' | 'dataCreazione'>);
        alert('Post pubblicato con successo!');
      }
      this.router.navigate(['/']);
    }
  }

  onAnnulla(): void {
    if (confirm('Sei sicuro di voler annullare? Le modifiche non salvate andranno perse.')) {
      this.router.navigate(['/']);
    }
  }

  onPulisci(): void {
    if (confirm('Vuoi pulire tutti i campi?')) {
      this.post = {
        titolo: '',
        contenuto: '',
        autore: '',
        tags: []
      };
      this.tagCorrente = '';
    }
  }

  onAnteprima(): void {
    if (this.post.titolo && this.post.contenuto) {
      alert(`ANTEPRIMA:\n\nTitolo: ${this.post.titolo}\n\nContenuto: ${this.post.contenuto}\n\nAutore: ${this.post.autore || 'Non specificato'}\n\nTags: ${this.post.tags?.join(', ') || 'Nessun tag'}`);
    } else {
      alert('Compila almeno titolo e contenuto per vedere l\'anteprima.');
    }
  }

  isFormValido(): boolean {
    return !!this.post.titolo?.trim() && 
           !!this.post.contenuto?.trim() && 
           !!this.post.autore?.trim() &&
           (this.post.tags?.length ?? 0) > 0;
  }

  get titolo(): string {
    return this.isModalitaModifica ? 'Modifica Post' : 'Crea Nuovo Post';
  }
}