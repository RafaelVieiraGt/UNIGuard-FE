import { AfterViewInit, ChangeDetectorRef, Component, ViewChild } from '@angular/core';
import { CameraContainerComponent } from "../../components/camera-container/camera-container.component";
import { FormGroup, FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { CameraService } from '../../services/camera.service';
import { UniguardBffService } from '../../services/uniguard-bff.service';
import { LoginData } from '../../model/face-recognition.model';
import Swal from 'sweetalert2';
import { catchError, EMPTY, map, tap } from 'rxjs';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CameraContainerComponent, CommonModule, ReactiveFormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent implements AfterViewInit {
  @ViewChild('camera') cameraComponent!: CameraContainerComponent;

  loginForm: FormGroup;
  videoFrame!: HTMLVideoElement;

  constructor(
    private readonly cdRef: ChangeDetectorRef,
    private readonly bffService: UniguardBffService,
    private fb: FormBuilder,
    private readonly cameraService: CameraService
  ) {
    this.loginForm = this.fb.group({
      cpf: ['', [Validators.required, Validators.minLength(11)]]
    });
  }

  ngAfterViewInit(): void {
    this.videoFrame = this.cameraComponent.videoElement.nativeElement;
    this.cdRef.detectChanges();
  }

  // Formata o CPF enquanto o usuário digita
  formatCPF(event: any): void {
    let value = event.target.value.replace(/\D/g, '');

    if (value.length > 11) value = value.slice(0, 11);

    value = value.replace(/(\d{3})(\d)/, '$1.$2');
    value = value.replace(/(\d{3})(\d)/, '$1.$2');
    value = value.replace(/(\d{3})(\d{1,2})$/, '$1-$2');

    this.loginForm.get('cpf')?.setValue(value, { emitEvent: false });
  }

  onSubmit(): void {
    if (this.loginForm.valid) {
      const rawCpf = this.loginForm.get('cpf')?.value;
      console.log('Autenticando CPF:', rawCpf);
      let image = this.cameraService.captureFrame(this.videoFrame);
      this.login(rawCpf, image);
    }
  }

  login(cpf: string, imageBase64: string): void {
    const loginData: LoginData = {
      cpf: cpf,
      imageSrc: imageBase64
    }

    this.bffService.autenticarUsuario(loginData)
      .pipe(
        // AJUSTE: 'tap' para efeitos colaterais (Swal) em vez de 'map'
        tap(response => {
          console.log(response);

          if (response.valid) {
            Swal.fire({
              title: 'Liberado!',
              text: 'Seja bem vindo, ' + response.nome + '!',
              icon: 'success',
              confirmButtonText: 'Ok',
              confirmButtonColor: '#3085d6'
            });
          } else {
            Swal.fire({
              title: 'Acesso Negado',
              text: 'Não foi possível validar o acesso. Usuário ou rosto não conferem.',
              icon: 'error',
              confirmButtonText: 'Ok',
              confirmButtonColor: '#DC3545'
            });
          }
        }),
        catchError((err) => {
          console.error('Erro na autenticação:', err);
          Swal.fire({
            title: 'Erro!',
            text: 'Usuário não encontrado ou erro no servidor.',
            icon: 'error',
            confirmButtonText: 'Ok',
            confirmButtonColor: '#DC3545'
          });
          return EMPTY; // Finaliza o observable
        })
      )
      .subscribe();
  }
}
