/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 17:10
 * @ Description: Contenu d'une fiche : un type par bloc, ce qui lui manque, et ce qui empêche de publier.
 */

import { BlockKind } from '../enums/BlockKind';
import { NoteKind } from '../enums/NoteKind';
import { linkKind } from './link-kind';

interface BlockOf<K extends BlockKind> {
  id: string;
  kind: K;
}
export interface StepDraft { title: string; text: string }
export interface FactDraft { value: string; label: string }

export interface TextBlock extends BlockOf<typeof BlockKind.Text> { title: string; text: string }
export interface StepsBlock extends BlockOf<typeof BlockKind.Steps> { title: string; steps: StepDraft[] }
export interface NoteBlock extends BlockOf<typeof BlockKind.Note> { note: NoteKind; title: string; text: string }
export interface DoDontBlock extends BlockOf<typeof BlockKind.DoDont> { dos: string[]; donts: string[] }
export interface FactsBlock extends BlockOf<typeof BlockKind.Facts> { facts: FactDraft[] }
export interface QuestionBlock extends BlockOf<typeof BlockKind.Question> { title: string; text: string }
export interface CallBlock extends BlockOf<typeof BlockKind.Call> { number: string; label: string }
export interface SourceBlock extends BlockOf<typeof BlockKind.Source> { title: string; reference: string; to: string; checkedOn: string }

export type Block = TextBlock | StepsBlock | NoteBlock | DoDontBlock | FactsBlock | QuestionBlock | CallBlock | SourceBlock;

/** Bloc vide d'une nature donnée. */
export function createBlock(kind: BlockKind, id: string): Block {
  switch (kind) {
    case BlockKind.Text: return { id, kind, title: '', text: '' };
    case BlockKind.Steps: return { id, kind, title: '', steps: [{ title: '', text: '' }] };
    case BlockKind.Note: return { id, kind, note: NoteKind.Law, title: '', text: '' };
    case BlockKind.DoDont: return { id, kind, dos: [''], donts: [''] };
    case BlockKind.Facts: return { id, kind, facts: [{ value: '', label: '' }] };
    case BlockKind.Question: return { id, kind, title: '', text: '' };
    case BlockKind.Call: return { id, kind, number: '', label: '' };
    case BlockKind.Source: return { id, kind, title: '', reference: '', to: '', checkedOn: '' };
  }
}

const filled = (...texts: string[]): boolean => texts.every((text) => text.trim() !== '');

/** Vrai si le bloc peut être montré aux visiteurs tel quel. */
export function blockComplete(block: Block): boolean {
  switch (block.kind) {
    case BlockKind.Text:
    case BlockKind.Note: return filled(block.text);
    case BlockKind.Question: return filled(block.title, block.text);
    case BlockKind.Steps: return block.steps.length > 0 && block.steps.every((step) => filled(step.title));
    case BlockKind.DoDont: return block.dos.length + block.donts.length > 0 && filled(...block.dos, ...block.donts);
    case BlockKind.Facts: return block.facts.length > 0 && block.facts.every((fact) => filled(fact.value, fact.label));
    case BlockKind.Call: return filled(block.label) && /^\+?\d[\d ]*$/.test(block.number.trim());
    // Une source sans lien se défend (texte papier) ; un lien douteux, non
    case BlockKind.Source: return filled(block.title) && (block.to === '' || linkKind(block.to) === 'external');
  }
}

/** Premiers mots du bloc, pour le reconnaître quand il est replié. */
export function blockSummary(block: Block): string {
  switch (block.kind) {
    case BlockKind.Steps: return block.title || block.steps.map((step) => step.title).filter(Boolean).join(', ');
    case BlockKind.DoDont: return [...block.dos, ...block.donts].filter(Boolean).join(', ');
    case BlockKind.Facts: return block.facts.map((fact) => `${fact.value} ${fact.label}`.trim()).filter(Boolean).join(', ');
    case BlockKind.Call: return `${block.number} ${block.label}`.trim();
    case BlockKind.Source: return block.title;
    default: return block.title || block.text;
  }
}

export type PublishIssue = 'empty' | 'incomplete' | 'noSource';

/** Ce qui empêche de publier, ou null. Une fiche qui cite la loi doit dire d'où elle le tient. */
export function publishIssue(blocks: readonly Block[]): PublishIssue | null {
  if (blocks.length === 0) return 'empty';
  if (!blocks.every(blockComplete)) return 'incomplete';
  const citesLaw = blocks.some((block) => block.kind === BlockKind.Note && block.note === NoteKind.Law);

  return citesLaw && !blocks.some((block) => block.kind === BlockKind.Source) ? 'noSource' : null;
}
