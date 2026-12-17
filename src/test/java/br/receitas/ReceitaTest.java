package br.receitas;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.web.servlet.MockMvc;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@SpringBootTest(properties = "spring.datasource.url=jdbc:h2:mem:teste")
@AutoConfigureMockMvc
class ReceitaTest {
    @Autowired MockMvc mvc;
    static final String API = "/api/receitas";
    static final String DADOS = """
        {"titulo":"Suco","categoria":"Bebidas","ingredientes":"Limão","modoPreparo":"Bata",
         "tempoPreparo":5,"rendimento":1}
        """;

    @Test
    void cadastroBuscaEDetalhe() throws Exception {
        mvc.perform(post(API).contentType("application/json").content(DADOS))
            .andExpect(status().isCreated()).andExpect(jsonPath("$.id").value(1));
        for (String termo : new String[]{"", "suco", "LIMÃO", "bebida"}) {
            mvc.perform(get(API).param("busca", termo).param("categoria", "Bebidas"))
                .andExpect(status().isOk()).andExpect(jsonPath("$[0].id").value(1));
        }
        mvc.perform(get(API).param("categoria", "Massas")).andExpect(jsonPath("$").isEmpty());
        mvc.perform(get(API + "/1")).andExpect(jsonPath("$.modoPreparo").value("Bata"));
        mvc.perform(get(API + "/999")).andExpect(status().isNotFound());
    }

    @Test
    void rejeitaCadastroInvalido() throws Exception {
        for (String dados : new String[]{"{}", DADOS.replace("Suco", " "), DADOS.replace(":5", ":0")}) {
            mvc.perform(post(API).contentType("application/json").content(dados))
                .andExpect(status().isBadRequest());
        }
    }
}
