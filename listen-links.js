// Use recording IDs so alternate versions of the same title stay separate.
const spotifyTracks=new Map([
 ['latest-1762365714','4TqmTBSWsZXMj3LouLEvXn'], // FIFTY FIFTY — Cupid
 ['latest-1762365716','7FbrGaHYVDmfr7KoLIZnQ7'], // Cupid (Twin Version)
]);

export function listenLinks(song){
 const query=encodeURIComponent(`${song.artist} ${song.title}`);
 const youtube=song.video?`https://www.youtube.com/watch?v=${song.video}`:`https://www.youtube.com/results?search_query=${query}%20official`;
 const spotifyId=spotifyTracks.get(song.id);
 const onSpotify=song.listenUrl?.startsWith('https://open.spotify.com/track/');
 const direct=onSpotify?song.listenUrl:spotifyId&&`https://open.spotify.com/track/${spotifyId}`;
 return {
  youtube,
  original:onSpotify?null:song.listenUrl,
  spotify:direct||`https://open.spotify.com/search/${query}`,
  spotifyLabel:direct?'Open on Spotify':'Find on Spotify',
 };
}
