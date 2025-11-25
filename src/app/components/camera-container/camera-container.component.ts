import { AfterViewInit, ChangeDetectionStrategy, Component, ElementRef, Input, OnDestroy, ViewChild } from '@angular/core';
import { CameraService } from '../../services/camera.service';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-camera-container',
  standalone: true,
  imports: [],
  templateUrl: './camera-container.component.html',
  styleUrl: './camera-container.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CameraContainerComponent implements AfterViewInit, OnDestroy{
  @ViewChild('videoElement') videoElement!: ElementRef<HTMLVideoElement>;

  @Input() size: number = 600;

  loading: boolean = false;

  constructor(
    private readonly cameraService: CameraService
  ) {}

  async ngAfterViewInit(): Promise<void> {
    this.loading = true;
    await this.startCamera();

  }

  ngOnDestroy(): void {
    this.cameraService.stopCameraStream();
  }

  /**
   * Solicita o stream da câmera usando o CameraService e o anexa ao elemento de vídeo.
   */
  private async startCamera(): Promise<void> {
    try {
      const stream = await this.cameraService.getCameraStream();
      const video = this.videoElement.nativeElement;
      video.srcObject = stream;
      video.play();
    } catch (error) {
      console.error('Erro ao iniciar a câmera no componente:', error);
    }
    finally {
      this.loading = false;
    }
  }


}
