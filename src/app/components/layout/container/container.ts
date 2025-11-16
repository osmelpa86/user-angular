import { RouterOutlet } from '@angular/router';
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { Toolbar } from "../toolbar/toolbar";

@Component({
  selector: 'app-container',
  imports: [ Toolbar, RouterOutlet ],
  styleUrl: './container.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <app-toolbar></app-toolbar>
    <main class="container-fluid p-2">
      <router-outlet/>
    </main>
  `,
})
export class Container { }
