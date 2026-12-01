import { useMemo, useState } from 'react';
import { LayoutGrid, Search, SlidersHorizontal, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { filterGames, universes, type UniverseSlug } from '@/data/games';
import { useCatalog } from '@/lib/catalog';
import { GameCard } from './game-card';

export function Catalog({ initialCategory = '' }: { initialCategory?: UniverseSlug | '' }) {
  const { games } = useCatalog();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<string>(initialCategory);
  const [status, setStatus] = useState('');
  const [sort, setSort] = useState('selection');
  const [limit, setLimit] = useState(12);
  const filtered = useMemo(() => filterGames(games, { query, category, status, sort }), [query, category, status, sort]);
  const reset = () => { setQuery(''); setCategory(initialCategory); setStatus(''); setSort('selection'); setLimit(12); };
  return <section className="catalog-section" aria-label="Catalogue des jeux">
    <div className="catalog-toolbar"><label className="search-field"><Search size={19} /><input aria-label="Rechercher un jeu" placeholder="Quel sera votre prochain univers ?" value={query} onChange={e => { setQuery(e.target.value); setLimit(12); }} />{query && <Button variant="ghost" size="icon" aria-label="Effacer la recherche" onClick={() => setQuery('')}><X size={16} /></Button>}</label>
      <label className="select-field"><SlidersHorizontal size={16} /><select aria-label="Filtrer par disponibilité" value={status} onChange={e => {setStatus(e.target.value); setLimit(12);}}><option value="">Tous les statuts</option><option>En développement</option><option>Bientôt disponible</option><option>Disponible</option></select></label>
      <label className="select-field"><select aria-label="Trier les jeux" value={sort} onChange={e => setSort(e.target.value)}><option value="selection">Notre sélection</option><option value="az">De A à Z</option><option value="development">En développement d’abord</option></select></label>
    </div>
    <div className="catalog-categories"><Button variant={category === '' ? 'filterActive' : 'filter'} onClick={() => {setCategory(''); setLimit(12);}}><LayoutGrid size={15} />Tous les univers <span className="filter-count">40</span></Button>{universes.map(u => <Button key={u.slug} variant={category === u.slug ? 'filterActive' : 'filter'} onClick={() => {setCategory(u.slug); setLimit(12);}}>{u.name}</Button>)}</div>
    <div className="catalog-results"><span><strong>{filtered.length}</strong> {filtered.length > 1 ? 'emplacements' : 'emplacement'}{query ? ` pour « ${query} »` : ' dans la collection'}</span><span>10 jeux annoncés · 30 à dévoiler</span></div>
    {filtered.length > 0 ? <div className="games-grid">{filtered.slice(0, limit).map(game => <GameCard key={game.id} game={game} />)}</div> : <div className="empty-state"><Search size={34} /><h2>{status === 'Disponible' ? 'Les premières aventures se préparent.' : 'Aucun jeu trouvé'}</h2><p>{status === 'Disponible' ? 'Aucun jeu n’est encore disponible. Découvrez les projets en développement.' : 'Essayez un autre nom ou élargissez votre sélection.'}</p><Button variant="outline" onClick={reset}>Réinitialiser les filtres</Button></div>}
    {limit < filtered.length && <div className="load-more"><Button variant="outline" size="lg" onClick={() => setLimit(value => value + 12)}>Afficher plus de jeux <span className="text-muted-foreground">({filtered.length - limit})</span></Button></div>}
  </section>;
}
