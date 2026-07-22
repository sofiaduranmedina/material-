import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';

@Component({
  selector: 'app-perfil',
  templateUrl: './perfil.page.html',
  styleUrls: ['./perfil.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule],
})
export class PerfilPage {

  editando = false;

  aprendiz = {
    nombre: 'Sofia Duran Medina',
    correo: 'sofia@gmail.com',
    telefono: '3209798123',
    programa: 'ADSO',
    fechaIngreso: '15/01/2024',
    direccion: 'Calle 10 #20-30',
    ciudad: 'Garzón-Huila, Colombia'
  };

  editar() {
    this.editando = !this.editando;
  }

}