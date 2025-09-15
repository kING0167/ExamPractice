import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-description',
  imports: [CommonModule, RouterLink],
  templateUrl: './description.html',
  styleUrl: './description.css'
})
export class Description {
  product: any = null;
  productId: number | null = null;

  products = [
    {id: 1, name: 'Ezekiel', price: 3, description: 'slave'},
    {id: 2, name: 'Daniel', price: 4, description: 'prophet'},
    {id: 3, name: 'John', price: 5, description: 'apostle'},
    {id: 4, name: 'Paul', price: 6, description: 'missionary'},
  ]

    constructor(private route: ActivatedRoute) {}

    ngOnInit() {
      this.productId = Number(this.route.snapshot.paramMap.get('id'));
      this.product = this.products.find(p => p.id === this.productId);
    }
  
}
