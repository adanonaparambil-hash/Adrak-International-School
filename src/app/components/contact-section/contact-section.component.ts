import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface ContactForm {
  name: string;
  email: string;
  subject: string;
  message: string;
}

@Component({
  selector: 'app-contact-section',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './contact-section.component.html',
  styleUrls: ['./contact-section.component.scss']
})
export class ContactSectionComponent implements OnInit {
  formData: ContactForm = {
    name: '',
    email: '',
    subject: '',
    message: ''
  };

  contactInfo = [
    {
      icon: '📍',
      title: 'Address',
      details: 'Barka, Sultanate of Oman',
      link: ''
    },
    {
      icon: '📞',
      title: 'Phone',
      details: '+968 XXXX XXXX',
      link: 'tel:+968XXXXXXXX'
    },
    {
      icon: '✉️',
      title: 'Email',
      details: 'info@aisboman.com',
      link: 'mailto:info@aisboman.com'
    },
    {
      icon: '🕒',
      title: 'Office Hours',
      details: 'Sun - Thu: 7:30 AM - 3:30 PM',
      link: ''
    }
  ];

  ngOnInit() {
    this.setupAnimations();
  }

  private setupAnimations() {
    gsap.fromTo('.contact-header', 
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        scrollTrigger: {
          trigger: '.contact-section',
          start: 'top 80%',
          toggleActions: 'play none none reverse'
        }
      }
    );

    gsap.fromTo('.contact-info-card', 
      { opacity: 0, scale: 0.9 },
      {
        opacity: 1,
        scale: 1,
        duration: 0.6,
        stagger: 0.1,
        scrollTrigger: {
          trigger: '.contact-info',
          start: 'top 85%',
          toggleActions: 'play none none reverse'
        }
      }
    );
  }

  onSubmit() {
    console.log('Contact form submitted:', this.formData);
    
    // Show success animation
    gsap.to('.contact-form', {
      scale: 0.95,
      duration: 0.1,
      yoyo: true,
      repeat: 1,
      onComplete: () => {
        alert('Message sent successfully! We will get back to you soon.');
        this.resetForm();
      }
    });
  }

  openLink(url: string) {
    if (url) {
      window.open(url, '_self');
    }
  }

  resetForm() {
    this.formData = {
      name: '',
      email: '',
      subject: '',
      message: ''
    };
  }
}