import { Component, OnInit } from '@angular/core';
import { Istudent } from 'src/app/const/std';

@Component({
  selector: 'app-student-dashboard',
  templateUrl: './student-dashboard.component.html',
  styleUrls: ['./student-dashboard.component.scss']
})
export class StudentDashboardComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }


    stdArr: Istudent[] = [
    {
      fname: 'Vishnu',
      lname: 'Jirge',
      email: 'vishnu@gmail.com',
      contact: 7894561230,
      id: '1',
    },
    {
      fname: 'laxmikant',
      lname: 'biradar',
      email: 'lb@gmail.com',
      contact: 7894561230,
      id: '2',
    },
    {
      fname: 'ravikiran',
      lname: 'patil',
      email: 'rp@gmail.com',
      contact: 7894561230,
      id: '3',
    },
  ];
}
