import { json } from 'co-body'
import type { ServiceContext } from '@vtex/api'
import type { Clients } from '../clients'

export async function sendEmail(
  ctx: ServiceContext<Clients>,
  next: () => Promise<any>
) {

  const {
    clients: { mailService: mailServiceClient },
  } = ctx

  const body = await json(ctx.req);
  
  await mailServiceClient.sendMail( body );

  ctx.status = 200
  ctx.body = 'ok'

  await next()
  
}