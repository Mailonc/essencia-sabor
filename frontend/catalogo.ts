import { Component, computed, inject, input, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { catchError, combineLatest, map, of, startWith, switchMap } from 'rxjs';
import { BookOpen, ChefHat, Clock, LucideAngularModule, Tag, ArrowRight, ChevronLeft, ChevronRight } from 'lucide-angular';
import { Receita, Receitas } from './receitas';

@Component({
  selector: 'foto-receita',
  imports: [LucideAngularModule],
  template: `
    @if (receita().imagemUrl && falhou() !== receita().id) {
      <img [src]="receita().imagemUrl" [alt]="receita().titulo" (error)="falhou.set(receita().id)">
    } @else {
      <lucide-icon [img]="chef" [size]="56" aria-label="Sem fotografia"/>
    }`
})
export class FotoReceita {
  receita = input.required<Receita>();
  falhou = signal<number | null>(null);
  chef = ChefHat;
}

@Component({
  selector: 'recipe-card',
  imports: [FotoReceita, RouterLink, LucideAngularModule],
  template: `
    @let r = receita();
    <a class="card" [routerLink]="['/receitas', r.id]">
      <foto-receita [receita]="r"/>
      <div class="info">
        <span class="badge">{{r.categoria}}</span>
        <h3>{{r.titulo}}</h3>
        <div class="row">
          <lucide-icon [img]="clock" [size]="16"/> {{r.tempoPreparo}} min
          <span class="link">Ver receita <lucide-icon [img]="arrow" [size]="16"/></span>
        </div>
      </div>
    </a>`
})
export class RecipeCard {
  receita = input.required<Receita>();
  clock = Clock;
  arrow = ArrowRight;
}

@Component({
  selector: 'home-page',
  imports: [RouterLink, RecipeCard, FotoReceita, LucideAngularModule],
  template: `
    @if (!filtro()) {
      <div class="chamada">
        <strong>#NutriJuhLuiz</strong>
        <h1>O sabor de <em>viver bem</em></h1>
      </div>
      @if (destaques().length) {
        <section class="hero" aria-label="Destaques gastronômicos" aria-roledescription="carrossel"
                 (keydown.arrowleft)="mover(trilho, -1)" (keydown.arrowright)="mover(trilho, 1)">
          <div class="trilho" #trilho>
            @if (destaques().length > 1) {
              <foto-receita aria-hidden="true" [receita]="destaques()[destaques().length - 1]"/>
            }
            @for (r of destaques(); track r.id) {
              <a [routerLink]="['/receitas',r.id]">
                <foto-receita [receita]="r"/>
                <div class="legenda">
                  <strong>{{r.categoria}} · {{r.tempoPreparo}} min</strong>
                  <span>{{r.titulo}}</span>
                </div>
              </a>
            }
            @if (destaques().length > 1) {
              <foto-receita aria-hidden="true" [receita]="destaques()[0]"/>
            }
          </div>
          @if (destaques().length > 1) {
            <button aria-label="Destaque anterior" (click)="mover(trilho,-1)"><lucide-icon [img]="anterior"/></button>
            <button aria-label="Próximo destaque" (click)="mover(trilho,1)"><lucide-icon [img]="proximo"/></button>
          }
        </section>
      }
    }
    <section class="lista">
      <h2><lucide-icon [img]="book"/>{{filtro() || 'Receitas em destaque'}}</h2>
      @if (resultados() === null) {
        <p role="alert">Não foi possível carregar as receitas.</p>
      } @else if (resultados(); as itens) {
        <div class="grid">
          @for (r of itens; track r.id) {
            <recipe-card [receita]="r"/>
          } @empty {
            <p role="status">{{filtro() ? 'Nenhuma receita encontrada.' : 'Nenhuma receita cadastrada ainda.'}}</p>
          }
        </div>
      } @else { <p role="status">Carregando receitas…</p> }
    </section>`
})
export class HomePage {
  book = BookOpen;
  anterior = ChevronLeft;
  proximo = ChevronRight;
  destaques = computed(() => this.resultados()?.filter(r => r.imagemUrl).slice(0, 4) ?? []);

  mover(trilho: HTMLElement, passo: number) {
    const slides = trilho.querySelectorAll('a');
    if (slides.length < 2) return;
    const distancia = slides[1].getBoundingClientRect().left - slides[0].getBoundingClientRect().left;
    const atual = Math.round(trilho.scrollLeft / distancia);
    const destino = (atual + passo + slides.length) % slides.length;
    trilho.scrollTo({left: destino * distancia});
  }

  private api = inject(Receitas);
  private params = inject(ActivatedRoute).queryParams;
  filtro = toSignal(this.params.pipe(map(p => [p['categoria'], p['busca']].filter(Boolean).join(' · '))));
  resultados = toSignal(combineLatest([this.params, this.api.cadastrada.pipe(startWith(null))]).pipe(
    switchMap(([p]) => this.api.buscar(p['busca'], p['categoria']).pipe(
      startWith(undefined), catchError(() => of(null))))
  ));
}

@Component({
  imports: [FotoReceita, LucideAngularModule, RouterLink],
  template: `
    <a class="link" routerLink="/">← Todas as receitas</a>
    @if (receita(); as r) {
      <article>
        <h1>{{r.titulo}}</h1>
        <div class="row"><span class="badge"><lucide-icon [img]="tag" [size]="16"/>{{r.categoria}}</span>
          <lucide-icon [img]="clock" [size]="16"/>{{r.tempoPreparo}} min · Rendimento: {{r.rendimento}}</div>
        <p>{{r.descricao}}</p>
        <foto-receita [receita]="r"/>
        <h2>Ingredientes</h2><p>{{r.ingredientes}}</p>
        <h2>Modo de preparo</h2><p>{{r.modoPreparo}}</p>
      </article>
    } @else if (receita() === null) { <p role="alert">Receita indisponível.</p> }
    @else { <p role="status">Carregando…</p> }`
})
export class Detalhe {
  tag = Tag;
  clock = Clock;
  private api = inject(Receitas);
  receita = toSignal(inject(ActivatedRoute).params.pipe(
    switchMap(p => this.api.obter(p['id']).pipe(startWith(undefined), catchError(() => of(null))))
  ));
}
