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
    title: '',
    content: '',
    author: '',
    tags: []
  };
  
  isEditMode = false;
  currentTag = '';

  constructor(
    private postService: PostService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEditMode = true;
      const existingPost = this.postService.getPostById(Number(id));
      if (existingPost) {
        this.post = { ...existingPost };
      }
    }
  }

  addTag(): void {
    if (this.currentTag.trim() && !this.post.tags!.includes(this.currentTag.trim())) {
      this.post.tags!.push(this.currentTag.trim());
      this.currentTag = '';
    }
  }

  removeTag(tag: string): void {
    this.post.tags = this.post.tags!.filter(t => t !== tag);
  }

  onSubmit(): void {
    if (this.isFormValid()) {
      if (this.isEditMode) {
        this.postService.updatePost((this.post as Post).id, this.post);
      } else {
        this.postService.addPost(this.post as Omit<Post, 'id' | 'createdAt'>);
      }
      this.router.navigate(['/']);
    }
  }

  onCancel(): void {
    this.router.navigate(['/']);
  }

  isFormValid(): boolean {
    return !!this.post.title?.trim() && 
           !!this.post.content?.trim() && 
           !!this.post.author?.trim() &&
           (this.post.tags?.length ?? 0) > 0;
  }

  get title(): string {
    return this.isEditMode ? 'Edit Post' : 'Add New Post';
  }
}