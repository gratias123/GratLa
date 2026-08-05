export interface GmailMessageHeader {
  name: string;
  value: string;
}

export interface GmailMessageSummary {
  id: string;
  threadId: string;
  snippet: string;
  subject: string;
  from: string;
  to: string;
  date: string;
  isUnread: boolean;
  labelIds: string[];
}

export interface GmailMessageDetail extends GmailMessageSummary {
  bodyText: string;
}

// Helper to decode Base64 / Base64URL string
function decodeBase64Url(data: string): string {
  try {
    const base64 = data.replace(/-/g, '+').replace(/_/g, '/');
    const decoded = atob(base64);
    return decodeURIComponent(
      Array.prototype.map
        .call(decoded, (c: string) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
        .join('')
    );
  } catch (e) {
    try {
      return atob(data.replace(/-/g, '+').replace(/_/g, '/'));
    } catch {
      return data;
    }
  }
}

// Extract email header value safely
function getHeader(headers: GmailMessageHeader[], name: string): string {
  const header = headers.find(h => h.name.toLowerCase() === name.toLowerCase());
  return header ? header.value : '';
}

// Helper to extract message body from payload parts
function parseMessageBody(payload: any): string {
  if (!payload) return '';

  if (payload.body && payload.body.data) {
    return decodeBase64Url(payload.body.data);
  }

  if (payload.parts && payload.parts.length > 0) {
    for (const part of payload.parts) {
      if (part.mimeType === 'text/plain' && part.body && part.body.data) {
        return decodeBase64Url(part.body.data);
      }
    }
    // Fallback to HTML or first part
    for (const part of payload.parts) {
      if (part.body && part.body.data) {
        return decodeBase64Url(part.body.data);
      }
      if (part.parts) {
        const nested = parseMessageBody(part);
        if (nested) return nested;
      }
    }
  }

  return '';
}

// Fetch list of messages
export async function fetchGmailMessages(
  accessToken: string,
  query: string = '',
  maxResults: number = 20
): Promise<GmailMessageSummary[]> {
  const url = new URL('https://gmail.googleapis.com/v1/users/me/messages');
  url.searchParams.append('maxResults', maxResults.toString());
  if (query) {
    url.searchParams.append('q', query);
  }

  const response = await fetch(url.toString(), {
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json'
    }
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.error?.message || `Gmail API request failed with status ${response.status}`);
  }

  const data = await response.json();
  if (!data.messages || data.messages.length === 0) {
    return [];
  }

  // Fetch details for each message in parallel
  const detailPromises = data.messages.slice(0, maxResults).map((msg: { id: string }) =>
    fetchGmailMessageDetail(accessToken, msg.id)
  );

  const results = await Promise.allSettled(detailPromises);
  const messages: GmailMessageSummary[] = [];

  for (const res of results) {
    if (res.status === 'fulfilled' && res.value) {
      messages.push(res.value);
    }
  }

  return messages;
}

// Fetch message details
export async function fetchGmailMessageDetail(
  accessToken: string,
  messageId: string
): Promise<GmailMessageDetail> {
  const url = `https://gmail.googleapis.com/v1/users/me/messages/${messageId}?format=full`;

  const response = await fetch(url, {
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json'
    }
  });

  if (!response.ok) {
    throw new Error(`Erreur lors du chargement de l'email ${messageId}`);
  }

  const data = await response.json();
  const headers: GmailMessageHeader[] = data.payload?.headers || [];

  const subject = getHeader(headers, 'Subject') || '(Sans objet)';
  const from = getHeader(headers, 'From') || 'Inconnu';
  const to = getHeader(headers, 'To') || '';
  const date = getHeader(headers, 'Date') || '';
  const labelIds: string[] = data.labelIds || [];
  const isUnread = labelIds.includes('UNREAD');
  const snippet = data.snippet || '';
  const bodyText = parseMessageBody(data.payload) || snippet;

  return {
    id: data.id,
    threadId: data.threadId,
    snippet,
    subject,
    from,
    to,
    date,
    isUnread,
    labelIds,
    bodyText
  };
}

// Send an email via Gmail API
export async function sendGmailMessage(
  accessToken: string,
  recipient: string,
  subject: string,
  bodyText: string
): Promise<{ id: string; threadId: string }> {
  const emailLines = [
    `To: ${recipient}`,
    'Content-Type: text/plain; charset=utf-8',
    'MIME-Version: 1.0',
    `Subject: =?utf-8?B?${btoa(unescape(encodeURIComponent(subject)))}?=`,
    '',
    bodyText
  ];

  const rawEmail = emailLines.join('\r\n');
  const base64Encoded = btoa(unescape(encodeURIComponent(rawEmail)))
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/, '');

  const response = await fetch('https://gmail.googleapis.com/v1/users/me/messages/send', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      raw: base64Encoded
    })
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.error?.message || 'Échec de l\'envoi de l\'email via Gmail');
  }

  return await response.json();
}

// Trash / Delete email
export async function trashGmailMessage(accessToken: string, messageId: string): Promise<boolean> {
  const url = `https://gmail.googleapis.com/v1/users/me/messages/${messageId}/trash`;

  const response = await fetch(url, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json'
    }
  });

  if (!response.ok) {
    throw new Error('Impossible de supprimer cet email.');
  }

  return true;
}

// Modify message labels (e.g. mark as read)
export async function markGmailMessageAsRead(accessToken: string, messageId: string): Promise<boolean> {
  const url = `https://gmail.googleapis.com/v1/users/me/messages/${messageId}/modify`;

  const response = await fetch(url, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      removeLabelIds: ['UNREAD']
    })
  });

  return response.ok;
}
