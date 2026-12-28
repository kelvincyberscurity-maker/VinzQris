import { NextRequest, NextResponse } from 'next/server';

export const config = {
  matcher: ['/dash/:path*'],
};

function readCredential(value: string | undefined, fallback = ''): string {
  if (typeof value !== 'string' || value.length === 0) return fallback;

  const trimmed = value.trim();
  const quote = trimmed[0];

  // Mendukung nilai yang tersalin bersama tanda kutip dan komentar.
  if (quote === '"' || quote === "'") {
    const closingQuote = trimmed.indexOf(quote, 1);
    if (closingQuote > 0) return trimmed.slice(1, closingQuote);
  }

  return trimmed;
}

function decodeBasicCredentials(
  header: string
): { username: string; password: string } | null {
  const match = header.match(/^Basic\s+([^\s]+)$/i);
  if (!match) return null;

  try {
    const binary = atob(match[1]);
    const bytes = Uint8Array.from(binary, (char) => char.charCodeAt(0));
    const decoded = new TextDecoder().decode(bytes);
    const separator = decoded.indexOf(':');
    if (separator < 0) return null;

    return {
      username: decoded.slice(0, separator),
      password: decoded.slice(separator + 1),
    };
  } catch {
    return null;
  }
}

export default function middleware(request: NextRequest) {
  const expectedUser = readCredential(process.env.ADMIN_USER, 'vinz');
  const expectedPassword = readCredential(process.env.ADMIN_PASS, 'cyber');
  const authorization = request.headers.get('authorization');

  if (authorization) {
    const credentials = decodeBasicCredentials(authorization);

    if (
      credentials &&
      credentials.username === expectedUser &&
      credentials.password === expectedPassword
    ) {
      return NextResponse.next();
    }
  }

  const url = request.nextUrl.clone();
  url.pathname = '/api/auth';
  url.search = '';
  return NextResponse.rewrite(url);
}
