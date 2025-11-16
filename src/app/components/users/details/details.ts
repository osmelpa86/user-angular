import { ChangeDetectionStrategy, Component, inject, signal, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { UsersService } from '../../../services/users';
import { User } from '../../../types/types';

@Component({
  selector: 'app-details',
  imports: [RouterLink],
  templateUrl: './details.html',
  styleUrl: './details.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Details implements OnInit {

  private readonly usersService = inject(UsersService);
  private readonly route = inject(ActivatedRoute);

  loading = signal(false);
  user = signal<User | null>(null);

  ngOnInit(): void {
    const id = Number(this.route.snapshot.params['id']);
    if (!id) return;

    void this.load(id);
  }

  private async load(id: number) {
    this.loading.set(true);
    try {
      const data = await this.usersService.getById(id);
      this.user.set(data);
    } finally {
      this.loading.set(false);
    }
  }
}
