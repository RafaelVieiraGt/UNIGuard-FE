import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class CameraService {

  private stream: MediaStream | null = null;

  constructor() { }

  /**
   * Solicita acesso à câmera e retorna o MediaStream.
   * @param constraints Configurações para a captura (largura, altura, etc.).
   * @returns Uma Promise que resolve com o MediaStream da câmera.
   */
  public async getCameraStream(constraints?: MediaStreamConstraints): Promise<MediaStream> {
    // Define as configurações padrão se nenhuma for passada
    const defaultConstraints: MediaStreamConstraints = {
      video: {
        width: { ideal: 1280 },
        height: { ideal: 720 },
        facingMode: 'user'
      },
      audio: false 
    };

    try {
      this.stream = await navigator.mediaDevices.getUserMedia(constraints || defaultConstraints);
      return this.stream;
    } catch (error) {
      console.error('Erro ao acessar a câmera:', error);
      // Lança o erro para que o componente que chamou possa tratá-lo
      throw error;
    }
  }

  /**
   * Para todas as trilhas (vídeo/áudio) do stream da câmera.
   * Isso desliga a luz da câmera e libera o recurso.
   */
  public stopCameraStream(): void {
    if (this.stream) {
      this.stream.getTracks().forEach(track => track.stop());
      this.stream = null;
      console.log('Stream da câmera parado.');
    }
  }

  /**
   * Captura um quadro do elemento de vídeo e o retorna como uma string Base64.
   * @param videoElement O elemento <video> que está exibindo o stream.
   * @returns Uma string no formato de data URL (Base64).
   */
  public captureFrame(videoElement: HTMLVideoElement): string {
    if (!this.stream) {
      throw new Error('A câmera não está ativa.');
    }

    const canvas = document.createElement('canvas');
    canvas.width = videoElement.videoWidth;
    canvas.height = videoElement.videoHeight;

    const context = canvas.getContext('2d');
    if (context) {
      // Desenha o quadro atual do vídeo no canvas
      context.drawImage(videoElement, 0, 0, canvas.width, canvas.height);

      // Converte o conteúdo do canvas para uma imagem PNG em Base64
      return canvas.toDataURL('image/png');
    }

    throw new Error('Não foi possível obter o contexto 2D do canvas.');
  }
}
