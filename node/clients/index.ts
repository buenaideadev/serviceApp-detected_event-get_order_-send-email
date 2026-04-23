import { IOClients } from '@vtex/api'
import MailService from './mailService'
import OrderClient from './VtexApis/orders'

export class Clients extends IOClients {

  public get mailService() {
    return this.getOrSet('mailService', MailService)
  }

  public get getOrderClient() {
    return this.getOrSet('getOrder', OrderClient)
  }
  
}