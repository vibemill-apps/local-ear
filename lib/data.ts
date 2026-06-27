// Mock song database for LocalEar
// In a real implementation, this would be a compressed fingerprint database

export const recentTracksKey = "localear-recent-tracks";

export interface Track {
  title: string;
  artist: string;
}

// A small collection of demo tracks
const tracks: Track[] = [
  { title: "Blinding Lights", artist: "The Weeknd" },
  { title: "Shape of You", artist: "Ed Sheeran" },
  { title: "Bohemian Rhapsody", artist: "Queen" },
  { title: "Bad Guy", artist: "Billie Eilish" },
  { title: "Stairway to Heaven", artist: "Led Zeppelin" },
  { title: "Smells Like Teen Spirit", artist: "Nirvana" },
  { title: "Rolling in the Deep", artist: "Adele" },
  { title: "Uptown Funk", artist: "Mark Ronson feat. Bruno Mars" },
  { title: "Despacito", artist: "Luis Fonsi & Daddy Yankee" },
  { title: "Yesterday", artist: "The Beatles" },
  { title: "Happy", artist: "Pharrell Williams" },
  { title: "Take On Me", artist: "a-ha" },
  { title: "Lose Yourself", artist: "Eminem" },
  { title: "Billie Jean", artist: "Michael Jackson" },
  { title: "Hotel California", artist: "Eagles" },
];

/**
 * Returns a random track from the database (simulating fingerprint match)
 */
export function getRandomTrack(): Track {
  const index = Math.floor(Math.random() * tracks.length);
  return tracks[index];
}

export default tracks;
// works
// idk
