import { Routes } from '@angular/router';
import { Dashboard } from './pages/dashboard/dashboard';
import { Issues } from './pages/issues/issues';
import { Settings } from './pages/settings/settings';
import { Analysis } from './pages/analysis/analysis';
import { Reports } from './pages/reports/reports';
import { AddIssues } from './pages/add-issues/add-issues';
import { Calender } from './pages/calender/calender';
import { Profile } from './pages/profile/profile';
export const routes: Routes = [
  { path: '', redirectTo: '/dashboard', pathMatch: 'full' },
 
  { path: 'dashboard', component: Dashboard },
  { path: 'issues', component: Issues },
  { path: 'settings', component: Settings },
  { path: 'analysis', component: Analysis },
  { path: 'reports', component: Reports },
  { path: 'add-issues', component: AddIssues },
  { path: 'calender', component: Calender },
  { path: 'profile', component: Profile },
 
 
];
