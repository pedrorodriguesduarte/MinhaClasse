/** Templates de e-mail transacional no visual Lousa Clara (HTML simples, compatível com clientes de e-mail). */

const escape = (value: string) =>
  value.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

function layout({ title, intro, cta, url, footnote }: { title: string; intro: string; cta: string; url: string; footnote: string }) {
  const safeUrl = escape(url);
  return `<!doctype html>
<html lang="pt-BR"><body style="margin:0;background:#f2f4fa;font-family:Segoe UI,Helvetica,Arial,sans-serif;color:#0d1533">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="padding:32px 16px"><tr><td align="center">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:520px;background:#ffffff;border:1px solid #e2e6f1;border-radius:14px">
<tr><td style="padding:28px 32px 0;font-size:20px;font-weight:800;letter-spacing:-.02em">minha<span style="color:#2d4bf0">classe</span></td></tr>
<tr><td style="padding:20px 32px 8px"><h1 style="margin:0;font-size:22px;line-height:1.25">${escape(title)}</h1></td></tr>
<tr><td style="padding:0 32px 24px;font-size:15px;line-height:1.6;color:#2a3355">${intro}</td></tr>
<tr><td style="padding:0 32px 28px"><a href="${safeUrl}" style="display:inline-block;background:#2d4bf0;color:#ffffff;text-decoration:none;font-weight:600;font-size:15px;padding:12px 20px;border-radius:9px">${escape(cta)}</a></td></tr>
<tr><td style="padding:0 32px 28px;font-size:13px;line-height:1.6;color:#5b6385">${escape(footnote)}<br><br>Se o botão não funcionar, copie este endereço no navegador:<br><span style="word-break:break-all;color:#2d4bf0">${safeUrl}</span></td></tr>
</table>
<p style="font-size:12px;color:#8a91ad;margin:16px 0 0">MinhaClasse · Educação conectada</p>
</td></tr></table></body></html>`;
}

export function verifyEmailTemplate(name: string, url: string) {
  const first = escape(name.split(' ')[0] ?? name);
  return {
    subject: 'Confirme seu e-mail no MinhaClasse',
    html: layout({
      title: 'Confirme seu e-mail',
      intro: `Olá, ${first}! Falta só um passo para criar seu espaço no MinhaClasse. Confirme que este e-mail é seu.`,
      cta: 'Confirmar e-mail',
      url,
      footnote: 'O link vale por 1 hora. Se você não criou uma conta, ignore este e-mail.',
    }),
    text: `Olá, ${name}! Confirme seu e-mail no MinhaClasse: ${url}`,
  };
}

export function resetPasswordTemplate(name: string, url: string) {
  const first = escape(name.split(' ')[0] ?? name);
  return {
    subject: 'Redefina sua senha do MinhaClasse',
    html: layout({
      title: 'Redefinir senha',
      intro: `Olá, ${first}. Recebemos um pedido para redefinir a senha da sua conta.`,
      cta: 'Criar nova senha',
      url,
      footnote: 'O link vale por 1 hora e só pode ser usado uma vez. Se não foi você, ignore este e-mail: sua senha continua a mesma.',
    }),
    text: `Redefina sua senha do MinhaClasse: ${url}`,
  };
}
