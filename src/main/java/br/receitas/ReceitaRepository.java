package br.receitas;

import java.util.List;
import org.springframework.data.jpa.repository.*;

interface ReceitaRepository extends JpaRepository<Receita, Long> {
    @Query("""
        select r from Receita r
        where (:categoria = '' or lower(r.categoria) = lower(:categoria))
          and (locate(lower(:busca), lower(r.titulo)) > 0
            or locate(lower(:busca), lower(r.ingredientes)) > 0
            or locate(lower(:busca), lower(r.categoria)) > 0)
        order by r.id desc
        """)
    List<Receita> pesquisar(String busca, String categoria);
}
