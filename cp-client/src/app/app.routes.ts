import { Routes } from '@angular/router';
import { MyCoursesComponent } from './features/courses/my-courses/my-courses.component';
import { LoginComponent } from './features/auth/login/login.component';
import { RegisterComponent } from './features/auth/register/register.component';
import { VerifyEmailComponent } from './features/auth/verify-email/verify-email.component';
import { CoursesListComponent } from './features/courses/courses-list/courses-list.component';
import { CourseDetailComponent } from './features/courses/course-detail/course-detail.component';
import { ForgotPasswordComponent } from './pages/forgot-password/forgot-password.component';
import { DashboardComponent } from './features/user/dashboard/dashboard.component';
import { ProfileComponent } from './features/user/profile/profile.component';



export const routes: Routes = [
  { path: '', redirectTo: 'register', pathMatch: 'full' },
  { path: 'my-courses', component: MyCoursesComponent },
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  {path: 'forgot-password',component: ForgotPasswordComponent},
  { path: 'verify-email', component: VerifyEmailComponent },
  { path: 'dashboard', component: DashboardComponent },
  { path: 'profile', component: ProfileComponent },
  // Courses
  { path: 'courses', component: CoursesListComponent },
  { path: 'courses/:slug', component: CourseDetailComponent }
 // { path: 'courses/:slug', component: CourseDetailComponent },
];
