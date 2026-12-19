/**
 * AUDIOBIBLIOTHEEK
 *
 * Losse MP3-bestanden die niet aan een woord/zin/gesprek gekoppeld zijn
 * (bijv. luisteroefeningen, liedjes, podcastfragmenten).
 *
 * 1. Zet het bestand in  public/audio/<map>/<naam>.mp3
 * 2. Voeg hieronder een regel toe met het pad ZONDER "public/".
 *
 * Audio voor een woord/zin/gesprekregel koppel je direct in dat item met
 * het veld  audio: 'audio/woorden/awa.mp3'.
 * Alle MP3's in public/audio worden automatisch offline beschikbaar gemaakt.
 */
export interface AudioTrack {
  id: string;
  title: string;
  description?: string;
  src: string;
  /** Optionele transcriptie in het Papiamentu. */
  transcript?: string;
}

export const audioLibrary: AudioTrack[] = [
  {
    id: 'a-test',
    title: 'Testgeluid',
    description: 'Korte testtoon om de audiospeler te controleren. Vervang door je eigen opnames.',
    src: 'audio/voorbeeld/testtoon.mp3'
  }
];
