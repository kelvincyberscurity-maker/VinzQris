import type { NextApiRequest, NextApiResponse } from 'next';

export default function handler(_req: NextApiRequest, res: NextApiResponse) {
  res.setHeader('WWW-Authenticate', 'Basic realm="Vinz Dashboard", charset="UTF-8"');
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, proxy-revalidate');
  res.setHeader('Pragma', 'no-cache');
  res.setHeader('Expires', '0');

  return res.status(401).send(
    'Login diperlukan. Masukkan ADMIN_USER dan ADMIN_PASS yang sesuai dengan Environment Variables Vercel.'
  );
}
