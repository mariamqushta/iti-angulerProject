import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class Logger {
  private baseUrl = 'https://jsonplaceholder.typicode.com/posts';

  posts: any[] = [];

  constructor(private http: HttpClient) {}
  loadPosts() {
    this.http.get<any[]>(this.baseUrl).subscribe(data => {
      this.posts = data;
      console.log('Posts loaded:', this.posts);
    });
  }
}
