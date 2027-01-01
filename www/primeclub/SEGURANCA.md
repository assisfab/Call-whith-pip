# Segurança — Barbearia Prime Club (modelo)

## Estado real hoje
- PWA de demonstração hospedada como arquivos estáticos.
- **Não existe backend, API autenticada, banco compartilhado nem RLS nesta versão.**
- Agendamentos ficam somente no navegador/aparelho usado.
- Qualquer pessoa com acesso físico/desbloqueado ao aparelho ou às ferramentas do navegador pode tentar contornar proteções locais. Por isso, isto não é segurança de produção.

## V5 contas e autonomia
- Visitante abre link/QR, compartilha, instala e agenda sem conta.
- Conta do cliente é opcional e local: nome, WhatsApp e senha com PBKDF2-HMAC-SHA-256, salt e 150000 iterações; sessão expira em 2 horas; 5 erros bloqueiam por 5 minutos neste aparelho.
- Cliente logado vê/cancela/remarca só agendamentos com seu ID local. Visitante vê só agendamentos de visitante deste aparelho.
- Admin cria senha no primeiro acesso, sessão de 15 minutos e edita horários por dia, intervalos, pausas/bloqueios, serviços/preços/duração, plano R$ 130/4 cortes, barbeiros/fotos/iniciais, endereço/aviso, notificações 60/30 a partir das 8h editáveis, status/reagendamento/cancelamento, lista de espera e exportar/importar configurações.
- Configurações, contas, agendamentos e lista de espera ficam criptografados localmente com AES-GCM 256.
- Isto continua demonstração sem backend: contas não sincronizam entre aparelhos e RLS real só existe com servidor/banco.

## Proteções implementadas no cliente
- Senha padrão removida.
- Primeiro acesso ao painel cria senha admin com mínimo de 8 caracteres.
- Senha guardada como hash PBKDF2-HMAC-SHA-256, salt aleatório de 16 bytes e 150000 iterações via WebCrypto. A senha em texto puro não é salva.
- Limite local: 5 tentativas erradas bloqueiam o painel por 5 minutos neste navegador.
- Sessão admin em `sessionStorage`, com expiração em 15 minutos.
- Entradas exibidas com escape HTML contra XSS; IDs/status/tipo validados antes de montar a tela.
- Nome, WhatsApp e observação validados e limitados.
- CSP e `Referrer-Policy: no-referrer` via meta tags. Como o modelo ainda usa scripts/estilos inline e `onclick`, a CSP mantém `unsafe-inline`; produção deve mover JS/CSS para arquivos e remover isso.
- Agendamentos e lista de espera criptografados em repouso no aparelho com AES-GCM 256. A chave do aparelho é não exportável e fica no IndexedDB.
- Botão para apagar dados locais, incluindo senha admin e chave do aparelho.
- Importação JSON limitada a 1 MB, com validação de formato e remoção de senha antiga. Exportação avisa que contém dados pessoais e não exporta senha/hash.

## Backend obrigatório antes de uso real
1. API HTTPS autenticada para clientes, barbeiros e administração.
2. Senhas no servidor com Argon2id ou bcrypt, salt único e política de recuperação segura.
3. Sessões seguras ou tokens curtos com revogação; cookies `HttpOnly`, `Secure` e `SameSite` quando aplicável.
4. Rate limit e bloqueio progressivo no servidor por conta e IP, com logs e alertas.
5. Banco com RLS: cliente só vê os próprios dados; cada barbeiro só vê a própria agenda; admin com permissões mínimas e auditadas.
6. Autorização em toda rota da API, nunca confiar em ID enviado pelo cliente.
7. Criptografia em trânsito com HTTPS/HSTS e em repouso no banco/backups.
8. Minimização de dados, retenção definida, exclusão/exportação conforme LGPD e consentimento quando necessário.
9. Backup automático testado, restauração testada e trilha de auditoria.
10. CSP sem `unsafe-inline`, headers de segurança no servidor e testes de XSS/CSRF/IDOR.

## Revisões usadas nesta rodada
- Groq (`openai/gpt-oss-120b`): revisão de segurança do PWA sem backend.
- Gemini (`gemini-3-flash-preview`): revisão de UX/código do primeiro acesso, bloqueio, sessão e apagar dados. A sugestão de `btoa` foi rejeitada por não ser hash; foi usado PBKDF2-HMAC-SHA-256.
- V5: Groq (`openai/gpt-oss-120b`) revisou fluxo/permissões visitante-cliente-admin; Gemini (`gemini-3-flash-preview`) revisou experiência de conta opcional e autonomia admin.


Essencial Perplexity incorporado na v5: ver `PERPLEXITY-essencial-primeclub.md`.
