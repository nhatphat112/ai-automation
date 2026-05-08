import { IsNumber, IsString, Min } from "class-validator";

export class CreateCartItemDto {
  @IsString()
  bookId!: string;

  @IsNumber()
  @Min(1)
  quantity!: number;
}
