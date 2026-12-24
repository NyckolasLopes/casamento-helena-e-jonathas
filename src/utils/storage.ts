import { DEFAULT_PIX_CONFIG, type PixConfig } from '../config/weddingConfig';
import { isSupabaseConfigured, supabase } from '../lib/supabase';

const PIX_STORAGE_KEY = 'hj_wedding_pix_config_v1';
const RSVP_STORAGE_KEY = 'hj_wedding_rsvps_v2';
const GUESTBOOK_STORAGE_KEY = 'hj_wedding_guestbook_v1';
const WEBHOOK_STORAGE_KEY = 'hj_wedding_webhook_url_v1';
const LOCAL_AUTH_KEY = 'hj_wedding_admin_session_v1';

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
  giftAmount: number;
  giftConfirmed: boolean;
  giftNote: string;
  createdAt: string;
}

export interface GuestbookEntry {
  id: string;
  name: string;
  relation: string;
  message: string;
  createdAt: string;
}

export interface CoupleSession {
  email: string;
  mode: 'supabase' | 'local';
}

const DEFAULT_LOCAL_EMAIL =
  (import.meta.env.VITE_ADMIN_EMAIL as string | undefined) || 'helena@casamento.com';
const DEFAULT_LOCAL_PASSWORD =
  (import.meta.env.VITE_ADMIN_PASSWORD as string | undefined) || '24042027';

/* =========================================================
   Autenticação da Área dos Noivos (Supabase Auth ou Local)
   ========================================================= */
export async function getCoupleSession(): Promise<CoupleSession | null> {
  if (isSupabaseConfigured && supabase) {
    const { data } = await supabase.auth.getSession();
    if (data.session?.user?.email) {
      return { email: data.session.user.email, mode: 'supabase' };
    }
    return null;
  }

  try {
    const raw = sessionStorage.getItem(LOCAL_AUTH_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as CoupleSession;
  } catch {
    return null;
  }
}

export async function signInCouple(
  email: string,
  password: string
): Promise<{ session: CoupleSession | null; error?: string }> {
  const cleanEmail = email.trim().toLowerCase();

  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase.auth.signInWithPassword({
      email: cleanEmail,
      password,
    });
    if (error || !data.user?.email) {
      return {
        session: null,
        error: 'E-mail ou senha inválidos. Verifique o usuário cadastrado no Supabase.',
      };
    }
    return { session: { email: data.user.email, mode: 'supabase' } };
  }

  if (
    cleanEmail === DEFAULT_LOCAL_EMAIL.toLowerCase() &&
    password === DEFAULT_LOCAL_PASSWORD
  ) {
    const session: CoupleSession = { email: cleanEmail, mode: 'local' };
    try {
      sessionStorage.setItem(LOCAL_AUTH_KEY, JSON.stringify(session));
    } catch {
      // Ignore
    }
    return { session };
  }

  return {
    session: null,
    error: 'E-mail ou senha incorretos.',
  };
}

export async function signOutCouple(): Promise<void> {
  if (isSupabaseConfigured && supabase) {
    await supabase.auth.signOut();
  }
  try {
    sessionStorage.removeItem(LOCAL_AUTH_KEY);
  } catch {
    // Ignore
  }
}

/* =========================================================
   Configuração da Chave Pix (Supabase + Local + URL params)
   ========================================================= */
export function loadPixConfigSync(): PixConfig {
  try {
    const params = new URLSearchParams(window.location.search);
    const urlKey = params.get('pixKey');
    if (urlKey) {
      const keyType = (params.get('pixType') as PixConfig['keyType']) || 'email';
      return {
        ...DEFAULT_PIX_CONFIG,
        keyType,
        key: urlKey,
        merchantName: params.get('pixName') || DEFAULT_PIX_CONFIG.merchantName,
        merchantCity: params.get('pixCity') || DEFAULT_PIX_CONFIG.merchantCity,
        txid: params.get('pixTxid') || DEFAULT_PIX_CONFIG.txid,
      };
    }

    const raw = localStorage.getItem(PIX_STORAGE_KEY);
    if (!raw) return DEFAULT_PIX_CONFIG;
    return { ...DEFAULT_PIX_CONFIG, ...JSON.parse(raw) };
  } catch {
    return DEFAULT_PIX_CONFIG;
  }
}

export async function fetchPixConfig(): Promise<PixConfig> {
  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase
      .from('wedding_settings')
      .select('*')
      .eq('id', 1)
      .maybeSingle();

    if (!error && data) {
      const remote: PixConfig = {
        keyType: data.pix_key_type || 'email',
        key: data.pix_key || '',
        merchantName: data.merchant_name || DEFAULT_PIX_CONFIG.merchantName,
        merchantCity: data.merchant_city || DEFAULT_PIX_CONFIG.merchantCity,
        txid: data.txid || DEFAULT_PIX_CONFIG.txid,
        whatsapp: data.whatsapp || '',
      };
      try {
        localStorage.setItem(PIX_STORAGE_KEY, JSON.stringify(remote));
      } catch {
        // Ignore
      }
      return remote;
    }
  }
  return loadPixConfigSync();
}

export async function savePixConfig(config: PixConfig): Promise<{ error?: string }> {
  try {
    localStorage.setItem(PIX_STORAGE_KEY, JSON.stringify(config));
  } catch {
    // Ignore
  }

  if (isSupabaseConfigured && supabase) {
    const { error } = await supabase
      .from('wedding_settings')
      .upsert(
        {
          id: 1,
          pix_key_type: config.keyType,
          pix_key: config.key,
          merchant_name: config.merchantName,
          merchant_city: config.merchantCity,
          txid: config.txid,
          whatsapp: config.whatsapp || '',
          updated_at: new Date().toISOString(),
        },
        { onConflict: 'id' }
      );

    if (error) {
      return { error: error.message };
    }
  }
  return {};
}

/* =========================================================
   Confirmados (RSVP) & Valor do Presente por Pessoa
   ========================================================= */
function loadLocalRsvps(): RsvpRecord[] {
  try {
    const raw = localStorage.getItem(RSVP_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.map((item) => ({
      giftAmount: 0,
      giftConfirmed: false,
      giftNote: '',
      ...item,
    }));
  } catch {
    return [];
  }
}

function writeLocalRsvps(items: RsvpRecord[]): void {
  try {
    localStorage.setItem(RSVP_STORAGE_KEY, JSON.stringify(items));
  } catch {
    // Ignore
  }
}

export async function fetchRsvps(): Promise<RsvpRecord[]> {
  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase
      .from('rsvps')
      .select('*')
      .order('created_at', { ascending: false });

    if (!error && data) {
      return data.map((row) => ({
        id: row.id,
        name: row.name,
        attending: row.attending,
        adults: row.adults,
        children: row.children,
        companionNames: row.companion_names || '',
        phone: row.phone || '',
        email: row.email || '',
        dietary: row.dietary || 'Nenhuma restrição',
        message: row.message || '',
        giftAmount: Number(row.gift_amount || 0),
        giftConfirmed: Boolean(row.gift_confirmed),
        giftNote: row.gift_note || '',
        createdAt: row.created_at,
      }));
    }
  }

  return loadLocalRsvps();
}

export async function createRsvp(
  input: Omit<RsvpRecord, 'id' | 'createdAt'>
): Promise<{ record: RsvpRecord; list: RsvpRecord[] }> {
  const localRecord: RsvpRecord = {
    ...input,
    id: `rsvp_${Date.now()}`,
    createdAt: new Date().toISOString(),
  };

  if (isSupabaseConfigured && supabase) {
    // Sem .select() após .insert() para respeitar o RLS (convidado anon só tem INSERT, não SELECT)
    const { error } = await supabase.from('rsvps').insert({
      name: input.name,
      attending: input.attending,
      adults: input.adults,
      children: input.children,
      companion_names: input.companionNames,
      phone: input.phone,
      email: input.email,
      dietary: input.dietary,
      message: input.message,
      gift_amount: input.giftAmount || 0,
      gift_confirmed: input.giftConfirmed || false,
      gift_note: input.giftNote || '',
    });

    if (error) {
      console.error('Erro ao salvar RSVP no Supabase:', error.message);
    }

    const { data: sessionData } = await supabase.auth.getSession();
    const updated = sessionData.session ? await fetchRsvps() : [];
    return { record: localRecord, list: updated };
  }

  const updated = [localRecord, ...loadLocalRsvps()];
  writeLocalRsvps(updated);
  return { record: localRecord, list: updated };
}

export async function updateRsvpGift(
  id: string,
  giftAmount: number,
  giftConfirmed: boolean,
  giftNote: string
): Promise<RsvpRecord[]> {
  if (isSupabaseConfigured && supabase) {
    await supabase
      .from('rsvps')
      .update({
        gift_amount: giftAmount,
        gift_confirmed: giftConfirmed,
        gift_note: giftNote,
      })
      .eq('id', id);
    return fetchRsvps();
  }

  const updated = loadLocalRsvps().map((item) =>
    item.id === id
      ? { ...item, giftAmount, giftConfirmed, giftNote }
      : item
  );
  writeLocalRsvps(updated);
  return updated;
}

export async function deleteRsvpRecord(id: string): Promise<RsvpRecord[]> {
  if (isSupabaseConfigured && supabase) {
    await supabase.from('rsvps').delete().eq('id', id);
    return fetchRsvps();
  }

  const updated = loadLocalRsvps().filter((item) => item.id !== id);
  writeLocalRsvps(updated);
  return updated;
}

/**
 * Permite que um convidado que fez um Pix registre seu nome e valor na seção Presente
 * para que os noivos visualizem na Área dos Noivos.
 */
export async function registerPixGiftFromGuest(params: {
  name: string;
  amount: number;
  note?: string;
}): Promise<RsvpRecord[]> {
  const cleanName = params.name.trim();
  const amount = Number.isFinite(params.amount) && params.amount > 0 ? params.amount : 0;
  const note = (params.note || '').trim();

  if (isSupabaseConfigured && supabase) {
    await supabase.from('rsvps').insert({
      name: cleanName,
      attending: 'yes',
      adults: 1,
      children: 0,
      companion_names: '',
      phone: '',
      email: '',
      dietary: 'A confirmar',
      message: note,
      gift_amount: amount,
      gift_confirmed: false,
      gift_note: note || 'Registrado via Pix no site',
    });
    return fetchRsvps();
  }

  // Modo local: se já existe convidado com o mesmo nome, soma/atualiza o valor do presente; senão cria registro.
  const current = loadLocalRsvps();
  const matchIdx = current.findIndex(
    (r) => r.name.trim().toLowerCase() === cleanName.toLowerCase()
  );
  let updated: RsvpRecord[];
  if (matchIdx >= 0) {
    updated = current.map((item, idx) =>
      idx === matchIdx
        ? {
            ...item,
            giftAmount: Number(((item.giftAmount || 0) + amount).toFixed(2)),
            giftNote: note || item.giftNote || 'Registrado via Pix no site',
          }
        : item
    );
  } else {
    updated = [
      {
        id: `rsvp_${Date.now()}`,
        name: cleanName,
        attending: 'yes',
        adults: 1,
        children: 0,
        companionNames: '',
        phone: '',
        email: '',
        dietary: 'A confirmar',
        message: note,
        giftAmount: amount,
        giftConfirmed: false,
        giftNote: note || 'Registrado via Pix no site',
        createdAt: new Date().toISOString(),
      },
      ...current,
    ];
  }
  writeLocalRsvps(updated);
  return updated;
}

/* =========================================================
   Mural de Carinho (Guestbook)
   ========================================================= */
export async function fetchGuestbook(): Promise<GuestbookEntry[]> {
  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase
      .from('guestbook')
      .select('*')
      .order('created_at', { ascending: false });

    if (!error && data) {
      return data.map((row) => ({
        id: row.id,
        name: row.name,
        relation: row.relation || 'Convidado(a)',
        message: row.message,
        createdAt: row.created_at,
      }));
    }
  }

  try {
    const raw = localStorage.getItem(GUESTBOOK_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export async function addGuestbookEntry(
  input: Omit<GuestbookEntry, 'id' | 'createdAt'>
): Promise<GuestbookEntry[]> {
  if (isSupabaseConfigured && supabase) {
    await supabase.from('guestbook').insert({
      name: input.name,
      relation: input.relation,
      message: input.message,
    });
    return fetchGuestbook();
  }

  const entry: GuestbookEntry = {
    ...input,
    id: `msg_${Date.now()}`,
    createdAt: new Date().toISOString(),
  };
  let existing: GuestbookEntry[] = [];
  try {
    const raw = localStorage.getItem(GUESTBOOK_STORAGE_KEY);
    existing = raw ? JSON.parse(raw) : [];
  } catch {
    existing = [];
  }
  const updated = [entry, ...existing];
  try {
    localStorage.setItem(GUESTBOOK_STORAGE_KEY, JSON.stringify(updated));
  } catch {
    // Ignore
  }
  return updated;
}

/* =========================================================
   Webhook & Exportação CSV (Excel / Google Sheets)
   ========================================================= */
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
    'Valor do Presente (R$)',
    'Presente Confirmado',
    'Observação Presente',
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
    (r.giftAmount || 0).toFixed(2).replace('.', ','),
    r.giftConfirmed ? 'Sim' : 'Pendente',
    r.giftNote || '',
    r.message,
  ]);

  const csvContent =
    '\uFEFF' +
    [
      headers.map(escapeCsv).join(';'),
      ...rows.map((row) => row.map(escapeCsv).join(';')),
    ].join('\n');

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'confirmados-e-presentes-helena-e-jonathas.csv';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
