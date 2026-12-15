import LegalRoot from './legal-root'
import { bootPage } from './boot-page'

// Entry for the legal pages. The slug is written into data-legal on #root by
// scripts/generate-pages.mjs.
bootPage(<LegalRoot slug={document.getElementById('root').dataset.legal} />)
