import { JanusClient, InstanceOptions, IOContext } from '@vtex/api'
import { pipe } from 'ramda'

const withCookieAsHeader = (context: IOContext) => (
  options: InstanceOptions
): InstanceOptions => ({
  ...options,
  headers: {
    VtexIdclientAutCookie: context.authToken,
    ...(options?.headers ?? {}),
  },
})

export default class MailService extends JanusClient {
  
  constructor(context: IOContext, options?: InstanceOptions) {

    super(context, options && pipe(withCookieAsHeader(context))(options))
    
  }

  public async sendMail (body: any ): Promise<string> {

    return this.http.post(`/api/mail-service/pvt/sendmail`, body)

  }

}