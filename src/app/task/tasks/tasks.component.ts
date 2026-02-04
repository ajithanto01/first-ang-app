import { Component,EventEmitter,Input,Output} from '@angular/core';

import { tasks } from './tasks.model';
// interface tasks{
// id:string
// userId:string
// title:string
// summary:string
// dueDate:string
//}
@Component({
  selector: 'app-tasks',
  imports: [],
  templateUrl: './tasks.component.html',
  styleUrl: './tasks.component.css'
})
export class TasksComponent {
@Input({required:true})task!:tasks; 
@Output() Complete = new EventEmitter<string>();

onCompletetask(){
  this.Complete.emit(this.task.id);
}

}
