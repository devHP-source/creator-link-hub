import { Router } from 'express';
import { env } from '../config/env.js';

const router = Router();

// Mounted only when DEBUG_CLIENT_IP=true: shows callers how the server sees their own IP,
// to confirm TRUST_PROXY_HOPS after a deploy. Turn the flag off again afterwards.
router.get('/ip', (req, res) => {
  res.set('Cache-Control', 'no-store');
  res.json({
    ip: req.ip,
    ips: req.ips,
    forwardedFor: req.get('x-forwarded-for') ?? null,
    hops: env.trustProxyHops,
  });
});

export default router;
