import { Inject, Injectable, Logger } from '@nestjs/common';
import nodemailer, { type Transporter } from 'nodemailer';
import { ENV, type Env } from '../../config/env.js';
import { resetPasswordTemplate, verifyEmailTemplate } from './templates.js';

export interface SentMail {
  to: string;
  subject: string;
  html: string;
  text: string;
}

@Injectable()
export class MailService {
  private readonly logger = new Logger(MailService.name);
  private readonly transporter: Transporter;
  /** Em testes, os e-mails ficam aqui em vez de serem enviados. */
  readonly outbox: SentMail[] = [];

  constructor(@Inject(ENV) private readonly env: Env) {
    this.transporter =
      env.NODE_ENV === 'test'
        ? nodemailer.createTransport({ jsonTransport: true })
        : nodemailer.createTransport({
            host: env.SMTP_HOST,
            port: env.SMTP_PORT,
            secure: env.SMTP_PORT === 465,
            auth: env.SMTP_USER ? { user: env.SMTP_USER, pass: env.SMTP_PASS } : undefined,
          });
  }

  async send(mail: SentMail): Promise<void> {
    if (this.env.NODE_ENV === 'test') this.outbox.push(mail);
    await this.transporter.sendMail({ from: this.env.MAIL_FROM, ...mail });
    this.logger.log(`E-mail "${mail.subject}" enviado`);
  }

  sendVerifyEmail(user: { name: string; email: string }, url: string) {
    return this.send({ to: user.email, ...verifyEmailTemplate(user.name, url) });
  }

  sendPasswordReset(user: { name: string; email: string }, url: string) {
    return this.send({ to: user.email, ...resetPasswordTemplate(user.name, url) });
  }
}
