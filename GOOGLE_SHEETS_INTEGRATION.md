# Integração com Google Sheets - Elo Protection

## 📋 **Configuração do Google Apps Script**

Para que o formulário de teste grátis funcione e salve os dados na planilha do Google Sheets, você precisa configurar um Google Apps Script.

### 🔧 **Passo a Passo:**

#### 1. **Acesse o Google Apps Script**
- Vá para: https://script.google.com/
- Faça login com sua conta Google

#### 2. **Crie um Novo Projeto**
- Clique em "Novo projeto"
- Renomeie para "Elo Protection Form Handler"

#### 3. **Cole o Código Abaixo**

```javascript
function doPost(e) {
  try {
    // ID da sua planilha (extrair da URL)
    const SHEET_ID = '1PwZJUYrBQyJlc0grJ2I67pp8iF0YQYvknAcFspvDVTE';
    
    // Abrir a planilha
    const sheet = SpreadsheetApp.openById(SHEET_ID).getActiveSheet();
    
    // Verificar se é a primeira vez (adicionar cabeçalhos)
    if (sheet.getLastRow() === 0) {
      sheet.appendRow([
        'Timestamp',
        'Nome',
        'Construtora',
        'Email',
        'País',
        'Cidade',
        'Área',
        'Unidade',
        'Fonte'
      ]);
    }
    
    // Obter dados do formulário
    const data = JSON.parse(e.postData.contents);
    
    // Adicionar nova linha com os dados
    sheet.appendRow([
      new Date(),
      data.nome || '',
      data.construtora || '',
      data.email || '',
      data.pais || '',
      data.cidade || '',
      data.area || '',
      data.unidade || '',
      data.source || 'Website'
    ]);
    
    // Retornar sucesso
    return ContentService
      .createTextOutput(JSON.stringify({ success: true }))
      .setMimeType(ContentService.MimeType.JSON);
      
  } catch (error) {
    // Retornar erro
    return ContentService
      .createTextOutput(JSON.stringify({ 
        success: false, 
        error: error.toString() 
      }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet(e) {
  return ContentService
    .createTextOutput('Elo Protection Form Handler está funcionando!')
    .setMimeType(ContentService.MimeType.TEXT);
}
```

#### 4. **Configurar Permissões**
- Clique em "Salvar" (ícone de disquete)
- Clique em "Executar" para testar
- Autorize as permissões quando solicitado

#### 5. **Fazer Deploy**
- Clique em "Implantar" > "Nova implantação"
- Escolha "Aplicativo da web"
- Configurações:
  - **Executar como**: Eu (seu email)
  - **Quem tem acesso**: Qualquer pessoa
- Clique em "Implantar"
- **COPIE A URL** que aparece (será algo como: `https://script.google.com/macros/s/AKfycbx.../exec`)

#### 6. **Atualizar o Código do Site**

No arquivo `/src/components/TestModal.tsx`, substitua a URL na linha 42:

```typescript
// ANTES:
const response = await fetch('https://script.google.com/macros/s/AKfycbxYourScriptIdHere/exec', {

// DEPOIS (cole sua URL real):
const response = await fetch('SUA_URL_DO_GOOGLE_APPS_SCRIPT_AQUI', {
```

### 🔒 **Configuração da Planilha**

#### 1. **Abrir a Planilha**
- Acesse: https://docs.google.com/spreadsheets/d/1PwZJUYrBQyJlc0grJ2I67pp8iF0YQYvknAcFspvDVTE/edit

#### 2. **Verificar Permissões**
- Certifique-se de que a planilha está acessível
- Se necessário, compartilhe com a conta que criou o Apps Script

#### 3. **Estrutura Automática**
Os cabeçalhos serão criados automaticamente na primeira submissão:
- **Timestamp**: Data e hora da submissão
- **Nome**: Nome completo do lead
- **Construtora**: Nome da empresa/construtora
- **Email**: E-mail de contato
- **País**: País de origem
- **Cidade**: Cidade
- **Área**: Quantidade de área a proteger
- **Unidade**: m² ou sq ft
- **Fonte**: Sempre "Website Elo Protection"

### ✅ **Teste da Integração**

1. **Fazer Deploy do Site** com a URL atualizada
2. **Preencher o Formulário** de teste grátis
3. **Verificar na Planilha** se os dados apareceram
4. **Confirmar Funcionamento** - deve aparecer uma nova linha

### 🚨 **Solução de Problemas**

#### Erro de CORS
- É normal e esperado devido ao `mode: 'no-cors'`
- O formulário ainda funcionará corretamente

#### Dados não aparecem na planilha
1. Verificar se a URL do Apps Script está correta
2. Confirmar que as permissões estão configuradas
3. Testar o Apps Script diretamente no editor

#### Erro de permissão
- Reautorizar o Apps Script
- Verificar se a planilha está acessível

### 📊 **Recursos Adicionais**

#### Notificações por Email
Adicione ao final da função `doPost`:

```javascript
// Enviar email de notificação
MailApp.sendEmail({
  to: 'seu-email@empresa.com',
  subject: 'Novo Lead - Elo Protection',
  body: `Novo teste grátis solicitado:\n\nNome: ${data.nome}\nEmpresa: ${data.construtora}\nEmail: ${data.email}\nPaís: ${data.pais}\nCidade: ${data.cidade}\nÁrea: ${data.area} ${data.unidade}`
});
```

#### Validação de Dados
Adicione validações antes de salvar:

```javascript
// Validar email
if (!data.email || !data.email.includes('@')) {
  throw new Error('Email inválido');
}

// Validar campos obrigatórios
if (!data.nome || !data.construtora) {
  throw new Error('Campos obrigatórios não preenchidos');
}
```

---

**✅ Após configurar, o formulário estará totalmente funcional e salvando leads automaticamente na planilha!**

