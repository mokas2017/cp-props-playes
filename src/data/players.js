/**
 * Players Data
 * 
 * This file contains an array of player objects.
 * Each player object includes all necessary information to be displayed in the Player component.
 * 
 * @typedef {Object} Player
 * @property {string} name - The full name of the player
 * @property {string} team - The current team the player plays for
 * @property {string} nationality - The player's country of origin
 * @property {number} jerseyNumber - The number on the player's jersey
 * @property {number} age - The player's current age
 * @property {string} imageUrl - URL to the player's image
 * @property {('Africa'|'Europe'|'South America'|'North America'|'Asia'|'Oceania')} continent - Player's footballing continent
 */

/**
 * Array of football players
 * Contains information about world-renowned football players
 * @type {Player[]}
 */
const players = [
  // South America
  {
    name: "Lionel Messi",
    team: "Inter Miami CF",
    nationality: "Argentina",
    jerseyNumber: 10,
    age: 36,
    continent: 'South America',
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/6/68/Leo_Messi_%28cropped%29.jpg"
  },
  {
    name: "Neymar Jr",
    team: "Al Hilal",
    nationality: "Brazil",
    jerseyNumber: 10,
    age: 33,
    continent: 'South America',
    imageUrl: "https://i.pinimg.com/564x/bc/84/bd/bc84bdde1a96a647c1e2de8d2c6081d5.jpg"
  },

  // Europe
  {
    name: "Cristiano Ronaldo",
    team: "Al Nassr",
    nationality: "Portugal",
    jerseyNumber: 7,
    age: 38,
    continent: 'Europe',
    imageUrl: "https://www.lequipe.fr/_medias/img-photo-jpg/cristiano-ronaldo-pourrait-agiter-le-marche-des-transferts-juste-avant-la-coupe-du-monde-des-clubs-i/1500000002205895/103:0,716:613-828-828-75/d1472.jpg"
  },
  {
    name: "Kylian Mbappé",
    team: "Paris Saint-Germain",
    nationality: "France",
    jerseyNumber: 7,
    age: 25,
    continent: 'Europe',
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a4/2022_FIFA_World_Cup_France_4%E2%80%931_Australia_-_%288%29.jpg/250px-2022_FIFA_World_Cup_France_4%E2%80%931_Australia_-_%288%29.jpg"
  },
  {
    name: "Erling Haaland",
    team: "Manchester City",
    nationality: "Norway",
    jerseyNumber: 9,
    age: 23,
    continent: 'Europe',
    imageUrl: "https://i.guim.co.uk/img/media/738ce55b0210242ed89525dc7217389fcdd954f6/867_295_3097_1858/master/3097.jpg?width=1200&height=1200&quality=85&auto=format&fit=crop&s=93c023f0b3182e74b5320381712d32d3"
  },
  {
    name: "Kevin De Bruyne",
    team: "Manchester City",
    nationality: "Belgium",
    jerseyNumber: 17,
    age: 32,
    continent: 'Europe',
    imageUrl: "https://ichef.bbci.co.uk/ace/standard/820/cpsprodpb/3eac/live/682142b0-a90b-11f0-b456-7d29a201c8c0.jpg"
  },

  // Africa
  {
    name: "Mohamed Salah",
    team: "Liverpool",
    nationality: "Egypt",
    jerseyNumber: 11,
    age: 31,
    continent: 'Africa',
    imageUrl: "https://images.rtl.fr/~c/2000v2000/rtl/www/1299788-mohamed-salah-star-de-liverpool-en-mars-2018.jpg"
  },
  {
    name: "Sadio Mané",
    team: "Al Nassr",
    nationality: "Senegal",
    jerseyNumber: 10,
    age: 31,
    continent: 'Africa',
    imageUrl: "https://jolofsport.com/wp-content/uploads/2025/09/Sadio-Mane-contre-Soudan-Mashallah_Graphics.jpeg"
  },

  // North America
  {
    name: "Christian Pulisic",
    team: "AC Milan",
    nationality: "USA",
    jerseyNumber: 11,
    age: 26,
    continent: 'North America',
    imageUrl: "https://people.com/thmb/aiY8jRVjG34fwjtMalg8IsmzGWM=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc():focal(719x9:721x11)/Christian-Pulisic-120122-6-022ef7772fbe42719eadc6c5d1b4b79d.jpg"
  },
  {
    name: "Alphonso Davies",
    team: "Bayern Munich",
    nationality: "Canada",
    jerseyNumber: 19,
    age: 24,
    continent: 'North America',
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/83/Alphonso_Davies_-_cropped.jpg/250px-Alphonso_Davies_-_cropped.jpg"
  },

  // Asia
  {
    name: "Son Heung-min",
    team: "Tottenham Hotspur",
    nationality: "South Korea",
    jerseyNumber: 7,
    age: 31,
    continent: 'Asia',
    imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSknM06Vgv3Rh17bNy7D9rXjZ4fWvcH7qm6vw&s"
  },

  // Oceania
  {
    name: "Chris Wood",
    team: "Nottingham Forest",
    nationality: "New Zealand",
    jerseyNumber: 11,
    age: 32,
    continent: 'Oceania',
    imageUrl: "https://prodcdn.sporty.co.nz/cms/14667/newsarticles/156503_wo.jpg"
  }
];

// Export the players array as the default export
export default players;
