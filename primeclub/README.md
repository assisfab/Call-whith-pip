# Barbearia Prime Club — modelo PWA

Modelo de demonstração para apresentação, sem Play Store. Abra o link HTTPS no navegador do celular e use o botão **Instalar app** quando o navegador oferecer; no iPhone, use Compartilhar → Adicionar à Tela de Início.

Plano de referência editável: R$ 130,00 por 4 cortes/mês. Planos, valores e horários são de demonstração e precisam ser confirmados com a barbearia. Agendamentos ficam somente no aparelho usado nesta versão.

V5: visitante agenda/compartilha livre; conta do cliente opcional e local com senha PBKDF2, só próprios agendamentos; admin com autonomia total para horários por dia, intervalos, pausas/bloqueios, serviços, plano, barbeiros, avisos, agenda, lista de espera e exportar/importar configurações. Contas e dados ficam neste aparelho; uso real exige backend sincronizando aparelhos e RLS.

Segurança do modelo: sem senha padrão; primeiro acesso cria senha admin com hash PBKDF2-HMAC-SHA-256 e salt, bloqueio após 5 tentativas, sessão de 15 minutos, dados pessoais locais criptografados com AES-GCM e botão para apagar dados do aparelho. Não há backend/API/RLS nesta demonstração; ver `SEGURANCA.md`.


Essencial Perplexity incorporado na v5: ver `PERPLEXITY-essencial-primeclub.md`.

V7: WhatsApp comercial editável +55 21 96556-4206 (`https://wa.me/5521965564206`), observação “Responde rapidamente”, endereço Rua São Cristóvão, 316, São Cristóvão, Rio de Janeiro RJ, 20940-000, Brasil e horário inicial 09:00–20:00 nos dias inicialmente abertos da demonstração. Domingo não foi inventado como aberto; dias de funcionamento e pausas ficam a confirmar e editáveis pelo admin. Compartilhamento do link/QR continua livre.

V8: agendamento recorrente semanal no mês. Cliente escolhe barbeiro (ou qualquer um), serviço e horário, marca “Repetir toda semana”, escolhe dia da semana (ex.: toda sexta) e mês, vê prévia de todas as datas, desmarca as que não quiser, conflito aparece por data e não entra na série. Assinante vê aviso de saldo do plano de 4 cortes se a série passar do limite no mês. Série confirmada fica vinculada: em Meus Horários dá para cancelar só uma ocorrência, cancelar esta e as futuras, ou remarcar uma ocorrência. Admin vê selo de série recorrente na agenda do dia/semana e cancela ocorrência ou futuras. Compartilhamento livre e segurança/contas da v7 preservados. Groq revisou o fluxo de recorrência e Gemini a experiência mobile.

V9 visual: identidade preto/dourado/branco e logo integrado preservados; botões com estados normal, hover, pressionado, foco, desabilitado e selecionado; toque mínimo de 48 px; sprites SVG consistentes de tesoura, calendário, relógio, WhatsApp, usuário, admin, plano e recorrente; cards de barbeiros, serviços, horários e plano mais visuais, com ícones grandes e menos parede de texto. Fluxo, segurança, preços, recorrência e compartilhamento sem mudança. Gemini revisou o design; unslop e impeccable orientaram a auditoria visual.

V10: brilho constante bem leve somente nos sprites/ícones SVG, ciclo lento de 5,6 s com opacidade e sombra dourada discretas. Botões, textos, ícone do botão principal dourado, navegação ativa e botões desabilitados não piscam. `prefers-reduced-motion` desliga o efeito. Identidade, paleta, logo e fluxo preservados. Gemini revisou os valores do efeito.

V12 limpo: correção visual da v11 — sprites Gemini só como avatar/ícone/selo em alta resolução retina embutidos no HTML, botões/cards/chips/navegação em CSS sólido proporcional ao mobile, sem sprite esticado nem texto sobre imagem. Fluxo preservado.

V13 assinatura: contagem dos 4 cortes substitui o papelzinho assinado. Cliente vê no perfil, somente leitura, último/próximo corte (1º–4º), usados/restantes, selos com data e histórico com barbeiro. Administrador assina corte concluído (aba Assinatura, botão na agenda ou ao finalizar agendamento de assinante), corrige e estorna só com sessão admin e motivo registrado; ambos veem a mesma contagem. Livro criptografado neste aparelho e incluído no backup v13; uso real exige backend/RLS.
