# Formulário de contato com envio pelo Resend

A spec original decidiu que o contato seria "sem formulário e sem backend": um link do WhatsApp e um `mailto:`. Revertemos parte disso. O botão de e-mail da seção Contato agora abre um modal com formulário, e a **Mensagem** é enviada por uma Server Action pelo Resend. O remetente é um endereço do próprio domínio, o destinatário é `site.email` (uma caixa do Cloudflare Email Routing, que só recebe e encaminha) e o Reply-To é o e-mail do visitante. O `mailto:` dependia de o visitante ter um app de e-mail configurado e não guardava o **Serviço** procurado. O Resend foi escolhido porque o domínio já está verificado nele e porque o Email Routing não envia e-mails.

## Considered Options

- **Manter o `mailto:`**: não exige backend, mas falha em quem não tem um cliente de e-mail configurado e não estrutura a Mensagem.
- **Enviar pelo SMTP do Email Routing**: não existe. O Email Routing só encaminha e-mails recebidos.

## Consequences

- O site passa a ter uma chave secreta (`RESEND_API_KEY`) e um ponto de entrada público que pode receber spam. Por enquanto a proteção é um honeypot com validação no servidor. O Turnstile só entra se aparecer spam de verdade.
- O visitante não recebe e-mail de confirmação, para que o domínio não vire um vetor de spam.
- A Política de privacidade cita o formulário e o Resend (servidores fora do Brasil).
