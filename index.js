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
  .help('help')
  .alias('help', 'h')
  .version('1.0.0')
  .alias('version', 'v')
  .epilog('For more info, visit: https://www.themoviedb.org/settings/api')
  .argv;





handler(argv);