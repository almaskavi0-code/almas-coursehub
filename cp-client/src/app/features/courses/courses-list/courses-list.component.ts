import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { CoursesService, Course } from '../../../core/courses.service';

@Component({
  selector: 'app-courses-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './courses-list.component.html',
  styleUrls: ['./courses-list.component.css'],
})
export class CoursesListComponent implements OnInit {
  private coursesService = inject(CoursesService);
  private router = inject(Router);

  loading = false;
  error: string | null = null;
  courses: Course[] = [];

  ngOnInit(): void {
    this.fetchCourses();
  }

  fetchCourses() {
    this.loading = true;
    this.coursesService.getCourses().subscribe({
      next: (res) => {
        this.courses = res.courses;
        this.loading = false;
      },
      error: () => {
        this.error = 'Failed to load courses.';
        this.loading = false;
      },
    });
  }

  openCourse(course: Course) {
    this.router.navigate(['/courses', course.slug]);
  }
}
