import { IsBoolean, IsUUID } from 'class-validator';

export class UpdateRoleStatusRequestDto {
  @IsUUID()
  id: string;
  
  @IsBoolean()
  isActive: boolean;
}

