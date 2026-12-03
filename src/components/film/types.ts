import type { Credit, Language } from "@/data/types";

/** Just what the film package needs to know about a story. */
export interface FilmStory {
  record: number;
  title: string;
  originalTitle?: string;
  storyteller: string;
  community: string;
  place: string;
  country: string;
  language: Language;
  credits?: Credit[];
}
