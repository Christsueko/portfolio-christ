import router from '@adonisjs/core/services/router'
import mail from '@adonisjs/mail/services/main'

const ContactsController = () => import('#controllers/contacts_controller')

router.get('/accueil', async ({ view }) => {
  return view.render('pages/accueil')
})

router.get('/cv', async ({ view }) => {
  return view.render('pages/cv')
})

router.get('/projets', async ({ view }) => {
  return view.render('pages/projet')
})

router.get('/contact', async ({ view }) => {
  return view.render('pages/contact')
})

router.post('/contact', [ContactsController, 'send']).as('contact.send')

router.get('/test-mail', async () => {
  await mail.send((message) => {
    message
      .from('christsueko1@gmail.com', 'Test SMTP')
      .to('christsueko1@gmail.com')
      .subject('Test SMTP AdonisJS')
      .text('Si tu reçois ce mail, SMTP fonctionne ✅')
  })

  return 'Mail envoyé'
})
