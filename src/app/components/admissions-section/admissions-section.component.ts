import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface AdmissionForm {
  studentName: string;
  grade: string;
  parentName: string;
  email: string;
  phone: string;
  message: string;
}

@Component({
  selector: 'app-admissions-section',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './admissions-section.component.html',
  styleUrls: ['./admissions-section.component.scss']
})
export class AdmissionsSectionComponent implements OnInit {
  showForm = false;
  formData: AdmissionForm = {
    studentName: '',
    grade: '',
    parentName: '',
    email: '',
    phone: '',
    message: ''
  };

  grades = [
    'Grade 1', 'Grade 2', 'Grade 3', 'Grade 4', 'Grade 5', 'Grade 6',
    'Grade 7', 'Grade 8', 'Grade 9', 'Grade 10', 'Grade 11', 'Grade 12'
  ];

  admissionSteps = [
    {
      step: 1,
      title: 'Application Submission',
      description: 'Complete and submit the online application form with required documents',
      icon: '📝'
    },
    {
      step: 2,
      title: 'Document Review',
      description: 'Our admissions team reviews your application and supporting materials',
      icon: '📋'
    },
    {
      step: 3,
      title: 'Assessment & Interview',
      description: 'Student assessment and parent-student interview with our team',
      icon: '🎯'
    },
    {
      step: 4,
      title: 'Enrollment Confirmation',
      description: 'Receive admission decision and complete enrollment process',
      icon: '✅'
    }
  ];

  ngOnInit() {
    this.setupAnimations();
  }

  private setupAnimations() {
    gsap.fromTo('.admissions-header', 
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        scrollTrigger: {
          trigger: '.admissions-section',
          start: 'top 80%',
          toggleActions: 'play none none reverse'
        }
      }
    );

    gsap.fromTo('.step-item', 
      { opacity: 0, x: -50 },
      {
        opacity: 1,
        x: 0,
        duration: 0.6,
        stagger: 0.2,
        scrollTrigger: {
          trigger: '.admission-steps',
          start: 'top 85%',
          toggleActions: 'play none none reverse'
        }
      }
    );
  }

  toggleForm() {
    this.showForm = !this.showForm;
    
    if (this.showForm) {
      gsap.fromTo('.admission-form', 
        { opacity: 0, scale: 0.9, y: 30 },
        { opacity: 1, scale: 1, y: 0, duration: 0.5 }
      );
    }
  }

  onSubmit() {
    // Handle form submission
    console.log('Form submitted:', this.formData);
    
    // Show success animation
    gsap.to('.form-container', {
      scale: 0.95,
      duration: 0.1,
      yoyo: true,
      repeat: 1,
      onComplete: () => {
        // Reset form or show success message
        alert('Application submitted successfully! We will contact you soon.');
        this.resetForm();
      }
    });
  }

  resetForm() {
    this.formData = {
      studentName: '',
      grade: '',
      parentName: '',
      email: '',
      phone: '',
      message: ''
    };
    this.showForm = false;
  }
}