import { Injectable } from '@nestjs/common';
import * as speakeasy from 'speakeasy';

@Injectable()
export class TotpService {
      generateFromSecret(secret: string) {

    const token = speakeasy.totp({
      secret: secret,
      encoding: 'base32',
      digits: 6,
      step: 30
    });

    return token;
  }

  generateFromUri(uri: string) {

    const url = new URL(uri);
    const secret = url.searchParams.get('secret');

    const token = speakeasy.totp({
      secret: secret,
      encoding: 'base32'
    });

    return token;
  }
}
