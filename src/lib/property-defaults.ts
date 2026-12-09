export function newPropertyDefaults(reference: string) {
 return {
  name: 'Appartement Naina',
  slug: `appartement-naina-${reference}`,
  collection: 'Au Royaume de Naina',
  status: 'draft' as const,
  capacity: 2,
  bedrooms: 1,
  beds: 1,
  bathrooms: 1,
  base_price: 100,
  cleaning_fee: 30,
  minimum_nights: 2,
  check_in: '12:00',
  check_out: '11:30',
  public_location: 'Adresse exacte communiquée après confirmation du séjour',
  summary: 'Une escapade, quelques jours à deux ou un déplacement professionnel : découvrez l’appartement Naina, de la collection Au Royaume de Naina, et préparez votre séjour avec SAS JIREH.',
  description: 'Bienvenue dans l’appartement Naina, de la collection Au Royaume de Naina. Pour une parenthèse à deux, une visite à vos proches ou un déplacement professionnel, faites de cet appartement votre point de départ et profitez de votre séjour à votre rythme.\n\nAvant de réserver, découvrez les photographies du logement, consultez ses équipements et choisissez vos dates. Vous avez une question ou un besoin particulier ? Précisez-le dans votre demande afin de vérifier que le logement correspond à vos attentes.\n\nL’arrivée est prévue à partir de midi et le départ au plus tard à 11 h 30. L’adresse exacte vous sera communiquée après confirmation du séjour.\n\nContactez SAS JIREH pour connaître les disponibilités et le montant de votre séjour. L’envoi d’une demande ne constitue pas une réservation confirmée.',
  rules: 'Arrivée à partir de 12 h. Départ au plus tard à 11 h 30.\nMerci de communiquer votre heure d’arrivée et de signaler tout retard.\nRespectez la capacité d’accueil indiquée lors de la réservation.\nPréservez la tranquillité du voisinage et limitez les nuisances sonores.\nPrenez soin du mobilier et des équipements ; signalez tout dommage ou dysfonctionnement.\nAvant votre départ, rassemblez vos effets personnels et suivez les consignes de restitution des clés communiquées pour votre séjour.\nPour toute demande particulière, contactez SAS JIREH avant de réserver.',
  amenities: 'Chambre\nLit\nSalle de bain',
 };
}

export function starterProperties() {
 const summaries = {
  Ambre: 'Offrez-vous une pause avec Naina Ambre, un appartement de la collection Au Royaume de Naina. Un week-end à deux ou quelques jours pour vous retrouver : préparez votre prochaine escapade avec SAS JIREH.',
  Ivoire: 'Prenez le temps de découvrir, de retrouver vos proches ou de prolonger votre séjour. Naina Ivoire vous invite à organiser votre parenthèse avec la collection Au Royaume de Naina.',
  Rubis: 'Une nouvelle destination, une occasion à célébrer ou simplement l’envie de changer de rythme : découvrez Naina Rubis et préparez les moments qui comptent avec SAS JIREH.',
 };
 return (['Ambre','Ivoire','Rubis'] as const).map(name=>({
  ...newPropertyDefaults(name.toLowerCase()),
  name:`Appartement Naina ${name}`,
  summary:summaries[name],
  description:newPropertyDefaults(name.toLowerCase()).description.replace('l’appartement Naina,',`l’appartement Naina ${name},`),
 }));
}
