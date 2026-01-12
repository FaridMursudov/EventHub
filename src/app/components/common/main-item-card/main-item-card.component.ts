import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-main-item-card',
  imports: [CommonModule, RouterLink],
  templateUrl: './main-item-card.component.html',
  styleUrl: './main-item-card.component.scss'
})
export class MainItemCardComponent {
  @Input() cardDetails!: Partial<CardDetails>;
}

export interface CardDetails {
  id: number;
  imageUrl: string;
  name: string;
  address: string;
  rating: number;
  metaInfo: string;
  metaInfoIcon: string;
  badge: Badge;
  routerLink: (number | string)[];
}

export interface Badge {
  label: string;
  icon: string;
}
