import { Component, Input, OnInit } from '@angular/core';
import { Istudent } from 'src/app/const/std';

@Component({
  selector: 'app-student-list',
  templateUrl: './student-list.component.html',
  styleUrls: ['./student-list.component.scss']
})

export class StudentListComponent implements OnInit {
@Input() studentArr!: Istudent[];
  constructor() { }

  ngOnInit(): void {
  }

}
