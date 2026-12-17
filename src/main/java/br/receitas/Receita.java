package br.receitas;

import jakarta.persistence.*;

@Entity
public class Receita {
    @Id @GeneratedValue
    public Long id;
    public String titulo;
    @Column(length = 2000)
    public String descricao;
    public String categoria;
    @Column(length = 20000)
    public String ingredientes;
    @Column(length = 20000)
    public String modoPreparo;
    public Integer tempoPreparo;
    public Integer rendimento;
    public String imagemUrl;
}
