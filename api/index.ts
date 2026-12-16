import { app } from '../src/app';

// A Vercel executa o Express inteiro numa única serverless function e
// invoca o app a cada requisição — por isso exportamos o app, e não o
// servidor criado pelo app.listen do src/server.ts.
export default app;
