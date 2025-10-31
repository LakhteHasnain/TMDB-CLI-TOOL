import GetApi from './fetch.js';
import Routes from '../constant/api_routes.js';
const typeToRouteMap = {
  'playing': Routes.NowPlaying,
  'popular': Routes.Popular,
  'top': Routes.TopRated,
  'upcoming': Routes.Upcoming
};


const handler = async (args) => {
  try {
    const movieType = args.type;
    const url = typeToRouteMap[movieType];
    
    if (!url) {
      console.error(`❌ Error: Unknown movie type "${movieType}"`);
      process.exit(1);
    }
    
    console.log(`\n📽️  Fetching ${movieType} movies...\n`);
    
    const data = await GetApi(url);
    
    if (!data || !data.results) {
      console.error('❌ Error: No movies found or API error');
      process.exit(1);
    }
    if (args.minRating) {
  data.results = data.results.filter(movie => movie.vote_average >= args.minRating);
    } 
    console.log(`✅ Found ${data.results.length} movies:\n`);
    data.results.forEach((movie, index) => {
      console.log(`${index + 1}. ${movie.title}`);
      console.log(`   Rating: ${movie.vote_average}/10`);
      console.log(`   Release Date: ${movie.release_date}`);
      console.log(`   Overview: ${movie.overview.substring(0, 100)}...\n`);
    });
  } catch (error) {
    console.error('❌ Error fetching movies:', error.message);
    process.exit(1);
  }
};

export default handler;