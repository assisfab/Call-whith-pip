# Prime Club v13 — contagem da assinatura de 4 cortes

Substitui o papelzinho assinado na barbearia. Livro de assinaturas único, mesma contagem para cliente e administrador.

## Cliente (perfil, somente leitura)
- Vê qual corte foi o último assinado (1º, 2º, 3º ou 4º), qual é o próximo, usados/restantes no ciclo e data de renovação.
- Selos 1/4–4/4 acendem conforme o administrador assina, com a data em cada selo assinado.
- Histórico com data, horário, barbeiro, estornos e correções registradas.
- Nenhum botão ou campo de edição na contagem: cliente não consegue modificar.

## Administrador
- Aba **Assinatura**: assina corte concluído pelo nome/WhatsApp ou escolhendo a conta do cliente, com barbeiro e data. Incrementa a contagem na hora.
- Na agenda do dia, agendamento de assinante tem botão **Assinar corte concluído (Nº)** e mostra a contagem atual.
- Marcar agendamento de assinante como **finalizado** também assina automaticamente; mudar o status ou cancelar estorna com registro.
- **Corrigir** (data/barbeiro) e **Estornar** só com sessão de administrador e motivo obrigatório, tudo registrado e visível no histórico do cliente. A recontagem renumera 1º–4º sem duplicar.
- Ciclo completo (4/4) bloqueia nova assinatura no mesmo ciclo; excedente não entra na contagem.

## Dados
- Livro salvo criptografado neste aparelho (AES-GCM, mesma proteção dos demais dados locais), incluído no backup completo v13.
- Cortes de assinante já finalizados antes da v13 são migrados para o livro na primeira abertura.
- Demonstração local sem backend: em uso real, a mesma regra precisa valer no servidor (API autenticada + RLS), porque proteção só no aparelho pode ser contornada por quem controla o aparelho.
