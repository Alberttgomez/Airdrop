export const APP_CONFIG = {
  appName: import.meta.env.VITE_APP_NAME || 'Dropty',
  siteUrl: import.meta.env.VITE_SITE_URL || 'https://www.dropty.xyz',
  editorName: 'Albert Gomez',
  contactEmail: import.meta.env.VITE_CONTACT_EMAIL || 'alberttgomez@outlook.com',
  ga4MeasurementId: import.meta.env.VITE_GA4_MEASUREMENT_ID || '',
  analyticsEndpoint: import.meta.env.VITE_ANALYTICS_ENDPOINT || '',
  adsenseClientId: import.meta.env.VITE_ADSENSE_CLIENT_ID || '',
  cmpScriptUrl: import.meta.env.VITE_CMP_SCRIPT_URL || '',
  solanaRpcUrl:
    import.meta.env.VITE_SOLANA_RPC_URL || 'https://api.mainnet-beta.solana.com',
} as const;
