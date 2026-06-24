# Recife Saúde App

## Descrição

Aplicativo mobile desenvolvido em React Native com Expo SDK 54 para consumo de dados do Portal de Dados Abertos da Cidade do Recife.

O aplicativo permite visualizar informações relacionadas à saúde pública do Recife, capturar a localização do usuário e armazenar o relacionamento entre a localização e os dados consumidos da API.

## Tecnologias Utilizadas

* React Native
* Expo SDK 54
* React Navigation
* Axios
* Expo Location

## Funcionalidades

* Consumo da API de Dados Abertos do Recife
* Exibição dos dados na interface
* Navegação entre telas
* Captura da localização do usuário
* Integração com backend próprio
* Histórico das localizações registradas

## Estrutura do Projeto

frontend/

├── navigation/

├── screens/

│ ├── HomeScreen.js

│ ├── LocationScreen.js

│ └── HistoryScreen.js

├── services/

│ └── api.js

├── App.js

└── package.json

## Instalação

```bash
npm install
```

## Execução

```bash
npx expo start
```

## Autor

Matheus Paulo

Análise e Desenvolvimento de Sistemas

Faculdade Senac Pernambuco
