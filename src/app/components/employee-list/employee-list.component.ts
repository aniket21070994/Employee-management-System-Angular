import { Component } from '@angular/core';
import { Observable } from 'rxjs';
import { Employee } from '../../models/employee.models';
import { EmployeeService } from '../../services/employee.service';
import{MatTableDataSource, MatTableModule} from '@angular/material/table'
import { MatIcon } from '@angular/material/icon';
import { MatButton } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
@Component({
  selector: 'app-employee-list',
  imports: [MatTableModule,MatInputModule,
    MatIcon,MatButton,MatFormFieldModule,CommonModule
  ],
  templateUrl: './employee-list.component.html',
  styleUrl: './employee-list.component.css'
})
export class EmployeeListComponent {
employeeData$:Observable<Employee[]>;
displayedColumns: string[] = ['No','name', 'email','Department','age','action'];
 employeeList:Employee[]=[];
dataSource:any
constructor(private empService:EmployeeService,private router:Router){
  this.employeeData$=this.empService.store$;
}
ngOnInit()
{
 
   this.employeeList=this.empService.getEmployees()||[]
  this.dataSource=new MatTableDataSource(this.employeeList)
  console.log("employee data in list when ngoninit component",this.employeeList);
}

	ngOnChanges(){
    console.log('on change data=>',this.employeeList)
  } 
	ngAfterViewInit() {
    console.log('on after view loaded data=>',this.employeeList)
  }
	ngOnDestroy(){
    console.log('on distroy data=>',this.employeeList)
  }  

applyFilter(event: Event) {
  const filterValue = (event.target as HTMLInputElement).value;
  this.dataSource.filter = filterValue.trim().toLowerCase();
}
getColor(name:string){
  switch(name){
   case "Angular":
       return 'rgba(0, 102, 204, 0.8)';
     case "React":
       return 'rgba(0, 153, 51, 0.8)';
     case "Node":
       return 'rgba(255, 153, 0, 0.8)';
     default:
       return 'rgba(240, 240, 240, 0.8)';
  }
}
// 
validatore(n:number){
  if (n>=40)
  {
   return 'old'
  } else return 'normal'
}
edit(index:number)
{
  this.router.navigate(['dashboard/edit-employee',index])
}
details(index:number)
{
  this.router.navigate(['dashboard/employee-detail',index])
}
}
