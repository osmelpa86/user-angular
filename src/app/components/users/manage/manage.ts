import {ChangeDetectionStrategy, Component, computed, inject, OnInit, signal} from '@angular/core';
import {ActivatedRoute, Router, RouterLink} from '@angular/router';
import {Coin, Gender, Network, Role, User, Wallet} from '../../../types/types';
import {UsersService} from '../../../services/users';
import {FormBuilder, ReactiveFormsModule, Validators} from '@angular/forms';
import {toSignal} from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-manage',
  imports: [
    RouterLink,
    ReactiveFormsModule
  ],
  templateUrl: './manage.html',
  styleUrl: './manage.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Manage implements OnInit {
  private readonly usersService = inject(UsersService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly fb = inject(FormBuilder);

  loading = signal(false);
  user = signal<User | null>(null);

  form = this.fb.nonNullable.group({
    firstName: ['', Validators.required],
    lastName: ['', Validators.required],
    maidenName: [''],
    age: [0, [Validators.required, Validators.min(0), Validators.max(120)]],
    gender: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    phone: ['', Validators.required],
    username: ['', Validators.required],
    password: [''],
    birthDate: ['', Validators.required],
    image: [''],
    bloodGroup: [''],
    height: [0],
    weight: [0],
    eyeColor: [''],
    hair: this.fb.nonNullable.group({
      color: [''],
      type: [''],
    }),
    ip: [''],
    address: this.fb.nonNullable.group({
      address: [''],
      city: [''],
      state: [''],
      stateCode: [''],
      country: [''],
      postalCode: [''],
      coordinates: this.fb.nonNullable.group({
        lat: [0],
        lng: [0],
      }),
    }),
    macAddress: [''],
    university: [''],
    bank: this.fb.nonNullable.group({
      cardExpire: [''],
      cardNumber: [''],
      cardType: [''],
      currency: [''],
      iban: [''],
    }),
    company: this.fb.nonNullable.group({
      department: [''],
      name: [''],
      title: [''],
      address: this.fb.nonNullable.group({
        address: [''],
        city: [''],
        state: [''],
        stateCode: [''],
        country: [''],
        postalCode: [''],
        coordinates: this.fb.nonNullable.group({
          lat: [0],
          lng: [0],
        }),
      }),
    }),
    ein: [''],
    ssn: [''],
    userAgent: [''],
    crypto: this.fb.nonNullable.group({
      coin: [''],
      wallet: [''],
      network: [''],
    }),
    role: ['', Validators.required],
  });

  formStatus = toSignal(this.form.statusChanges, {initialValue: this.form.status});
  isValid = computed(() => this.formStatus() === 'VALID');

  mode = computed(() => this.user() ? 'edit' : 'create');

  ngOnInit(): void {
    const idParam = this.route.snapshot.params['id'];
    const id = Number(idParam);

    if (isNaN(id)) {
      this.form.controls.password.addValidators(Validators.required);
      this.form.controls.password.updateValueAndValidity();
      return;
    }

    void this.loadUser(id); // async → OK
  }

  loadUser = async (id: number) => {
    this.loading.set(true);
    try {
      const data = await this.usersService.getById(id);
      if (data) {
        data.birthDate = this.formatDate(data.birthDate);
        this.user.set(data);
        this.form.patchValue(this.mapUserToForm(data));
      }
    } finally {
      this.loading.set(false);
    }
  }

  save = async () => {
    if (!this.form.valid) return;

    this.loading.set(true);

    const raw = this.form.getRawValue();
    const payload = this.normalizePayload(raw);

    const id = this.user()?.id;

    if (id) {
      await this.usersService.update(payload, id);
    } else {
      await this.usersService.create(payload);
    }

    this.loading.set(false);
    await this.router.navigate(['/users']);
  }

  private formatDate = (date: string): string => {
    const d = new Date(date);
    const month = (d.getMonth() + 1).toString().padStart(2, '0');
    const day = d.getDate().toString().padStart(2, '0');
    return `${d.getFullYear()}-${month}-${day}`;
  }

  private mapUserToForm = (user: User) => {
    return {
      ...user,
      gender: user.gender as string,
      role: user.role as string,
      hair: {
        ...user.hair,
        type: user.hair.type as string,
      },
      crypto: {
        ...user.crypto,
        coin: user.crypto.coin as string,
        wallet: user.crypto.wallet as string,
        network: user.crypto.network as string,
      },
    };
  }

  private normalizePayload = (payload: any): User => {
    return {
      ...payload,
      gender: payload.gender as Gender,
      role: payload.role as Role,

      hair: {
        ...payload.hair,
        type: payload.hair.type as any, // Type enum
      },

      crypto: {
        ...payload.crypto,
        coin: payload.crypto.coin as Coin,
        wallet: payload.crypto.wallet as Wallet,
        network: payload.crypto.network as Network,
      },
    };
  }
}
