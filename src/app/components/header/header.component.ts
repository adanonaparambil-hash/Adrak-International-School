import { Component, OnInit, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { gsap } from 'gsap';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent implements OnInit {
  isScrolled = false;
  isMobileMenuOpen = false;

  navigationItems = [
    { name: 'Home', href: '#home', icon: '🏠' },
    { name: 'About', href: '#about', icon: '📚' },
    { name: 'Academics', href: '#academics', icon: '🎓' },
    { name: 'Admissions', href: '#admissions', icon: '📝' },
    { name: 'Events', href: '#events', icon: '📅' },
    { name: 'Contact', href: '#contact', icon: '📞' }
  ];

  ngOnInit() {
    this.animateHeader();
    this.onWindowScroll();
  }

  @HostListener('window:scroll', ['$event'])
  onWindowScroll() {
    this.isScrolled = window.pageYOffset > 50;
  }

  private animateHeader() {
    gsap.fromTo('.header-logo', 
      { opacity: 0, x: -50 },
      { opacity: 1, x: 0, duration: 1, delay: 0.2 }
    );

    gsap.fromTo('.nav-item', 
      { opacity: 0, y: -20 },
      { opacity: 1, y: 0, duration: 0.6, stagger: 0.1, delay: 0.5 }
    );
  }

  toggleMobileMenu() {
    this.isMobileMenuOpen = !this.isMobileMenuOpen;
    
    if (this.isMobileMenuOpen) {
      gsap.to('.mobile-menu', { opacity: 1, y: 0, duration: 0.3 });
    } else {
      gsap.to('.mobile-menu', { opacity: 0, y: -20, duration: 0.3 });
    }
  }

  scrollToSection(href: string) {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    this.isMobileMenuOpen = false;
  }
}