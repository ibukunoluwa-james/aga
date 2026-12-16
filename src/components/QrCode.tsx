import QRCode from "qrcode";

/** Server-rendered SVG QR code: no client JavaScript. */
export default async function QrCode({ value }: { value: string }) {
  const svg = await QRCode.toString(value, { type: "svg", margin: 1, width: 240 });
  return (
    <div
      role="img"
      aria-label="QR code linking to the AGA Opportunity Desk WhatsApp channel"
      className="h-60 w-60 rounded-2xl bg-white p-3 border border-hair [&>svg]:h-full [&>svg]:w-full"
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  );
}
