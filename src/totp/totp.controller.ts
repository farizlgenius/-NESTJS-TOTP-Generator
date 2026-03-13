import { Controller, Get, Query } from '@nestjs/common';
import { TotpService } from './totp.service';

@Controller('totp')
export class TotpController {
       constructor(private readonly totpService: TotpService) {}
      
      
        @Get('generate')
        generate(@Query('secret') secret: string) {
      
          const otp = this.totpService.generateFromSecret(secret);
      
          return { otp };
        }
      
        @Get('generate-from-uri')
        generateFromUri(@Query('uri') uri: string) {
      
          const otp = this.totpService.generateFromUri(uri);
      
          return { otp };
        }
}


