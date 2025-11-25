import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-labeled-value',
  standalone: true,
  imports: [],
  templateUrl: './labeled-value.component.html',
  styleUrl: './labeled-value.component.css'
})
export class LabeledValueComponent {

  @Input() label: string = '';
  @Input() value: string = '';
}
