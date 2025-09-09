import { Component } from '@angular/core';
import { PatientsI } from '../../../models/patient';
import { TableModule } from 'primeng/table';
import { CommonModule } from '@angular/common';
import { ButtonModule } from 'primeng/button';
import { RouterModule } from '@angular/router';
import { Route } from '@angular/router';

@Component({
  selector: 'app-show-patient',
  standalone: true,
  imports: [TableModule, CommonModule, ButtonModule, RouterModule],
  templateUrl: './show-patient.html',
  styleUrl: './show-patient.css'
})
export class ShowPatient {
  patients: PatientsI [] = [
    {
      id: 1,
      name: 'John Doe',
      address: '123 Main St',
      phone: '555-1234',
      email: 'hola@gmail.com',
      password: 'password123',
      status: 'ACTIVE'
    },
  ];

}
