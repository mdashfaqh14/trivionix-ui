const config = {
  env: { TX_GALLERY_FIXTURE: process.env.TX_GALLERY_FIXTURE ?? "0" },
  devIndicators: false,
  agentRules: false,
  experimental: { agentUpgrade: false },
};
export default config;
