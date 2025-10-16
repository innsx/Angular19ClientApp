import { Component } from '@angular/core';
import { Routes } from '@angular/router';
import { UserComponent } from './user/user.component';
import { RegistrationComponent } from './user/registration/registration.component';
import { LoginComponent } from './user/login/login.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { authGuard } from './shared/auth.guard';
import { AdminOnlyComponent } from './AuthorizeDemo/admin-only/admin-only.component';
import { AdminOrTeacherComponent } from './AuthorizeDemo/admin-or-teacher/admin-or-teacher.component';
import { ApplyForMaternityLeaveComponent } from './AuthorizeDemo/apply-for-maternity-leave/apply-for-maternity-leave.component';
import { LibraryMembersOnlyComponent } from './AuthorizeDemo/library-members-only/library-members-only.component';
import { Under10AndFemaleComponent } from './AuthorizeDemo/under10-and-female/under10-and-female.component';
import { MainLayoutComponent } from './layouts/main-layout/main-layout.component';
import { ForbiddenComponent } from './forbidden/forbidden.component';
import { claimReq } from './shared/utils/claimReq-utils';
import { StudentsComponent } from './AuthorizeDemo/students/students.component';

export const routes: Routes = [
  { path: '', redirectTo: '/signin', pathMatch: 'full' }, //Default Route
  {
    path: '',
    component: UserComponent,
    children: [
      { path: 'signup', component: RegistrationComponent },
      { path: 'signin', component: LoginComponent },
    ],
  },
  {
    path: '',
    component: MainLayoutComponent,
    canActivate: [authGuard],
    canActivateChild: [authGuard],
    children: [
      {
        path: 'dashboard',
        component: DashboardComponent,
      },
      {
        path: 'admin-only',
        component: AdminOnlyComponent,
        data: { cliamReq: claimReq.adminOnly },
      },
      {
        path: 'admin-or-teacher',
        component: AdminOrTeacherComponent,
        data: {
          cliamReq: claimReq.adminOrTeacher,
        },
      },
      {
        path: 'apply-for-maternity-leave',
        component: ApplyForMaternityLeaveComponent,
        data: { claimReq: claimReq.femaleAndTeacher },
      },
      {
        path: 'library-members-only',
        component: LibraryMembersOnlyComponent,
        data: { claimReq: claimReq.hasLibraryId },
      },
      {
        path: 'under10-and-female',
        component: Under10AndFemaleComponent,
        data: { claimReq: claimReq.femaleAndBelow10 },
      },
      {
        path: 'students',
        component: StudentsComponent,
        data: { claimReq: claimReq.students },
      },
      {
        path: 'forbidden',
        component: ForbiddenComponent,
      },
    ],
  },
  { path: '**', redirectTo: '/signin' }, //wildcard
];

//old code snippets
// {
//   path: '',
//   component: MainLayoutComponent,
//   children: [
//     {
//       path: 'dashboard',
//       component: DashboardComponent,
//       canActivate: [authGuard],
//     },
//     {
//       path: 'admin-only',
//       component: AdminOnlyComponent,
//       canActivate: [authGuard],
//     },
//     {
//       path: 'admin-or-teacher',
//       component: AdminOrTeacherComponent,
//       canActivate: [authGuard],
//     },
//     {
//       path: 'apply-for-maternity-leave',
//       component: ApplyForMaternityLeaveComponent,
//       canActivate: [authGuard],
//     },
//     {
//       path: 'library-members-only',
//       component: LibraryMembersOnlyComponent,
//       canActivate: [authGuard],
//     },
//     {
//       path: 'under10-and-female',
//       component: Under10AndFemaleComponent,
//       canActivate: [authGuard],
//     },
//   ],
// },
