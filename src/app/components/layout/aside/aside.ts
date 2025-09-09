import { Component, OnInit } from '@angular/core';
import { MenuItem } from 'primeng/api';
import { PanelMenu } from 'primeng/panelmenu';

@Component({
  selector: 'app-aside',
  standalone: true,
  imports: [PanelMenu],
  templateUrl: './aside.html',
  styleUrl: './aside.css'
})
export class Aside implements OnInit {
  items: MenuItem[] | undefined;

    ngOnInit() {
        this.items = [
            {
                label: 'Pacientes',
                icon: 'pi pi-users',
                items: [
                    {
                        label: 'Mostrar pacientes',
                        icon: 'pi pi-eye',
                        routerLink: '/patients'
                    },
                    {
                        label: 'Crear pacientes',
                        icon: 'pi pi-plus',
                        routerLink: '/patients/create'
                    }
                ]
            },
            {
                label: 'Medicamentos',
                icon: 'pi pi-shopping-bag',
                items: [
                    {
                        label: 'Mostrar medicamentos',
                        icon: 'pi pi-eye',
                        routerLink: '/medicines'
                    },
                    {
                        label: 'Crear medicamentos',
                        icon: 'pi pi-plus',
                        routerLink: '/medicines/create'
                    }
                ]
            },
        ]
    }
}
