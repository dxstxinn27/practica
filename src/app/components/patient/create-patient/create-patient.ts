import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';           // *ngIf
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';

// PrimeNG
import { InputTextModule } from 'primeng/inputtext';
import { PasswordModule } from 'primeng/password';
import { SelectModule } from 'primeng/select';
import { ButtonModule } from 'primeng/button';

@Component({
  selector: 'app-create-patient',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, InputTextModule, PasswordModule, SelectModule, ButtonModule],
  templateUrl: './create-patient.html',
  styleUrl: './create-patient.css'
})
export class CreatePatient implements OnInit {
  form!: FormGroup;

  // Opciones para el enum de status
  statusOptions = [
    { label: 'Activo', value: 'ACTIVE' },
    { label: 'Inactivo', value: 'INACTIVE' },
  ];

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.form = this.fb.group({
      name: ['', Validators.required],
      address: ['', Validators.required],
      phone: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required],
      status: [null, Validators.required],
    });
  }

  // Atajo para mostrar errores en el template
  get f() { return this.form.controls; }

  onSubmit() {
    if (this.form.invalid) return;
    // TODO: enviar this.form.value al servicio
  }

  onCancel() {
    // TODO: lógica de cancelación/navegación
  }

}
