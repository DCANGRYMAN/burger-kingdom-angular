# 🍔 Burger KingDom - Hamburgueria SPA

Aplicação Single Page Application (SPA) de hamburgueria desenvolvida em **Angular 17+**.

## 🚀 Funcionalidades

- ✅ **Cardápio completo** com categorias (Hambúrgueres, Acompanhamentos, Bebidas, Sobremesas, Molhos)
- ✅ **10 Combos promocionais** com descontos de até 28%
- ✅ **Carrinho de compras** com controle de quantidade
- ✅ **Finalização de pedido** com dados do cliente
- ✅ **Histórico de pedidos** com status em tempo real
- ✅ **Design responsivo** e moderno
- ✅ **+28 itens** no cardápio

## 📋 Pré-requisitos

- Node.js 18+ 
- Angular CLI 17+

## 🔧 Instalação

```bash
# Instalar dependências
npm install

# Executar em desenvolvimento
ng serve

# Acessar http://localhost:4200
```

## 📦 Build para produção

```bash
ng build
```

## 🏗️ Estrutura do Projeto

```
src/app/
├── models/
│   ├── menu-item.model.ts
│   ├── combo.model.ts
│   ├── cart-item.model.ts
│   ├── order.model.ts
│   └── customer.model.ts
├── services/
│   ├── menu.service.ts
│   ├── cart.service.ts
│   └── order.service.ts
├── components/
│   ├── header/
│   ├── menu-cardapio/
│   ├── combo-section/
│   ├── carrinho/
│   ├── checkout/
│   └── pedidos/
├── app.component.ts
├── app.component.html
├── app.component.css
├── app.routes.ts
└── app.config.ts
```

## 🎨 Tecnologias

- Angular 17+ (Standalone Components)
- TypeScript
- CSS3 com variáveis e Grid/Flexbox
- RxJS para gerenciamento de estado

## 👨‍💻 Desenvolvido como projeto demonstrativo
# burger-kingdom-angular
