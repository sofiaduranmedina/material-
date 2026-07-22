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
  IonItem,
  IonLabel,
  IonInput,
  IonButton,
  IonIcon,
  IonFooter,
  IonSelect,
  IonSelectOption

} from '@ionic/angular/standalone';



import { addIcons } from 'ionicons';


import {

  home,
  people,
  clipboard,
  statsChart,
  person

} from 'ionicons/icons';





@Component({

  selector: 'app-registro',

  templateUrl: './registro.page.html',

  styleUrls: ['./registro.page.scss'],

  standalone:true,


  imports:[


    CommonModule,

    FormsModule,


    IonContent,

    IonHeader,

    IonToolbar,

    IonTitle,

    IonButtons,

    IonMenuButton,


    IonItem,

    IonLabel,

    IonInput,


    IonSelect,

    IonSelectOption,


    IonButton,

    IonIcon,

    IonFooter


  ]

})



export class RegistroPage implements OnInit {



nombre = '';

correo = '';

telefono = '';

programa = '';

fecha = '';

estado = '';





constructor(private router:Router){


addIcons({

home,

people,

clipboard,

'stats-chart':statsChart,

person


});


}




ngOnInit(){



}





guardarAprendiz(){


if(

this.nombre === '' ||

this.correo === '' ||

this.telefono === '' ||

this.programa === '' ||

this.fecha === '' ||

this.estado === ''

){


alert('Complete todos los campos');


return;


}




const aprendiz = {


nombre:this.nombre,

correo:this.correo,

telefono:this.telefono,

programa:this.programa,

fecha:this.fecha,

estado:this.estado


};




console.log(aprendiz);



alert('Aprendiz registrado correctamente');



this.limpiarFormulario();



}





limpiarFormulario(){


this.nombre='';

this.correo='';

this.telefono='';

this.programa='';

this.fecha='';

this.estado='';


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
