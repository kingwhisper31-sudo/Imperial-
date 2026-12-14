// All photographs are illustrative Unsplash stock images, NOT verified photos of the school.
// Replace any ID below (or point `u` at /public/photos) with real school photography.
export const u = (id: string, w = 1200) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=70`
export const PH = {
  hero: 'photo-1523050854058-8df90110c9f1', classroom: 'photo-1509062522246-3755977927d7', classroom2: 'photo-1580582932707-520aed937b7b',
  students: 'photo-1522202176988-66273c2fd55f', lab: 'photo-1532094349884-543bc11b234d', library: 'photo-1497633762265-9d179a990aa6',
  building: 'photo-1562774053-701939374585', sports: 'photo-1461896836934-ffe607ba8211', reading: 'photo-1503676260728-1c00da094a0b',
  group: 'photo-1529390079861-591de354faf5', teacher: 'photo-1588072432836-e10032774350', dorm: 'photo-1555854877-bab0e564b8d5',
  music: 'photo-1511671782779-c97d3d27a1d4', debate: 'photo-1475721027785-f74eccf877e2', study: 'photo-1546410531-bb4caa6b424d',
}
export const CONTACT = { phone: '+234 8059528452', phoneHref: 'tel:+2348059528452', email: 'info@imperialcollege.ng' }
export const CAMPUSES = [
  { slug: 'difficult', name: 'Difficult Campus', address: 'Ojoo–Oyo Road, Ibadan, Oyo State, Nigeria', phone: CONTACT.phone, phoneHref: CONTACT.phoneHref, email: 'info@imperialcollege.ng', img: PH.building },
  { slug: 'alabata', name: 'Alabata Campus', address: 'Alabata, Iseyin Road, Oyo State, Nigeria', phone: null, phoneHref: null, email: 'alabata@imperialcollege.ng', img: PH.classroom2 },
]
export const EXAMS = {
  WAEC: { full: 'West African Senior School Certificate Examination', text: 'Taken at the end of senior secondary school. This is where WAEC results, outstanding candidates and subject distinctions will be recorded.' },
  BECE: { full: 'Basic Education Certificate Examination', text: 'Taken at the end of junior secondary school. This is where BECE results and standout candidates will be recorded.' },
  JAMB: { full: 'Unified Tertiary Matriculation Examination (UTME)', text: 'The gateway to university admission. This is where UTME scores and top candidates will be recorded.' },
} as const
export const YEARS = ['Year A', 'Year B', 'Year C', 'Year D']
export const NEWS = [
  { slug: 'celebrating-academic-excellence', title: 'Celebrating Academic Excellence at Imperial', tag: 'Academic news', img: PH.hero, excerpt: 'A sample article showing how academic achievements and results announcements will be presented.' },
  { slug: 'a-look-into-student-life', title: 'A Look Into Student Life', tag: 'Student life', img: PH.group, excerpt: 'A sample article about the wider student experience, from clubs to celebrations.' },
  { slug: 'developing-leadership-beyond-the-classroom', title: 'Developing Leadership Beyond the Classroom', tag: 'Leadership', img: PH.debate, excerpt: 'A sample article on how character and leadership are developed outside lessons.' },
  { slug: 'highlights-from-our-school-activities', title: 'Highlights From Our School Activities', tag: 'Events', img: PH.sports, excerpt: 'A sample article summarising sports, cultural activities and school events.' },
]
export const GALLERY = [
  { cat: 'Campus', title: 'Campus buildings', img: PH.building }, { cat: 'Academics', title: 'In the classroom', img: PH.classroom },
  { cat: 'Student Life', title: 'Friends together', img: PH.group }, { cat: 'Sports', title: 'Track and field', img: PH.sports },
  { cat: 'Cultural Activities', title: 'Music and performance', img: PH.music }, { cat: 'Events', title: 'Debate and public speaking', img: PH.debate },
  { cat: 'Graduation', title: 'Graduation day', img: PH.hero }, { cat: 'Boarding', title: 'Boarding life', img: PH.dorm },
  { cat: 'Academics', title: 'Science laboratory', img: PH.lab }, { cat: 'Academics', title: 'Library and reading', img: PH.library },
  { cat: 'Student Life', title: 'Study time', img: PH.study }, { cat: 'Campus', title: 'Learning spaces', img: PH.classroom2 },
]
export const GAL_CATS = ['All', 'Campus', 'Academics', 'Student Life', 'Sports', 'Cultural Activities', 'Events', 'Graduation', 'Boarding']
