import { Module } from '@nestjs/common';
import { TenantsController, WorkspaceController } from './tenants.controller.js';
import { TenantsService } from './tenants.service.js';

@Module({
  controllers: [TenantsController, WorkspaceController],
  providers: [TenantsService],
})
export class TenantsModule {}
