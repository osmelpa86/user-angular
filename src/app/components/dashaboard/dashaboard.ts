import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-dashaboard',
  imports: [],
  template: `<p>dashaboard works!</p>`,
  styleUrl: './dashaboard.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Dashaboard { }
