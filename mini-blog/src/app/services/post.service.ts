import { Injectable } from '@angular/core';
import { Post } from '../models/post';

@Injectable({
  providedIn: 'root'
})
export class PostService {
  private posts: Post[] = [
    {
      id: 1,
      title: 'Getting Started with Angular',
      content: 'Angular is a platform for building mobile and desktop web applications...',
      author: 'John Doe',
      createdAt: new Date('2024-01-15'),
      tags: ['angular', 'javascript', 'web']
    },
    {
      id: 2,
      title: 'TypeScript Best Practices',
      content: 'TypeScript brings static typing to JavaScript...',
      author: 'Jane Smith',
      createdAt: new Date('2024-01-14'),
      tags: ['typescript', 'programming']
    },
    {
      id: 3,
      title: 'Web Development Trends 2024',
      content: 'The web development landscape continues to evolve rapidly...',
      author: 'Mike Johnson',
      createdAt: new Date('2024-01-13'),
      tags: ['web', 'trends', 'development']
    },
    {
      id: 4,
      title: 'CSS Grid vs Flexbox',
      content: 'When to use CSS Grid and when to use Flexbox...',
      author: 'Sarah Wilson',
      createdAt: new Date('2024-01-12'),
      tags: ['css', 'layout', 'web-design']
    },
    {
      id: 5,
      title: 'RxJS Patterns for Angular',
      content: 'Reactive programming with RxJS in Angular applications...',
      author: 'Tom Brown',
      createdAt: new Date('2024-01-11'),
      tags: ['rxjs', 'angular', 'reactive']
    }
  ];

  private storageKey = 'mini-blog-posts';

  constructor() {
    this.loadFromLocalStorage();
  }

  getPosts(): Post[] {
    return this.posts.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }

  getPostById(id: number): Post | undefined {
    return this.posts.find(post => post.id === id);
  }

  addPost(post: Omit<Post, 'id' | 'createdAt'>): void {
    const newPost: Post = {
      ...post,
      id: this.generateId(),
      createdAt: new Date()
    };
    this.posts.push(newPost);
    this.saveToLocalStorage();
  }

  updatePost(id: number, updatedPost: Partial<Post>): void {
    const index = this.posts.findIndex(post => post.id === id);
    if (index !== -1) {
      this.posts[index] = { ...this.posts[index], ...updatedPost };
      this.saveToLocalStorage();
    }
  }

  deletePost(id: number): void {
    this.posts = this.posts.filter(post => post.id !== id);
    this.saveToLocalStorage();
  }

  private generateId(): number {
    return this.posts.length > 0 ? Math.max(...this.posts.map(p => p.id)) + 1 : 1;
  }

  private saveToLocalStorage(): void {
    localStorage.setItem(this.storageKey, JSON.stringify(this.posts));
  }

  private loadFromLocalStorage(): void {
    const stored = localStorage.getItem(this.storageKey);
    if (stored) {
      this.posts = JSON.parse(stored).map((post: any) => ({
        ...post,
        createdAt: new Date(post.createdAt)
      }));
    }
  }
}