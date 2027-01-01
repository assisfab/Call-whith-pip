# Barbearia Prime Club — modelo PWA

Modelo de demonstração para apresentação, sem Play Store. Abra o link HTTPS no navegador do celular e use o botão **Instalar app** quando o navegador oferecer; no iPhone, use Compartilhar → Adicionar à Tela de Início.

Plano de referência editável: R$ 130,00 por 4 cortes/mês. Planos, valores e horários são de demonstração e precisam ser confirmados com a barbearia. Agendamentos ficam somente no aparelho usado nesta versão.

Segurança do modelo: sem senha padrão; primeiro acesso cria senha admin com hash PBKDF2-HMAC-SHA-256 e salt, bloqueio após 5 tentativas, sessão de 15 minutos, dados pessoais locais criptografados com AES-GCM e botão para apagar dados do aparelho. Não há backend/API/RLS nesta demonstração; ver `SEGURANCA.md`.
