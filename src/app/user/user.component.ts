import { Component,computed,Input,Output,EventEmitter, input} from '@angular/core';
import { DUMMY_USERS } from '../Dummy-user';
import{ user } from './user.model';
const rondomindex=Math.floor(Math.random()*DUMMY_USERS.length)
//  interface user{
//   id:string;
//   name:string;
//   avatar:string;
//  }


@Component({
  selector: 'app-user',
  
  standalone:true,
  templateUrl: './user.component.html',
  styleUrl: './user.component.css'
})
export class UserComponent {
  users=DUMMY_USERS;
  @Input({required : true}) user!:user

 @Input({required :true}) selected!:boolean 
  
 //avatar =input.required<string>();
 //name=input.required<string>();
 @Output() select = new EventEmitter<string>();
      get imagepath(){
        return'assets/users/'+this.user.avatar;
      }
      
     
      onselectuser(){
        this.select.emit(this.user.id);

      }
        

     
}
