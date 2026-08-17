export function getCurrentAppUrl(): string {
  if (typeof window === 'undefined') return 'https://titanfitness.com.br';
  return `${window.location.protocol}//${window.location.host}${window.location.pathname}`;
}

export function generatePlanShareUrl(planId: string): string {
  const baseUrl = getCurrentAppUrl();
  return `${baseUrl}?plan=${encodeURIComponent(planId)}`;
}

export function generateProductShareUrl(productId: string): string {
  const baseUrl = getCurrentAppUrl();
  return `${baseUrl}?product=${encodeURIComponent(productId)}`;
}

export async function copyToClipboard(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
    // Fallback
    const textArea = document.createElement('textarea');
    textArea.value = text;
    textArea.style.position = 'fixed';
    textArea.style.left = '-999999px';
    textArea.style.top = '-999999px';
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();
    const successful = document.execCommand('copy');
    document.body.removeChild(textArea);
    return successful;
  } catch (err) {
    console.error('Erro ao copiar:', err);
    return false;
  }
}

export async function shareContent(data: { title: string; text: string; url: string }): Promise<boolean> {
  if (navigator.share) {
    try {
      await navigator.share(data);
      return true;
    } catch (err) {
      // User cancelled or share failed
      if ((err as Error).name !== 'AbortError') {
        return await copyToClipboard(data.url);
      }
      return false;
    }
  } else {
    return await copyToClipboard(data.url);
  }
}

function computeCRC16(payload: string): string {
  let crc = 0xFFFF;
  for (let i = 0; i < payload.length; i++) {
    crc ^= payload.charCodeAt(i) << 8;
    for (let j = 0; j < 8; j++) {
      if ((crc & 0x8000) !== 0) {
        crc = ((crc << 1) ^ 0x1021) & 0xFFFF;
      } else {
        crc = (crc << 1) & 0xFFFF;
      }
    }
  }
  return (crc & 0xFFFF).toString(16).toUpperCase().padStart(4, '0');
}

function formatField(id: string, value: string): string {
  const len = value.length.toString().padStart(2, '0');
  return `${id}${len}${value}`;
}

export function generateSimulatedPixPayload(amount: number, pixKey: string, merchantName: string = 'TITAN FITNESS'): string {
  const cleanKey = pixKey.trim() || '11999887766';
  
  const gui = formatField('00', 'br.gov.bcb.pix');
  const key = formatField('01', cleanKey);
  const merchantAccountInfo = formatField('26', `${gui}${key}`);
  
  const payloadFormat = formatField('00', '01');
  const mcc = formatField('52', '0000');
  const currency = formatField('53', '986');
  const amountStr = amount > 0 ? formatField('54', amount.toFixed(2)) : '';
  const country = formatField('58', 'BR');
  
  const nameClean = merchantName.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toUpperCase().slice(0, 25);
  const name = formatField('59', nameClean || 'TITAN FITNESS');
  const city = formatField('60', 'SAO PAULO');
  
  const txId = formatField('05', '***');
  const additionalData = formatField('62', txId);
  
  const rawPayload = `${payloadFormat}${merchantAccountInfo}${mcc}${currency}${amountStr}${country}${name}${city}${additionalData}6304`;
  const crc = computeCRC16(rawPayload);
  return `${rawPayload}${crc}`;
}
