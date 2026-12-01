import { Link } from '@tanstack/react-router';
import { ArrowUpRight, Building2, Compass, Globe2, Zap } from 'lucide-react';
import type { universes } from '@/data/games';
import { useCatalog } from '@/lib/catalog';
const icons = { building: Building2, compass: Compass, globe: Globe2, zap: Zap };
export function UniverseCard({ universe }: { universe: typeof universes[number] }) {
  const { games } = useCatalog();
  const Icon = icons[universe.icon];
  return <Link to="/univers/$universe" params={{ universe: universe.slug }} className={`universe-card universe-${universe.slug}`}>
    <img src={universe.image} alt="" loading="lazy" />
    <div className="universe-shade" />
    <div className="universe-top"><span className="universe-icon"><Icon size={23} /></span><ArrowUpRight size={19} /></div>
    <div className="universe-bottom"><span className="eyebrow">{games.filter(g => g.category === universe.slug).length} JEUX ANNONCÉS</span><h3>{universe.name}</h3><p>{universe.label}</p></div>
  </Link>;
}
