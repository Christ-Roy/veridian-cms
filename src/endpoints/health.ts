import type { Endpoint } from 'payload'

export const healthEndpoint: Endpoint = {
  path: '/health',
  method: 'get',
  handler: async (req) => {
    try {
      const t = await req.payload.count({ collection: 'tenants', overrideAccess: true })
      // Version SERVIE : posée au build (APP_VERSION, APP_SHA), relue par la CI pour prouver ce qui tourne en prod.
      return Response.json({
        status: 'ok',
        tenants: t.totalDocs,
        version: process.env.APP_VERSION ?? 'inconnue',
        sha: process.env.APP_SHA ?? null,
      })
    } catch {
      return Response.json({ status: 'error' }, { status: 500 })
    }
  },
}
