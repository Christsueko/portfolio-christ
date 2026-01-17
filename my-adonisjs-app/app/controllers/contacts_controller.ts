import type { HttpContext } from '@adonisjs/core/http'
import mail from '@adonisjs/mail/services/main'

export default class ContactsController {
  public async send({ request, response, session }: HttpContext) {
    const data = request.only(['firstName', 'lastName', 'email', 'subject', 'message'])

    try {
      await mail.send((message) => {
        message
          .from(data.email)
          .to('christsueko1@gmail.com')
          .subject(`Contact : ${data.subject}`)
          .htmlView('emails/contact', { data })
      })

      session.flash({ success: 'Message envoyé avec succès !' })
    } catch (error) {
      console.error(error)
      session.flash({ error: 'Erreur lors de l’envoi du message.' })
    }

    return response.redirect().back()
  }
}
