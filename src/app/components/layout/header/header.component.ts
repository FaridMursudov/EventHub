import { Component, HostListener, OnInit, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, Router, NavigationEnd } from "@angular/router";
import { filter } from 'rxjs/operators';

@Component({
  selector: 'app-header',
  imports: [CommonModule, RouterLink],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss'
})
export class HeaderComponent implements OnInit {
  menuItems = [
    { name: 'Restoranlar', link: '/restaurants' },
    { name: 'Gəlinliklər', link: '/bridal-stores' },
    { name: 'Tortlar', link: '/cakes' },
    { name: 'Əlaqə', link: '/contact' }
  ];

  isMenuOpen = false;
  isHeroPage = false;
  isScrolled = false;

  constructor(private router: Router, private elementRef: ElementRef) { }

  ngOnInit() {
    this.checkRoute(this.router.url);
    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd)
    ).subscribe((event: any) => {
      this.checkRoute(event.urlAfterRedirects);
    });
  }

  @HostListener('window:scroll', [])
  onWindowScroll() {
    this.isScrolled = window.scrollY > 20;
  }

  private checkRoute(url: string) {
    // Both restaurants and bridals pages have a dark hero at the top
    this.isHeroPage = url.includes('/restaurants') || url.includes('/bridals');
  }

  toggleMenu() {
    this.isMenuOpen = !this.isMenuOpen;
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent) {
    if (this.isMenuOpen && !this.elementRef.nativeElement.contains(event.target)) {
      this.isMenuOpen = false;
    }
  }
}
