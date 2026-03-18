import { Component, EventEmitter, Output } from '@angular/core';
import { ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-hijo',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './hijo.html'
})
export class HijoComponent {
  @Output() itemAgregado = new EventEmitter<string>();

  miForm = new FormGroup({
    nombre: new FormControl('', [Validators.required, Validators.minLength(5)])
  });

  enviar() {
    if (this.miForm.valid) {
      this.itemAgregado.emit(this.miForm.value.nombre!);
      this.miForm.reset();
    }
  }
}