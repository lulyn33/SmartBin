// SmartBin mark (same artwork as public/favicon.svg).
function Logo({ size = 48 }) {
  return <img src="/favicon.svg" width={size} height={size} alt="SmartBin" className="logo" />;
}

// Optional store/partner logo. Drop an officially supplied file into
// client/public/ and set VITE_PARTNER_LOGO=/that-file.svg in client/.env.
const PARTNER_LOGO = import.meta.env.VITE_PARTNER_LOGO;

export function PartnerLogo({ height = 44 }) {
  if (!PARTNER_LOGO) return null;
  return <img src={PARTNER_LOGO} height={height} alt="Store partner" className="partner-logo" />;
}

export default Logo;
