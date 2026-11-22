import { createApp } from './app.factory.js';
import { loadEnv } from './config/env.js';

const env = loadEnv();
const app = await createApp();
await app.listen(env.PORT);
console.log(`API MinhaClasse ouvindo em http://localhost:${env.PORT}/api`);
