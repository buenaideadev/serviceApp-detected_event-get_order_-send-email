import { ClientsConfig, Service, method } from '@vtex/api'
import { Clients } from './clients'
import { sendEmail } from './middlewares/sendEmail'
import { orderStatusUpdated } from './events/orderStatusUpdated'

const clients: ClientsConfig<Clients> = {

  implementation: Clients,
  options: {
    default: { retries: 2, timeout: 2000 }
  }
  
}

export default new Service({

  clients,
  routes: {
    sendEmail: method({
      POST: [sendEmail]
    })
  },

  events: {

    orderStatusUpdated

  }

})
