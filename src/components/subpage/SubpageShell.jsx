'use client'

import ProposalFooter from '../../app/clients/proposal/ProposalFooter'
import '../../app/clients/proposal/layout.css'
import './SubpageShell.css'
import SiteTopBar from '@/components/SiteTopBar'

// Shared frame for the standalone pages (/services, /projects, /about,
// /contact): light header with real links, page title, content, footer.
// `headMedia` is shown on phones only, between the title and the lead.
export default function SubpageShell({ title, lead, current, children, wide = false, full = false, dark = false, headMedia = null }) {
  return (
    <div className={`subpage${dark ? ' is-dark' : ''}`}>
      <SiteTopBar spacer={false} />

      <main className={`subpage-main${wide ? ' is-wide' : ''}${full ? ' is-full' : ''}`}>
        {title && (
          <div className="subpage-head">
            <h1 className="subpage-title">{title}</h1>
            {headMedia && <div className="subpage-head-media">{headMedia}</div>}
            {lead && <p className="subpage-lead">{lead}</p>}
          </div>
        )}
        {children}
      </main>

      <ProposalFooter />
    </div>
  )
}
