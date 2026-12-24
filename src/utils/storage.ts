import { DEFAULT_PIX_CONFIG, type PixConfig } from '../config/weddingConfig';

const PIX_STORAGE_KEY = 'hj_wedding_pix_config_v1';
const RSVP_STORAGE_KEY = 'hj_wedding_rsvps_v1';
const GUESTBOOK_STORAGE_KEY = 'hj_wedding_guestbook_v1';
const WEBHOOK_STORAGE_KEY = 'hj_wedding_webhook_url_v1';

export interface RsvpRecord {
  id: string;
  name: string;
  attending: 'yes' | 'no';
  adults: number;
  children: number;
  companionNames: string;
  phone: string;
  email: string;
  dietary: string;
  message: string;
  createdAt: string;
}

export interface GuestbookEntry {
  id: string;
  name: string;
  relation: string;
  message: string;
  createdAt: string;
}

/**
 * Permite também carregar a chave Pix via parâmetros de URL (?pixKey=...&pixType=...&pixName=...)
 * para que a noiva possa compartilhar um link já preenchido sem precisar editar código!
 */
export function loadPixConfig(): PixConfig {
  try {
    const params = new URLSearchParams(window.location.search);
    const urlKey = params.get('pixKey');
    if (urlKey) {
      const keyType = (params.get('pixType') as PixConfig['keyType']) || 'email';
      const fromUrl: PixConfig = {
        ...DEFAULT_PIX_CONFIG,
        keyType,
        key: urlKey,
        merchantName: params.get('pixName') || DEFAULT_PIX_CONFIG.merchantName,
        merchantCity: params.get('pixCity') || DEFAULT_PIX_CONFIG.merchantCity,
        txid: params.get('pixTxid') || DEFAULT_PIX_CONFIG.txid,
      };
      return fromUrl;
    }

    const raw = localStorage.getItem(PIX_STORAGE_KEY);
    if (!raw) return DEFAULT_PIX_CONFIG;
    return { ...DEFAULT_PIX_CONFIG, ...JSON.parse(raw) };
  } catch {
    return DEFAULT_PIX_CONFIG;
  }
}

export function savePixConfig(config: PixConfig): void {
  try {
    localStorage.setItem(PIX_STORAGE_KEY, JSON.stringify(config));
  } catch {
    // Ignore storage quota errors
  }
}

export function loadWebhookUrl(): string {
  try {
    return localStorage.getItem(WEBHOOK_STORAGE_KEY) || '';
  } catch {
    return '';
  }
}

export function saveWebhookUrl(url: string): void {
  try {
    localStorage.setItem(WEBHOOK_STORAGE_KEY, url.trim());
  } catch {
    // Ignore
  }
}

export function loadRsvps(): RsvpRecord[] {
  try {
    const raw = localStorage.getItem(RSVP_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveRsvp(record: RsvpRecord): RsvpRecord[] {
  const existing = loadRsvps();
  const updated = [record, ...existing];
  try {
    localStorage.setItem(RSVP_STORAGE_KEY, JSON.stringify(updated));
  } catch {
    // Ignore
  }
  return updated;
}

export function deleteRsvp(id: string): RsvpRecord[] {
  const updated = loadRsvps().filter((item) => item.id !== id);
  try {
    localStorage.setItem(RSVP_STORAGE_KEY, JSON.stringify(updated));
  } catch {
    // Ignore
  }
  return updated;
}

export function loadGuestbook(): GuestbookEntry[] {
  try {
    const raw = localStorage.getItem(GUESTBOOK_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveGuestbookEntry(entry: GuestbookEntry): GuestbookEntry[] {
  const existing = loadGuestbook();
  const updated = [entry, ...existing];
  try {
    localStorage.setItem(GUESTBOOK_STORAGE_KEY, JSON.stringify(updated));
  } catch {
    // Ignore
  }
  return updated;
}

export function exportRsvpsToCsv(rsvps: RsvpRecord[]): void {
  const headers = [
    'Data',
    'Nome',
    'Vai Comparecer',
    'Adultos',
    'Crianças',
    'Acompanhantes',
    'Telefone',
    'E-mail',
    'Restrições Alimentares',
    'Recado',
  ];

  const escapeCsv = (val: string | number) => {
    const str = String(val ?? '').replace(/"/g, '""');
    return `"${str}"`;
  };

  const rows = rsvps.map((r) => [
    new Date(r.createdAt).toLocaleString('pt-BR'),
    r.name,
    r.attending === 'yes' ? 'Sim' : 'Não',
    r.adults,
    r.children,
    r.companionNames,
    r.phone,
    r.email,
    r.dietary,
    r.message,
  ]);

  const csvContent =
    '\uFEFF' + [headers.map(escapeCsv).join(';'), ...rows.map((row) => row.map(escapeCsv).join(';'))].join('\n');

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'confirmados-helena-e-jonathas.csv';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
