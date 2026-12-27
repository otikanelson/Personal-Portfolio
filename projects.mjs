/*
  Every project page is written here. Edit the words, then run:  npm run build
  That rewrites the files in /projects. Don't edit those by hand.

  theme    bg page, ink text, accent buttons, on text on buttons
  hero     main screenshot (phone: true puts it in a phone frame)
  heroPhone  a phone screenshot that sits on top of a wide hero
  history  where it came from      idea  the concept      role  what I did
  links    [label, url], the first one becomes the button

  The pictures. Each one has a title and a sentence or two about it:
  screens  phone screenshots       [image, title, description]
  pairs    before and after        [before, after, title, description]
  wides    website or desktop      [image, title, description]
           a fourth value such as '1366 / 660' trims the bottom of the picture
  wideTitle  the heading above the wides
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
        screens: [
            [shot('insightory-stock'), 'Everything on the shelf', 'Every product and how many are left. You can search by name, scan a barcode or filter by category. The orange dot means that product is running low.'],
            [shot('insightory-product-details'), 'Adding a product', 'Scan the barcode or type it in, then add a photo, a name and a category. It takes two steps.'],
            [shot('insightory-expiry'), 'What to sell first', 'Batches lined up by expiry date, soonest at the top. The meat pies are already out of date and the bread has one day left.'],
            [shot('insightory-alerts'), 'Alerts, sorted by urgency', 'From expired at the top to slow sellers at the bottom. Each alert comes with something to do about it: remove it, discount it or move the stock.'],
            [shot('insightory-product'), 'One product, up close', 'There are nine loaves left and the shop sells about nine a day, so the app says how risky that is and how many days are left before it runs out.'],
            [shot('insightory-forecast'), 'The next few days', 'Past sales in purple, today in green, predictions in the dashed bars. The badge says how sure the forecast is, and the list below shows which products are behind it.'],
            [shot('insightory--category-forecast'), 'Sales by category', 'Which parts of the shop bring in the money, over the last 7 or 30 days. Here drinks lead, then grains and flour.'],
            [shot('insightory-sales'), 'Sales history', 'Every sale with its product, quantity and price, and the total for the month at the top.'],
            [shot('insightory-profile'), 'The owner\'s controls', 'The owner invites staff, sees when each person last signed in, and can remove anyone who has left.'],
        ],
    },
    {
        slug: 'afrochinatrade', name: 'AfroChina\u00adTrade', phone: true, hero: app('afrochinatrade-home'),
        line: 'Nigerian businesses on one side, suppliers in China on the other.',
        theme: { bg: '#a81e2e', ink: '#ffffff', accent: '#f4c84a', on: '#3a0a10' },
        history: ['I worked on AfroChinaTrade for a supplier organisation. Small traders who buy from China often go through a chain of middlemen, and pay each of them.'],
        idea: ['Put the supplier and the buyer in the same app. A trader can browse the catalogue, see who is selling, and ask for a price on a bulk order directly.'],
        role: ['I worked on the catalogue, the supplier listings and the enquiry screens. It\'s published under the client\'s own store account.', 'Made with React Native, Node.js and Express.'],
        links: [['Get it on Google Play', 'https://play.google.com/store/apps/details?id=com.afrochinatrade_mobile.act_mobile'], ['App Store', 'https://apps.apple.com/us/app/afrochinatrade/id6794323826'], ['Visit the site', 'https://afrochinatrade.com/']],
        screens: [
            [shot('afrochinatrade-buy'), 'Browsing deals', 'Featured, trending and discounted products each have their own section. A card shows the old price, the new one, how long the deal lasts and who is selling.'],
            [shot('afrochinatrade-quote'), 'Asking for a bulk price', 'A trader who needs a large quantity can ask for a quote instead of paying the listed price. This is the home screen in dark mode.'],
            [shot('afrochinatrade-product'), 'A product page', 'Photos first, then the price. The quantity, the message button, Add to Cart and Buy Now stay at the bottom while you scroll.'],
            [shot('afrochinatrade-cart'), 'The cart', 'Change how many you want, remove an item or clear the lot. The total sits right above the checkout button.'],
        ],
    },
    {
        slug: 'duorecall', name: 'Duo Recall', phone: true, hero: app('duorecall'),
        line: 'Flashcards for someone who is bad at memorising. Me.',
        theme: { bg: '#a5ec6b', ink: '#12310a', accent: '#12310a', on: '#d9ffb8' },
        history: ['I\'ve always been terrible at memorising dates, formulas and vocabulary. Studying felt like punishment, so I tried making it feel more like a game.'],
        idea: ['You see the question, try to answer it yourself, and only then flip the card. That effort is what makes it stick. Streaks and quick feedback, inspired by Duolingo, keep you coming back.', 'You can write your own decks or import them from a CSV file. Everything stays on your phone.'],
        role: ['This one is all mine, from the idea to the screens.', 'Made with React Native, Expo and TypeScript.'],
        links: [['Visit the site', 'https://duorecall.vercel.app/'], ['Download the Android app', 'https://drive.google.com/file/d/1C0Bod4CrO2ppkKc9EBZsSmCKYLP_mFHp/view?usp=sharing']],
        screens: [
            [shot('duorecall-answer'), 'The answer, after you\'ve tried', 'You flip the card, then mark yourself wrong or correct. The bar at the top shows how far through the deck you are.'],
            [shot('duorecall-import'), 'Ready-made decks', 'Starter decks for Spanish, French and English, with about 30 cards in each. Tick one and it joins your own decks.'],
            [shot('duorecall-edit'), 'Writing your own cards', 'A card is just a question and an answer. Change one, delete it or add another, then save the deck.'],
            [shot('duorecall-done'), 'End of a round', 'A small reward for getting through all 33 cards, then straight back to the start for another deck.'],
        ],
    },
    {
        slug: 'ajosave', name: 'AjoSave', phone: true, hero: app('ajosave'),
        line: 'An old way of saving, without the risky part.',
        theme: { bg: '#2456c7', ink: '#ffffff', accent: '#ffffff', on: '#173a8c' },
        history: ['Our team built AjoSave at Codefest Africa 2025, a hackathon. The team was a few developers and a product manager.'],
        idea: ['In an ajo group, everyone pays in the same amount and each person takes a turn collecting the pot. You may know it as esusu or adashe. It works, but one person holds the money and the notebook.', 'AjoSave replaces the notebook. Everyone can see who has paid, whose turn it is and what comes next.'],
        role: ['I worked on the screens for paying in and paying out.', 'Made with React Native, Expo and TypeScript, with a website alongside it.'],
        links: [['Visit the site', 'https://ajosavings.vercel.app/'], ['Read the code', 'https://github.com/otikanelson/Ajosave'], ['Download the Android app', 'https://drive.google.com/uc?export=download&id=1xSTyMBNdsgYiPUzAmjxscyUS477lXJ5o']],
        screens: [
            [shot('ajosave-welcome'), 'First open', 'One line, one button. "Inspired by Ajo" tells people they already know how this works.'],
            [shot('ajosave-home'), 'Your money and your groups', 'Your balance, what you\'ve paid in, and when your next payout is due. The yellow card reminds you which payment is coming up.'],
            [shot('ajosave-pay'), 'Paying into a group', 'Pay from your wallet or by card through Paystack, then pick the group. Each one shows the amount, the next date and whether it\'s your turn to collect.'],
            [shot('ajosave-wallet'), 'The wallet', 'Add money, withdraw it, or lock some away. Locked money is listed with the date it\'s released.'],
        ],
        wideTitle: 'On the web',
        wides: [
            [shot('ajosave-web'), 'The website', 'It explains the idea to people who have never saved this way online, and shows them where to get the app.'],
        ],
    },
    {
        slug: 'cfc-freight', name: 'CFC Freight', phone: true, hero: app('cfc-freight'),
        line: 'A new face for an app that clears goods through the ports.',
        theme: { bg: '#3b0a26', ink: '#ffffff', accent: '#ff6470', on: '#2a0518' },
        history: ['CFC Freight helps people handle customs paperwork and clearing. The app already worked. The client gave me the source code and hired me to redesign the whole front end.'],
        idea: ['The old screens were flat white boxes over a stock photo, and moving between services meant going back to the tabs at the top.', 'I moved the services to a side rail that\'s always within reach, gave each step its own panel, and used photos of the docks so it looks like the work it\'s for.'],
        role: ['Every screen, and nothing behind them. The back end stayed as it was.', 'Made with React Native and TypeScript.'],
        links: [],
        pairs: [
            [shot('cfc-freight-home-before'), app('cfc-freight'), 'Choosing a service', 'Before, the services were tabs along the top and the options were pale boxes over a photo. Now the services sit in a rail on the left, and the options have a panel of their own.'],
            [shot('cfc-freight-support-before'), shot('cfc-freight-support'), 'Getting help', 'The same contact options and the same questions, made easier to read and tap. Each question has its own row, and leaving a review has a proper button.'],
        ],
        screens: [
            [shot('cfc-freight-signup'), 'Creating an account', 'One form on one panel, with the required fields marked so nobody has to guess.'],
            [shot('cfc-freight-policy'), 'Terms, in readable pieces', 'Terms and privacy sit behind two tabs, and every rule is a short numbered section.'],
        ],
    },
    {
        slug: 'cfc-wallet', name: 'CFC Wallet', phone: true, hero: app('cfc-wallet'),
        line: 'Airtime, data and bills, with less hunting around.',
        theme: { bg: '#e6ecfa', ink: '#14255c', accent: '#1e3a8a', on: '#ffffff' },
        history: ['CFC Wallet comes from the same client as CFC Freight. Again I was given working source code and hired to redesign the front end.'],
        idea: ['The app had the right services, but every action looked equally important. Buying airtime was as hard to find as changing a setting.', 'The redesign puts your balance and the most common payments on the first screen, and turns long lists into big, clear rows.'],
        role: ['The full front-end redesign. The back end stayed as it was.', 'Made with React Native and Expo.'],
        links: [['Get it on Google Play', 'https://play.google.com/store/apps/details?id=com.cfc.walletapp']],
        pairs: [
            [shot('cfc-wallet-pay-before'), shot('cfc-wallet-pay'), 'Paying a bill', 'The old screen made you pick an option and then press Continue. Now each bill is a big row that takes you straight there.'],
            [shot('cfc-wallet-airtime-before'), shot('cfc-wallet-airtime'), 'Buying airtime', 'The networks used to hide in a dropdown. Now all four are on the screen, so choosing one takes a single tap.'],
        ],
        screens: [
            [shot('cfc-wallet-profile'), 'Profile and settings', 'Your details at the top, then your transaction PIN and the way out. Nothing else to dig through.'],
        ],
    },
    {
        slug: 'bizzbridge', name: 'BizzBridge', hero: shot('bizzbridge-home'), heroPhone: shot('bizzbridge-app-home'),
        line: 'Find the carpenter, the tailor or the potter near you.',
        theme: { bg: '#000000', ink: '#ffffff', accent: '#ffd21f', on: '#000000' },
        history: ['Nigeria is full of skilled artisans, but finding one usually depends on who you know. BizzBridge started from that gap.'],
        idea: ['A marketplace for artisans in Lagos. Customers search by craft and by local government area, look at past work, and send a booking request.', 'There are more than 26 kinds of craft to choose from, and separate accounts for customers, artisans and admins.'],
        role: ['I built the front end and the API behind it. It\'s also the project I\'ve chosen to review file by file for security.', 'The phone app came after the website. It uses the same accounts and orders, and adds chat, notifications and saved services.', 'Made with React, React Native, Expo, TypeScript, Node.js, Express and MongoDB.'],
        links: [['Visit the site', 'https://bizzbridge.vercel.app/'], ['Read the app\'s code', 'https://github.com/otikanelson/Bizzbridge-mobile-app'], ['Read the site\'s code', 'https://github.com/otikanelson/BizzBridge']],
        screens: [
            [shot('bizzbridge-app-welcome'), 'First open', 'You can look around before making an account, join as an artisan, or try the app with a sample customer.'],
            [shot('bizzbridge-app-services'), 'Finding an artisan', 'Every listing shows the price, the area and the rating. Search, filter by craft or local government area, and tap the heart to save one for later.'],
            [shot('bizzbridge-app-listing'), 'One listing, up close', 'Photos, reviews, the price and what you get for it. The button to ask for the job stays at the bottom while you read.'],
            [shot('bizzbridge-app-request'), 'Asking for the job', 'Pick an option, say what you need and choose a start date. Artisans can set one price, list a few options, or ask you to request a quote.'],
            [shot('bizzbridge-app-booking'), 'Following the job', 'Every job moves through the same four steps. Once the artisan accepts, the customer confirms a simple agreement before any work starts.'],
            [shot('bizzbridge-app-chat'), 'Talking it through', 'Each request has its own chat, so the details stay next to the job they\'re about.'],
            [shot('bizzbridge-app-dashboard'), 'The artisan\'s side', 'New requests, jobs in progress, ratings and listings on one screen. Artisans accept or decline from here.'],
            [shot('bizzbridge-app-advert'), 'Building an advert', 'An artisan can give each service its own little page with photos, a heading and a gallery, and preview it before customers see it.'],
        ],
        wideTitle: 'On the web',
        wides: [
            [shot('bizzbridge-services'), 'Browsing services', 'New listings first, then everything under ₦10,000. The search bar stays at the top, with the craft and the area beside it.'],
            [shot('bizzbridge-service'), 'One artisan\'s listing', 'Photos, a description, the areas they cover, and a fixed price with how long the job takes.'],
        ],
    },
    {
        slug: 'darb', name: 'Darb', hero: shot('darb-home'),
        line: 'Crowdfunding for Nigerian startups. My final-year project.',
        theme: { bg: '#e9f8ee', ink: '#0b2a17', accent: '#15803d', on: '#ffffff' },
        history: ['Darb was my final-year project at Babcock University, where I studied software engineering.'],
        idea: ['Good ideas stall when raising money is too complicated. On Darb, a founder writes up a campaign, an admin checks it, and supporters can follow how close it is to its goal.'],
        role: ['I built the site and the server behind it, including payments through Paystack.', 'Made with React, Tailwind CSS, Node.js, Express and MySQL.'],
        links: [['Visit the site', 'https://darb-networks.vercel.app/'], ['Read the code', 'https://github.com/otikanelson/Darb-Networks']],
        wideTitle: 'Inside the site',
        wides: [
            [shot('darb-browse'), 'Finding a startup', 'Campaigns are sorted into categories, and each card shows how many days it has left. You can search, or narrow the list to one country.'],
            [shot('darb-campaign'), 'A campaign page', 'The story on one side, the numbers on the other: how much has been raised, the smallest amount you can put in and when it ends. The green badge means an admin has checked it.'],
            [shot('darb-campaign-share'), 'Milestones and sharing', 'Further down, the founder lists what each stage of the money is for. Supporters can share the page or leave a few words.'],
            [shot('darb-payment'), 'Backing a startup', 'You see the amount, the fees and the total before you pay. Paystack handles the payment, in test mode for now.'],
            [shot('darb-create'), 'Starting a campaign', 'Nine short steps instead of one long form. The list on the left shows how far along you are, and you can save a draft.'],
            [shot('darb-admin'), 'Checking campaigns', 'Admins see what is waiting for review, what has been approved and how much is being raised in total.', '1366 / 622'],
        ],
    },
    {
        slug: 'shadow-of-the-arcane', name: 'Shadow of the Arcane', hero: shot('arcane-title'),
        line: 'A practice project that got out of hand.',
        theme: { bg: '#0d0a24', ink: '#e9e6ff', accent: '#8f7bff', on: '#0d0a24' },
        history: ['I started this to make myself use JavaScript instead of following another tutorial. The first version was one script and a handful of choices.', 'Later I came back, saw how much I\'d improved, and rebuilt it.'],
        idea: ['A role-playing game told mostly in words. You read, choose, fight, and live with what you picked. Writing and sound carry it more than graphics.'],
        role: ['The story, the game and the rebuild. Some of the later artwork was made with AI tools.', 'Made with plain JavaScript, HTML and CSS.'],
        links: [['Play it', 'https://shadow-of-the-arcane.vercel.app/'], ['Read the code', 'https://github.com/otikanelson/RPG']],
        wideTitle: 'Inside the game',
        wides: [
            [shot('arcane-story'), 'Meeting Hesta', 'Most of the game looks like this: a portrait, a few lines of story and what happens next. Your health, gold and weapon stay along the bottom.'],
            [shot('arcane-battle'), 'Fighting the Dissolved', 'You and the enemy take turns. Pick a move, change your stance or use an item, and the story tells you why it worked or didn\'t.'],
        ],
    },
    {
        slug: 'scenory', name: 'Scenory', hero: shot('scenory-start'),
        line: 'A desktop tool for planning a story, shot by shot.',
        theme: { bg: '#24170d', ink: '#fff3e6', accent: '#ff9a3d', on: '#24170d' },
        history: ['Scenory is my move away from phones and browsers: a proper desktop app, built in Java.  I built it to help my friend who is an animator, have a way of quickly putting down animation ideas before refinement and posting them on youtube.'],
        idea: ['Animators and short-film makers plan scenes as a row of rough drawings. Scenory gives them one place to sketch panels, put them in order and add notes.'],
        role: ['I\'m designing and building it on my own.', 'Made with JavaFX.'],
        links: [['Visit the site', 'https://scenorys.vercel.app/'], ['Read the code', 'https://github.com/otikanelson/Scenory']],
        wideTitle: 'Inside the app',
        wides: [
            [shot('scenory-canvas'), 'The drawing canvas', 'Scenes on the left, the canvas in the middle, and the panels of the scene on the right. The pen, brush and eraser are always in the toolbar.'],
            [shot('scenory-web'), 'The website', 'It introduces Scenory to animators and film-makers, and has the Windows prototype to download.'],
        ],
    },
];
