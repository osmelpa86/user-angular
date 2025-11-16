import {ChangeDetectionStrategy, Component, computed, inject, OnInit, signal} from '@angular/core';
import {UsersService} from '../../../services/users';
import {DatePipe} from '@angular/common';
import {RouterLink} from '@angular/router';
declare global {
  interface Window { bootstrap: any; }
}

@Component({
  selector: 'app-list',
  imports: [DatePipe, RouterLink],
  templateUrl: './list.html',
  styleUrl: './list.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class List implements OnInit {
  usersService = inject(UsersService);
  users = this.usersService.users;
  total = this.usersService.total;
  limit = this.usersService.limit;
  skip = this.usersService.skip;
  loading = this.usersService.loading;
  error = this.usersService.error;

  currentPage = signal(1);
  windowSize = 5;

  deleteId: number | null = null;

  async ngOnInit() {
    await this.usersService.getAll();
  }

  totalPages = computed(() => {
    if (this.limit() <= 0) return 1;
    return Math.ceil(this.total() / this.limit())
  });

  visiblePages = computed(() => {
    const total = this.totalPages();
    const current = this.currentPage();
    const w = this.windowSize;

    if (total <= w) {
      return Array.from({ length: total }, (_, i) => i + 1);
    }

    const half = Math.floor(w / 2);

    let start = current - half;
    let end = current + half;

    if (start < 1) {
      start = 1;
      end = w;
    } else if (end > total) {
      end = total;
      start = total - w + 1;
    }

    return Array.from({ length: end - start + 1 }, (_, i) => start + i);
  });

  async loadUsers() {
    const from = (this.currentPage() - 1) * this.limit();
    await this.usersService.getAll(from, this.limit());
  }

  async goToPage(page: number) {
    this.currentPage.set(page);
    await this.loadUsers();
  }

  async goToPrevious() {
    if (this.currentPage() > 1) {
      this.currentPage.update(p => p - 1);
      await this.loadUsers();
    }
  }

  async goToNext() {
    if (this.currentPage() < this.totalPages()) {
      this.currentPage.update(p => p + 1);
      await this.loadUsers();
    }
  }


  prepareDelete(id: number) {
    this.deleteId = id;

    // opcional: si quieres abrir el modal desde código en vez de data-bs-*
    // const el = document.getElementById('deleteModal');
    // this.openModalInstance = new Modal(el!);
    // this.openModalInstance.show();
  }

  async confirmDelete() {
    if (!this.deleteId) return;

    await this.usersService.delete(this.deleteId);

    this.closeModal();
    this.deleteId = null;

    await this.loadUsers();
  }

  closeModal() {
    const modalEl = document.getElementById('deleteModal');
    if (!modalEl) return;

    const instance = window.bootstrap.Modal.getInstance(modalEl);

    if (instance) {
      instance.hide();
    }

    document.body.classList.remove('modal-open');
    document.querySelector('.modal-backdrop')?.remove();
  }

}
