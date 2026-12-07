import { createApp } from './app.js';

const port = Number(process.env.PORT ?? 3000);
const demoSignIn = process.argv.includes('--demo-signin') || process.env.FAIRSHARE_DEMO_SIGNIN === 'true';
createApp({ demoSignIn }).listen(port, () => console.log(`fairshare-api listening on http://localhost:${port}`));
