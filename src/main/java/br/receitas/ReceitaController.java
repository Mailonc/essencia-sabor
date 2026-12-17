package br.receitas;

import jakarta.validation.Valid;
import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/receitas")
class ReceitaController {
    private final ReceitaService service;

    ReceitaController(ReceitaService service) {
        this.service = service;
    }

    @GetMapping
    List<Receita> listar(@RequestParam(defaultValue = "") String busca,
                         @RequestParam(defaultValue = "") String categoria) {
        return service.buscarReceitas(busca, categoria);
    }

    @GetMapping("/{id}")
    Receita obter(@PathVariable Long id) {
        return service.obter(id);
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    Receita cadastrar(@Valid @RequestBody ReceitaDTO dados) {
        return service.salvarReceita(dados);
    }
}
