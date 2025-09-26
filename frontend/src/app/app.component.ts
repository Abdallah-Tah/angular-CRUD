import { Component, inject, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { PostsService } from './services/posts.service';
import { Post } from './models/post';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements OnInit {
  private postsService = inject(PostsService);
  private fb = inject(FormBuilder);

  posts = signal<Post[]>([]);
  editingPost = signal<Post | null>(null);
  showForm = signal<boolean>(false);

  postForm: FormGroup = this.fb.group({
    title: ['', [Validators.required, Validators.minLength(3)]],
    body: ['', [Validators.required, Validators.minLength(10)]]
  });

  ngOnInit() {
    this.loadPosts();
  }

  loadPosts() {
    this.postsService.getPosts().subscribe({
      next: (posts) => this.posts.set(posts),
      error: (error) => console.error('Error loading posts:', error)
    });
  }

  showCreateForm() {
    this.editingPost.set(null);
    this.postForm.reset();
    this.showForm.set(true);
  }

  showEditForm(post: Post) {
    this.editingPost.set(post);
    this.postForm.patchValue({
      title: post.title,
      body: post.body
    });
    this.showForm.set(true);
  }

  hideForm() {
    this.showForm.set(false);
    this.editingPost.set(null);
    this.postForm.reset();
  }

  onSubmit() {
    if (this.postForm.valid) {
      const formValue = this.postForm.value;

      if (this.editingPost()) {
        this.postsService.updatePost(this.editingPost()!.id!, formValue).subscribe({
          next: () => {
            this.loadPosts();
            this.hideForm();
          },
          error: (error) => console.error('Error updating post:', error)
        });
      } else {
        this.postsService.createPost(formValue).subscribe({
          next: () => {
            this.loadPosts();
            this.hideForm();
          },
          error: (error) => console.error('Error creating post:', error)
        });
      }
    }
  }

  deletePost(id: number) {
    if (confirm('Are you sure you want to delete this post?')) {
      this.postsService.deletePost(id).subscribe({
        next: () => this.loadPosts(),
        error: (error) => console.error('Error deleting post:', error)
      });
    }
  }
}
