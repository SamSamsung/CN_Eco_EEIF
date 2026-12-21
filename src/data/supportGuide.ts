export interface SupportGuideSection {
  id: string
  category: string
  title: string
  checklist: string[]
  vigilancePoint: string
}

/**
 * Contenu de la fiche-guide / support pédagogique sur les bons de commande
 * accessible depuis le bandeau d'accès rapide de la phase « Avant le camp ».
 */
export const SUPPORT_GUIDE = {
  title: 'Fiche-guide : Vérifier ses bons de commande éco-responsables',
  subtitle:
    'Tout ce qu’il faut regarder avant de valider vos commandes intendance, matériel, bois et logistique de camp.',
  intro:
    'Un camp éco-responsable se joue à 80 % avant le départ, au moment de relire les bons de commande. Cette fiche-guide vous aide, en tant que Chef de Camp (CDC), à repérer les postes à fort impact et à choisir des alternatives concrètes sans exploser le budget.',
  sections: [
    {
      id: 'bois',
      category: 'Bois & Constructions',
      title: 'Commande scierie & quincaillerie',
      checklist: [
        'Vérifier que le bois commandé provient d’une scierie locale (< 50 km du terrain) et porte un label PEFC ou FSC.',
        'Remplacer les boîtes de clous par des vis réutilisables (embouts Torx/Cruci) et des ficelles naturelles (sisal/chanvre) plutôt que du polypropylène.',
        'Limiter le nombre de planches neuves : prévoir l’éco-visu sur écorces et la réutilisation des planches d’une activité à l’autre.',
        'Anticiper dès la commande la reprise ou le don du bois en fin de camp (scierie, propriétaire, ferme voisine) au lieu de le brûler.',
      ],
      vigilancePoint:
        'Évitez le bois traité classe 4 ou contreplaqué collé : il est non recyclable sur le terrain et toxique si brûlé.',
    },
    {
      id: 'feu_gaz',
      category: 'Feu, Gaz & Énergie',
      title: 'Réchauds, bouteilles & éclairage',
      checklist: [
        'Privilégier les bouteilles de gaz consignées auprès d’un revendeur local plutôt que les petites cartouches jetables.',
        'Vérifier sur le bon de commande matériel la présence de couvercles adaptés à toutes les marmites et gamelles collectives.',
        'Supprimer les allume-feux chimiques et les lots de piles alcalines jetables au profit d’accus rechargeables ou lampes dynamo.',
      ],
      vigilancePoint:
        'Contrôlez les dates de péremption des tuyaux de gaz avant le départ pour éviter les rachats d’urgence sur place.',
    },
    {
      id: 'eau',
      category: 'Eau & Hygiène',
      title: 'Produits d’entretien, vaisselle & sanitaires',
      checklist: [
        'Exiger des liquides vaisselle, lessives et savons certifiés biodégradables (Écolabel européen, Nature & Progrès ou savon de Marseille pur).',
        'Supprimer les packs d’eau en bouteilles plastique ; vérifier la dotation en jerricans alimentaires propres et robinets stop-eau.',
        'Prévoir éponges lavables / brosses bois, bassines pour la vaisselle en 3 bacs et papier toilette recyclé non blanchi.',
      ],
      vigilancePoint:
        'Attention aux mentions marketing « naturel » sans label : vérifiez l’absence de phosphates et de tensioactifs pétrochimiques.',
    },
    {
      id: 'alimentation',
      category: 'Alimentation & Intendance',
      title: 'Bons de commande courses & menus',
      checklist: [
        'Contrôler la saisonnalité des fruits et légumes (tomates, courgettes, melons, pêches, haricots en été) et la provenance française/locale.',
        'Chasser les suremballages individuels : remplacer gourdes de compote, portions individuelles et mini-paquets par des grands conditionnements.',
        'Vérifier l’équilibre entre repas carnés et repas végétariens (légumineuses, céréales, œufs) et calibrer les grammages par branche.',
        'Limiter le film étirable et le papier aluminium en commandant des bacs hermétiques et torchons propres.',
      ],
      vigilancePoint:
        'Un grammage surestimé de 15 % représente des dizaines de kilos jetés sur 3 semaines : appuyez-vous sur les ratios EEIF par âge.',
    },
    {
      id: 'goodies_matos',
      category: 'Goodies, Activités & Matériel',
      title: 'Fournitures pédagogiques & souvenirs',
      checklist: [
        'Comparer chaque ligne du bon de commande avec l’inventaire réel du local matériel (peintures, cordes, bâches, jeux).',
        'Remplacer la vaisselle jetable (y compris carton/PLA) par de la vaisselle durable ou prêtée.',
        'Éviter les achats neufs de déguisements, ballons de baudruche, confettis plastique ou goodies à faible durée de vie.',
        'Choisir de la peinture à l’eau/biodégradable, du ruban papier kraft (plutôt que scotch PVC) et du papier recyclé.',
      ],
      vigilancePoint:
        'Les commandes « d’imaginaire » (décors, tissus, gadgets) sont souvent le premier poste d’achats superflus : privilégiez la récup.',
    },
    {
      id: 'dechets',
      category: 'Déchets & Fin de camp',
      title: 'Tri, sacs & logistique retour',
      checklist: [
        'Commander des sacs-poubelle résistants en plastique recyclé aux couleurs du tri local + des seaux dédiés au compost.',
        'Contacter la mairie ou la communauté de communes avant le camp pour connaître les consignes de tri et horaires de déchetterie.',
        'Prévoir des contenants rigides pour stocker piles usagées, huiles et cartouches avant dépôt en point de collecte.',
      ],
      vigilancePoint:
        'Sans point de tri installé dès J1 avec des visuels clairs, le mélange des flux rend le recyclage impossible.',
    },
  ] as SupportGuideSection[],
}
