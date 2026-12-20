// Meddelar Bing m.fl. via IndexNow efter varje lyckad produktionspublicering.
import { readFileSync } from 'node:fs';

const HOST = 'kullaomtanke.se';
const KEY = 'e691e225417c891c12d3a22c6c216783';

export const onSuccess = async ({ constants }) => {
  if (process.env.CONTEXT !== 'production') return;
  try {
    const xml = readFileSync(`${constants.PUBLISH_DIR}/sitemap-0.xml`, 'utf8');
    const urlList = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
    const res = await fetch('https://api.indexnow.org/indexnow', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList }),
    });
    console.log(`IndexNow: ${urlList.length} adresser skickade, svar ${res.status}`);
  } catch (e) {
    console.log('IndexNow misslyckades:', e.message);
  }
};
