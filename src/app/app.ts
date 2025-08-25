import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  vidaJugador1 = 1000;
  vidaJugador2 = 1000;
  turnoActual = 1; // 1 o 2
  ultimoDado: number | null = null;
  botonDeshabilitado = false;

  private numeroAleatorio1a6(): number {
    return Math.floor(Math.random() * 6) + 1;
  }

  private hayGanador(): boolean {
    return this.vidaJugador1 <= 0 || this.vidaJugador2 <= 0;
  }

  private ganadorTexto(): string {
    if (this.vidaJugador1 <= 0 && this.vidaJugador2 <= 0) return 'Empate (ambos cayeron)';
    if (this.vidaJugador1 <= 0) return '¡Jugador 2 gana! 🎉';
    if (this.vidaJugador2 <= 0) return '¡Jugador 1 gana! 🎉';
    return '';
  }

  lanzarDado(): void {
    if (this.hayGanador()) return;

    const dado = this.numeroAleatorio1a6();
    const daño = dado * 100;

    if (this.turnoActual === 1) {
      this.vidaJugador2 = Math.max(this.vidaJugador2 - daño, 0);
    } else {
      this.vidaJugador1 = Math.max(this.vidaJugador1 - daño, 0);
    }

    this.ultimoDado = dado;

    if (this.hayGanador()) {
      this.botonDeshabilitado = true;
      alert(this.ganadorTexto());
      return;
    }

    this.turnoActual = this.turnoActual === 1 ? 2 : 1;
  }

  reiniciar(): void {
    this.vidaJugador1 = 1000;
    this.vidaJugador2 = 1000;
    this.turnoActual = 1;
    this.ultimoDado = null;
    this.botonDeshabilitado = false;
  }
}
