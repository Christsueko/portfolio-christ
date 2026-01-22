import type { HttpContext } from '@adonisjs/core/http'
import mail from '@adonisjs/mail/services/main'

export default class ContactsController {
  public async send({ request, response, session }: HttpContext) {
    const data = request.only(['firstName', 'lastName', 'email', 'subject', 'message'])

    if (!data.firstName || !data.lastName || !data.email || !data.subject || !data.message) {
      session.flash({ error: 'Tous les champs sont obligatoires.' })
      return response.redirect().back()
    }

    try {
      await mail.send((message) => {
        message
          .from('christsueko1@gmail.com', 'Portfolio Christ Sueko')
          .to('christsueko1@gmail.com')
          .replyTo(data.email)
          .subject(`Contact : ${data.subject}`).html(`
            <h2>Nouveau message de contact</h2>
            <p><b>Nom :</b> ${data.firstName} ${data.lastName}</p>
            <p><b>Email :</b> ${data.email}</p>
            <p><b>Message :</b></p>
            <p>${data.message}</p>
          `)
      })

      session.flash({ success: 'Message envoyé avec succès !' })
    } catch (error) {
      console.error('ERREUR MAIL :', error)
      session.flash({ error: 'Erreur lors de l’envoi du message.' })
    }

    return response.redirect().back()
  }
}
