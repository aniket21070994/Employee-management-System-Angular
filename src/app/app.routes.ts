import { Routes } from '@angular/router';
import { authGuard } from './guards/auth.guard';
import { EmployeeFormComponent } from './components/employee-form/employee-form.component';
import { EmployeeListComponent } from './components/employee-list/employee-list.component';
import { EmployeeDetailComponent } from './components/employee-detail/employee-detail.component';

export const routes: Routes = [
    {path:'', loadComponent:()=>import('./pages/login/login.component').then(m => m.LoginComponent)},
    {path:'dashboard', loadComponent:()=>import('./pages/dashboard/dashboard.component').then(m => m.DashboardComponent), canActivate:[authGuard],
        children:[
            {
                path:'add-employee',component:EmployeeFormComponent
            },
            {
                path:"edit-employee/:id",component:EmployeeFormComponent
             },
            {path:'employee-detail/:id',component:EmployeeDetailComponent
            },
            {
                path:"employee-list",component:EmployeeListComponent
            }
            ,
            {path:'',component:EmployeeListComponent
             },
            
            
            
        ]
    },
    {path:'employee-form', loadComponent:()=>import('./components/employee-form/employee-form.component').then(m => m.EmployeeFormComponent), canActivate:[authGuard]}
    
];
