import type { EventContext, RecorderState } from '@vtex/api'
import type { Clients } from '../clients'

export async function orderStatusUpdated(ctx: EventContext<Clients, RecorderState>) {

  const body = ctx.body as any


  // 🔥 ignorar eventos internos de link
  if (body?.builderHubIncomingRequestInfo) {
    console.log('⚠️ Evento interno de link ignorado')
    return
  }

  const orderId =
    body?.orderId ||
    body?.resource?.orderId

  const currentState =
    body?.currentState ||
    body?.state

  if (!orderId || !currentState) return

  console.log('Actualizacion de Estado:', orderId, currentState)

  // Si pago no esta aprobado detengo el codigo
  if (currentState !== 'payment-approved') return;

  // A PARTIR DE AQUI PARA ABAJO EL PAGO YA ESTA APROBADO

  let auth = false;
  let status = 500;
  const envInfo: any = process.env.VTEX_APP_ID ? process.env.VTEX_APP_ID : '';
  const infoSetAdmin = await ctx.clients.apps.getAppSettings(envInfo);
  const ApiKey: string = infoSetAdmin?.apiKey;
  const Token: string = infoSetAdmin?.token;

  if (orderId && ApiKey && Token) {
    
    auth = true;

    const response = await ctx.clients.getOrderClient.getOrder(orderId, ApiKey, Token)

    if ( response?.openTextField?.value ) {

      status = 200;

    }

  }

  const dataForEmail = {
    templateName: "product-comment-email",
    jsonData: {
      body: body,
      auth: auth,
      status: status,
      version: '0.0.27',
      to: "nicolas@kudosestudio.com",
      name: "Kudos Service App"
    }
  }

  status === 200 ? await ctx.clients.mailService.sendMail(dataForEmail) : null;

}