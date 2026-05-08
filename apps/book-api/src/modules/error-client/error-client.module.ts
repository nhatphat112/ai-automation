import { Module } from "@nestjs/common";
import { ErrorClientService } from "./error-client.service.js";

@Module({
  providers: [ErrorClientService],
  exports: [ErrorClientService]
})
export class ErrorClientModule {}
