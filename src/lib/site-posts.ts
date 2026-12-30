import type { BlogPost } from '@/lib/blog-store';

// Starting posts, shown until the first change is saved in the dashboard. After that, edit posts there.
const PUBLISHED_AT = '2026-12-30T08:00:00Z';

const SHARED_FIELDS = {
  status: 'Published',
  author: 'MH Social Media',
  createdAt: PUBLISHED_AT,
  updatedAt: PUBLISHED_AT,
} as const;

export const SITE_POSTS: BlogPost[] = [
  {
    ...SHARED_FIELDS,
    id: 'site-social-media-platforms-dubai',
    title: 'Which Social Media Platform Is Right for Your Dubai Business?',
    slug: 'best-social-media-platform-dubai-business',
    seoTitle: 'Best Social Media Platform for Your Dubai Business',
    seoDescription:
      'Instagram, TikTok, LinkedIn or Facebook? Learn how to pick the right social media platform for your Dubai business, and what to post on each one.',
    categories: ['Social Media Marketing'],
    tags: ['Social Media', 'Dubai', 'Instagram', 'TikTok', 'LinkedIn'],
    featuredImage: '/blog/social-media-platforms-dubai.webp',
    content: `
<p class="mb-4">You do not need to be on every social media platform. For most small businesses, two platforms done well beat six that are rarely updated. The right two depend on who your customers are and what you can show them.</p>
<h3 class="mt-8 scroll-mt-28">Start with your customer, not the platform</h3>
<p class="mb-4">Before you open another account, answer three questions. Who buys from you? What do they need to see before they trust you? How do they prefer to contact you? A restaurant in Jumeirah and an accounting firm in Business Bay will give very different answers, so they should not copy each other's plan.</p>
<h3 class="mt-8 scroll-mt-28">Instagram: best when people buy with their eyes</h3>
<p class="mb-4">Instagram suits restaurants, salons, clinics, real estate, fashion and interiors. Use Reels to reach new people, Stories to stay in touch with followers, and Highlights to answer common questions about prices, location and opening hours.</p>
<h3 class="mt-8 scroll-mt-28">TikTok: best for reaching new people</h3>
<p class="mb-4">TikTok can show your video to people who do not follow you yet, so a new account still has a chance to be seen. Simple videos often work well: how something is made, a quick tip, or an honest answer to a customer question. Show the interesting part in the first few seconds.</p>
<h3 class="mt-8 scroll-mt-28">LinkedIn: best for selling to other businesses</h3>
<p class="mb-4">If your customers are companies, start with LinkedIn. Share project lessons, practical advice and team news. Posts from the founder's own profile can feel more personal than posts from a company page, so use both.</p>
<h3 class="mt-8 scroll-mt-28">Facebook: best for communities and ads</h3>
<p class="mb-4">Facebook is useful for local groups, events, reviews and customers who already use it every day. It also works together with Instagram when you run Meta Ads, so keep your page complete and up to date.</p>
<h3 class="mt-8 scroll-mt-28">A simple plan for your first 30 days</h3>
<p class="mb-4"><strong>Week 1:</strong> Choose two platforms. Complete the profile, contact button and link on both.</p>
<p class="mb-4"><strong>Week 2:</strong> Write down ten questions customers ask you. Each one is a post idea.</p>
<p class="mb-4"><strong>Week 3:</strong> Publish three posts a week and reply to every comment and message.</p>
<p class="mb-4"><strong>Week 4:</strong> Check which posts brought messages, calls or website visits. Make more of those.</p>
<p class="mb-4">Would you like help choosing? See our <a class="font-medium text-[#117C75] underline underline-offset-4" href="/services/social-media-marketing">social media marketing service</a> or <a class="font-medium text-[#117C75] underline underline-offset-4" href="/contact">book a free call</a>.</p>`,
    faqs: [
      {
        question: 'How many social media platforms should a small business use?',
        answer: 'Start with two. Add another one only when you can keep the first two active and reply to people on time.',
      },
      {
        question: 'Should I post in English or Arabic?',
        answer: 'Use the language your customers use. If you serve both groups, use both languages, and ask a fluent speaker to check the text.',
      },
      {
        question: 'How often should I post?',
        answer: 'Three good posts a week is a realistic start. A steady schedule matters more than posting every day for one week and then stopping.',
      },
    ],
  },
  {
    ...SHARED_FIELDS,
    id: 'site-google-ads-vs-meta-ads-dubai',
    title: 'Google Ads vs Meta Ads: Where Should You Spend First in Dubai?',
    slug: 'google-ads-vs-meta-ads-dubai',
    seoTitle: 'Google Ads vs Meta Ads in Dubai: Which Comes First?',
    seoDescription:
      'Google Ads reaches people who are searching. Meta Ads reaches people before they search. See which one fits your Dubai business and budget first.',
    categories: ['Paid Ads'],
    tags: ['Google Ads', 'Meta Ads', 'Dubai', 'PPC'],
    featuredImage: '/blog/google-ads-vs-meta-ads-dubai.webp',
    content: `
<p class="mb-4">Both Google Ads and Meta Ads can bring you customers, but they do different jobs. Google Ads reaches people who are already searching. Meta Ads puts your offer in front of people on Facebook and Instagram before they search. Choosing the right one first can save you a lot of budget.</p>
<h3 class="mt-8 scroll-mt-28">The main difference</h3>
<p class="mb-4">Think about someone whose air conditioner stops working in July. They search on Google and call a company quickly. Now think about someone who sees a beautiful new café on Instagram. They were not searching, but now they want to visit. The first person is answering a need. The second has discovered something new.</p>
<h3 class="mt-8 scroll-mt-28">When to start with Google Ads</h3>
<p class="mb-4">Start with Google Ads when people already search for what you sell, especially if the need is urgent. Home repairs, clinics, legal services and business setup are good examples. Clicks can be expensive in competitive markets, so send visitors to a page that matches their search.</p>
<h3 class="mt-8 scroll-mt-28">When to start with Meta Ads</h3>
<p class="mb-4">Start with Meta Ads when your product looks good in a photo or video, or when people do not know it exists yet. Fashion, food, beauty, events and new brands often fit well. Your image or video does most of the work, so test more than one.</p>
<h3 class="mt-8 scroll-mt-28">How much budget do you need?</h3>
<p class="mb-4">As a practical guide, we suggest at least AED 3,000 a month in ad spend for Google Ads, and AED 2,000 to 3,000 a month for Meta Ads. With less than that, it is harder to collect enough data to improve the campaign. Your real number depends on your industry, your offer and your competition.</p>
<h3 class="mt-8 scroll-mt-28">Set up tracking before you spend</h3>
<p class="mb-4">Track the actions that matter: form submissions, phone calls, WhatsApp clicks and sales. Without tracking you can see clicks, but you cannot see which ad brought a customer. Do this before the first dirham is spent.</p>
<h3 class="mt-8 scroll-mt-28">Can you use both?</h3>
<p class="mb-4">Yes, and many businesses do in time. Meta Ads creates interest, and Google Ads catches people when they search later. If your budget is small, start with one, learn what works, and then add the second.</p>
<p class="mb-4">Not sure where to begin? Read more about our <a class="font-medium text-[#117C75] underline underline-offset-4" href="/services/google-ads">Google Ads</a> and <a class="font-medium text-[#117C75] underline underline-offset-4" href="/services/meta-ads">Meta Ads</a> services, or <a class="font-medium text-[#117C75] underline underline-offset-4" href="/contact">book a free call</a>.</p>`,
    faqs: [
      {
        question: 'Which is cheaper, Google Ads or Meta Ads?',
        answer: 'Clicks on Meta Ads are often cheaper, but a cheap click is not always a customer. Compare the cost of each lead or sale, not the cost of each click.',
      },
      {
        question: 'How soon will I see results?',
        answer: 'Ads can bring visitors soon after they are approved. Allow a few weeks of data before you judge the results or make big changes.',
      },
      {
        question: 'Do I need a website to run ads?',
        answer: 'Not always. Meta Ads can send people to WhatsApp or a form inside the app. For Google Ads, a clear and fast landing page usually makes a big difference.',
      },
    ],
  },
  {
    ...SHARED_FIELDS,
    id: 'site-local-seo-checklist-dubai',
    title: 'Local SEO Checklist: 7 Steps to Help Dubai Customers Find You',
    slug: 'local-seo-checklist-dubai',
    seoTitle: 'Local SEO Checklist for Dubai Businesses: 7 Steps',
    seoDescription:
      'Want more local customers from Google? Follow this simple 7-step local SEO checklist for Dubai businesses, from your Google profile to reviews.',
    categories: ['SEO'],
    tags: ['SEO', 'Local SEO', 'Dubai', 'Google Business Profile'],
    featuredImage: '/blog/local-seo-checklist-dubai.webp',
    content: `
<p class="mb-4">When someone searches for "dentist near me" or "car service in Al Quoz", Google shows a map with a few local businesses. Local SEO is the work that helps your business appear there. Nobody can promise the first position, but these seven steps give you a strong base.</p>
<h3 class="mt-8 scroll-mt-28">Complete your Google Business Profile</h3>
<p class="mb-4">Claim your profile, verify it and fill in every field: category, services, opening hours, phone number, website and photos. Choose the main category carefully, because it tells Google what you do.</p>
<h3 class="mt-8 scroll-mt-28">Keep your contact details the same everywhere</h3>
<p class="mb-4">Your business name, address and phone number should match on your website, Google, social media and online directories. Old numbers confuse customers and can cost you calls.</p>
<h3 class="mt-8 scroll-mt-28">Ask happy customers for reviews</h3>
<p class="mb-4">Ask soon after the job is done and send a direct link. Reply to every review, including the bad ones, in a calm and helpful way. Never buy reviews or offer gifts for them, because this breaks Google's rules.</p>
<h3 class="mt-8 scroll-mt-28">Create a page for each main service</h3>
<p class="mb-4">One page that lists everything is hard to rank. Give each main service its own page that explains what is included, who it is for, the areas you serve and how to contact you.</p>
<h3 class="mt-8 scroll-mt-28">Use the words your customers use</h3>
<p class="mb-4">Write the way people search. Customers may type "AC repair Dubai Marina" and not "HVAC maintenance solutions". Put the main phrase in the page title, the first heading and the opening lines, but keep the text natural.</p>
<h3 class="mt-8 scroll-mt-28">Make your website fast on mobile</h3>
<p class="mb-4">Many local searches happen on a phone. Compress large images, make buttons easy to tap and keep your phone number visible. Test your pages with Google's free PageSpeed Insights tool.</p>
<h3 class="mt-8 scroll-mt-28">Measure and improve every month</h3>
<p class="mb-4">Set up Google Search Console to see which searches bring visitors. Check your Google profile for calls and direction requests. Then improve one page each month, starting with the service that earns you the most.</p>
<p class="mb-4">Want someone to do this for you? See our <a class="font-medium text-[#117C75] underline underline-offset-4" href="/services/seo">SEO service</a> or <a class="font-medium text-[#117C75] underline underline-offset-4" href="/contact">book a free call</a>.</p>`,
    faqs: [
      {
        question: 'How long does local SEO take?',
        answer: 'It often takes a few months to see clear progress. The time depends on your competition, your website and how much work has been done before.',
      },
      {
        question: 'Is a Google Business Profile free?',
        answer: 'Yes. Creating and managing a Google Business Profile is free. You only pay if you choose to run ads.',
      },
      {
        question: 'Do I still need a website if I have a Google profile?',
        answer: 'Yes, we recommend it. A website gives you space to explain your services, answer questions and appear in more searches.',
      },
    ],
  },
];
