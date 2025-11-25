import { HttpClient, HttpHeaders } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { AuthResponse, LoginData, Person } from '../model/face-recognition.model';
import { Observable, Subject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class UniguardBffService {

  private readonly http = inject(HttpClient);

  private feedSubject = new Subject<AuthResponse>();
  private socket: WebSocket | undefined;

  private readonly baseUrl: string = "http://127.0.0.1:8000/persons";
  private readonly wsUrl: string = 'ws://127.0.0.1:8000/ws/atendente';

  private readonly httpOptions = {
    headers: new HttpHeaders({
      'Content-Type': 'application/json'
    })
  };

  public registerPerson(body: Person): Observable<void> {
    return this.http.post<void>(this.baseUrl, body, this.httpOptions);
  }

  public autenticarUsuario(dados: LoginData): Observable<AuthResponse> {
    // O endpoint deve bater com o que definimos no Python: @app.post("/persons/cpf")
    const endpoint = `${this.baseUrl}/cpf`;

    return this.http.post<AuthResponse>(endpoint, dados, this.httpOptions)
  }

  conectarNoFeed(): Observable<AuthResponse> {
    // Se já existe conexão, fecha para abrir uma nova (evita duplicidade)
    if (this.socket) {
      this.socket.close();
    }

    this.socket = new WebSocket(this.wsUrl);

    // 1. Conexão aberta
    this.socket.onopen = (event) => {
      console.log('✅ [AuthService] Conectado ao Feed de Monitoramento.');
    };

    // 2. Mensagem recebida do Python
    this.socket.onmessage = (event) => {
      try {
        // O Python enviou uma string JSON, convertemos para Objeto JS
        const dados: AuthResponse = JSON.parse(event.data);

        // Emitimos o dado para o componente
        this.feedSubject.next(dados);
        
      } catch (e) {
        console.error('Erro ao processar mensagem do WebSocket:', e);
      }
    };

    this.socket.onerror = (event) => {
      console.error('❌ [AuthService] Erro no WebSocket:', event);
    };

    this.socket.onclose = (event) => {
      console.warn('⚠️ [AuthService] Conexão WebSocket fechada.');
    };

    return this.feedSubject.asObservable();
  }

  /**
   * Fecha a conexão manualmente (ex: ao fazer logout do sistema)
   */
  desconectarFeed(): void {
    if (this.socket) {
      this.socket.close();
      this.socket = undefined;
    }
  }
}
