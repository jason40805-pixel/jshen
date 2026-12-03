export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const response = await fetch('https://www.tz6868.cc/api/v1/config', {
      cache: 'no-store',
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) throw new Error('Official config unavailable');
    const payload = await response.json() as { data?: { captcha?: { provider?: unknown; sitekey?: unknown } } };
    const captcha = payload.data?.captcha;
    if (captcha?.provider !== 'turnstile' || typeof captcha.sitekey !== 'string' || !captcha.sitekey) {
      throw new Error('Official captcha config invalid');
    }
    return Response.json({ provider: 'turnstile', sitekey: captcha.sitekey }, {
      headers: { 'Cache-Control': 'no-store' },
    });
  } catch {
    return Response.json({ message: '無法取得 TZ 官方人機驗證設定' }, {
      status: 502,
      headers: { 'Cache-Control': 'no-store' },
    });
  }
}
