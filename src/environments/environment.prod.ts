import { CONFIG } from '@constants/configs';

export const environment = {
  production: true,
  programId: CONFIG.programId,
  clientId: 'G1vcY4Jum4m0uYurzFOdKCD91x0Oz0FK',
  portalUrl: `https://ext-api.pharmacord.com/portal/api/v1.0/`,
  portalv11Url: `https://ext-api.pharmacord.com/portal/api/v1.1/`,
  gateqayUrl: `https://ext-api.pharmacord.com/gateway/api/v1.0/`,
  encryptionKey: 'pMlSAsSfVuDdxLZA80qoVDPw-N1uTmMV0B7AsT8LsHe8h_AanBaL2c5ZgPeCYq0t',
  idMeUrl:
    'https://api.id.me/oauth/authorize?client_id=G1vcY4Jum4m0uYurzFOdKCD91x0Oz0FK&redirect_uri=https://ext-api.pharmacord.com/PROD/500017/idme/callback&response_type=code&scope=openid http://idmanagement.gov/ns/assurance/ial/2/aal/2/erx&state='
};
