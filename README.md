# Helena e Jonathas · À sombra da figueira

> **24 de Abril de 2027 · 16h00 · Sítio da Figueira · Porto Alegre, RS**
> *Toda grande história encontra um lugar para florescer.*

Site editorial de casamento desenvolvido com foco em **design, micro-animações, UX/UI e experiência mobile-first**, unindo o painel visual oficial **"À sombra da figueira"** à linguagem editorial botânica.

---

## Destaques do Projeto

- **100% Enquadrado para Mobile e Desktop**: Layout responsivo fluido (360px a 1440px+), sem rolagem horizontal, inputs com `16px` no mobile para evitar zoom automático no iOS e menu mobile dedicado.
- **Identidade Visual Oficial**: Paleta Marfim (`#F8F5EE`), Azul Fechado (`#303B4C`), Rosa (`#D52D78`), Apricot (`#EF9472`) e Amarelo (`#E7B841`), monograma `HJ`, figueira em transparência e arranjos de tulipas com parallax suave.
- **Fotos Reais em Alta Resolução**: Galeria editorial assimétrica com Lightbox interativo.
- **O Grande Dia & Sítio da Figueira**: Grid editorial de 4 colunas com ícones line-art autorais, endereço oficial, mapa integrado e atalhos para Google Maps e Waze.
- **Cardápio Oficial Interativo & Manual dos Padrinhos**: Todas as categorias do cardápio e guia interativo de cores das madrinhas e traje dos padrinhos.
- **Presente (Pix Valor Livre + QR Code Bancário Real)**:
  - Funciona por padrão em **Valor livre** (ou valor escolhido pelo convidado), gerando o **BR Code oficial BACEN (EMV® QRCPS-MPM com CRC-16/CCITT-FALSE)** + QR Code escaneável + Pix Copia e Cola.
  - Opção para o convidado avisar seu nome e valor enviado para os noivos.
- **Confirmação de Presença (RSVP) + Área dos Noivos com Login**:
  - Botão discreto **`Área dos Noivos`** no rodapé abre uma **tela de Login**.
  - Dentro do login: lista completa de **Confirmados**, todos os dados de cada pessoa, **campo de Valor do Presente (R$) por convidado** com soma total e confirmação de recebimento, exportação em **CSV (Excel)** e cadastro da **Chave Pix**.

---

## Como rodar localmente

```bash
npm install
npm run dev
```

Validar o gerador de BR Code Pix (padrão BACEN):

```bash
npm run test:pix
```

Build de produção:

```bash
npm run build
```

---

## Integração com Supabase (Login Real + Banco de Dados Online Grátis)

O projeto já vem **pronto para Supabase** (`@supabase/supabase-js`), com fallback local automático quando as variáveis ainda não estão configuradas.

### Passo a passo (3 minutos):

1. Crie uma conta e um projeto gratuito em [supabase.com](https://supabase.com).
2. No painel do Supabase, abra **SQL Editor** e execute o arquivo [`supabase/schema.sql`](./supabase/schema.sql).
   - Ele cria as tabelas `rsvps` (incluindo `gift_amount`, `gift_confirmed` e `gift_note`), `guestbook` e `wedding_settings`, além das políticas de segurança **RLS** (convidados enviam RSVP/recado; somente os noivos autenticados visualizam os dados privados, editam valores de presentes e alteram a chave Pix).
3. Crie o login da Helena/Jonathas em **Authentication → Users → Add user** (e-mail e senha).
4. Copie `.env.example` para `.env` (ou adicione as variáveis no deploy na Vercel/Netlify):

```env
VITE_SUPABASE_URL=https://seu-projeto.supabase.co
VITE_SUPABASE_ANON_KEY=sua-anon-key-publica
```

### Acesso em Modo Local (sem Supabase configurado)
Enquanto as variáveis do Supabase não estiverem preenchidas, o login local padrão para testes é:
- **E-mail**: `helena@casamento.com`
- **Senha**: `24042027`
*(Pode ser alterado via `VITE_ADMIN_EMAIL` e `VITE_ADMIN_PASSWORD` no `.env`.)*
