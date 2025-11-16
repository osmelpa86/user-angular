import {CommonModule} from '@angular/common';
import {ChangeDetectionStrategy, Component} from '@angular/core';
import {RouterLink, RouterLinkActive} from "@angular/router";

@Component({
  standalone: true,
  selector: 'app-toolbar',
  imports: [CommonModule, RouterLink, RouterLinkActive],
  styleUrl: './toolbar.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <nav class="navbar bg-body-tertiary">
      <div class="container-fluid">
        <a class="navbar-brand">Navbar</a>

        <span class="spacer"></span>
        <div class="d-flex gap-3">
          <button
            type="button"
            class="btn btn-outline-primary"
            routerLink="/dashboard"
            routerLinkActive="active">
            <i class="bi bi-house-fill me-2"></i>
            <span>Inicio</span>
          </button>
          <button
            type="button"
            class="btn btn-outline-primary"
            routerLink="/users"
            routerLinkActive="active">
            <i class="bi-people-fill me-2"></i>
            <span>Usuarios</span>
          </button>
        </div>
      </div>
    </nav>
  `,
})
export class Toolbar {

}
