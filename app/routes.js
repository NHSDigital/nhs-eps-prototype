/* eslint-disable no-console */
/* eslint-disable import/extensions */
// External dependencies
import express from 'express';

import v1Routes from './views/v1/_routes.js';
import v2Routes from './views/v2/_routes.js';
import liveRoutes from './views/live/_routes.js';
import epsmvpRoutes from './views/epsmvp/_routes.js';
import epsv10Routes from './views/epsv10/_routes.js';
import epsv11Routes from './views/epsv11/_routes.js';
import epsv11aRoutes from './views/epsv11a/_routes.js';
import epsv12Routes from './views/epsv12/_routes.js';
import epsv13Routes from './views/epsv13/_routes.js';
import epsv14Routes from './views/epsv14/_routes.js';
import epsv15Routes from './views/epsv15/_routes.js';

const router = express.Router();

// data switching middleware
router.use((req, res, next) => {
  // eslint-disable-next-line prefer-destructuring
  const nhsNumber = req.query.nhsNumber;
  if (nhsNumber) {
    req.session.data.nhsNumber = nhsNumber;
    const patientEntry = req.session.data.patients.find((p) => p[nhsNumber]);
    // and transform data
    const patient = patientEntry ? patientEntry[nhsNumber] : null;
    if (patient) {
      req.session.data.patient = patient;
      res.locals.patient = patient;
    } else {
      console.log('No patient found with that NHS number.');
    }
  } else {
    res.locals.patient = req.session.data.patient;
  }
  next();
});

// data logging middleware
router.use((req, res, next) => {
  const log = {
    method: req.method,
    url: req.originalUrl,
    data: req.session.data,
  };
  // you can enable this in your .env file
  if (process.env.LOGGING === 'TRUE') {
    // console.log(JSON.stringify(log, null, 2));
  }
  next();
});

// Add your routes here - above the export line
v1Routes(router);
v2Routes(router);
liveRoutes(router);
epsmvpRoutes(router);
epsv10Routes(router);
epsv11Routes(router);
epsv11aRoutes(router);
epsv12Routes(router);
epsv13Routes(router);
epsv14Routes(router);
epsv15Routes(router);

export default router;
