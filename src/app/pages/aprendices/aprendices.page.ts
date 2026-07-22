import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

import {
  IonContent,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonButtons,
  IonButton,
  IonMenuButton,
  IonSearchbar,
  IonList,
  IonItem,
  IonIcon,
  IonLabel,
  IonBadge,
  IonFab,
  IonFabButton,
  IonFooter
} from '@ionic/angular/standalone';

import { addIcons } from 'ionicons';

import {
  person,
  add,
  home,
  people,
  clipboard,
  statsChart,
  search
} from 'ionicons/icons';

@Component({
  selector: 'app-aprendices',
  templateUrl: './aprendices.page.html',
  styleUrls: ['./aprendices.page.scss'],
  standalone: true,

  imports: [
    CommonModule,
    FormsModule,

    IonContent,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonButtons,
    IonButton,
    IonMenuButton,

    IonSearchbar,

    IonList,
    IonItem,

    IonIcon,
    IonLabel,
    IonBadge,

    IonFab,
    IonFabButton,

    IonFooter
  ]
})

export class AprendicesPage implements OnInit {

  textoBuscar = '';

  aprendices = [

    {
      iniciales: 'JP',
      nombre: 'Juan Pérez',
      correo: 'juan.perez@correo.com',
      color: 'azul'
    },

    {
      iniciales: 'MG',
      nombre: 'María Gómez',
      correo: 'maria.gomez@correo.com',
      color: 'verde'
    },

    {
      iniciales: 'CR',
      nombre: 'Carlos Rodríguez',
      correo: 'carlos.rodriguez@correo.com',
      color: 'verde'
    },

    {
      iniciales: 'LA',
      nombre: 'Laura Sánchez',
      correo: 'laura.sanchez@correo.com',
      color: 'azul'
    },

    {
      iniciales: 'DV',
      nombre: 'Daniel Vargas',
      correo: 'daniel.vargas@correo.com',
      color: 'azul'
    }

  ];

  aprendicesFiltrados = [...this.aprendices];

  constructor(private router: Router) {

    addIcons({

      person,
      add,
      home,
      people,
      clipboard,
      search,
      'stats-chart': statsChart

    });

  }

  ngOnInit() {}

  buscarAprendiz(event: any) {

    const texto = event.target.value.toLowerCase();

    this.aprendicesFiltrados = this.aprendices.filter(aprendiz =>
      aprendiz.nombre.toLowerCase().includes(texto)
    );

  }

  irInicio() {
    this.router.navigate(['/inicio']);
  }

  irAprendices() {
    this.router.navigate(['/aprendices']);
  }

  irRegistro() {
    this.router.navigate(['/registro']);
  }

  irReportes() {
    this.router.navigate(['/reportes']);
  }

  irPerfil() {
    this.router.navigate(['/perfil']);
  }

}
