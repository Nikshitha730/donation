import emailjs from '@emailjs/browser';

// Initialize at module load (safe to call multiple times)
const PUBLIC_KEY = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY as string | undefined;
if (PUBLIC_KEY) {
  try { emailjs.init(PUBLIC_KEY); } catch { /* no-op */ }
}

// Generic sender for a single dynamic template (uses {{toEmail}} in EmailJS)
export function sendDynamicEmail(params: {
  toEmail: string;
  title: string;
  role: 'donor' | 'receiver' | 'admin';
  name: string;
  email?: string; // registrant email if applicable
  phone?: string;
  bloodgroup?: string;
  organs?: string;
  location?: string;
  time?: string;
}) {
  const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID as string | undefined;
  const templateId = (
    process.env.NEXT_PUBLIC_EMAILJS_ADMIN_TEMPLATE_ID ||
    process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID
  ) as string | undefined;
  const publicKey = PUBLIC_KEY as string | undefined;

  if (!publicKey) throw new Error('Missing NEXT_PUBLIC_EMAILJS_PUBLIC_KEY');
  if (!serviceId) throw new Error('Missing NEXT_PUBLIC_EMAILJS_SERVICE_ID');
  if (!templateId) throw new Error('Missing NEXT_PUBLIC_EMAILJS_ADMIN_TEMPLATE_ID');
  if (!params.toEmail) throw new Error('Missing toEmail');

  const payload: Record<string, any> = {
    toEmail: params.toEmail,
    title: params.title,
    role: params.role,
    name: params.name,
    email: params.email || '',
    phone: params.phone || '',
    bloodgroup: params.bloodgroup || '',
    organs: params.organs || '',
    location: params.location || '',
    time: params.time || new Date().toLocaleString(),
  };

  return emailjs.send(serviceId, templateId, payload, { publicKey });
}

// Admin notification email
export function sendEmailToAdmin(params: {
  adminEmail: string;
  hospitalName: string;
  userType: 'Donor' | 'Receiver';
  name: string;
  email: string;
  phone: string;
  bloodGroup?: string;
  organs?: string; // donor organs
  location?: string; // city, state, district combined
  timestamp?: string;
}) {
  const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID as string | undefined;
  // Prefer ADMIN template; fallback to legacy NEXT_PUBLIC_EMAILJS_TEMPLATE_ID if present
  const templateId = (
    process.env.NEXT_PUBLIC_EMAILJS_ADMIN_TEMPLATE_ID ||
    process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID
  ) as string | undefined; // admin_notification
  const publicKey = PUBLIC_KEY as string | undefined;

  if (!publicKey) throw new Error('Missing NEXT_PUBLIC_EMAILJS_PUBLIC_KEY');
  if (!serviceId) throw new Error('Missing NEXT_PUBLIC_EMAILJS_SERVICE_ID');
  if (!templateId) throw new Error('Missing NEXT_PUBLIC_EMAILJS_ADMIN_TEMPLATE_ID');
  if (!params.adminEmail) throw new Error('Missing admin email (set NEXT_PUBLIC_ADMIN_EMAIL or login as admin)');

  const payload = {
    adminEmail: params.adminEmail,
    hospitalName: params.hospitalName,
    userType: params.userType,
    name: params.name,
    // Many EmailJS templates use {{email}} for the To field. Duplicate adminEmail there for compatibility.
    email: params.adminEmail,
    // Preserve the registrant's email separately for template content if needed.
    userEmail: params.email,
    phone: params.phone,
    bloodGroup: params.bloodGroup || '',
    organs: params.organs || '',
    location: params.location || '',
    timestamp: params.timestamp || new Date().toISOString(),
    to_email: params.adminEmail,
  };

  return emailjs.send(serviceId, templateId, payload, { publicKey });
}
