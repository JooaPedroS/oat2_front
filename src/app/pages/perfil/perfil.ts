import { Component, computed, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { UserService } from '../../services/user.service';
import { ItemService } from '../../services/item.service';
import { AvisoService } from '../../services/aviso.service';
import { Categorias, infoCategoria } from '../../services/categorias.service';

@Component({
  imports: [],
  selector: 'app-perfil',
  styleUrl: './perfil.css',
  templateUrl: './perfil.html',
})
export class Perfil {
  private userService = inject(UserService);
  private itemService = inject(ItemService);
  private avisos = inject(AvisoService);
  private router = inject(Router);

  username = this.userService.get();

  // lê tudo do localStorage uma vez. Inclui os itens ocultos, porque
  // item depositado que foi "removido" continua valendo no histórico
  private itens = signal(this.itemService.buscarTodos());

  // só os depositados, com a data convertida para número
  private depositadosLista = computed(() => this.itens().filter((i) => i.depositado));

  depositados = computed(() => this.depositadosLista().length);

  // início da semana (segunda 00h), com um deslocamento em semanas
  // 0 = esta semana, -1 = semana passada
  private inicioSemana(deslocamento = 0): Date {
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    d.setDate(d.getDate() - ((d.getDay() + 6) % 7) + deslocamento * 7);
    return d;
  }

  //  depositado por categoria
  porCategoria = computed(() => {
    const linhas = Categorias.map((c) => ({
      ...c,
      qtd: this.depositadosLista()
        .filter((i) => infoCategoria(i.categoria).chave === c.chave)
        .reduce((soma, i) => soma + i.quantidade, 0),
    })).filter((l) => l.qtd > 0);

    const maior = Math.max(1, ...linhas.map((l) => l.qtd));
    return linhas.map((l) => ({ ...l, pct: (l.qtd / maior) * 100 }));
  });

  // esta semana x semana passada
  readonly diasSemana = ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'];

  semana = computed(() => {
    const inicioEsta = this.inicioSemana(0).getTime();
    const inicioPassada = this.inicioSemana(-1).getTime();

    const esta = Array(7).fill(0);
    const passada = Array(7).fill(0);

    for (const i of this.depositadosLista()) {
      if (!i.depositadoEm) continue; // itens antigos sem data ficam de fora
      const data = new Date(i.depositadoEm);
      const t = data.getTime();
      const dia = (data.getDay() + 6) % 7; // segunda = 0

      if (t >= inicioEsta) esta[dia]++;
      else if (t >= inicioPassada) passada[dia]++;
    }

    const maior = Math.max(1, ...esta, ...passada);
    const dias = this.diasSemana.map((nome, n) => ({
      nome,
      esta: esta[n],
      passada: passada[n],
      pctEsta: (esta[n] / maior) * 100,
      pctPassada: (passada[n] / maior) * 100,
    }));

    return {
      dias,
      totalEsta: esta.reduce((a, b) => a + b, 0),
      totalPassada: passada.reduce((a, b) => a + b, 0),
    };
  });

  // texto e cor da comparação ("+50%", "-20%"...)
  variacao = computed(() => {
    const { totalEsta, totalPassada } = this.semana();

    if (totalPassada === 0 && totalEsta === 0) {
      return { texto: 'Sem depósitos nas duas semanas', tipo: 'neutro' };
    }
    if (totalPassada === 0) {
      return { texto: 'Semana passada sem depósitos. Bom começo!', tipo: 'subiu' };
    }

    const pct = Math.round(((totalEsta - totalPassada) / totalPassada) * 100);
    if (pct > 0) return { texto: `+${pct}% em relação à semana passada`, tipo: 'subiu' };
    if (pct < 0) return { texto: `${pct}% em relação à semana passada`, tipo: 'caiu' };
    return { texto: 'Igual à semana passada', tipo: 'neutro' };
  });

  // últimos 6 meses
  meses = computed(() => {
    const hoje = new Date();
    const lista: { rotulo: string; ano: number; mes: number; qtd: number; pct: number }[] = [];

    for (let n = 5; n >= 0; n--) {
      const d = new Date(hoje.getFullYear(), hoje.getMonth() - n, 1);
      lista.push({
        rotulo: d.toLocaleDateString('pt-BR', { month: 'short' }).replace('.', ''),
        ano: d.getFullYear(),
        mes: d.getMonth(),
        qtd: 0,
        pct: 0,
      });
    }

    for (const i of this.depositadosLista()) {
      if (!i.depositadoEm) continue;
      const data = new Date(i.depositadoEm);
      const alvo = lista.find((m) => m.ano === data.getFullYear() && m.mes === data.getMonth());
      if (alvo) alvo.qtd++;
    }

    const maior = Math.max(1, ...lista.map((m) => m.qtd));
    return lista.map((m) => ({ ...m, pct: (m.qtd / maior) * 100 }));
  });

  // quantos depositados no mês atual (último da lista)
  esteMes = computed(() => this.meses()[this.meses().length - 1].qtd);

  // sair da conta: apaga TODO o localStorage (itens, meta, usuário...) depois de confirmar
  async sair() {
    const confirmou = await this.avisos.confirmar(
      'Sair e apagar seus dados?',
      'Ao sair, <b>todos os dados salvos neste navegador serão apagados</b>: ' +
        'itens, metas e histórico. Essa ação não pode ser desfeita.',
      'Sim, sair e apagar',
    );
    if (!confirmou) return;

    localStorage.clear(); // apaga tudo que o app guardou no navegador

    this.router.navigate(['/register']);
    this.avisos.sucesso('Deslogado com sucesso');
  }
}
