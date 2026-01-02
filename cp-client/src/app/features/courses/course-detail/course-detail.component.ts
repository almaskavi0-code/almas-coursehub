import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { CoursesService, Course } from '../../../core/courses.service';
import { AuthService } from '../../../core/auth.service';

@Component({
  selector: 'app-course-detail',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './course-detail.component.html',
  styleUrls: ['./course-detail.component.css'],
})
export class CourseDetailComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private coursesService = inject(CoursesService);
  private authService = inject(AuthService);

  course: Course | null = null;
  loading = false;
  enrolling = false;
  message = '';
  error = '';

  ngOnInit(): void {
    const slug = this.route.snapshot.paramMap.get('slug');
    if (slug) {
      this.fetchCourse(slug);
    }
  }

  fetchCourse(slug: string) {
    this.loading = true;
    this.coursesService.getCourseBySlug(slug).subscribe({
      next: (res) => {
        this.course = res.course;
        this.loading = false;
      },
      error: () => {
        this.error = 'Course not found';
        this.loading = false;
      },
    });
  }

  get isLoggedIn() {
    return this.authService.isLoggedIn();
  }

  enroll() {
    if (!this.course) return;

    if (!this.isLoggedIn) {
      this.router.navigate(['/login'], {
        queryParams: { returnUrl: `/courses/${this.course.slug}` },
      });
      return;
    }

    this.enrolling = true;
    this.message = '';
    this.error = '';

    this.coursesService.enroll(this.course._id).subscribe({
      next: (res) => {
        this.enrolling = false;
        this.message = res.message || 'Enrolled successfully';

        setTimeout(() => this.router.navigate(['/my-courses']), 900);
      },
      error: (err) => {
        this.enrolling = false;
        this.error =
          err.error?.message || 'Could not enroll in this course';
      },
    });
  }
}
