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
  IonMenuButton,

  IonGrid,
  IonRow,
  IonCol,

  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCardTitle,

  IonFooter,

  IonIcon,
  IonLabel

} from '@ionic/angular/standalone';



import { addIcons } from 'ionicons';



import {

  home,
  people,
  clipboard,
  statsChart,
  person

} from 'ionicons/icons';



import {

  Chart,
  BarController,
  BarElement,
  CategoryScale,
  LinearScale

} from 'chart.js';



Chart.register(

  BarController,

  BarElement,

  CategoryScale,

  LinearScale

);





@Component({

  selector: 'app-reportes',

  templateUrl: './reportes.page.html',

  styleUrls: ['./reportes.page.scss'],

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


    IonGrid,

    IonRow,

    IonCol,


    IonCard,

    IonCardContent,

    IonCardHeader,

    IonCardTitle,


    IonFooter,


    IonIcon,

    IonLabel


  ]

})



export class ReportesPage implements OnInit {



  constructor(private router: Router) {


    addIcons({


      'home': home,

      'people': people,

      'clipboard': clipboard,

      'stats-chart': statsChart,

      'person': person


    });


  }







  ngOnInit() {



  }







  ionViewDidEnter(){


    this.crearGrafica();


  }








  crearGrafica(){



    new Chart("grafica", {



      type: 'bar',





      data: {



        labels: [



          'Ene',

          'Feb',

          'Mar',

          'Abr',

          'May',

          'Jun'



        ],





        datasets: [



          {



            label: 'Aprendices',



            data: [



              45,

              60,

              75,

              90,

              100,

              80



            ],





            backgroundColor: '#1769d1',



            borderRadius: 5



          }



        ]



      },







      options: {



        responsive: true,



        maintainAspectRatio: false,



        scales: {



          y: {



            beginAtZero: true,



            max: 100



          }



        },



        plugins: {



          legend: {



            display: false



          }



        }



      }



    });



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
