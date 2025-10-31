#!/usr/bin/env node

import yargs from 'yargs';
import { hideBin } from 'yargs/helpers';
import dotenv from 'dotenv';
import handler from './utils/handler.js';


dotenv.config();

const argv = yargs(hideBin(process.argv))
  .option('type', {
    alias: 't',
    describe: 'Type of movies to fetch',
    choices: ['playing', 'popular', 'top', 'upcoming'],
    demandOption: true,
    type: 'string'
  })

  .option('min-rating', {
  alias: 'r',
  describe: 'Minimum rating (0-10)',
  type: 'number',
  coerce: (value) => {
    const rating = parseFloat(value);
    if (isNaN(rating) || rating < 0 || rating > 10) {
      throw new Error('Rating must be between 0 and 10');
    }
    return rating;
  }
})
  .help('help')
  .alias('help', 'h')
  .version('1.0.0')
  .alias('version', 'v')
  .epilog('For more info, visit: https://www.themoviedb.org/settings/api')
  .argv;





handler(argv);