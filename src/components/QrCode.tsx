import QRCode from "qrcode";

/** Server-rendered SVG QR code: no client JavaScript. */
export default async function QrCode({ value }: { value: string }) {
  const svg = await QRCode.toString(value, { type: "svg", margin: 1, width: 200 });
  return (
    <div
      role="img"
      aria-label="QR code linking to the AGA Opportunity Desk WhatsApp channel"
      className="h-48 w-48 rounded-xl bg-white p-2 border border-hair [&>svg]:h-full [&>svg]:w-full"
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  );
}
