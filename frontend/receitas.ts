import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Subject } from 'rxjs';

export const categorias = ['Bolos e tortas', 'Carnes', 'Aves', 'Saladas', 'Massas', 'Bebidas', 'Doces', 'Saudáveis'];

export interface Receita {
  id: number;
  titulo: string;
  descricao: string;
  categoria: string;
  ingredientes: string;
  modoPreparo: string;
  tempoPreparo: number;
  rendimento: number;
  imagemUrl: string;
}

@Injectable({providedIn: 'root'})
export class Receitas {
  private http = inject(HttpClient);
  private url = '/api/receitas';
  cadastrada = new Subject<void>();

  buscar(busca = '', categoria = '') {
    return this.http.get<Receita[]>(this.url, {params: {busca, categoria}});
  }

  obter(id: string) {
    return this.http.get<Receita>(this.url + '/' + encodeURIComponent(id));
  }

  salvar(dados: Omit<Receita, 'id'>) {
    return this.http.post<Receita>(this.url, dados);
  }
}
