import { LaneGame } from './LaneGame';
import { GBAKA, MOTO } from './engine';

export const MotoTaxiRush = () => <LaneGame cfg={MOTO} slug="moto-taxi-rush" title="Moto-taxi Rush"
  intro="Zigzaguez dans la circulation avec votre moto-taxi : prenez un client (🙋), déposez-le à l’arrêt (🏁) avant le prochain, et évitez voitures, camions, chèvres et nids-de-poule." />;
export const GbakaExpress = () => <LaneGame cfg={GBAKA} slug="gbaka-express" title="Gbaka Express"
  intro="Au volant de votre gbaka, remplissez votre minibus de passagers (🙋, jusqu’à 8) et déposez-les à l’arrêt (🏁). Plus vous êtes chargé, plus la course rapporte, mais le gbaka est lourd à manœuvrer." />;
