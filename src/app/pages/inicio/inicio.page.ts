import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

import {
  IonContent,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonButtons,
  IonMenuButton,
  IonButton,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,
  IonIcon,
  IonLabel,
  IonFooter
} from '@ionic/angular/standalone';

import { addIcons } from 'ionicons';
import {
  informationCircle,
  home,
  people,
  clipboard,
  statsChart,
  person
} from 'ionicons/icons';


@Component({
  selector: 'app-inicio',
  templateUrl: './inicio.page.html',
  styleUrls: ['./inicio.page.scss'],
  standalone: true,

  imports: [
    CommonModule,
    FormsModule,

    IonContent,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonButtons,
    IonMenuButton,
    IonButton,

    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardContent,

    IonIcon,
    IonLabel,
    IonFooter
  ]
})


export class InicioPage {


  constructor(private router: Router) {


    addIcons({

      'information-circle': informationCircle,

      'home': home,

      'people': people,

      'clipboard': clipboard,

      'stats-chart': statsChart,

      'person': person

    });


  }



  ingresar(){

    this.router.navigate(['/aprendices']);

  }



  irInicio(){

    this.router.navigate(['/inicio']);

  }



  irAprendices(){

    this.router.navigate(['/aprendices']);

  }



  irRegistro(){

    this.router.navigate(['/registro']);

  }



  irReportes(){

    this.router.navigate(['/reportes']);

  }



  irPerfil(){

    this.router.navigate(['/perfil']);

  }



}