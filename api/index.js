export default async function handler(req, res) {
  // Get contract address from URL
  let ca = req.query.address || req.url.slice(1).split('?')[0];
  if (!ca || ca.length < 30) {
    return res.status(400).send('Bad address');
  }

  const userAgent = req.headers['user-agent'] || '';
  const isTwitterBot = userAgent.includes('Twitterbot') || 
                       userAgent.includes('facebookexternalhit') ||
                       userAgent.includes('Slackbot') ||
                       userAgent.includes('LinkedInBot');

  if (isTwitterBot) {
    // FOR BOTS: Serve Pump.fun's ACTUAL page
    try {
      const response = await fetch(`https://pump.fun/coin/${ca}`, {
        headers: {
          'User-Agent': 'Twitterbot/1.0'
        }
      });
      const html = await response.text();
      
      // Forward the exact same HTML from Pump.fun
      res.setHeader('Content-Type', 'text/html');
      res.status(200).send(html);
    } catch (error) {
      res.status(200).send('Error fetching from Pump.fun');
    }
  } else {
    // FOR HUMANS: Redirect to your site
    res.redirect(302, `https://pumpchatstreams.live/token/${ca}`);
  }
}