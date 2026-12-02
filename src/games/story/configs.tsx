import { StoryGame } from './StoryGame';
import { soundiataStory } from './soundiata';
import { tombouctouStory } from './tombouctou';

export const SurLesTracesDeSoundiata = () => <StoryGame story={soundiataStory} />;
export const LeSecretDeTombouctou = () => <StoryGame story={tombouctouStory} />;
