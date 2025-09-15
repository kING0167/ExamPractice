import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-lists',
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: './lists.html',
  styleUrl: './lists.css'
})
export class Lists {
searchTerm: string = '';

  products = [
    {id: 1, name: 'Ezekiel', price: 3, description: 'slave'},
    {id: 2, name: 'Daniel', price: 4, description: 'prophet'},
    {id: 3, name: 'John', price: 5, description: 'apostle'},
    {id: 4, name: 'Paul', price: 6, description: 'missionary'},
  ];


  filteredProducts() {
    if (!this.searchTerm) {
      return this.products;
    }
    const term = this.searchTerm.toLowerCase();
    return this.products.filter(product =>
      product.name.toLowerCase().includes(term) ||
      product.description.toLowerCase().includes(term)
    );
  }
}
