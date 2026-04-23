import { ExternalClient, InstanceOptions, IOContext } from "@vtex/api";

export default class OrderClient extends ExternalClient {

    constructor(context: IOContext, options?: InstanceOptions) {

        super(`http://kudosio.vtexcommercestable.com.br`, context, options )

    }

    public async getOrder( orderId: string | string[], apiKey: string, token: string ) {
      
      return this.http.get(`/api/oms/pvt/orders/${orderId}`, {
          headers: {
            "x-vtex-api-appKey": apiKey,
            "x-vtex-api-appToken": token
          }
        }

      )

    }

}