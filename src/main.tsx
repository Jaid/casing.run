import '#src/style.sass'

import mountRoot from 'mount-root'

import App from '#component/App'

mountRoot(App, {
  type: 'main',
  strict: import.meta.env.DEV,
})
