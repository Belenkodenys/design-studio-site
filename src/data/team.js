// Studio team shown on /about (after the founder). photo: cut-out portrait in /team
// (900×1200 WebP, transparent background), name, role. Order = order in the deck.
// Members without a name yet are shown without a caption.
// all portraits share one scale: the same head size, the face at the same height
const p = (slug) => `/team/belenko-design-studio-barcelona-team-portrait-${slug}.webp`
export const team = [
  { name: 'Anna Butenko', role: 'CEO', photo: p('anna') },
  { name: 'Ivanna Kyiashova', role: 'Management / FF&E', photo: p('ivanna') },
  { name: 'Elene Bokeria', role: 'Project Manager', photo: p('elene') },
  { name: 'Irene Vallés-Luna', role: 'Project Manager', photo: p('irenes') },
  { name: 'Yevheniia Parkhomenko', role: 'Project Manager Support', photo: p('evgenia') },
  { name: 'Lolita Rozina', role: 'Interior Architect', photo: p('lolita') },
  { name: 'Vitalii Kovalchuk', role: 'Architect', photo: p('vitaliy') },
  { name: 'Volodymyr Netudykhatka', role: '3D Visualizer', photo: p('member-08') },
  { name: 'Oleksandr Lazurenko', role: '3D Visualizer', photo: p('member-09') },
  { name: 'Oleksandr Sedlerov', role: '3D Visualizer', photo: p('member-10') },
  { name: 'Vladyslava Moroz', role: 'FF&E Specialist', photo: p('member-11') },
  { name: 'Olha Povroznyk', role: 'Interior Designer', photo: p('member-12') },
  { name: 'Lidiia Morozenko', role: 'Architect', photo: p('member-13') },
  { name: 'Nelli Prodan', role: 'Interior Designer', photo: p('member-14') },
  { name: 'Yevheniia Shapovalova', role: 'Architect', photo: p('member-15') },
  { name: 'Mykola Pozhar', role: 'Senior Architect', photo: p('member-16') },
  { name: 'Oleksandr Kalinov', role: 'Architect', photo: p('member-17') },
  { name: 'Anastasiia Hurska', role: 'Architect', photo: p('anastasiia-hurska') },
]
