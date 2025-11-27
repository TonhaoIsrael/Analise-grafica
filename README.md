📊 Dashboard Titanic – Trabalho de Pacotes Extras

Este projeto foi desenvolvido para demonstrar o uso de bibliotecas gráficas no React, utilizando dados reais do Titanic Dataset.
A aplicação lê um arquivo CSV, processa as informações e exibe os resultados em vários tipos de gráficos.

🎯 Objetivo do Projeto

Utilizar pacotes extras no React.

Ler e manipular um arquivo CSV no frontend.

Exibir informações em gráficos interativos usando o Chart.js.

Criar um pequeno dashboard estatístico para apresentação em aula.

🧰 Tecnologias e Bibliotecas Utilizadas

React + Vite

TypeScript

PapaParse → leitura do arquivo CSV

Chart.js + react-chartjs-2 → criação dos gráficos

📁 Dados Utilizados

Foi usado o arquivo Titanic-Dataset.csv, que contém informações reais dos passageiros:

Idade

Sexo

Tarifa

Classe

Sobrevivência

Entre outros campos

📊 Gráficos Apresentados
✔ Pizza – Sobreviventes x Mortos

Exibe a porcentagem de sobrevivência no desastre.

✔ Pizza – Homens x Mulheres

Mostra a distribuição por gênero no navio.

✔ Barra – Faixa Etária

Distribuição dos passageiros entre várias faixas de idade.

✔ Bubble Chart – Idade x Tarifa x Sobrevivência

Cada bolha representa um passageiro:

X: Idade

Y: Tarifa

Tamanho: Sobreviveu ou não

Cor: Sexo

(É o gráfico mais completo e visualmente chamativo da apresentação.)

▶ Como Rodar o Projeto
npm install
npm run dev


O dashboard estará disponível em:

http://localhost:5173

📌 Conclusão

O projeto demonstra de forma prática como é possível:

Ler arquivos CSV no frontend

Processar dados em tempo real

Criar gráficos interativos e informativos

Integrar bibliotecas visuais no React

Foi um exercício simples, mas útil para entender manipulação de dados e visualização em interfaces web.