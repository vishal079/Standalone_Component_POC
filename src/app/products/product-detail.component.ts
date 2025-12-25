import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';

interface Product { id: number; name: string; price: number; description?: string }

const PRODUCTS: Product[] = [
  { id: 1, name: 'Red T-Shirt', price: 19.99, description: 'Comfortable cotton tee.' },
  { id: 2, name: 'Blue Jeans', price: 49.99, description: 'Slim-fit denim.' },
  { id: 3, name: 'Sneakers', price: 89.99, description: 'Lightweight running shoes.' },
];

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './product-detail.component.html'
})
export class ProductDetailComponent implements OnInit {
  product: Product | undefined;

  constructor(private route: ActivatedRoute) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.product = PRODUCTS.find(p => p.id === id);
  }
}
