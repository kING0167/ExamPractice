import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';

@Component({
  selector: 'app-cart',
  imports: [CommonModule, RouterLink],
  templateUrl: './cart.html',
  styleUrl: './cart.css'
})
export class Cart {
  items: any[] = [];
item: any;

  constructor(private route: ActivatedRoute) {}
    ngOnInit() {
    // Load items from localStorage first
    const stored = localStorage.getItem('cartItems');
    this.items = stored ? JSON.parse(stored) : [];

    this.route.queryParams.subscribe(params => {
      if (params['id']) {
        const item = {
          id: params['id'],
          name: params['name'],
          price: params['price']
        };
        this.items.push(item);
        localStorage.setItem('cartItems', JSON.stringify(this.items));
      }
    });
  }
  removeItem(index: number) {
    this.items.splice(index, 1);
    localStorage.setItem('cartItems', JSON.stringify(this.items));
  }
}
