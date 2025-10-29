export const guides = {
  'size-guide': {
    title: 'Guide des tailles',
    content: [
      'Prenez vos mesures en respirant naturellement et comparez avec notre Fit Finder.',
      'Entre deux tailles ? Choisissez selon votre envie de compression. Nos tissus gardent leur maintien.'
    ]
  },
  'care-wash': {
    title: 'Entretien & lavage',
    content: [
      'Lavez vos pièces à 30°C à l’envers, évitez l’assouplissant et laissez sécher à l’air libre.',
      'Les fibres techniques aiment les sacs de lavage filet et les cycles doux.'
    ]
  },
  'bra-choice': {
    title: 'Choisir sa brassière',
    content: [
      'Pensez à votre pratique : impact doux, moyen ou intense.',
      'Ajustez les bretelles et vérifiez que la bande reste parallèle au sol.'
    ]
  },
  materials: {
    title: 'À propos des matières',
    content: [
      'Nous sourçons des fibres recyclées certifiées et des teintures à faible impact.',
      'Chaque capsule est testée pour la respirabilité, le soutien et la durabilité.'
    ]
  }
} as const;

export type GuideSlug = keyof typeof guides;
