// External dependencies
import dotenv from 'dotenv';
import express from 'express';
import nocache from 'nocache';
import NHSPrototypeKit from 'nhsuk-prototype-kit';

// Run before other code to make sure variables from .env are available
dotenv.config();

// Local dependencies
import authentication from './middleware/authentication.js';
import config from './app/config.js';
import filters from './app/filters.js';
import locals from './app/locals.js';
import routes from './app/routes.js';
import sessionDataDefaults from './app/data/session-data-defaults.js';

const app = express();

app.use(nocache());

// Require authentication before any other middleware
app.use(authentication);

const prototype = await NHSPrototypeKit.init({
  app,
  serviceName: config.serviceName,
  buildOptions: {
    entryPoints: [
      'app/assets/sass/main.scss',
      'app/assets/javascript/*.js'
    ]
  },
  viewsPath: ['app/views/'],
  routes,
  locals,
  filters,
  sessionDataDefaults
});

prototype.start(process.env.PORT || config.port);
