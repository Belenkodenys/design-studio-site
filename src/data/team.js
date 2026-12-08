// Studio team shown on /about (after the founder). photo: cut-out portrait in /team
// (900×1200 WebP, transparent background), name, role. Order = order in the deck.
// Members without a name yet are shown without a caption.
// all portraits share one scale: the same head size, the face at the same height
const p = (slug) => `/team/belenko-design-studio-barcelona-team-portrait-${slug}.webp`
export const team = [
  { name: 'Anna', role: 'CEO', photo: p('anna') },
  { name: 'Ivanna', role: 'FF&E', photo: p('ivanna') },
  { name: 'Elene', role: 'Project Manager', photo: p('elene') },
  { name: 'Irenes', role: 'Project Manager', photo: p('irenes') },
  { name: 'Evgenia', role: 'Project Manager', photo: p('evgenia') },
  { name: 'Lolita', role: 'Architect', photo: p('lolita') },
  { name: 'Vitaliy', role: 'Architect', photo: p('vitaliy') },
  { name: '', role: '', photo: p('member-08') },
  { name: '', role: '', photo: p('member-09') },
  { name: '', role: '', photo: p('member-10') },
  { name: '', role: '', photo: p('member-11') },
  { name: '', role: '', photo: p('member-12') },
  { name: '', role: '', photo: p('member-13') },
  { name: '', role: '', photo: p('member-14') },
  { name: '', role: '', photo: p('member-15') },
  { name: '', role: '', photo: p('member-16') },
  { name: '', role: '', photo: p('member-17') },
]
