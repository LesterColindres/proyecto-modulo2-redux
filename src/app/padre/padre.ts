import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HijoComponent } from '../hijo/hijo';
import { BehaviorSubject } from 'rxjs';

interface Item {
  id: number;
  nombre: string;
  votos: number;
}

@Component({
  selector: 'app-padre',
  standalone: true,
  imports: [CommonModule, HijoComponent],
  templateUrl: './padre.html',
  styleUrl: './padre.css'
})
export class PadreComponent {
  private itemsSubject = new BehaviorSubject<Item[]>([
    { id: 1, nombre: 'Ejemplo 1', votos: 0 },
    { id: 2, nombre: 'Ejemplo 2', votos: 0 }
  ]);

  items$ = this.itemsSubject.asObservable();

  manejarNuevoItem(nombre: string) {
    const actual = this.itemsSubject.value;
    const nuevo = { id: actual.length + 1, nombre, votos: 0 };
    this.itemsSubject.next([...actual, nuevo]);
  }

  votar(id: number, operacion: number) {
    const actualizados = this.itemsSubject.value.map(item => 
      item.id === id ? { ...item, votos: item.votos + operacion } : item
    );
    this.itemsSubject.next(actualizados);
  }
}