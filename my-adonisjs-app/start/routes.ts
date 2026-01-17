import router from '@adonisjs/core/services/router'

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
