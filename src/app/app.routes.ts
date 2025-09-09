import { Routes } from '@angular/router';
import { ShowMedicine } from './components/medicine/show-medicine/show-medicine';
import { CreateMedicine } from './components/medicine/create-medicine/create-medicine';
import { CreatePatient } from './components/patient/create-patient/create-patient';
import { ShowPatient } from './components/patient/show-patient/show-patient';


export const routes: Routes = [
    { 
        path: '', 
        redirectTo: '/', 
        pathMatch: 'full' 
    },
    {
        path: "medicines",
        component: ShowMedicine
    },
    {
        path: "medicines/create",
        component: CreateMedicine
    },
    {
        path: "patients",
        component: ShowPatient
    },
    {
        path: "patients/create",
        component: CreatePatient
    },
];
