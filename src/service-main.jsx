import ServiceRoot from './service-root'
import { bootPage } from './boot-page'

// Entry for /services/<slug>/. The slug is written into data-service on #root
// by scripts/generate-pages.mjs.
bootPage(<ServiceRoot slug={document.getElementById('root').dataset.service} />)
