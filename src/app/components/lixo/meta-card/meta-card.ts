import { Component, computed, input, output } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-meta-card',
  templateUrl: './meta-card.html',
  styleUrl: './meta-card.css',
})
export class MetaCard {
  // dados que vêm do lixo (pai)
  meta = input.required<number>();
  feitos = input.required<number>();
  batida = input.required<boolean>();

  // avisa o pai qual meta o usuário escolheu
  escolher = output<number>();

  opcoes = [
    { valor: 5, nome: 'Leve' },
    { valor: 10, nome: 'Moderada' },
    { valor: 20, nome: 'Dedicada' },
    { valor: 30, nome: 'Desafio' },
  ];

  // cálculos só de exibição, ficam aqui dentro
  faltam = computed(() => Math.max(0, this.meta() - this.feitos()));
  progresso = computed(() => Math.min(1, this.feitos() / this.meta()));
}