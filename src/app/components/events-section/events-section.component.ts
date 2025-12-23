import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface Event {
  id: number;
  title: string;
  date: string;
  time: string;
  description: string;
  category: string;
  image?: string;
}

@Component({
  selector: 'app-events-section',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './events-section.component.html',
  styleUrls: ['./events-section.component.scss']
})
export class EventsSectionComponent implements OnInit {
  events: Event[] = [
    {
      id: 1,
      title: 'Annual Science Fair',
      date: '2024-03-15',
      time: '9:00 AM - 4:00 PM',
      description: 'Students showcase innovative science projects and experiments',
      category: 'Academic'
    },
    {
      id: 2,
      title: 'International Day Celebration',
      date: '2024-03-22',
      time: '10:00 AM - 2:00 PM',
      description: 'Celebrating diversity with cultural performances and food',
      category: 'Cultural'
    },
    {
      id: 3,
      title: 'Sports Day Championship',
      date: '2024-04-05',
      time: '8:00 AM - 5:00 PM',
      description: 'Inter-house sports competition and athletic events',
      category: 'Sports'
    },
    {
      id: 4,
      title: 'Parent-Teacher Conference',
      date: '2024-04-12',
      time: '2:00 PM - 6:00 PM',
      description: 'Individual meetings to discuss student progress',
      category: 'Academic'
    },
    {
      id: 5,
      title: 'Art Exhibition Opening',
      date: '2024-04-20',
      time: '6:00 PM - 8:00 PM',
      description: 'Showcasing student artwork and creative projects',
      category: 'Arts'
    },
    {
      id: 6,
      title: 'Graduation Ceremony',
      date: '2024-05-15',
      time: '10:00 AM - 12:00 PM',
      description: 'Celebrating our Grade 12 graduates',
      category: 'Ceremony'
    }
  ];

  ngOnInit() {
    this.setupAnimations();
  }

  private setupAnimations() {
    gsap.fromTo('.events-header', 
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        scrollTrigger: {
          trigger: '.events-section',
          start: 'top 80%',
          toggleActions: 'play none none reverse'
        }
      }
    );

    gsap.fromTo('.event-card', 
      { opacity: 0, x: 50 },
      {
        opacity: 1,
        x: 0,
        duration: 0.6,
        stagger: 0.1,
        scrollTrigger: {
          trigger: '.events-timeline',
          start: 'top 85%',
          toggleActions: 'play none none reverse'
        }
      }
    );
  }

  formatDate(dateString: string): string {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  }

  getCategoryColor(category: string): string {
    const colors: { [key: string]: string } = {
      'Academic': '#667eea',
      'Cultural': '#764ba2',
      'Sports': '#48c6ef',
      'Arts': '#6f86d6',
      'Ceremony': '#667eea'
    };
    return colors[category] || '#667eea';
  }
}