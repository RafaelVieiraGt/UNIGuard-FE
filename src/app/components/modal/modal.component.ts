import { CommonModule } from '@angular/common';
import { Component, EventEmitter, inject, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Person } from '../../model/face-recognition.model';
import Swal from 'sweetalert2';
import { CameraService } from '../../services/camera.service';
import { UniguardBffService } from '../../services/uniguard-bff.service';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-modal',
  standalone: true,
  imports: [
    CommonModule,  // <-- ADICIONE AQUI (para *ngIf)
    FormsModule    // <-- ADICIONE AQUI (para [(ngModel)])
  ],
  templateUrl: './modal.component.html',
  styleUrl: './modal.component.css'
})
export class ModalComponent {
  private readonly cameraService = inject(CameraService);
  private readonly uniguardService = inject(UniguardBffService);

  capture: string = "";
  loading: boolean = false;

  @Input() isVisible: boolean = false;
  @Input() videoFrame!: HTMLVideoElement;
  @Output() onClose = new EventEmitter<void>();

  public name: string = '';
  public age: string = '';
  public cpf: string = '';

  constructor() { }

  onContentClick(event: MouseEvent): void {
    event.stopPropagation();
  }

  fecharModal(): void {
    this.onClose.emit();
  }

  submitModal(): void {
    this.registerFace().subscribe(() => {
      this.loading = false;
      Swal.fire({
        title: 'Sucesso!',
        text: 'O usuário foi salvo com sucesso.',
        icon: 'success',
        confirmButtonText: 'Ok',
        confirmButtonColor: '#3085d6'
      });
      this.fecharModal();
    });
  }

  registerFace(): Observable<void> {
    this.loading = true;
    this.capture = this.cameraService.captureFrame(this.videoFrame);
    const body = this.buildBody();

    return this.uniguardService.registerPerson(body);
  }

  formatCpf(): void {
    let value = this.cpf.replace(/\D/g, ''); // Remove tudo que não é dígito

    // Limita a 11 dígitos (tamanho máximo de um CPF)
    if (value.length > 11) {
      value = value.substring(0, 11);
    }

    // Aplica a máscara progressivamente
    if (value.length > 9) {
      // Formato: 123.456.789-01
      value = value.substring(0, 9) + '-' + value.substring(9);
    }
    if (value.length > 6) {
      // Formato: 123.456.789
      value = value.substring(0, 6) + '.' + value.substring(6);
    }
    if (value.length > 3) {
      // Formato: 123.456
      value = value.substring(0, 3) + '.' + value.substring(3);
    }

    this.cpf = value;
  }

  private buildBody(): Person {
    return {
      name: this.name,
      age: Number(this.age),
      cpf: this.cpf,
      imageSrc: this.capture
    }
  }
}