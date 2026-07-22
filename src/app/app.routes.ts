import { Routes } from '@angular/router';

export const routes: Routes = [

  {
    path: 'inicio',
    loadComponent: () =>
      import('./pages/inicio/inicio.page')
      .then(m => m.InicioPage)
  },

  {
    path: 'registro',
    loadComponent: () =>
      import('./pages/registro/registro.page')
      .then(m => m.RegistroPage)
  },

  {
    path: 'aprendices',
    loadComponent: () =>
      import('./pages/aprendices/aprendices.page')
      .then(m => m.AprendicesPage)
  },

  {
    path: 'reportes',
    loadComponent: () =>
      import('./pages/reportes/reportes.page')
      .then(m => m.ReportesPage)
  },


  {
    path: '',
    redirectTo: 'inicio',
    pathMatch: 'full'
  },
  {
    path: 'perfil',
    loadComponent: () => import('./pages/perfil/perfil.page').then( m => m.PerfilPage)
  }

];