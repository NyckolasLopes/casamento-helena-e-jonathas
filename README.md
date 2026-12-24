# Helena e Jonathas · À sombra da figueira

> **24 de Abril de 2027 · 16h00 · Sítio da Figueira · Porto Alegre, RS**
> *Toda grande história encontra um lugar para florescer.*

Site editorial de casamento desenvolvido com foco em **design, micro-animações, UX e UI**, unindo o painel visual oficial **"À sombra da figueira"** (cores, monograma `HJ`, figueira em transparência, arranjos de tulipas, cardápio completo e manual dos padrinhos) à estética editorial botânica.

---

## Destaques do Projeto

- **Identidade Visual Oficial**: Paleta Marfim (`#F8F5EE`), Azul Fechado (`#303B4C`), Rosa (`#D52D78`), Apricot (`#EF9472`) e Amarelo (`#E7B841`), monograma autoral `HJ`, ilustrações botânicas sangrando nas bordas com parallax suave e figueira centenária em transparência.
- **Fotos Reais em Alta Resolução**: Galeria editorial assimétrica com Lightbox interativo e navegação por teclado.
- **O Grande Dia & Sítio da Figueira**: Grid editorial plano de 4 colunas com ícones line-art autorais, endereço completo, mapa integrado e atalhos para Google Maps e Waze.
- **Cardápio Oficial Interativo**: Todas as categorias do cardápio (Entradas, Mini Saladas, Carnes na Tábua, Iguarias Quentes, Sobremesa & Madrugada e Bebidas) com transições fluidas.
- **Manual dos Padrinhos**: Seletor interativo da paleta vibrante das madrinhas e guia do traje dos padrinhos (terno azul, camisa branca e sem gravata).
- **Presente via Pix (Valor Livre + QR Code Bancário Real)**:
  - Sem lista comercial obrigatória — cada convidado escolhe o valor que quiser (ou deixa em **Valor livre** para digitar direto no app do banco).
  - Cadastro de chave Pix (CPF, CNPJ, E-mail, Celular ou Chave Aleatória EVP) que gera na hora o **BR Code oficial BACEN (EMV® QRCPS-MPM com CRC-16/CCITT-FALSE)** + **QR Code escaneável** + **Pix Copia e Cola** reconhecido por todos os bancos brasileiros.
- **Confirmação de Presença (RSVP) & Mural de Carinho**:
  - Confirmação completa de adultos, crianças, nomes dos acompanhantes, restrições alimentares e recado.
  - Botão de salvar direto no Google Calendar e aviso opcional no WhatsApp dos noivos.
  - **Área dos Noivos** (no rodapé) com contagem de confirmados, exportação de planilha **CSV (Excel)** e integração pronta para **Planilha do Google / Formspree**.

---

## Como rodar localmente

```bash
npm install
npm run dev
```

Para validar o gerador de BR Code Pix (padrão BACEN):

```bash
npm run test:pix
```

Para gerar o build de produção:

```bash
npm run build
```

---

## Como configurar a Chave Pix permanentemente

Você pode cadastrar a chave Pix de 3 formas:

1. **Pela interface do site**: na seção **Presente via Pix** ou na **Área dos Noivos** (no rodapé).
2. **Por link compartilhável**: na **Área dos Noivos → Chave Pix**, clique em **"Copiar Link com Pix Configurado"**.
3. **Fixa no código (recomendado para publicação oficial)**: edite `DEFAULT_PIX_CONFIG` em `src/config/weddingConfig.ts`:

```ts
export const DEFAULT_PIX_CONFIG: PixConfig = {
  keyType: 'cpf', // 'cpf' | 'cnpj' | 'email' | 'phone' | 'evp'
  key: '000.000.000-00',
  merchantName: 'HELENA CESTARI RAMOS', // até 25 caracteres
  merchantCity: 'PORTO ALEGRE', // até 15 caracteres
  txid: 'CASAMENTOHEJ',
  whatsapp: '51999999999', // opcional para aviso de RSVP
};
```

---

## Como conectar o RSVP a uma Planilha do Google (Grátis)

Para que todas as confirmações de presença de qualquer celular caiam automaticamente na planilha da Helena:

1. Crie uma nova planilha no [Google Sheets](https://sheets.google.com).
2. Acesse **Extensões → Apps Script** e cole o código abaixo:

```javascript
function doPost(e) {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  var data = JSON.parse(e.postData.contents);
  if (sheet.getLastRow() === 0) {
    sheet.appendRow([
      'Data', 'Nome', 'Comparecerá', 'Adultos', 'Crianças',
      'Acompanhantes', 'Telefone', 'E-mail', 'Restrição Alimentar', 'Recado'
    ]);
  }
  sheet.appendRow([
    new Date(),
    data.name,
    data.attending === 'yes' ? 'Sim' : 'Não',
    data.adults,
    data.children,
    data.companionNames,
    data.phone,
    data.email,
    data.dietary,
    data.message
  ]);
  return ContentService.createTextOutput('OK');
}
```

3. Clique em **Implantar → Nova implantação → App da Web**, defina acesso como **Qualquer pessoa** e copie a URL gerada.
4. Cole essa URL na **Área dos Noivos → Planilha & WhatsApp** (ou salve diretamente como padrão no projeto).
