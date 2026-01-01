import { IsBoolean, IsUUID } from 'class-validator';

export class BranchesUpdateStatusRequestDto {
  @IsUUID()
  id: string;
  
  @IsBoolean()
  isActive: boolean;
}

