export const brand = {
  name: 'TASLEEM',
  whatsapp: '919622803226',
  instagram: 'https://www.instagram.com/_tassleem/',
  handle: '@_tassleem',
  location: 'Kashmir, India',
  logo: '',
  instagramPhotos: [] as {src:string, alt:string}[],
  navigation: ['Home','Our Craft','Collections','Customise','About']
}

export const techniques = [
  ['Tilla Work','Metallic threads trace ornate floral and paisley outlines.'],
  ['Hand Embroidery','Needle and thread build delicate motifs stitch by stitch.'],
  ['Machine Embroidery','Precise repeating stitches form intricate patterns.'],
  ['Moti Work','Pearl beads lend soft highlights to embroidered borders.'],
  ['Dabka Work','Fine coils of metallic wire give motifs a raised texture.'],
  ['Cutdana Work','Faceted glass beads catch the light with every movement.'],
  ['Thread Work','Colourful threads bring depth to petals and leaves.']
]

export const collection = [
  'Midnight blue','Black and silver','Forest emerald','Burgundy and gold','Ivory florals','Blush pink','Ivory and gold detail'
].map((title,index)=>({title, image:index===6?'craft7':'look'+index}))

