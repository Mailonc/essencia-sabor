import { Component, inject } from '@angular/core';
import { provideHttpClient } from '@angular/common/http';
import { bootstrapApplication } from '@angular/platform-browser';
import { ActivatedRoute, Router, RouterLink, RouterOutlet, provideRouter, withHashLocation, withInMemoryScrolling } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { BookOpen, ChefHat, LucideAngularModule, Plus, Search, Share2, Tag } from 'lucide-angular';
import { categorias } from './receitas';
import { HomePage, Detalhe } from './catalogo';
import { ChatLauncher } from './chat';

@Component({
  selector: 'portal-root',
  imports: [RouterLink, RouterOutlet, LucideAngularModule, ChatLauncher],
  template: `
    <header>
      <div class="limite cabeca">
        <a class="marca" routerLink="/">
          <lucide-icon [img]="chef" [size]="42"/>
          <span>Essência &amp; Sabor<small>by Juh Luiz</small></span>
        </a>
        <form role="search" (submit)="$event.preventDefault(); pesquisar(campo.value)">
          <input #campo type="search" aria-label="Pesquisar receitas" placeholder="Buscar receitas…" [value]="params()['busca'] || ''">
          <button><lucide-icon [img]="lupa" [size]="18"/>Procurar</button>
        </form>
        <button class="simples" (click)="chat.abrir(true)"><lucide-icon [img]="mais" [size]="18"/>Cadastrar receita</button>
      </div>
      <nav class="limite" aria-label="Categorias">
        <a routerLink="/" [class.ativo]="router.url === '/'">Início</a>
        @for (c of categorias; track c) {
          <a routerLink="/" [queryParams]="{categoria:c}" [class.ativo]="params()['categoria'] === c">{{c}}</a>
        }
      </nav>
    </header>
    <main class="limite"><router-outlet/></main>
    <footer>
      <div class="limite">
        <div class="colunas">
          <a class="marca" routerLink="/">
            <lucide-icon [img]="chef" [size]="38"/>
            <span>Essência &amp; Sabor<small>by Juh Luiz</small></span>
          </a>
          <section>
            <h3><lucide-icon [img]="livro" [size]="18"/>Navegação</h3>
            <a routerLink="/">Início</a>
            <button (click)="chat.abrir(true)">Cadastrar receita</button>
            <button (click)="chat.abrir()">NutriBot</button>
          </section>
          <section>
            <h3><lucide-icon [img]="tag" [size]="18"/>Categorias</h3>
            <div class="filtros">
              @for (c of categorias; track c) {
                <a routerLink="/" [queryParams]="{categoria:c}">{{c}}</a>
              }
            </div>
          </section>
          <section>
            <h3><lucide-icon [img]="redes" [size]="18"/>Redes sociais</h3>
            <strong>#NutriJuhLuiz</strong>
          </section>
        </div>
        <div class="legal">
          <span>© {{ano}} Essência &amp; Sabor by Juh Luiz</span>
          <span>Privacidade</span>
          <span>Termos</span>
          <span>Contato</span>
        </div>
      </div>
    </footer>
    <chat-launcher #chat/>`
})
class Portal {
  ano = new Date().getFullYear();
  livro = BookOpen;
  tag = Tag;
  redes = Share2;
  chef = ChefHat;
  mais = Plus;
  lupa = Search;
  categorias = categorias;
  router = inject(Router);
  params = toSignal(inject(ActivatedRoute).queryParams, {requireSync:true});

  pesquisar(termo: string) {
    this.router.navigate(['/'], {queryParams:{busca: termo.trim() || null, categoria:this.params()['categoria']}});
  }
}

bootstrapApplication(Portal, {providers:[
  provideHttpClient(),
  provideRouter([{path:'', component:HomePage}, {path:'receitas/:id', component:Detalhe}],
    withHashLocation(), withInMemoryScrolling({scrollPositionRestoration:'top'}))
]});
