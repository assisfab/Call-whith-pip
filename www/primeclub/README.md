# Barbearia Prime Club — modelo PWA

Modelo de demonstração para apresentação, sem Play Store. Abra o link HTTPS no navegador do celular e use o botão **Instalar app** quando o navegador oferecer; no iPhone, use Compartilhar → Adicionar à Tela de Início.

Plano de referência editável: R$ 130,00 por 4 cortes/mês. Planos, valores e horários são de demonstração e precisam ser confirmados com a barbearia. Agendamentos ficam somente no aparelho usado nesta versão.

V5: visitante agenda/compartilha livre; conta do cliente opcional e local com senha PBKDF2, só próprios agendamentos; admin com autonomia total para horários por dia, intervalos, pausas/bloqueios, serviços, plano, barbeiros, avisos, agenda, lista de espera e exportar/importar configurações. Contas e dados ficam neste aparelho; uso real exige backend sincronizando aparelhos e RLS.

Segurança do modelo: sem senha padrão; primeiro acesso cria senha admin com hash PBKDF2-HMAC-SHA-256 e salt, bloqueio após 5 tentativas, sessão de 15 minutos, dados pessoais locais criptografados com AES-GCM e botão para apagar dados do aparelho. Não há backend/API/RLS nesta demonstração; ver `SEGURANCA.md`.


Essencial Perplexity incorporado na v5: ver `PERPLEXITY-essencial-primeclub.md`.

V7: WhatsApp comercial editável +55 21 96556-4206 (`https://wa.me/5521965564206`), observação “Responde rapidamente”, endereço Rua São Cristóvão, 316, São Cristóvão, Rio de Janeiro RJ, 20940-000, Brasil e horário inicial 09:00–20:00 nos dias inicialmente abertos da demonstração. Domingo não foi inventado como aberto; dias de funcionamento e pausas ficam a confirmar e editáveis pelo admin. Compartilhamento do link/QR continua livre.
