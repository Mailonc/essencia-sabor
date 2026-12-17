import { Component, ElementRef, inject, signal, viewChild } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AlertCircle, BookOpen, ChefHat, CheckCircle2, Clock, LucideAngularModule, MessageCircle, Plus, Send, Tag, X } from 'lucide-angular';
import { categorias, Receita, Receitas } from './receitas';

interface Mensagem {
  texto: string;
  usuario?: boolean;
  itens?: Receita[];
  salva?: Receita;
}

@Component({
  selector: 'chat-launcher',
  imports: [LucideAngularModule, RouterLink],
  templateUrl: './chat.html'
})
export class ChatLauncher {
  icone = {AlertCircle, BookOpen, ChefHat, CheckCircle2, Clock, MessageCircle, Plus, Send, Tag, X};
  categorias = categorias;
  private api = inject(Receitas);
  private painel = viewChild.required<ElementRef<HTMLDialogElement>>('painel');
  cadastro = signal(false);
  ocupado = signal(false);
  erro = signal(false);
  mensagens = signal<Mensagem[]>([{texto:'Olá! Sou o NutriBot. Busque uma receita por nome, ingrediente ou categoria.'}]);

  abrir(formulario = false) {
    this.cadastro.set(formulario);
    this.painel().nativeElement.showModal();
    this.focar();
  }

  focar() {
    requestAnimationFrame(() => {
      const painel = this.painel().nativeElement;
      painel.querySelector('input')?.focus();
      painel.querySelector('.conversa')?.lastElementChild?.scrollIntoView({block:'nearest'});
    });
  }

  responder(mensagem: Mensagem) {
    this.mensagens.update(lista => [...lista, mensagem]);
    this.ocupado.set(false);
    this.cadastro.set(false);
    this.focar();
  }

  buscar(input: HTMLInputElement) {
    const texto = input.value.trim();
    if (!texto || this.ocupado()) return;
    input.value = '';
    this.mensagens.update(lista => [...lista, {texto, usuario:true}]);
    this.ocupado.set(true);
    this.api.buscar(texto).subscribe({
      next: itens => this.responder({texto: itens.length ? 'Receitas encontradas' : 'Nenhuma receita encontrada.', itens}),
      error: () => this.responder({texto:'Não consegui buscar as receitas. Tente novamente.'})
    });
  }

  salvar(form: HTMLFormElement) {
    if (this.ocupado()) return;
    const dados = new FormData(form);
    const valor = (nome: string) => String(dados.get(nome) ?? '').trim();
    this.ocupado.set(true);
    this.erro.set(false);
    this.api.salvar({
      titulo: valor('titulo'), descricao: valor('descricao'), categoria: valor('categoria'),
      ingredientes: valor('ingredientes'), modoPreparo: valor('modoPreparo'),
      tempoPreparo: Number(valor('tempoPreparo')), rendimento: Number(valor('rendimento')),
      imagemUrl: valor('imagemUrl')
    }).subscribe({
      next: salva => {
        this.api.cadastrada.next();
        this.responder({texto:'Receita Cadastrada', salva});
      },
      error: () => {
        this.ocupado.set(false);
        this.erro.set(true);
      }
    });
  }
}
