# Projeto — Filmes

**Nome:** João Pedro Pereira Diniz 
**Disciplina:** Desenvolvimento Web Front- End
**Repositório:** GitHub Classroom Atividade-14

---

## Sobre o Projeto

Sistema de cadastro e visualização de filmes com CRUD completo e dashboard interativo.  
Permite registrar filmes com título, gênero, ano e avaliação por estrelas.

---

## Funcionalidade Implementada

Foi utilizada a biblioteca **[Chart.js](https://www.chartjs.org/)** para exibir os dados cadastrados via CRUD em uma página de dashboard dinâmico (`grafico.html`).

A página apresenta:
- **Cards de resumo** — total de filmes, quantidade de gêneros e gênero mais frequente
- **Gráfico de pizza** — distribuição percentual dos filmes por gênero
- **Gráfico de barras** — quantidade de filmes por gênero

Os dados são lidos do `localStorage` e processados dinamicamente em JavaScript, sem necessidade de backend.

---

## Tecnologias Utilizadas

- HTML5 / CSS3 / JavaScript
- [Chart.js](https://www.chartjs.org/) — biblioteca de gráficos
- LocalStorage — persistência dos dados no navegador

---

## Como Executar

1. Abra o `index.html` no navegador
2. Cadastre, edite ou exclua filmes pelo formulário
3. Clique em **"Ver Dashboard"** ou abra o `grafico.html` para ver os gráficos

---

## Print 1


![Print 1](screenshot-1780693153181.png)

---

## Print 2


![Print 2](Captura de tela_5-6-2026_175929_.jpeg)

---

## Histórico de Versões

| Tag  | Descrição |
|------|-----------|
| v1.0 | `chore: montagem do ambiente de desenvolvimento inicial` |
| v2.0 | `feat: implementação da apresentação dinâmica com Chart.js` |
| v3.0 | `docs: atualização da documentação` |