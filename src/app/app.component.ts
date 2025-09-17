import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  imports: [CommonModule],
  styleUrl: './app.component.css',
  templateUrl: './app.component.html',
})
export class AppComponent {
  root;
  tree: any = {
    a: ['b', 'c'],
    b: ['d', 'e'],
    c: ['f', 'g'],
    e: ['h', 'i'],
    f: ['j', 'k'],
  };

  constructor() {
    this.root = Object.keys(this.tree)[0];
  }

  getChildren(node: any) {
    return this.tree[node];
  }
}
