import { IsBoolean, IsUUID } from 'class-validator';

export class ModulesPermissionsUpdateStatusRequestDto {
  @IsUUID()
  id: string;
  
  @IsBoolean()
  isActive: boolean;
}

