import { CONFIG } from '@constants/configs';

export const environment = {
  production: false,
  ...CONFIG,
  encryptionKey: 'U?_4S)w@*F!AxZ+',
  portalUrl: `https://ext-api.pharmacord.com/portaluat/api/v1.0/`,
  portalv11Url: `https://ext-api.pharmacord.com/portaluat/api/v1.1/`,
  gateqayUrl: `https://ext-api.pharmacord.com/gatewayuat/api/v1.0/`,
  idMeUrl:
    'https://api.idmelabs.com/oauth/authorize?client_id=gUw5a41ZhWVxaVWdCm00257oN8JoNkHK&redirect_uri=https://ext-api.pharmacord.com/UAT/500017/idme/callback&response_type=code&scope=openid http://idmanagement.gov/ns/assurance/ial/2/aal/2/erx&state='
};
