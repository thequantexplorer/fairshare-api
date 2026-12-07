import { createApp } from './app.js';

const port = Number(process.env.PORT ?? 3000);
createApp({ demoSignIn: process.env.FAIRSHARE_DEMO_SIGNIN === 'true' }).listen(port, () => console.log(`fairshare-api listening on http://localhost:${port}`));
