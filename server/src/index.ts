// make server boilerplate easier to write
import express from 'express'; 
import { promptRouter } from './routes/prompt'; // import promptRouter which handles /api routes

const app = express(); // create an express application ie our server

app.use(express.json()); // Middleware to parse JSON bodies

app.use('/api', promptRouter); // promptRouter handles routes under /api

app.listen(3000, () => {
    console.log('Server is running on http://localhost:3000'); // wait for requests on this port
});

