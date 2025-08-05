import express from 'express';
import dotenv from 'dotenv';
import http from 'http';
import cors from 'cors';

dotenv.config();

// Data 
import { urlList } from './utils/urlList';
import { apiAuthMiddleware } from './middleware/apiAuth';

// apollo
import { ApolloServer } from '@apollo/server';
import { expressMiddleware } from '@as-integrations/express4';
import { ApolloServerPluginDrainHttpServer } from '@apollo/server/plugin/drainHttpServer'


// types
import { resolvers, typeDefs } from './controller';

// Routes
const index = require('./routes/index');

async function startServer() {
  const app = express();

  const port = process.env.PORT || 3000;
  const httpServer = http.createServer(app);
  // Set up Apollo Server
  const server = new ApolloServer({
    typeDefs,
    resolvers,
    plugins: [ApolloServerPluginDrainHttpServer({ httpServer })],
  });

  await server.start();

  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  app.use(cors({
    origin: urlList,
    optionsSuccessStatus: 200,
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
  }));

  // app.use(apiAuthMiddleware);
  app.use(expressMiddleware(server));

  // Routes
  app.use('/', index);

  app.listen(port, async () => {
    console.log(`Server is running on http://localhost:${port}`);
  });
}

startServer();