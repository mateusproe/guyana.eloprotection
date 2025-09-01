# Todo List - Atualização Projeto Elo Protection

## Fase 1: Análise do projeto e estrutura atual ✅
- [x] Extrair e examinar arquivos do projeto
- [x] Verificar estrutura do Next.js (App Router confirmado)
- [x] Analisar componentes principais (LeadModal, ChatWidget, CTA)
- [x] Identificar dependências e configurações

## Fase 2: Criação da API route para integração com n8n ✅
- [x] Criar arquivo app/api/lead/route.ts
- [x] Implementar validações (fullName, email, phone, area, honeypot)
- [x] Configurar integração com endpoint n8n
- [x] Testar API route com curl
- [x] Atualizar LeadModal para usar nova API
- [x] Corrigir next.config.js (remover output: 'export')

## Fase 3: Implementação da persistência do chat com localStorage ✅
- [x] Modificar ChatWidget para salvar estado no localStorage
- [x] Implementar persistência do histórico de mensagens
- [x] Implementar persistência do estado minimizado/aberto
- [x] Adicionar indicador visual de mensagens quando chat fechado
- [x] Prevenir problemas de hidratação com localStorage

## Fase 4: Tradução completa do conteúdo para inglês ✅
- [x] Traduzir layout.tsx (metadata, SEO)
- [x] Verificar todos os componentes (já estavam em inglês)
- [x] Atualizar "70+ active franchisees" no About e Franchise
- [x] Confirmar que placeholders, labels, mensagens estão em inglês

## Fase 5: Correções de UI e ajustes de vídeos ✅
- [x] Corrigir cores dos botões no modo claro (texto preto)
- [x] Adicionar autoplay, loop, muted, playsInline nos vídeos
- [x] Implementar corte de 20% do topo nos vídeos para mobile
- [x] Adicionar CSS global para corte de vídeo no mobile
- [x] Atualizar todos os vídeos nos componentes (Hero, About, HowItWorks, Gallery, VideoMaterials)

## Fase 6: Testes e validação das implementações ✅
- [x] Testar formulário com n8n (API route funcionando)
- [x] Verificar persistência do chat (funcionando - minimizar/maximizar)
- [x] Verificar tradução para inglês (completa)
- [x] Verificar vídeos com autoplay/loop (funcionando)
- [x] Verificar "70+ active franchisees" (atualizado)
- [x] Verificar responsividade e UI no modo claro
- [x] Testar navegação e funcionalidade## Fase 7: Entrega do projeto atualizado ✅
- [x] Compilar lista de arquivos modificados
- [x] Documentar mudanças implementadas
- [x] Entregar projeto final