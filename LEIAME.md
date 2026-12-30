# Prancheta

Sem as variáveis de ambiente, o site abre em modo demonstração (`npm install`, `npm run dev`).

## Colocar no ar
1. **Hotmart, primeiro:** cadastre o produto como análise e estatística de futebol e só siga se for aprovado. Crie as ofertas mensal, trimestral e anual.
2. **Dados:** crie um token em football-data.org e confira se o plano permite uso comercial.
3. **Supabase:** crie o projeto, rode `supabase.sql`, e em Authentication > URL Configuration informe o endereço do site e `/auth/confirm`. No modelo de e-mail "Magic Link", use o link `{{ .SiteURL }}/auth/confirm?token_hash={{ .TokenHash }}&type=email` (também no "Confirm signup"). Configure um SMTP próprio antes de divulgar.
4. **Vercel:** envie o projeto, preencha as variáveis de `.env.example` e publique.
5. **Webhook Hotmart (versão 2.0):** URL `https://SEU-SITE/api/hotmart`, eventos de compra aprovada, completa, reembolsada e chargeback. Copie o hottok e o ID do produto para as variáveis.
6. **Teste** com o envio de teste da Hotmart e uma compra real; confira se a validade gravada bate com o plano. Sem a data da próxima cobrança no aviso, o sistema libera só 31 dias: ajuste para trimestral e anual conforme o que chegar.
7. Preencha a página de termos.
