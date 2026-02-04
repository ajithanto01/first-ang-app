import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { headercomponent } from "./header/header.component";
import { UserComponent } from "./user/user.component";
import { DUMMY_USERS } from './Dummy-user';
import { TaskComponent } from "./task/task.component";
import { find } from 'rxjs';

@Component({
  selector: 'app-root',
  imports: [headercomponent, UserComponent, TaskComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
  standalone:true,
})
export class AppComponent {
  title = 'first-ang-app';
  users=DUMMY_USERS;
  selecteduserid?:String;

  get selectedUser(){
     return this.users.find((user) => user.id === this.selecteduserid)!;
  }

  onselectuser(id: string){
    //console.log('selected user with id '+id);
    this.selecteduserid =id;
    
   

  }







}
