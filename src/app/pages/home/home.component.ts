import { Component, OnDestroy, OnInit } from '@angular/core';
import { CameraContainerComponent } from "../../components/camera-container/camera-container.component";
import { LabeledValueComponent } from "../../components/labeled-value/labeled-value.component";
import { HeaderComponent } from "../../components/header/header.component";
import { Subscription } from 'rxjs';
import { MatIconModule } from '@angular/material/icon';
import { AuthResponse } from '../../model/face-recognition.model';
import { UniguardBffService } from '../../services/uniguard-bff.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CameraContainerComponent, LabeledValueComponent, HeaderComponent, MatIconModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent implements OnInit, OnDestroy{
  size = 600;
  logs: AuthResponse[] = [];
  private wsSubscription: Subscription | undefined;

  constructor(private authService: UniguardBffService) { }

  ngOnInit(): void {
    this.wsSubscription = this.authService.conectarNoFeed().subscribe({
      next: (novoAcesso) => {
        console.log('Novo evento recebido:', novoAcesso);
        this.logs.unshift(novoAcesso);
        console.log(this.logs)
        
        if (this.logs.length > 50) this.logs.pop();
      },
      error: (err) => console.error(err)
    });
  }

  ngOnDestroy(): void {
    // Boa prática: Fechar conexão ao sair da tela para não vazar memória
    if (this.wsSubscription) {
      this.wsSubscription.unsubscribe();
    }
    this.authService.desconectarFeed();
  }
}
