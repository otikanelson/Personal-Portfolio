/*
  Every project page is written here. Edit the words, then run:  npm run build
  That rewrites the files in /projects. Don't edit those by hand.

  theme    bg page, ink text, accent buttons, on text on buttons
  hero     main screenshot (phone: true puts it in a phone frame)
  history  where it came from      idea  the concept      role  what I did
  links    [label, url], the first one becomes the button
  screens  [image, caption]        pairs  [before, after, caption]
*/
const app = name => `apps/${name}.webp`;
const shot = name => `projects/${name}.webp`;

export default [
    {
        slug: 'insightory', name: 'Insightory', phone: true, hero: app('insightory-overview'),
        line: 'Stock control for small shops that can\'t afford to throw food away.',
        theme: { bg: '#080b18', ink: '#f1f0ff', accent: '#7c6ff5', on: '#080b18' },
        history: ['Insightory began as a research project about small shops and wasted stock. I built it into a working mobile app, and it\'s now on Google Play.'],
        idea: ['A shop owner has two ways to lose. Order too much and it expires on the shelf. Order too little and customers go next door. Most owners decide by memory.', 'Insightory keeps track of every batch and its expiry date, so the oldest stock sells first. It also forecasts the next 7, 14 and 30 days from past sales, and says when it doesn\'t have enough history to be sure.'],
        role: ['I built the app: the dashboard, barcode scanning, stock list, expiry queue, alerts and staff logins.', 'Made with React Native, Expo, Node.js, MongoDB and TensorFlow.'],
        links: [['Get it on Google Play', 'https://play.google.com/store/apps/details?id=com.son_the_nel.Inventory'], ['Visit the site', 'https://insightoryapp.vercel.app/'], ['Read the code', 'https://github.com/otikanelson/Insightory']],
        screens: [[shot('insightory-stock'), 'Everything on the shelf'], [shot('insightory-product'), 'One product, up close'], [shot('insightory-forecast'), 'A forecast that admits low confidence'], [shot('insightory-expiry'), 'What to sell first'], [shot('insightory-alerts'), 'Alerts, sorted by urgency']],
    },
    {
        slug: 'afrochinatrade', name: 'AfroChina\u00adTrade', phone: true, hero: app('afrochinatrade-home'),
        line: 'Nigerian businesses on one side, suppliers in China on the other.',
        theme: { bg: '#a81e2e', ink: '#ffffff', accent: '#f4c84a', on: '#3a0a10' },
        history: ['I worked on AfroChinaTrade for a supplier organisation. Small traders who buy from China often go through a chain of middlemen, and pay each of them.'],
        idea: ['Put the supplier and the buyer in the same app. A trader can browse the catalogue, see who is selling, and ask for a price on a bulk order directly.'],
        role: ['I worked on the catalogue, the supplier listings and the enquiry screens. It\'s published under the client\'s own store account.', 'Made with React Native, Node.js and Express.'],
        links: [['Get it on Google Play', 'https://play.google.com/store/apps/details?id=com.afrochinatrade_mobile.act_mobile'], ['App Store', 'https://apps.apple.com/us/app/afrochinatrade/id6794323826'], ['Visit the site', 'https://afrochinatrade.com/']],
        screens: [[shot('afrochinatrade-buy'), 'Browsing deals'], [shot('afrochinatrade-quote'), 'Asking for a bulk quote, in dark mode'], [shot('afrochinatrade-product'), 'A product page'], [shot('afrochinatrade-cart'), 'The cart']],
    },
    {
        slug: 'duorecall', name: 'Duo Recall', phone: true, hero: app('duorecall'),
        line: 'Flashcards for someone who is bad at memorising. Me.',
        theme: { bg: '#a5ec6b', ink: '#12310a', accent: '#12310a', on: '#d9ffb8' },
        history: ['I\'ve always been terrible at memorising dates, formulas and vocabulary. Studying felt like punishment, so I tried making it feel more like a game.'],
        idea: ['You see the question, try to answer it yourself, and only then flip the card. That effort is what makes it stick. Streaks and quick feedback, inspired by Duolingo, keep you coming back.', 'You can write your own decks or import them from a CSV file. Everything stays on your phone.'],
        role: ['This one is all mine, from the idea to the screens.', 'Made with React Native, Expo and TypeScript.'],
        links: [['Visit the site', 'https://duorecall.vercel.app/'], ['Download the Android app', 'https://drive.google.com/file/d/1C0Bod4CrO2ppkKc9EBZsSmCKYLP_mFHp/view?usp=sharing']],
        screens: [[shot('duorecall-answer'), 'The answer, after you\'ve tried'], [shot('duorecall-import'), 'Ready-made decks'], [shot('duorecall-edit'), 'Writing your own cards'], [shot('duorecall-done'), 'End of a round']],
    },
    {
        slug: 'ajosave', name: 'AjoSave', phone: true, hero: app('ajosave'),
        line: 'An old way of saving, without the risky part.',
        theme: { bg: '#2456c7', ink: '#ffffff', accent: '#ffffff', on: '#173a8c' },
        history: ['Our team built AjoSave at Codefest Africa 2025, a hackathon. The team was a few developers and a product manager.'],
        idea: ['In an ajo group, everyone pays in the same amount and each person takes a turn collecting the pot. You may know it as esusu or adashe. It works, but one person holds the money and the notebook.', 'AjoSave replaces the notebook. Everyone can see who has paid, whose turn it is and what comes next.'],
        role: ['I worked on the screens for paying in and paying out.', 'Made with React Native, Expo and TypeScript, with a website alongside it.'],
        links: [['Visit the site', 'https://ajosavings.vercel.app/'], ['Read the code', 'https://github.com/otikanelson/Ajosave'], ['Download the Android app', 'https://drive.google.com/uc?export=download&id=1xSTyMBNdsgYiPUzAmjxscyUS477lXJ5o']],
        screens: [[shot('ajosave-welcome'), 'First open'], [shot('ajosave-home'), 'Your groups and your next payment'], [shot('ajosave-pay'), 'Paying into a group'], [shot('ajosave-wallet'), 'The wallet']],
        wides: [[shot('ajosave-web'), 'The website we built with it']],
    },
    {
        slug: 'cfc-freight', name: 'CFC Freight', phone: true, hero: app('cfc-freight'),
        line: 'A new face for an app that clears goods through the ports.',
        theme: { bg: '#3b0a26', ink: '#ffffff', accent: '#ff6470', on: '#2a0518' },
        history: ['CFC Freight helps people handle customs paperwork and clearing. The app already worked. The client gave me the source code and hired me to redesign the whole front end.'],
        idea: ['The old screens were flat white boxes over a stock photo, and moving between services meant going back to the tabs at the top.', 'I moved the services to a side rail that\'s always within reach, gave each step its own panel, and used photos of the docks so it looks like the work it\'s for.'],
        role: ['Every screen, and nothing behind them. The back end stayed as it was.', 'Made with React Native and TypeScript.'],
        links: [],
        pairs: [[shot('cfc-freight-home-before'), app('cfc-freight'), 'Choosing a service, before and after'], [shot('cfc-freight-support-before'), shot('cfc-freight-support'), 'Getting help, before and after']],
        screens: [[shot('cfc-freight-signup'), 'Creating an account'], [shot('cfc-freight-policy'), 'Terms, in readable pieces']],
    },
    {
        slug: 'cfc-wallet', name: 'CFC Wallet', phone: true, hero: app('cfc-wallet'),
        line: 'Airtime, data and bills, with less hunting around.',
        theme: { bg: '#e6ecfa', ink: '#14255c', accent: '#1e3a8a', on: '#ffffff' },
        history: ['CFC Wallet comes from the same client as CFC Freight. Again I was given working source code and hired to redesign the front end.'],
        idea: ['The app had the right services, but every action looked equally important. Buying airtime was as hard to find as changing a setting.', 'The redesign puts your balance and the most common payments on the first screen, and turns long lists into big, clear rows.'],
        role: ['The full front-end redesign. The back end stayed as it was.', 'Made with React Native and Expo.'],
        links: [['Get it on Google Play', 'https://play.google.com/store/apps/details?id=com.cfc.walletapp']],
        pairs: [[shot('cfc-wallet-pay-before'), shot('cfc-wallet-pay'), 'Paying a bill, before and after'], [shot('cfc-wallet-airtime-before'), shot('cfc-wallet-airtime'), 'Buying airtime, before and after']],
        screens: [[shot('cfc-wallet-profile'), 'Profile and settings']],
    },
    {
        slug: 'bizzbridge', name: 'BizzBridge', hero: shot('bizzbridge-home'),
        line: 'Find the carpenter, the tailor or the potter near you.',
        theme: { bg: '#000000', ink: '#ffffff', accent: '#ffd21f', on: '#000000' },
        history: ['Nigeria is full of skilled artisans, but finding one usually depends on who you know. BizzBridge started from that gap.'],
        idea: ['A marketplace for artisans in Lagos. Customers search by craft and by local government area, look at past work, and send a booking request.', 'There are more than 26 kinds of craft to choose from, and separate accounts for customers, artisans and admins.'],
        role: ['I built the front end and the API behind it. It\'s also the project I\'ve chosen to review file by file for security.', 'Made with React, Node.js, Express and MongoDB.'],
        links: [['Visit the site', 'https://bizz-bridge-marketplace.vercel.app/'], ['Read the code', 'https://github.com/otikanelson/Biz-Bridge-Marketplace']],
        wides: [[shot('bizzbridge-services'), 'Browsing services'], [shot('bizzbridge-service'), 'One artisan\'s listing']],
    },
    {
        slug: 'darb', name: 'Darb', hero: shot('darb-home'),
        line: 'Crowdfunding for Nigerian startups. My final-year project.',
        theme: { bg: '#e9f8ee', ink: '#0b2a17', accent: '#15803d', on: '#ffffff' },
        history: ['Darb was my final-year project at Babcock University, where I studied software engineering.'],
        idea: ['Good ideas stall when raising money is too complicated. On Darb, a founder writes up a campaign, an admin checks it, and supporters can follow how close it is to its goal.'],
        role: ['I built the site and the server behind it, including payments through Paystack.', 'Made with React, Tailwind CSS, Node.js, Express and MySQL.'],
        links: [['Visit the site', 'https://darb-networks.vercel.app/'], ['Read the code', 'https://github.com/otikanelson/Darb-Networks']],
        wides: [[shot('darb-browse'), 'Browsing campaigns'], [shot('darb-create'), 'Starting a campaign']],
    },
    {
        slug: 'shadow-of-the-arcane', name: 'Shadow of the Arcane', hero: shot('arcane-title'),
        line: 'A practice project that got out of hand.',
        theme: { bg: '#0d0a24', ink: '#e9e6ff', accent: '#8f7bff', on: '#0d0a24' },
        history: ['I started this to make myself use JavaScript instead of following another tutorial. The first version was one script and a handful of choices.', 'Later I came back, saw how much I\'d improved, and rebuilt it.'],
        idea: ['A role-playing game told mostly in words. You read, choose, fight, and live with what you picked. Writing and sound carry it more than graphics.'],
        role: ['The story, the game and the rebuild. Some of the later artwork was made with AI tools.', 'Made with plain JavaScript, HTML and CSS.'],
        links: [['Play it', 'https://shadow-of-the-arcane.vercel.app/'], ['Read the code', 'https://github.com/otikanelson/RPG']],
        wides: [[shot('arcane-story'), 'Meeting the sage'], [shot('arcane-battle'), 'A fight with the Shadow Beast']],
    },
    {
        slug: 'scenory', name: 'Scenory', hero: shot('scenory-start'),
        line: 'A desktop tool for planning a story, shot by shot.',
        theme: { bg: '#24170d', ink: '#fff3e6', accent: '#ff9a3d', on: '#24170d' },
        history: ['Scenory is my move away from phones and browsers: a proper desktop app, built in Java. It\'s still in progress.'],
        idea: ['Animators and short-film makers plan scenes as a row of rough drawings. Scenory gives them one place to sketch panels, put them in order and add notes.'],
        role: ['I\'m designing and building it on my own.', 'Made with JavaFX.'],
        links: [['Visit the site', 'https://scenorys.vercel.app/'], ['Read the code', 'https://github.com/otikanelson/Scenory']],
        wides: [[shot('scenory-canvas'), 'The drawing canvas'], [shot('scenory-web'), 'The website']],
    },
];
