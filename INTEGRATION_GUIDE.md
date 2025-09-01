# Guia de Integração - Elo Protection

Este documento contém as instruções para integrar o site com sistemas externos e personalizar conforme necessário.

## 🔗 Pontos de Integração

### 1. Formulário de Lead (Modal)
**Arquivo**: `src/components/LeadModal.tsx`
**Linha**: 35-40

```typescript
// TODO: Integrate with webhook
// Example: POST /api/lead with formData
console.log('Lead data:', formData)
```

**Dados enviados**:
- `name`: Nome completo
- `phone`: Telefone
- `city`: Cidade
- `state`: Estado

### 2. Formulário de Franquia
**Arquivo**: `src/components/Franchise.tsx`
**Linha**: 45-50

```typescript
// TODO: Integrate with webhook
// Example: POST /api/lead with formData
console.log('Franchise lead:', formData)
```

**Dados enviados**:
- `name`: Nome completo
- `email`: E-mail
- `phone`: Telefone
- `city`: Cidade
- `state`: Estado
- `country`: País

### 3. WhatsApp Integration
**Arquivo**: `src/components/FinalCTA.tsx`
**Linha**: 15-18

```typescript
const handleWhatsAppClick = () => {
  // TODO: Replace with actual WhatsApp number
  const whatsappNumber = '5511999999999'
  const message = encodeURIComponent('Olá! Gostaria de agendar um teste grátis do sistema Elo Protection na minha obra.')
  window.open(`https://wa.me/${whatsappNumber}?text=${message}`, '_blank')
}
```

**Personalização necessária**:
- Substituir `whatsappNumber` pelo número real
- Personalizar mensagem se necessário

### 4. Links das Unidades
**Arquivo**: `src/components/Units.tsx`
**Linha**: 12-35

```typescript
const activeUnits = [
  {
    country: 'Estados Unidos',
    flag: '🇺🇸',
    status: 'active' as const,
    links: [
      { name: 'Miami', url: 'https://miami.eloprotection.com' },
      { name: 'Orlando', url: 'https://orlando.eloprotection.com' },
    ],
  },
  // ... outros países
]
```

**Personalização necessária**:
- Atualizar URLs reais dos sites das unidades
- Adicionar/remover países conforme expansão

## 🎨 Personalização de Conteúdo

### Imagens e Vídeos
Todos os placeholders de mídia estão marcados como:
- `IMAGE 1920×1080`
- `VIDEO 1920×1080`
- `IMAGE 1600×900`
- etc.

**Localizações**:
- Hero: `src/components/Hero.tsx`
- Sobre: `src/components/About.tsx`
- Como Funciona: `src/components/HowItWorks.tsx`
- Galeria: `src/components/Gallery.tsx`

### Textos e Conteúdo
Todos os textos estão hardcoded nos componentes e podem ser facilmente alterados:

**Principais arquivos de conteúdo**:
- `src/components/Hero.tsx` - Título principal e CTA
- `src/components/About.tsx` - Informações da empresa
- `src/components/HowItWorks.tsx` - Processo e diferenciais
- `src/components/Units.tsx` - Países e unidades
- `src/components/Franchise.tsx` - Informações de franquia

## 🔧 Configurações Técnicas

### Cores do Tema
**Arquivo**: `tailwind.config.js`

```javascript
theme: {
  extend: {
    colors: {
      primary: '#0B5FFF', // Azul principal
      // Adicionar outras cores personalizadas
    }
  }
}
```

### Animações
As animações estão configuradas no Framer Motion e podem ser ajustadas nos componentes individuais.

**Principais configurações**:
- Duração padrão: 0.6s
- Delay entre elementos: 0.1s
- Easing: `easeOut`

## 📱 SEO e Meta Tags

### Meta Tags Básicas
**Arquivo**: `src/app/layout.tsx`

```typescript
export const metadata: Metadata = {
  title: 'Elo Protection - Original Modular Floor Protection System',
  description: 'Sistema modular original de proteção de pisos para obras...',
  // Adicionar mais meta tags conforme necessário
}
```

### Estrutura de URLs
Para SEO, considere adicionar:
- Sitemap.xml
- Robots.txt
- Schema.org markup
- Open Graph tags

## 🚀 Deploy e Produção

### Variáveis de Ambiente
Criar arquivo `.env.local`:

```bash
# Webhook URLs
NEXT_PUBLIC_LEAD_WEBHOOK_URL=https://sua-api.com/lead
NEXT_PUBLIC_FRANCHISE_WEBHOOK_URL=https://sua-api.com/franchise

# WhatsApp
NEXT_PUBLIC_WHATSAPP_NUMBER=5511999999999

# Analytics
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
```

### Build para Produção

```bash
# Build
npm run build

# Testar build localmente
npm start

# Deploy (exemplo Vercel)
vercel --prod
```

## 📊 Analytics e Tracking

### Google Analytics
Adicionar no `src/app/layout.tsx`:

```typescript
import { GoogleAnalytics } from '@next/third-parties/google'

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR">
      <body>
        {children}
        <GoogleAnalytics gaId="G-XXXXXXXXXX" />
      </body>
    </html>
  )
}
```

### Eventos Personalizados
Adicionar tracking nos formulários e CTAs:

```typescript
// Exemplo no LeadModal
const handleSubmit = async (e: React.FormEvent) => {
  // ... código existente
  
  // Track event
  gtag('event', 'lead_form_submit', {
    event_category: 'engagement',
    event_label: 'modal_form'
  })
}
```

## 🔒 Segurança

### Validação de Formulários
Implementar validação server-side nos webhooks:

```typescript
// Exemplo de validação
const validateLeadData = (data: any) => {
  const required = ['name', 'phone', 'city', 'state']
  return required.every(field => data[field] && data[field].trim())
}
```

### Rate Limiting
Implementar rate limiting nos endpoints para evitar spam.

## 📞 Suporte

Para dúvidas sobre implementação ou customização, consulte:
- Documentação do Next.js
- Documentação do Tailwind CSS
- Documentação do Framer Motion

---

**Última atualização**: Agosto 2025

