export default {
  email: 'info@autobolle.ch',
  telephone: { affichage: '021 802 22 22', lien: '+41218022222' },
  telephoneStation: {
    affichage: '021 802 22 13',
    lien: '+41218022213',
  },
  whatsapp: 'https://wa.me/message/GG23IMBJYI5GI1',
  whatsappNumero: '41218022222',
  rendezVous: 'https://autobolle.sopl.ch/fr/#loginSection',

  adresse: {
    nom: 'Garage Auto Bolle',
    rue: 'Route de Genève 14',
    localite: '1131 Tolochenaz',
  },

  horaires: [
    {
      titre: 'Atelier',
      icone: 'atelier',
      plages: [
        {
          jours: 'Lu – Ve',
          heures: ['07h30 – 12h00', '13h30 – 18h00'],
        },
      ],
    },
    {
      titre: 'Station service',
      icone: 'shop',
      plages: [
        {
          jours: 'Lu – Ve',
          heures: ['06h00 – 20h30'],
        },
        {
          jours: 'Sa – Di',
          heures: ['06h30 – 20h30'],
        },
      ],
    },
  ],
}
