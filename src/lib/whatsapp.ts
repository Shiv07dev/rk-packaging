import { SITE_CONFIG } from "@/data/company";

export interface QuoteEnquiryPayload {
  customerName?: string;
  companyName?: string;
  mobileNumber?: string;
  productRequired?: string;
  quantity?: string;
  dimensions?: string;
  additionalRequirements?: string;
}

export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message.trim());
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encoded}`;
}

export function buildProductEnquiryUrl(productName: string): string {
  const message = [
    `Hello RK Packaging,`,
    ``,
    `I would like to enquire about *${productName}*.`,
    `Please share available sizes, finishes, lead time and quotation details.`,
    ``,
    `Thank you.`,
  ].join("\n");
  return buildWhatsAppUrl(message);
}

export function buildQuoteEnquiryUrl(payload: QuoteEnquiryPayload): string {
  const lines: string[] = [
    `Hello RK Packaging,`,
    ``,
    `I would like to request a packaging quotation:`,
  ];

  if (payload.customerName?.trim()) lines.push(`• Name: ${payload.customerName.trim()}`);
  if (payload.companyName?.trim()) lines.push(`• Company: ${payload.companyName.trim()}`);
  if (payload.mobileNumber?.trim()) lines.push(`• Mobile: ${payload.mobileNumber.trim()}`);
  if (payload.productRequired?.trim()) lines.push(`• Product: ${payload.productRequired.trim()}`);
  if (payload.quantity?.trim()) lines.push(`• Quantity: ${payload.quantity.trim()}`);
  if (payload.dimensions?.trim()) lines.push(`• Dimensions: ${payload.dimensions.trim()}`);
  if (payload.additionalRequirements?.trim()) {
    lines.push(`• Requirements: ${payload.additionalRequirements.trim()}`);
  }

  lines.push(``, `Please get in touch with quotation details. Thank you.`);
  return buildWhatsAppUrl(lines.join("\n"));
}
