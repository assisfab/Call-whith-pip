# Prime Club v8 — agendamento recorrente

Pedido: cliente deixar marcado toda sexta, selecionando os dias do mês.

- Fluxo: barbeiro/qualquer um → serviço → data/horário → dados → Repetir toda semana → dia da semana + mês → prévia das datas.
- Cada data pode ser desmarcada antes de confirmar.
- Conflito, fechamento, pausa e bloqueio são conferidos data por data; data indisponível fica desabilitada na prévia e é reconferida na confirmação.
- Plano R$ 130 por 4 cortes: assinante vê total do mês e aviso se passar de 4, com confirmação consciente do excedente a confirmar/avulso.
- Série vinculada por seriesId em cada ocorrência.
- Cliente: cancelar esta, cancelar esta e futuras, remarcar esta ocorrência.
- Admin: selo 🔁 na agenda dia/semana, cancelar esta ou esta e futuras.
- Limite da demonstração: dados locais neste aparelho, sem backend/sincronização entre aparelhos.
- IAs: Groq openai/gpt-oss-120b no fluxo/regras; Gemini gemini-3-flash-preview na experiência mobile.
