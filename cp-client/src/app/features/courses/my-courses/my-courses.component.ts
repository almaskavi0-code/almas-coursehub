// src/app/features/courses/my-courses/my-courses.component.ts
import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { CoursesService, Course } from '../../../core/courses.service';

@Component({
  selector: 'app-my-courses',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './my-courses.component.html',
  styleUrls: ['./my-courses.component.css'],
})
export class MyCoursesComponent implements OnInit {
  private coursesService = inject(CoursesService);
  private router = inject(Router);

  courses: Course[] = [];
  loaded = false;
  activeTab: 'in-progress' | 'completed' | 'wishlist' = 'in-progress';
  totalHours = 0;

  ngOnInit(): void {
    this.loadCourses();
  }

  loadCourses() {
    this.coursesService.getMyCourses().subscribe({
      next: (res) => {
        // backend se sirf enrolled courses aa rahe hain
        this.courses = (res.courses || []).map((c) => ({
          ...c,
          // temporary dummy progress / lastActivity (baad mein real karenge)
          progress: 0,
          lastActivity: new Date(),
        }));
        this.totalHours = this.courses.length * 3; // demo: 3 hours per course
        this.loaded = true;
      },
      error: () => {
        this.courses = [];
        this.loaded = true;
      },
    });
  }

  openCourse(course: Course) {
    this.router.navigate(['/courses', course.slug]);
  }

  openDetails(course: Course) {
    this.router.navigate(['/courses', course.slug]);
  }
}

