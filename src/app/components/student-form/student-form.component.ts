import { Component, EventEmitter, Input, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Istudent } from 'src/app/const/std';

@Component({
  selector: 'app-student-form',
  templateUrl: './student-form.component.html',
  styleUrls: ['./student-form.component.scss']
})
export class StudentFormComponent implements OnInit {
@Input() studentArr!: Istudent[];
  constructor() { }

  @ViewChild('signupform') signupform!: NgForm;

  new_std!: Istudent;

  emitnewstd = new EventEmitter<Istudent>();

  ngOnInit(): void {
  }

   onSubmit() {
    if (this.signupform.valid) {
      let new_std = { ...this.signupform, id: Date.now().toString() };
      console.log(new_std);

      // this.emitnewstd.emit(new_std)

    }
  }

}
