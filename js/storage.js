/**
 * Storage management for the Blog Application
 */

const BlogStorage = (() => {
    const STORAGE_KEY     = 'blog_posts';
    const STORAGE_VERSION = '3.0';   // bump this to force-reset defaults

    // ── 20 Default Blog Posts ──────────────────────────────────────────────
    const defaultPosts = [
        {
            id: '1',
            title: 'The Rise of AI in Everyday Life',
            content: 'Artificial Intelligence is no longer a concept from science fiction — it\'s right here, reshaping how we communicate, work, and even make decisions. From smart assistants like Siri and Alexa to AI-powered writing tools and image generators, the technology has made a dramatic leap into daily routines. In 2026, over 80% of smartphone users interact with AI features every day without even realising it. The question is no longer "Will AI change our lives?" but "Are we ready for how fast it\'s changing them?"',
            category: 'Tech',
            date: new Date().toISOString(),
            author: 'Admin'
        },
        {
            id: '2',
            title: 'Mastering JavaScript in 30 Days',
            content: 'JavaScript is the backbone of the modern web, and mastering it opens doors to building everything from interactive websites to full-stack applications. The trick is consistency — just 1 hour per day with focused practice outperforms weekend-only crash sessions. Start with the basics: variables, functions, and loops. Then dive into asynchronous programming, DOM manipulation, and modern ES6+ features. By day 30, you\'ll be building real projects with confidence and clarity.',
            category: 'Tech',
            date: new Date(Date.now() - 86400000).toISOString(),
            author: 'Admin'
        },
        {
            id: '3',
            title: '5 Morning Habits That Transformed My Life',
            content: 'The first hour of your day sets the tone for everything that follows. For years I stumbled out of bed, checked my phone, and wondered why I felt anxious before my first cup of tea. Then I made five small changes: wake at 6am, no phone for 30 minutes, drink a full glass of water, journal for 10 minutes, and go for a short walk. Within two weeks, my energy, focus, and mood had shifted dramatically. Small habits, massive results — that\'s the compounding magic of a structured morning.',
            category: 'Life',
            date: new Date(Date.now() - 172800000).toISOString(),
            author: 'Admin'
        },
        {
            id: '4',
            title: 'The Art of Slow Living in a Fast World',
            content: 'We\'ve been conditioned to equate busyness with productivity and speed with success. But what if slowing down is actually the most radical act of self-care? Slow living isn\'t about doing less — it\'s about doing things with intention. It means savouring your morning tea instead of gulping it. Choosing one deep conversation over ten shallow ones. Walking instead of rushing. In the slowness, you find clarity, creativity, and genuine connection with the life you\'re actually living.',
            category: 'Life',
            date: new Date(Date.now() - 259200000).toISOString(),
            author: 'Admin'
        },
        {
            id: '5',
            title: 'How to Study Smarter, Not Harder',
            content: 'The students who consistently top their class rarely study the longest hours — they study with better strategies. Active recall — testing yourself instead of re-reading — strengthens memory retention by up to 50%. Spaced repetition spreads study sessions over days rather than cramming the night before. The Pomodoro Technique — 25 minutes focused, 5 minute break — prevents mental fatigue. Pair these with a distraction-free environment, proper sleep, and hydration, and you\'ve built a winning academic system.',
            category: 'Study',
            date: new Date(Date.now() - 345600000).toISOString(),
            author: 'Admin'
        },
        {
            id: '6',
            title: 'Building Unbreakable Confidence from Zero',
            content: 'Confidence isn\'t something some people are born with and others aren\'t — it\'s a skill you build through action. The secret? Start small. Do one uncomfortable thing per day: speak up in a meeting, introduce yourself to a stranger, take on a challenging task at work. Each small win deposits confidence into your mental bank account. Over time, your brain learns "I can handle hard things." That belief, repeated daily through consistent action, becomes unbreakable. Confidence is courage practised.',
            category: 'Self-Improvement',
            date: new Date(Date.now() - 432000000).toISOString(),
            author: 'Admin'
        },
        {
            id: '7',
            title: 'The Power of Saying No and Protecting Your Energy',
            content: 'Every time you say yes to something that drains you, you say no to something that could grow you. Learning to decline gracefully is one of the most important life skills no one teaches us in school. "No" is a complete sentence — you don\'t owe exhaustive explanations. Start by identifying your core priorities, then measure every request against them. If it doesn\'t serve your goals or values, it\'s a polite but firm no. Your energy is your most valuable resource. Guard it fiercely.',
            category: 'Self-Improvement',
            date: new Date(Date.now() - 518400000).toISOString(),
            author: 'Admin'
        },
        {
            id: '8',
            title: '10 Quick Healthy Breakfast Ideas Under 10 Minutes',
            content: 'Skipping breakfast costs you more than you think — lower energy, poor focus, and worse food choices by midday. But who has time to cook an elaborate meal on a busy morning? These 10 breakfasts take under 10 minutes: overnight oats with berries, avocado toast with a soft-boiled egg, Greek yogurt parfait with granola, banana peanut butter wrap, chia pudding, veggie omelette, whole grain toast with cottage cheese, a protein smoothie, fruit and nut bowl, and a quick quinoa bowl. Prep, fuel, conquer.',
            category: 'Food',
            date: new Date(Date.now() - 604800000).toISOString(),
            author: 'Admin'
        },
        {
            id: '9',
            title: 'The Ultimate Guide to Pakistani Street Food',
            content: 'Pakistan\'s street food culture is one of the most vibrant and flavorful in the world. From the smoky sizzle of Lahori chargha to the tangy bite of Karachi\'s dahi puri, every city has its own culinary identity. Islamabad\'s Melody Market offers seekh kebabs that melt in the mouth. Peshawar\'s chapli kebab, cooked in copper karahis, is legendary. And no street food journey is complete without steaming nihari with glistening naan in the early morning hours. This is food culture at its most soulful.',
            category: 'Food',
            date: new Date(Date.now() - 691200000).toISOString(),
            author: 'Admin'
        },
        {
            id: '10',
            title: 'Hidden Gems of Southeast Asia You Must Visit',
            content: 'Beyond Bali\'s temples and Bangkok\'s markets, Southeast Asia hides extraordinary destinations most tourists never discover. Kampot, Cambodia — a sleepy riverside town with crumbling French colonial buildings and the world\'s finest pepper. Vang Vieng, Laos — karst mountains, blue lagoons, and a pace of life so slow it\'s meditative. El Nido may be famous, but the untouched islands nearby are where the real magic lives. Step off the tourist trail and the region reveals its most extraordinary self.',
            category: 'Travel',
            date: new Date(Date.now() - 777600000).toISOString(),
            author: 'Admin'
        },
        {
            id: '11',
            title: 'Budget Travel: How to Explore Europe for Less',
            content: 'Europe on a shoestring isn\'t just possible — it\'s how you truly experience it. Skip expensive hotels for hostels or Couchsurfing. Travel by Flixbus or Eurail for a fraction of airfare. Eat like a local: market lunches, bakery breakfasts, supermarket dinners. Explore free museums in London (Natural History), Berlin, and Paris. Book flights 6–8 weeks ahead and use Google Flights to spot the cheapest days. With a flexible mindset and €40–50 a day, Europe opens up completely — cafes, history, art and all.',
            category: 'Travel',
            date: new Date(Date.now() - 864000000).toISOString(),
            author: 'Admin'
        },
        {
            id: '12',
            title: 'Why Sleep is Your Greatest Performance Superpower',
            content: 'Elite athletes, Fortune 500 CEOs, and Nobel laureates share one secret habit: they protect their sleep fiercely. During deep sleep, your brain consolidates memories, your muscles repair, and your immune system recharges. Chronic sleep deprivation — even 6 hours instead of 8 — impairs cognitive function equivalent to being mildly drunk. Want better decisions, sharper creativity, stronger athletic output, and a longer life? Go to bed 30 minutes earlier tonight. It\'s the highest ROI health investment you can make — and it\'s free.',
            category: 'Health',
            date: new Date(Date.now() - 950400000).toISOString(),
            author: 'Admin'
        },
        {
            id: '13',
            title: 'A Beginner\'s Complete Guide to Daily Meditation',
            content: 'Meditation doesn\'t require monks, mountain caves, or hours of silence. It requires five minutes and a willingness to observe your own mind without judgement. Start simply: sit comfortably, close your eyes, and focus on your breath. When thoughts arise — and they will — gently return your attention to your breathing. That gentle return IS the practice. Over weeks, you\'ll notice better emotional regulation, reduced anxiety, sharper focus, and a quiet but real sense of inner calm that carries through even your most chaotic days.',
            category: 'Health',
            date: new Date(Date.now() - 1036800000).toISOString(),
            author: 'Admin'
        },
        {
            id: '14',
            title: 'How to Start Investing with Just $100',
            content: 'The biggest investing myth is that you need significant capital to begin. You don\'t. With $100, you can open a fractional shares account and own pieces of Apple, Tesla, or Amazon. Index funds — which track the entire market — are beginner-friendly and historically return 7–10% annually. Apps like Robinhood, Acorns, and Stash make it effortless. The key isn\'t the starting amount — it\'s starting early and being consistent. Your $100 planted today, with compounding, could be thousands in a decade. Start now.',
            category: 'Finance',
            date: new Date(Date.now() - 1123200000).toISOString(),
            author: 'Admin'
        },
        {
            id: '15',
            title: 'The Simple Budgeting System That Actually Works',
            content: 'Most budgets fail not because of math but because they\'re too complicated to maintain. The 50/30/20 rule is beautifully simple: 50% of income goes to needs (rent, food, utilities), 30% to wants (dining, subscriptions, entertainment), and 20% to savings and debt repayment. Track it weekly with a simple spreadsheet or free apps like YNAB or Mint. Once savings become automatic — a standing order to a separate account — you stop relying on willpower and start building wealth passively. Simple beats perfect every time.',
            category: 'Finance',
            date: new Date(Date.now() - 1209600000).toISOString(),
            author: 'Admin'
        },
        {
            id: '16',
            title: 'How to Build Your Personal Brand Online in 2026',
            content: 'Your personal brand is your reputation in digital form — and in today\'s creator economy, it\'s one of your most valuable professional assets. Start by identifying your niche: what unique combination of knowledge, perspective, and personality do you bring? Then choose one or two platforms where your audience lives and show up consistently. LinkedIn for professional thought leadership, Instagram for visual storytelling, YouTube for deep expertise. Authenticity beats perfection every single time. Real stories and honest insight build the trust that turns followers into opportunities.',
            category: 'Business',
            date: new Date(Date.now() - 1296000000).toISOString(),
            author: 'Admin'
        },
        {
            id: '17',
            title: 'Why Reading Books Changes Your Brain Forever',
            content: 'Something remarkable happens when you read deeply: your brain literally rewires itself. Neuroscientists have found that sustained reading strengthens the neural pathways associated with empathy, analytical thinking, and language processing. Unlike scrolling social media — which delivers fragmented, shallow information — reading long-form narratives forces your brain to build mental models, track complex ideas, and inhabit other minds entirely. Just 20 pages a day equals 12–15 books per year. Over a decade, that\'s 120–150 worlds explored. Read your way to a richer life.',
            category: 'Culture',
            date: new Date(Date.now() - 1382400000).toISOString(),
            author: 'Admin'
        },
        {
            id: '18',
            title: 'Top 10 Movies That Will Genuinely Inspire You',
            content: 'Some films don\'t just entertain — they shift something permanently inside you. "The Pursuit of Happyness" reminds you that persistence outlasts circumstance. "Dead Poets Society" makes you want to seize every day. "The Social Network" makes you want to build something. "Soul" asks profound questions about life\'s purpose that linger for weeks. "Hidden Figures" shows that talent meets no boundary. Whether you need motivation, comfort, or perspective, these films deliver. Great cinema is a mirror — and sometimes we need to see ourselves differently.',
            category: 'Entertainment',
            date: new Date(Date.now() - 1468800000).toISOString(),
            author: 'Admin'
        },
        {
            id: '19',
            title: 'The Mental Game: How Athletes Stay Focused Under Pressure',
            content: 'When the game is on the line, the difference between champions and runners-up is rarely physical — it\'s mental. Elite athletes use visualisation: vividly imagining success before the moment arrives, wiring the brain for performance. They practise controlled breathing to regulate adrenaline. They use strategic self-talk — positive, present-tense phrases that redirect attention from fear to focus. Sports psychologists work with Olympians, Premier League players, and Grand Slam champions to build exactly these skills. The great news? Every single one is learnable by anyone.',
            category: 'Sports',
            date: new Date(Date.now() - 1555200000).toISOString(),
            author: 'Admin'
        },
        {
            id: '20',
            title: 'How Music Affects Your Mood and Productivity',
            content: 'Music is one of the few things that activates every area of the brain simultaneously. Upbeat tracks at 120–140 BPM trigger dopamine release, elevating mood and motivation almost instantly. Classical music — particularly Bach and Mozart — has been linked to improved spatial reasoning and sustained focus. Lo-fi hip hop\'s consistent, unobtrusive beats create an ideal background for study and deep work. Meanwhile, nature sounds reduce cortisol and promote calm. The playlist you choose isn\'t just background entertainment — it\'s an active tool for shaping your mental state.',
            category: 'Music',
            date: new Date(Date.now() - 1641600000).toISOString(),
            author: 'Admin'
        }
    ];

    // ── Init (version-aware reset) ─────────────────────────────────────────
    const initStorage = () => {
        const storedVersion = localStorage.getItem('blog_version');
        if (storedVersion !== STORAGE_VERSION) {
            // Keep any user-created posts (id > 20), merge with fresh defaults
            const existing = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
            const userPosts = existing.filter(p => !defaultPosts.find(d => d.id === p.id));
            localStorage.setItem(STORAGE_KEY, JSON.stringify([...userPosts, ...defaultPosts]));
            localStorage.setItem('blog_version', STORAGE_VERSION);
        }
    };

    const getAllPosts = () => {
        const data = localStorage.getItem(STORAGE_KEY);
        return data ? JSON.parse(data) : [];
    };

    const getPostById = (id) => {
        const posts = getAllPosts();
        return posts.find(post => post.id === id);
    };

    const addPost = (post) => {
        const posts = getAllPosts();
        const newPost = {
            ...post,
            id: Date.now().toString(),
            date: new Date().toISOString()
        };
        posts.unshift(newPost);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(posts));
        return newPost;
    };

    const updatePost = (updatedPost) => {
        const posts = getAllPosts();
        const index = posts.findIndex(p => p.id === updatedPost.id);
        if (index !== -1) {
            posts[index] = { ...posts[index], ...updatedPost };
            localStorage.setItem(STORAGE_KEY, JSON.stringify(posts));
            return true;
        }
        return false;
    };

    const deletePost = (id) => {
        const posts = getAllPosts();
        localStorage.setItem(STORAGE_KEY, JSON.stringify(posts.filter(p => p.id !== id)));
    };

    const searchPosts = (query) => {
        if (!query.trim()) return getAllPosts();
        const posts = getAllPosts();
        const lowerQuery = query.toLowerCase();
        return posts.filter(post =>
            post.title.toLowerCase().includes(lowerQuery) ||
            post.content.toLowerCase().includes(lowerQuery) ||
            post.category.toLowerCase().includes(lowerQuery)
        );
    };

    const filterPostsByCategory = (category) => {
        const posts = getAllPosts();
        if (!category || category === 'All') return posts;
        return posts.filter(post => post.category === category);
    };

    return {
        initStorage,
        getAllPosts,
        getPostById,
        addPost,
        updatePost,
        deletePost,
        searchPosts,
        filterPostsByCategory
    };
})();
