import { AfterViewInit, ChangeDetectorRef, Component, inject, ViewChild } from '@angular/core';
import { CameraContainerComponent } from "../../components/camera-container/camera-container.component";
import { LoadingComponent } from '../../components/loading/loading.component';
import { ModalComponent } from "../../components/modal/modal.component";
import { HeaderComponent } from "../../components/header/header.component";

@Component({
  selector: 'app-registrar-rosto',
  standalone: true,
  imports: [CameraContainerComponent, ModalComponent, HeaderComponent],
  templateUrl: './registrar-rosto.component.html',
  styleUrl: './registrar-rosto.component.css'
})
export class RegistrarRostoComponent implements AfterViewInit {
  @ViewChild('camera') cameraComponent!: CameraContainerComponent;

  constructor(private readonly cdRef: ChangeDetectorRef) {}

  videoFrame!: HTMLVideoElement;
  openedModal: boolean = false;
  onClose: any;

  ngAfterViewInit(): void {
    this.videoFrame = this.cameraComponent.videoElement.nativeElement;

    this.cdRef.detectChanges();
  }

  toggleModal(): void {
    this.openedModal = !this.openedModal;
  }

}
