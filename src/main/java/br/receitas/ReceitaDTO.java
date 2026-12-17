package br.receitas;

import jakarta.validation.constraints.*;

public record ReceitaDTO(
    @NotBlank @Size(max = 255) String titulo,
    @Size(max = 2000) String descricao,
    @NotBlank @Size(max = 255) String categoria,
    @NotBlank @Size(max = 20000) String ingredientes,
    @NotBlank @Size(max = 20000) String modoPreparo,
    @NotNull @Positive Integer tempoPreparo,
    @NotNull @Positive Integer rendimento,
    @Size(max = 255) @Pattern(regexp = "/?[a-zA-Z0-9_-]+[.](jpg|jpeg|webp|png)|") String imagemUrl
) {}
