package br.receitas;

import java.util.List;
import org.springframework.stereotype.Service;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;

@Service
class ReceitaService {
    private final ReceitaRepository repository;

    ReceitaService(ReceitaRepository repository) {
        this.repository = repository;
    }

    List<Receita> buscarReceitas(String busca, String categoria) {
        return repository.pesquisar(busca.strip(), categoria.strip());
    }

    Receita obter(Long id) {
        return repository.findById(id).orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND));
    }

    Receita salvarReceita(ReceitaDTO dados) {
        Receita r = new Receita();
        r.titulo = dados.titulo().strip();
        r.descricao = dados.descricao();
        r.categoria = dados.categoria().strip();
        r.ingredientes = dados.ingredientes().strip();
        r.modoPreparo = dados.modoPreparo().strip();
        r.tempoPreparo = dados.tempoPreparo();
        r.rendimento = dados.rendimento();
        r.imagemUrl = dados.imagemUrl();
        return repository.save(r);
    }
}
