import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface Grade {
  level: string;
  title: string;
  description: string;
  subjects: string[];
  icon: string;
}

@Component({
  selector: 'app-academics-section',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './academics-section.component.html',
  styleUrls: ['./academics-section.component.scss']
})
export class AcademicsSectionComponent implements OnInit {
  selectedGrade: Grade | null = null;

  grades: Grade[] = [
    {
      level: 'Grades 1-3',
      title: 'Primary Foundation',
      description: 'Building fundamental skills in literacy, numeracy, and social development through play-based learning.',
      subjects: ['English Language Arts', 'Mathematics', 'Science Exploration', 'Social Studies', 'Arts & Crafts', 'Physical Education'],
      icon: '🌱'
    },
    {
      level: 'Grades 4-6',
      title: 'Elementary Excellence',
      description: 'Developing critical thinking and academic skills with increased independence and responsibility.',
      subjects: ['Advanced English', 'Mathematics', 'Science', 'Social Studies', 'Technology', 'Music', 'Art'],
      icon: '📚'
    },
    {
      level: 'Grades 7-9',
      title: 'Middle School Mastery',
      description: 'Preparing students for advanced studies with comprehensive curriculum and skill development.',
      subjects: ['Literature & Composition', 'Algebra & Geometry', 'Biology & Chemistry', 'World History', 'Computer Science', 'Foreign Languages'],
      icon: '🔬'
    },
    {
      level: 'Grades 10-12',
      title: 'High School Achievement',
      description: 'Advanced placement courses and university preparation with specialized tracks and career guidance.',
      subjects: ['Advanced Literature', 'Calculus & Statistics', 'Physics & Advanced Sciences', 'Economics', 'AP Courses', 'University Prep'],
      icon: '🎓'
    }
  ];

  ngOnInit() {
    this.setupAnimations();
  }

  private setupAnimations() {
    gsap.fromTo('.academics-header', 
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        scrollTrigger: {
          trigger: '.academics-section',
          start: 'top 80%',
          toggleActions: 'play none none reverse'
        }
      }
    );

    gsap.fromTo('.grade-card', 
      { opacity: 0, scale: 0.9, y: 30 },
      {
        opacity: 1,
        scale: 1,
        y: 0,
        duration: 0.6,
        stagger: 0.2,
        scrollTrigger: {
          trigger: '.grades-grid',
          start: 'top 85%',
          toggleActions: 'play none none reverse'
        }
      }
    );
  }

  selectGrade(grade: Grade) {
    this.selectedGrade = grade;
    
    // Animate the details panel
    gsap.fromTo('.grade-details', 
      { opacity: 0, x: 30 },
      { opacity: 1, x: 0, duration: 0.5 }
    );
  }

  closeDetails() {
    gsap.to('.grade-details', {
      opacity: 0,
      x: 30,
      duration: 0.3,
      onComplete: () => {
        this.selectedGrade = null;
      }
    });
  }
}