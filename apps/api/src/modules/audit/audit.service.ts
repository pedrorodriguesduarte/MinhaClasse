import { Injectable } from '@nestjs/common';
import { auditLogs, type Tx } from '@minhaclasse/db';

export interface AuditEntry {
  tenantId?: string | null;
  actorUserId: string | null;
  action: string;
  targetType?: string;
  targetId?: string;
  metadata?: Record<string, unknown>;
  ip?: string | null;
  userAgent?: string | null;
}

/**
 * Registra operações importantes. Roda na MESMA transação da operação:
 * se a operação falhar, o registro também é desfeito (e vice-versa).
 */
@Injectable()
export class AuditService {
  async record(tx: Tx, entry: AuditEntry): Promise<void> {
    await tx.insert(auditLogs).values({
      tenantId: entry.tenantId ?? null,
      actorUserId: entry.actorUserId,
      action: entry.action,
      targetType: entry.targetType,
      targetId: entry.targetId,
      metadata: entry.metadata,
      ip: entry.ip ?? null,
      userAgent: entry.userAgent?.slice(0, 500) ?? null,
    });
  }
}
