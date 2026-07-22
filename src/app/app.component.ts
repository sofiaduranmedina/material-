import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

import {
  IonApp,
  IonRouterOutlet,
  IonMenu,
  IonHeader,
  IonContent,
  IonList,
  IonItem,
  IonLabel,
  IonIcon,
  IonAvatar,
  MenuController
} from '@ionic/angular/standalone';

import { addIcons } from 'ionicons';

import {
  home,
  people,
  clipboard,
  statsChart,
  person,
  settings,
  logOut
} from 'ionicons/icons';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  standalone: true,
  imports: [
    IonApp,
    IonRouterOutlet,
    IonMenu,
    IonHeader,
    IonContent,
    IonList,
    IonItem,
    IonLabel,
    IonIcon,
    IonAvatar,
    RouterLink
  ]
})
export class AppComponent {

  constructor(
    private router: Router,
    private menu: MenuController
  ) {

    addIcons({
      home,
      people,
      clipboard,
      'stats-chart': statsChart,
      person,
      settings,
      'log-out': logOut
    });

    this.router.events.subscribe(() => {
      this.menu.close();
    });

  }

}
