import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Post } from '../../models/post';
import { PostService } from '../../services/post.service';

@Component({
  selector: 'app-post-detail',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './post-detail.component.html',
  styleUrls: ['./post-detail.component.css']
})
export class PostDetailComponent implements OnInit {
  post: Post | undefined;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private postService: PostService
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.post = this.postService.getPostById(id);
    
    if (!this.post) {
      this.router.navigate(['/']);
    }
  }

  tornaIndietro(): void {
    this.router.navigate(['/']);
  }

  modificaPost(): void {
    if (this.post) {
      this.router.navigate(['/modifica', this.post.id]);
    }
  }

  condividiPost(): void {
    if (this.post) {
      const url = window.location.href;
      navigator.clipboard.writeText(url).then(() => {
        alert('Link del post copiato negli appunti!');
      });
    }
  }

  getClasseTag(tag: string): string {
    const colori = ['primary', 'success', 'danger', 'warning', 'info', 'secondary'];
    const indice = tag.charCodeAt(0) % colori.length;
    return `badge bg-${colori[indice]}`;
  }
}