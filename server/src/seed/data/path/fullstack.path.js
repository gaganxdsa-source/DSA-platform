/** Full Stack track. The videos are made for this app and live in Google Drive > Full Stack. */
export const fullStackSteps = [
  {
    slug: 'fs-how-the-web-works',
    track: 'fullstack',
    order: 1,
    level: 'Intermediate',
    title: 'Lesson 01: How the web really works',
    goal: 'Explain what happens between pressing Enter on a URL and seeing pixels, and use it to find performance problems.',
    blocks: [
      {
        type: 'analogy',
        title: 'The memory story: a flat-pack wardrobe',
        text: `You order a flat-pack wardrobe.
1. FIND: look up the warehouse address = DNS
2. CONNECT: phone the warehouse and agree a secret code word = TCP + TLS
3. ASK: place the order, the truck brings the boxes = HTTP request and response
4. BUILD: open the boxes and assemble the furniture = the browser parses HTML, CSS and JS
5. DRAW: place it in the room and paint it = layout, paint, composite

Say it out loud: Find, Connect, Ask, Build, Draw.`,
      },
      {
        type: 'recipe',
        title: 'Step 1 and 2: find and connect',
        text: `DNS turns a name into an IP address. The browser checks its cache, then the OS, then the ISP resolver; if nobody knows, the resolver asks the root servers, then the .com servers, then the site's authoritative server. The answer carries a TTL (how long to remember it).

TCP opens a connection with a three-way handshake (SYN, SYN-ACK, ACK), then TLS agrees keys and checks the server's certificate, so everything is encrypted. Every round trip across the world costs around 100 ms, so reuse connections (keep-alive). HTTP/2 lets many requests share one connection; HTTP/3 runs over QUIC (UDP) and combines the handshakes. A CDN shortens the distance.`,
      },
      {
        type: 'recipe',
        title: 'Step 3: ask (HTTP)',
        text: `A request has a method (GET, POST...), a path, headers (cookies, language) and sometimes a body. It may pass a CDN, load balancer, app server, cache and database. The response has a status (200 ok, 301 redirect, 404 not found, 500 server error), headers and a body.

Caching headers are the most powerful: Cache-Control says how long a copy stays fresh; ETag lets the browser ask "has this changed?" and the server can answer 304 Not Modified with no body. Compression (gzip or Brotli) shrinks text by 70% or more.`,
      },
      {
        type: 'recipe',
        title: 'Step 4 and 5: build and draw',
        text: `HTML becomes the DOM, CSS becomes the CSSOM, and together they give the render tree (visible elements with their final styles). A plain script tag blocks the parser and CSS blocks first paint, so load scripts with defer or type="module" and keep critical CSS small. The preload scanner looks ahead and fetches files early.

Then layout (size and position, also called reflow), paint (colours, text, images into layers) and composite (the GPU stacks the layers). 60 fps leaves 16 ms per frame, so animate transform and opacity (composite only) and avoid changing sizes in a loop (layout thrashing).`,
      },
      {
        type: 'recipe',
        title: 'Core Web Vitals: 2.5, 200, 0.1',
        text: `- LCP (Largest Contentful Paint) under 2.5 s: "looks loaded"
- INP (Interaction to Next Paint) under 200 ms: "instantly responds"
- CLS (Cumulative Layout Shift) under 0.1: "calm layout"

Measure with the browser DevTools: Network (waterfall), Performance (timeline, long tasks) and Lighthouse (score and fixes). Measure, fix, measure again.`,
      },
      {
        type: 'code',
        title: 'The journey in code',
        lang: 'html',
        code: `<head>
  <link rel="preconnect" href="https://cdn.example.com">   <!-- saves Find + Connect -->
  <link rel="stylesheet" href="/critical.css">
  <script src="/app.js" defer></script>                    <!-- Build is never blocked -->
  <link rel="preload" as="image" href="/hero.avif">        <!-- main content appears early -->
</head>
<img src="/hero.avif" width="1200" height="600" alt="Hero"> <!-- reserved space: no layout shift -->`,
      },
      {
        type: 'recipe',
        title: 'The Full Stack Dev Lab roadmap',
        text: `Part 1, modern front end: the browser, JavaScript internals, TypeScript, React, rendering strategies (CSR, SSR, SSG), performance.
Part 2, back end: API design, Node.js, databases, authentication, caching, queues, real time.
Part 3, quality and delivery: testing, Git and CI/CD, Docker, security, monitoring.
Part 4, the new world: working with AI, and a capstone project that ships a real product.

Next lesson: JavaScript under the hood (event loop, closures, promises, async).`,
      },
      {
        type: 'tip',
        title: 'Recall drill',
        text: `Open any website, record a performance profile in DevTools and find the five steps in the timeline. Then, on a blank page tomorrow, write the five steps and one phrase for each.`,
      },
    ],
    mistakes: [
      'Loading a big script in the head without defer, so nothing paints until it has run.',
      'Images without width and height, so the layout jumps while loading.',
      'Optimising by guesswork instead of reading the Network and Performance tabs.',
    ],
    watch: [['Lesson 01 - How the Web Really Works', 'Full Stack Lesson 1 · about 11 minutes', 'Full Stack']],
    challenges: [],
  },
  {
    slug: 'fs-js-under-the-hood',
    track: 'fullstack',
    order: 2,
    level: 'Intermediate',
    title: 'Lesson 02: JavaScript under the hood',
    goal: 'Predict the order of async code using the event loop, and explain closures, promises and memory leaks.',
    blocks: [
      {
        type: 'analogy',
        title: 'The memory story: a restaurant with one chef',
        text: `JavaScript is a restaurant with exactly one chef.
1. STACK: the chef's cutting board, one dish at a time (the call stack)
2. HELPERS: ovens and timers work on their own (Web APIs, libuv in Node)
3. QUEUE: finished jobs wait as order tickets (task queue: timers, clicks, network)
4. VIP LANE: promise results always go first (microtask queue)
5. LOOP: a waiter hands the chef the next ticket when he is free (the event loop)

One chef, who never waits.`,
      },
      {
        type: 'recipe',
        title: 'The event loop in one line',
        text: `Run ONE task until the stack is empty, then run ALL microtasks, then maybe paint, then take the next task. Repeat.

That is why Promise.then always beats setTimeout(fn, 0). If microtasks keep adding microtasks, the page is starved.`,
      },
      {
        type: 'code',
        title: 'Puzzle: predict the order',
        lang: 'js',
        code: `console.log('A');
setTimeout(() => console.log('B'), 0);
Promise.resolve().then(() => console.log('C'));
console.log('D');
// A D C B   (sync first, then the VIP lane, then the task queue)`,
      },
      {
        type: 'recipe',
        title: 'Never block the chef',
        text: `A task over 50 ms is a long task and users feel it as lag (INP). Big loops, huge JSON.parse and heavy maths freeze clicks and painting. Fix it by chunking work and yielding, moving it to a Web Worker (a second chef), or doing it on the server. In Node one blocking call freezes every user.`,
      },
      {
        type: 'code',
        title: 'Closures: the backpack',
        lang: 'js',
        code: `function makeCounter() {
  let count = 0;          // lives in the backpack
  return () => ++count;
}
const next = makeCounter();
next(); // 1
next(); // 2

// trap: var shares one variable, let gives each turn its own backpack
for (var i = 0; i < 3; i++) setTimeout(() => console.log(i)); // 3 3 3
for (let j = 0; j < 3; j++) setTimeout(() => console.log(j)); // 0 1 2`,
      },
      {
        type: 'recipe',
        title: 'Promises, async/await and memory',
        text: `A promise is pending, then fulfilled or rejected, once. await pauses only your function. Use Promise.all to overlap independent waits, allSettled when you want every result, race for timeouts, and always handle errors.

The garbage collector uses mark and sweep from the roots. A leak is memory you can still reach by accident: forgotten timers and listeners, growing caches, detached DOM nodes, closures holding big objects. Find them with DevTools heap snapshots.`,
      },
      {
        type: 'code',
        title: 'Everything together',
        lang: 'js',
        code: `async function loadDashboard(id) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 5000);
  try {
    const [user, orders] = await Promise.all([
      fetch(\`/api/users/\${id}\`, { signal: ctrl.signal }),
      fetch(\`/api/users/\${id}/orders\`, { signal: ctrl.signal }),
    ]);
    return { user, orders };
  } catch (err) {
    console.error('failed', err);
    throw err;
  } finally {
    clearTimeout(timer);
  }
}`,
      },
      {
        type: 'tip',
        title: 'Recall drill',
        text: `Take any async snippet, predict the output order on paper, then run it. Tomorrow, write the five pieces (stack, helpers, queue, VIP lane, loop) from memory. Next lesson: TypeScript in the real world.`,
      },
    ],
    mistakes: [
      'Expecting setTimeout(fn, 0) to run before a promise callback.',
      'Running a heavy loop on the main thread and wondering why clicks lag.',
      'Awaiting independent requests one by one instead of using Promise.all.',
      'Never removing timers and event listeners, which leaks memory.',
    ],
    watch: [['Lesson 02 - JavaScript Under the Hood', 'Full Stack Lesson 2 · about 10 minutes', 'Full Stack']],
    challenges: [],
  },
  {
    slug: 'fs-typescript',
    track: 'fullstack',
    order: 3,
    level: 'Intermediate',
    title: 'Lesson 03: TypeScript in the real world',
    goal: 'Model data with types, unions and generics, and validate untrusted data at the border so types match reality.',
    blocks: [
      {
        type: 'analogy',
        title: 'The memory story: an airport',
        text: `TypeScript is an airport and your data is a passenger.
1. PASSPORT: the shape of the data (interfaces, type aliases, inference)
2. TICKET: one route out of several (union types, tagged unions)
3. SCANNER: look closer and decide what it really is (narrowing, type guards, never)
4. LUGGAGE: a cart that holds anything but remembers what is inside (generics)
5. CUSTOMS: never trust a passport unchecked (runtime validation, e.g. Zod)

The airport exists only before takeoff: types are erased when the code runs.`,
      },
      {
        type: 'code',
        title: 'Shapes and tagged unions',
        lang: 'ts',
        code: `interface User {
  id: number;
  name: string;
  email?: string;            // optional
  readonly createdAt: Date;  // cannot be changed
}
type Status = 'pending' | 'paid' | 'failed';

// Model states as a tagged union: impossible states cannot be written
type Req =
  | { state: 'loading' }
  | { state: 'success'; data: User[] }
  | { state: 'error'; message: string };`,
      },
      {
        type: 'code',
        title: 'Narrowing with exhaustiveness',
        lang: 'ts',
        code: `function render(r: Req) {
  switch (r.state) {
    case 'loading': return 'Loading…';
    case 'success': return r.data.length + ' users';   // data exists here
    case 'error':   return r.message;
    default: {
      const _never: never = r;   // add a new state and the build breaks
      return _never;
    }
  }
}`,
      },
      {
        type: 'code',
        title: 'Generics and utility types',
        lang: 'ts',
        code: `function first<T>(items: T[]): T | undefined { return items[0]; }

function byId<T extends { id: number }>(xs: T[], id: number) {
  return xs.find((x) => x.id === id);
}

type ApiResponse<T> = { data: T; error: string | null };

type UserUpdate = Partial<User>;          // every field optional
type PublicUser = Omit<User, 'password'>; // drop a field
type Counts = Record<Status, number>;     // lookup with known keys`,
      },
      {
        type: 'code',
        title: 'Customs: validate at the border',
        lang: 'ts',
        code: `import { z } from 'zod';

const Order = z.object({ id: z.string(), total: z.number() });
type Order = z.infer<typeof Order>;   // the static type, for free

async function getJson<T>(url: string, schema: z.ZodType<T>): Promise<T> {
  const res = await fetch(url);
  if (!res.ok) throw new Error('HTTP ' + res.status);
  return schema.parse(await res.json());   // throws if the data lies
}

const orders = await getJson('/api/orders', z.array(Order)); // Order[]`,
      },
      {
        type: 'recipe',
        title: 'Settings and habits',
        text: `- Turn on "strict": true in tsconfig. Consider noUncheckedIndexedAccess too.
- Prefer unknown to any: it accepts anything but forces a check before use.
- as const keeps literals narrow; satisfies checks a value against a type without widening it.
- "as User" is a promise, not a check. Parse untrusted data (network, forms, storage) instead.`,
      },
      {
        type: 'tip',
        title: 'Recall drill',
        text: `Take one API call in your project, write its Zod schema and infer the type. Tomorrow, write the five pieces (passport, ticket, scanner, luggage, customs) from memory. Next lesson: React, the mental model.`,
      },
    ],
    mistakes: [
      'Using any to silence an error, which switches the checker off for everything it touches.',
      'Using boolean flags (isLoading, error?, data?) instead of a tagged union.',
      'Trusting "as SomeType" on data from the network instead of validating it.',
      'Forgetting that types are erased, so nothing is checked at runtime.',
    ],
    watch: [['Lesson 03 - TypeScript in the Real World', 'Full Stack Lesson 3 · about 10 minutes', 'Full Stack']],
    challenges: [],
  },
  {
    slug: 'fs-react-mental-model',
    track: 'fullstack',
    order: 4,
    level: 'Intermediate',
    title: 'Lesson 04: React, the mental model',
    goal: 'Think of the UI as a function of state, and place props, state, effects and server work where they belong.',
    blocks: [
      {
        type: 'analogy',
        title: 'The memory story: a theatre',
        text: `A React app is a theatre play and the screen is the stage. UI = f(state).
1. PROPS: lines handed down by the director, read-only
2. STATE: an actor's private notebook; when it changes the scene is replayed
3. RENDER: replaying is cheap, React diffs old vs new and changes only what differs
4. EFFECTS: the stage crew works backstage (network, timers, listeners) and cleans up
5. SERVER: part of the set is built in the factory (Server Components); only live actors run in the browser`,
      },
      {
        type: 'code',
        title: 'Props and state',
        lang: 'jsx',
        code: `function Card({ title, children }) {            // props flow down
  return <section><h2>{title}</h2>{children}</section>;
}

const [count, setCount] = useState(0);
setCount(count + 1);       // schedules a render
setCount(c => c + 1);      // safe: uses the latest value
// never: items.push(x); setItems(items)
setItems([...items, x]);   // new array so React sees the change`,
      },
      {
        type: 'recipe',
        title: 'Render, keys and re-renders',
        text: `Render = calling your component to get a description of the screen. React compares it with the previous one (reconciliation) and updates only the differences.
- Use stable keys (a database id), not the array index, in lists.
- A component renders again when its state, its props or its parent change. It is usually fast; measure before optimising.
- If it is slow: memo / useMemo / useCallback, or move the state closer to where it is used. The React Compiler can add much of this automatically.`,
      },
      {
        type: 'code',
        title: 'Effects: sync with the outside, then clean up',
        lang: 'jsx',
        code: `useEffect(() => {
  const ctrl = new AbortController();
  fetch(\`/api/users/\${id}\`, { signal: ctrl.signal })
    .then((r) => r.json()).then(setUser);
  return () => ctrl.abort();   // cleanup: before the next run and on unmount
}, [id]);                       // re-run only when id changes ([] = once)

// You might not need an effect:
//  derived value -> compute during render
//  response to a click -> event handler`,
      },
      {
        type: 'recipe',
        title: 'Where should state live? A ladder',
        text: `Take the lowest step that works:
1. Local state in the component
2. Lift it up to the closest common parent
3. Context for slow-changing values (theme, current user); every consumer re-renders
4. A small store (Zustand, Redux Toolkit) for complex shared client state
5. Server data is a cache, not client state: use TanStack Query / SWR
6. Shareable state (filters, page) belongs in the URL`,
      },
      {
        type: 'recipe',
        title: 'Server Components and React 19',
        text: `Server Components run only on the server, can read the database directly and ship zero JavaScript. Client Components ('use client') can have state, effects and handlers; everything they import joins the browser bundle. Keep most of the tree on the server and push 'use client' down to small interactive leaves (a like button).
React 19 adds actions for forms with pending state, the use() hook for promises and context, and useOptimistic. Frameworks like Next.js wire it all together (next lesson).`,
      },
      {
        type: 'tip',
        title: 'Recall drill',
        text: `Take one component you wrote and list its props, its state and its effects; delete any effect you do not need. Tomorrow, write the five pieces (props, state, render, effects, server) from memory. Next lesson: rendering strategies.`,
      },
    ],
    mistakes: [
      'Mutating state directly (push, assignment) so React cannot see the change.',
      'Using an effect to compute a value that could be derived during render.',
      'Using the array index as a key in a list that can reorder.',
      'Treating server data as client state instead of using a cache library.',
      'Forgetting cleanup in effects, so old requests and listeners pile up.',
    ],
    watch: [['Lesson 04 - React the Mental Model', 'Full Stack Lesson 4 · about 10 minutes', 'Full Stack']],
    challenges: [],
  },
  {
    slug: 'fs-rendering-strategies',
    track: 'fullstack',
    order: 5,
    level: 'Intermediate',
    title: 'Lesson 05: Rendering strategies',
    goal: 'Choose between CSR, SSR, SSG, ISR and streaming for each page, and explain hydration.',
    blocks: [
      {
        type: 'analogy',
        title: 'The memory story: a bakery',
        text: `Your site is a bakery and each page is a loaf. The question: where and when is the HTML made?
1. DOUGH KIT = CSR (client-side rendering): the browser builds the page; blank at first
2. BAKED TO ORDER = SSR (server-side rendering): built on every request; fresh but the customer waits
3. STOCKED SHELF = SSG (static generation): built once at build time, served from a CDN
4. RESTOCK = ISR (incremental regeneration): a static shelf that refills itself
5. COURSES = streaming: HTML sent in pieces; Suspense shows the shell first`,
      },
      {
        type: 'recipe',
        title: 'Strengths and weaknesses',
        text: `CSR: instant navigation after load, cheap hosting; slow first paint on weak phones, weak SEO and link previews, big bundle. Good for dashboards and apps behind a login.
SSR: real content before the JS loads, fresh and personalised data (cookies); the server works on every request and one slow query blocks the response.
SSG: no server work at request time, fastest and cheapest; only as fresh as the last build, long builds for huge sites. Good for marketing, docs, blogs.
ISR: static speed with refresh. Time-based (revalidate: 60) or on demand (revalidateTag). Pattern: stale-while-revalidate.
Streaming: send the shell immediately and stream slow parts in; improves TTFB and LCP.`,
      },
      {
        type: 'recipe',
        title: 'Hydration',
        text: `Server HTML is only a picture. Hydration downloads the JS, rebuilds the component tree and attaches event handlers. Until it finishes, the page looks ready but ignores taps. The server and client markup must match (never render Math.random() or the current time directly). Reduce the cost with Server Components (no JS for static parts), selective hydration and islands (Astro).`,
      },
      {
        type: 'recipe',
        title: 'How to choose',
        text: `Ask three questions per page:
1. Same for everyone? Static or incremental.
2. Per user or per request? Server per request, or client behind a login.
3. Slow or made of independent parts? Stream with Suspense.
A product page can be a static shell, a fresh price, streamed reviews and a client-side cart. Choose per page, even per component.`,
      },
      {
        type: 'code',
        title: 'The levers in Next.js (App Router)',
        lang: 'tsx',
        code: `// app/products/page.tsx
export const revalidate = 60;          // ISR: refresh at most every 60 s

export default async function Products() {
  const items = await getProducts();   // runs on the server, no client JS
  return (
    <>
      <List items={items} />
      <Suspense fallback={<Skeleton />}>
        <Reviews />                    {/* streamed in later */}
      </Suspense>
      <AddToCart />                    {/* 'use client' leaf */}
    </>
  );
}
// after an edit: revalidateTag('products')   // on-demand refresh
// reading cookies() / headers() / searchParams makes a page dynamic`,
      },
      {
        type: 'tip',
        title: 'Recall drill',
        text: `List your app's pages and label each with its best strategy. Tomorrow, write the five bakery pieces (dough kit, baked to order, stocked shelf, restock, courses) from memory. Next lesson: web performance.`,
      },
    ],
    mistakes: [
      'Using client-side rendering for public content that needs SEO and fast first paint.',
      'Server-rendering every request for pages that are identical for everyone.',
      'Rendering random values or the current time in markup, causing hydration mismatches.',
      'Wrapping the whole page in one Suspense boundary instead of independent slow parts.',
    ],
    watch: [['Lesson 05 - Rendering Strategies', 'Full Stack Lesson 5 · about 10 minutes', 'Full Stack']],
    challenges: [],
  },
  {
    slug: 'fs-web-performance',
    track: 'fullstack',
    order: 6,
    level: 'Intermediate',
    title: 'Lesson 06: Web performance',
    goal: 'Measure a page with Core Web Vitals, find the biggest cause of slowness and fix it in the right order.',
    blocks: [
      {
        type: 'analogy',
        title: 'The memory story: a racing team',
        text: `Your website is a racing car and you run the team.
1. STOPWATCH = measure: Core Web Vitals from real users
2. WEIGHT = ship less JavaScript
3. TYRES = caching: spares wait next to the track (browser cache, CDN)
4. BODYWORK = images and fonts, the biggest thing people see
5. DRIVER = the main thread: one person who must stay free to react`,
      },
      {
        type: 'recipe',
        title: 'The three numbers',
        text: `- LCP (Largest Contentful Paint): 2.5 s or less. Loading.
- INP (Interaction to Next Paint): 200 ms or less. Responsiveness.
- CLS (Cumulative Layout Shift): 0.1 or less. Stability.
Each one must be met by 75% of visits. Lab tools (Lighthouse, DevTools) are for debugging; field data (Search Console, the web-vitals library) is the truth. Lighthouse cannot measure INP on a page load; it reports Total Blocking Time as a stand-in.`,
      },
      {
        type: 'recipe',
        title: 'LCP has four parts',
        text: `1. Time to first byte: fix with a CDN, caching or static pages
2. Load delay: how long until the browser discovers the image (never lazy load it)
3. Load time: the download itself, so use smaller files
4. Render delay: blocking CSS or JavaScript hides an image that has already arrived
Find the longest part and fix that one first.`,
      },
      {
        type: 'code',
        title: 'Four small changes',
        lang: 'jsx',
        code: `// 1. Hero image: sized, modern format, first in line (React spells it fetchPriority)
<img src="/hero.avif" width="1200" height="600" fetchPriority="high" alt="Spring sale" />

// 2. Heavy chart: not in the first bundle
const Chart = lazy(() => import('./Chart'));

// 3. Server: hashed files for a year, HTML checked every time
res.set('Cache-Control', 'public, max-age=31536000, immutable'); // app.9f3c1a.js
res.set('Cache-Control', 'no-cache');                            // index.html

// 4. Long loop: let taps in (with a fallback for browsers without scheduler.yield)
const pause = () => globalThis.scheduler?.yield?.() ?? new Promise((r) => setTimeout(r));
for (const [i, row] of rows.entries()) {
  work(row);
  if (i % 200 === 0) await pause();
}`,
      },
      {
        type: 'recipe',
        title: 'Keep the main thread free',
        text: `An interaction = waiting for the thread + your handler + painting. A task over 50 ms is a long task: split it and yield.
- Show feedback first, do heavy work after (startTransition in React)
- Render only the visible rows of long lists
- Move heavy calculations to a web worker
- Audit third-party scripts: chat widgets, trackers and ads run on the same thread`,
      },
      {
        type: 'recipe',
        title: 'The right order at work',
        text: `1. Field data: which vital fails, on which pages?
2. Reproduce in the lab with a slowed CPU and network
3. Fix the single biggest cause, then measure again
4. Protect the win with a performance budget in CI`,
      },
      {
        type: 'tip',
        title: 'Recall drill',
        text: `Run Lighthouse on your own project, find the LCP element and make it faster. Tomorrow, write the five pieces (stopwatch, weight, tyres, bodywork, driver) and the three numbers from memory. Next lesson: CSS architecture, design systems and accessibility.`,
      },
    ],
    mistakes: [
      'Lazy loading the hero image, which delays the most important download.',
      'Optimising from your own fast laptop instead of real user data.',
      'Caching index.html for a long time, so users stay on an old version after a deploy.',
      'Leaving out width and height on images, so the layout jumps.',
      'Adding memo everywhere before measuring where the time goes.',
    ],
    watch: [['Lesson 06 - Web Performance', 'Full Stack Lesson 6 · about 9 minutes', 'Full Stack']],
    challenges: [],
  },
  {
    slug: 'fs-css-that-scales',
    track: 'fullstack',
    order: 7,
    level: 'Intermediate',
    title: 'Lesson 07: CSS that scales',
    goal: 'Organise styles so a change never breaks another page, build a small design system and make it usable by everyone.',
    blocks: [
      {
        type: 'analogy',
        title: 'The memory story: a growing city',
        text: `Your styles are a city and you are the planner.
1. RULEBOOK = the cascade: who wins when two rules disagree
2. DISTRICTS = scoping: styles stay where they belong
3. PAINT = design tokens: every colour and space has a name
4. HOUSES = components: built once, reused everywhere
5. RAMPS = accessibility: every person can get in`,
      },
      {
        type: 'recipe',
        title: 'The cascade: who wins',
        text: `For normal author styles the browser checks, in order:
1. Layer: a later @layer beats an earlier one, however weak its selector is
2. Specificity: ID, then class, then tag
3. Source order: the last rule wins
- Styles outside every layer beat styles inside layers, so import third-party CSS into a layer.
- !important reverses the layer order, which is one more reason to avoid it.
- Inline styles beat both layered and unlayered normal rules.`,
      },
      {
        type: 'recipe',
        title: 'Scoping: pick one approach',
        text: `- BEM: a naming agreement; works while everyone follows it
- CSS Modules: the build tool makes class names unique
- Tailwind (utilities): styles live in the markup and are deleted with the component
- Runtime CSS-in-JS: costs time in the browser and fits poorly with Server Components
Modules or utilities are both good. Choose one per project.`,
      },
      {
        type: 'code',
        title: 'Layers, tokens, a button and a grid',
        lang: 'css',
        code: `@layer reset, tokens, components, utilities;

@layer tokens {
  :root {
    --blue-600: #1d4ed8;                 /* raw paint */
    --blue-300: #93c5fd;
    --color-action: var(--blue-600);     /* the job */
    --color-on-action: white;
  }
  [data-theme='dark'] {                  /* only the jobs change */
    --color-action: var(--blue-300);
    --color-on-action: #0f172a;
  }
}

@layer components {
  .btn { background: var(--color-action); color: var(--color-on-action); }
  .btn:focus-visible { outline: 3px solid var(--color-action); outline-offset: 3px; }

  /* responsive without breakpoints */
  .cards {
    display: grid;
    gap: 1rem;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 16rem), 1fr));
  }

  /* the card reacts to its parent, not to the screen */
  .card-slot { container-type: inline-size; }
  @container (min-width: 30rem) {
    .card { display: flex; }
  }
}

@media (prefers-reduced-motion: reduce) {
  * { animation: none !important; transition: none !important; }
}`,
      },
      {
        type: 'recipe',
        title: 'A design system that people use',
        text: `Design system = tokens + components + rules for using them.
- Offer a few variants (primary, danger) and sizes, not free styling
- Use a headless library (Radix, React Aria) for dialogs, menus and comboboxes
- Prefer composition (Card.Header, Card.Body) to a component with 25 props
- Show every state in Storybook: hover, focus, disabled, loading, error, long text`,
      },
      {
        type: 'recipe',
        title: 'Accessibility checklist',
        text: `1. Real HTML first: button, a, label, dialog. A clickable div has no focus, keys or role.
2. A label for every input; alt text for meaningful images; alt="" for decoration.
3. Contrast: 4.5:1 for normal text, 3:1 for large text.
4. Never colour alone: add words or an icon.
5. Keyboard: Tab reaches everything, focus is visible, Esc closes dialogs, focus returns.
6. Respect prefers-reduced-motion.
7. ARIA last: it changes what is announced and adds no behaviour.
Automated checkers find only part of the problems. Test with the keyboard and a screen reader.`,
      },
      {
        type: 'recipe',
        title: 'Fixing a messy codebase',
        text: `Do not rewrite it. In order:
1. Put all old CSS in a low layer: @layer legacy, tokens, components
2. Collect the values really used and turn them into a few tokens
3. Rebuild the most used components first: button, input, card
4. Add checks to the pipeline: style linter, accessibility checker, visual screenshots`,
      },
      {
        type: 'tip',
        title: 'Recall drill',
        text: `Put the mouse away and finish one task in your app with only the keyboard. Tomorrow, write the five pieces (rulebook, districts, paint, houses, ramps) from memory. This completes the front end part. Next lesson: REST API design.`,
      },
    ],
    mistakes: [
      'Winning a style conflict with !important or a longer selector instead of layers.',
      'Using raw colours in components, so dark mode means editing every file.',
      'Removing the focus outline without adding a better one.',
      'Making a clickable div instead of using a button.',
      'Trusting an automated accessibility score of 100 as proof that the page is accessible.',
    ],
    watch: [['Lesson 07 - CSS That Scales', 'Full Stack Lesson 7 · about 10 minutes', 'Full Stack']],
    challenges: [],
  },
  {
    slug: 'fs-rest-api-design',
    track: 'fullstack',
    order: 8,
    level: 'Intermediate',
    title: 'Lesson 08: REST API design',
    goal: 'Design an API that a stranger can use without asking: clear URLs, correct methods and codes, safe retries, paging and versions.',
    blocks: [
      {
        type: 'analogy',
        title: 'The memory story: a public library',
        text: `Your API is a library. People you have never met must find their way alone.
1. SHELVES = URLs: every thing has a clear address
2. DESK = methods: read, add, change, remove
3. STAMP = status codes and errors: every request gets a clear answer
4. CATALOGUE = lists: one page at a time
5. EDITION = versions: a new one must not destroy the old one`,
      },
      {
        type: 'recipe',
        title: 'URLs and methods',
        text: `- Plural nouns: /books, /books/42, /members/7/loans (one level down, then stop)
- Turn actions into things: POST /loans instead of POST /borrowBook
- GET reads and never changes anything
- POST creates; the server picks the address
- PUT replaces the whole thing; PATCH changes only the fields sent
- DELETE removes
Idempotent (twice = the same result as once): GET, PUT, DELETE. Not POST. PATCH depends on how you design it.`,
      },
      {
        type: 'recipe',
        title: 'Status codes worth knowing',
        text: `2xx it worked · 4xx the caller's mistake · 5xx our mistake
- 200 OK · 201 created (add a Location header) · 202 accepted, slow work · 204 nothing to send
- 400 malformed request · 401 who are you? · 403 you may not · 404 not here
- 409 conflict with the current state · 412 the version you edited is old · 422 wrong values · 429 slow down (add Retry-After)
- 500 bug · 503 temporarily unavailable
Never send 200 with an error inside.`,
      },
      {
        type: 'recipe',
        title: 'When a request arrives twice',
        text: `Networks fail after the work is done, so clients retry.
- Idempotency key: the client makes one key per payment and sends it on every retry. The server saves the key with the first answer and returns that answer again. Save the key in the same database transaction as the work, with a unique constraint, so two simultaneous requests cannot both win.
- ETag + If-Match: stops two editors from erasing each other. If the thing changed since you read it, the server answers 412.`,
      },
      {
        type: 'code',
        title: 'One error shape (problem details, RFC 9457)',
        lang: 'json',
        code: `{
  "type": "https://api.lib.dev/errors/validation",
  "title": "Some fields are wrong",
  "status": 422,
  "detail": "Fix 2 fields and try again",
  "errors": [
    { "field": "email", "code": "invalid" },
    { "field": "dueDate", "code": "in_past" }
  ],
  "requestId": "req_9k2f"
}`,
      },
      {
        type: 'code',
        title: 'List, create and errors in Express 5',
        lang: 'js',
        code: `// z = zod. Unknown fields are refused, so nobody can send role: 'admin'.
const ListQuery = z.object({
  author: z.string().max(100).optional(),
  cursor: z.string().max(200).optional(),
  limit: z.coerce.number().int().min(1).max(100).default(20),
});
const LoanInput = z.strictObject({ bookId: z.string(), dueDate: z.iso.date() });

app.get('/v1/books', async (req, res) => {
  const { author, cursor, limit } = ListQuery.parse(req.query);
  const { items, nextCursor } = await books.list({ author, cursor, limit });
  res.json({ items, nextCursor });
});

app.post('/v1/loans', requireUser, async (req, res) => {
  const input = LoanInput.parse(req.body);
  const loan = await loans.create(req.user.id, input, req.get('Idempotency-Key'));
  res.status(201).location(\`/v1/loans/\${loan.id}\`).json(toLoanView(loan));
});

// Express 5 sends rejected promises here, so routes need no try/catch
app.use((err, req, res, next) => {
  const problem = toProblem(err, req.id);
  res.status(problem.status).type('application/problem+json').json(problem);
});`,
      },
      {
        type: 'recipe',
        title: 'Lists: offset or cursor',
        text: `Every list needs a page size with a maximum, from the first day.
- Offset (?offset=100&limit=20): simple, allows page numbers. Slow on deep pages, and items repeat or vanish when data changes.
- Cursor (?cursor=...&limit=20): a bookmark, "continue after this item". Fast at any depth. Sort by a unique order, for example created date plus id.
Filters and sorting: only allowed, indexed fields.`,
      },
      {
        type: 'recipe',
        title: 'Versions and the guard',
        text: `Versions: adding an optional field or address is safe. Removing, renaming or changing meaning breaks clients and needs /v2. Run both, announce an end date, watch who still calls v1, then close it. Keep the contract in OpenAPI: docs, typed clients and tests come from it.
Guard, on every request:
1. Who are you? (401)
2. Is this yours? Check the owner of the record, not only the login
3. Is the input valid? Refuse unexpected fields
4. Too fast? (429)
On the way out, choose the fields. Never return the raw database row.`,
      },
      {
        type: 'tip',
        title: 'Recall drill',
        text: `On paper, write the addresses, methods and status codes for a small cinema booking API. Tomorrow, write the five pieces (shelves, desk, stamp, catalogue, edition) from memory. Next lesson: GraphQL, tRPC and gRPC.`,
      },
    ],
    mistakes: [
      'Putting verbs in URLs, such as /getBook or /deleteBook2.',
      'Changing data in a GET request, which caches and robots can repeat.',
      'Returning 200 with an error message inside.',
      'Shipping a list endpoint with no maximum page size.',
      'Checking that the user is logged in, but not that the record belongs to them.',
    ],
    watch: [['Lesson 08 - REST API Design', 'Full Stack Lesson 8 · about 11 minutes', 'Full Stack']],
    challenges: [],
  },
  {
    slug: 'fs-graphql-trpc-grpc',
    track: 'fullstack',
    order: 9,
    level: 'Intermediate',
    title: 'Lesson 09: GraphQL, tRPC and gRPC',
    goal: 'Know the four common ways to talk to a server, what each one costs, and how to choose for a given border.',
    blocks: [
      {
        type: 'analogy',
        title: 'The memory story: the ways to travel',
        text: `Your data must travel, and there are different vehicles.
1. BUS = REST: fixed stops, public timetable, anyone can get on
2. TAXI = GraphQL: you say exactly where you want to go
3. CAR = tRPC: no tickets, because everybody inside is family
4. TRAIN = gRPC: fast and heavy, on its own rails between warehouses
5. MAP = the choice: look at the trip first, then pick the vehicle`,
      },
      {
        type: 'recipe',
        title: 'How to choose: who is travelling?',
        text: `- Strangers, partners, a public API: REST
- Many different clients with connected data and changing screens: GraphQL
- One team, TypeScript on both sides: tRPC or server functions
- Service to service, high traffic or many languages: gRPC
- Not sure: REST. It is the easiest to explain, test and replace.
Real systems mix them: a backend for front end speaks to the screen, gRPC runs between services, REST faces partners. Keep the real logic in plain functions behind all of them.`,
      },
      {
        type: 'recipe',
        title: 'GraphQL: strengths and the meter',
        text: `One address, and the answer has the same shape as the question. It fixes over-fetching (too many fields) and under-fetching (too many trips). The schema is a typed contract. query reads, mutation changes, subscription streams.
What it costs you:
1. N + 1: 50 orders each load their customer. Fix with a data loader that batches the ids.
2. Deep or expensive queries: limit depth and cost. If only your own apps call it, accept only saved queries.
3. Caching: mostly POST to one address, so browsers and CDNs help less.
4. Permissions: check them on the data, because many paths reach the same field.
5. Errors: a response can hold data and an errors list together, often with status 200, so monitor the errors list.`,
      },
      {
        type: 'code',
        title: 'GraphQL: the N + 1 fix',
        lang: 'js',
        code: `import DataLoader from 'dataloader';

// Create the loaders per request, so one user never sees another user's cached data.
const createLoaders = () => ({
  customers: new DataLoader(async (ids) => {
    const rows = await db.customers.findByIds(ids);        // one query
    const byId = new Map(rows.map((row) => [row.id, row]));
    return ids.map((id) => byId.get(id) ?? null);          // same order as ids
  }),
});

const resolvers = {
  Order: {
    customer: (order, _args, ctx) => ctx.loaders.customers.load(order.customerId),
  },
};`,
      },
      {
        type: 'code',
        title: 'tRPC: one type, no generated files',
        lang: 'ts',
        code: `// server
export const appRouter = router({
  book: publicProcedure
    .input(z.string())                                   // still validate at run time
    .query(({ input }) => books.find(input)),
});
export type AppRouter = typeof appRouter;

// client: imports only the type, never the server code
import type { AppRouter } from '../server/router';
const trpc = createTRPCClient<AppRouter>({ links: [httpBatchLink({ url: '/api/trpc' })] });
const book = await trpc.book.query('42');                // fully typed`,
      },
      {
        type: 'code',
        title: 'gRPC: the contract comes first',
        lang: 'proto',
        code: `syntax = "proto3";
package stock.v1;

service Stock {
  rpc GetLevel (GetLevelRequest) returns (StockLevel);
  rpc Watch (WatchRequest) returns (stream StockLevel);  // a flow of updates
}

message GetLevelRequest { string sku = 1; }
message WatchRequest { repeated string skus = 1; }

message StockLevel {
  reserved 3;        // a deleted field: its number must never be used again
  string sku = 1;    // the number travels, not the name
  int32 left = 2;
}`,
      },
      {
        type: 'recipe',
        title: 'gRPC rules to remember',
        text: `- Binary messages (Protocol Buffers) over HTTP/2: small, fast to read, many calls on one connection, streams in both directions
- Renaming a field is fine for the binary format. Reusing an old field number corrupts data.
- Set a deadline on every call, and pass it down the chain
- Connections live long, so a simple connection-level load balancer can send all calls to one server. Balance per request instead.
- Browsers cannot speak it directly. Use gRPC-Web or Connect.`,
      },
      {
        type: 'tip',
        title: 'Recall drill',
        text: `Pick three apps on your phone and guess the vehicle for each one, with a reason. Tomorrow, write the five pieces (bus, taxi, car, train, map) from memory. Next lesson: inside Node.js.`,
      },
    ],
    mistakes: [
      'Moving to GraphQL because it is popular, when two REST endpoints were enough.',
      'Running a public GraphQL API with no depth or cost limit.',
      'Thinking TypeScript types validate input at run time.',
      'Using tRPC for an API that partners or other languages must call.',
      'Reusing the number of a deleted protobuf field.',
    ],
    watch: [['Lesson 09 - GraphQL, tRPC and gRPC', 'Full Stack Lesson 9 · about 10 minutes', 'Full Stack']],
    challenges: [],
  },
  {
    slug: 'fs-inside-nodejs',
    track: 'fullstack',
    order: 10,
    level: 'Intermediate',
    title: 'Lesson 10: Inside Node.js',
    goal: 'Know what runs on the main thread and what does not, move big data in pieces, and run a server that survives deploys.',
    blocks: [
      {
        type: 'analogy',
        title: 'The memory story: a small hotel',
        text: `A Node server is a hotel with one person at the front desk.
1. DESK = the event loop: one thread that greets everybody and must never do long work
2. PORTERS = the background: the operating system for the network, a pool of 4 threads for files and hashing
3. BELLS = the order of callbacks: some are answered first
4. BELT = streams: heavy luggage moves piece by piece
5. OFFICE = worker threads: long calculations in a back room`,
      },
      {
        type: 'recipe',
        title: 'What blocks the desk',
        text: `Measured in a small test: a ping takes 14 ms on a quiet server, 2.3 s while another request calculates, and under 2 ms when the calculation runs in a worker.
Usual suspects:
- huge loops and JSON.parse on giant payloads
- functions ending in Sync inside a request
- careless regular expressions, such as (a+)+$
The word async does not help: a heavy loop inside an async function still blocks. async helps only when you wait for something.`,
      },
      {
        type: 'recipe',
        title: 'Who does the waiting',
        text: `- Network (database, APIs, sockets): the operating system, thousands at once
- Files, dns.lookup, zlib, password hashing: a thread pool with 4 threads by default
Five password hashes started together: four finish at about 100 ms, the fifth at about 190 ms. Raise the pool with UV_THREADPOOL_SIZE, set before the process starts.`,
      },
      {
        type: 'recipe',
        title: 'The order of the bells',
        text: `1. The running code finishes
2. process.nextTick callbacks, then promises
3. The round: timers, then network and files, then setImmediate, and again
Between every two callbacks, step 2 runs again.
- setTimeout(fn, 0) means "not before the next round", not "now"
- Inside a file or network callback, setImmediate always runs before setTimeout 0. In the main script the order of those two is not guaranteed.
- At the top level of an ES module, promises run before nextTick, because the module itself runs inside a promise job.`,
      },
      {
        type: 'code',
        title: 'Streams, a worker and a polite shutdown',
        lang: 'js',
        code: `import express from 'express';
import { createReadStream } from 'node:fs';
import { pipeline } from 'node:stream/promises';
import { Worker } from 'node:worker_threads';

const app = express();

// In production use a pool of workers instead of one per request
const runWorker = (file, data) => new Promise((resolve, reject) => {
  const worker = new Worker(new URL(file, import.meta.url), { workerData: data });
  worker.once('message', resolve);
  worker.once('error', reject);
  worker.once('exit', (code) => code !== 0 && reject(new Error(\`worker stopped with code \${code}\`)));
});

app.get('/export', async (req, res) => {                       // belt
  res.type('text/csv');
  await pipeline(createReadStream('orders.csv'), res);
});

app.get('/report', async (req, res) => {                       // office
  res.json(await runWorker('./report.worker.js', { rows: 1e9 }));
});

const server = app.listen(3000);

process.on('SIGTERM', () => {                                  // closing time
  setTimeout(() => process.exit(1), 10_000).unref();           // never hang forever
  server.close(() => process.exit(0));                         // finish current requests first
});                                                            // (close the database here too)

// report.worker.js
import { parentPort, workerData } from 'node:worker_threads';
let total = 0;
for (let i = 0; i < workerData.rows; i++) total += Math.sqrt(i);
parentPort.postMessage({ total });`,
      },
      {
        type: 'recipe',
        title: 'Express or Fastify, and staying alive',
        text: `Express: everybody knows it; since version 5 errors in async routes reach the error handler. Fastify: a schema per route checks input and writes JSON faster. The database is usually the slow part, so either is fine. Keep routes thin.
Five habits:
1. A timeout on every outgoing call: AbortSignal.timeout(3000)
2. On an unknown error, log it and let the process stop; a supervisor starts a fresh one
3. On SIGTERM: stop accepting, finish, close the database, exit
4. A health check for the load balancer
5. Watch monitorEventLoopDelay from node:perf_hooks`,
      },
      {
        type: 'recipe',
        title: 'New inside Node',
        text: `- node server.ts runs TypeScript by removing the types. It does not check them, and syntax that needs real code, such as enum, is not supported by default. Keep tsc in the pipeline.
- node --test, node --watch, --env-file=.env
- fetch is built in
Before installing a package, check what Node can already do.`,
      },
      {
        type: 'tip',
        title: 'Recall drill',
        text: `Add a slow loop to one of your own routes, call it, and open another page at the same time. Feel the freeze, then fix it with a worker. Tomorrow, write the five pieces (desk, porters, bells, belt, office) from memory. Next lesson: databases for app developers.`,
      },
    ],
    mistakes: [
      'Thinking that async makes a calculation run in the background.',
      'Reading a large file fully into memory to send it to a user.',
      'Creating a new worker thread for every request.',
      'Swallowing an unknown error and keeping a broken process alive.',
      'Ignoring SIGTERM, so every deploy cuts off running requests.',
    ],
    watch: [['Lesson 10 - Inside Node.js', 'Full Stack Lesson 10 · about 10 minutes', 'Full Stack']],
    challenges: [],
  },
  {
    slug: 'fs-databases-for-app-developers',
    track: 'fullstack',
    order: 11,
    level: 'Intermediate',
    title: 'Lesson 11: Databases for App Developers',
    goal: 'Design tables that protect your data, make slow queries fast, sell the last item only once, and change tables without downtime.',
    blocks: [
      {
        type: 'analogy',
        title: 'The memory story: a pharmacy',
        text: `Your database is a pharmacy: thousands of small boxes and no mistakes allowed.
1. DRAWERS = the data model: every fact in one place, with rules
2. CATALOGUE = indexes: look up the drawer instead of opening all of them
3. BASKET = queries: one trip to the back room, not a hundred
4. TILL = transactions: money in and box out, together or not at all
5. RENOVATION = migrations: new shelves while the shop stays open`,
      },
      {
        type: 'recipe',
        title: 'Drawers: rules inside the database',
        text: `- One fact, one place. Orders store the customer id, not a copy of the address.
- Exception: history. The price that was paid belongs to the order.
- NOT NULL, UNIQUE, REFERENCES and CHECK stop bad data from every version of your code.
- Money as whole cents (or numeric), never as a float: 0.1 + 0.2 is 0.30000000000000004.
- Time as timestamptz.
- PostgreSQL does not create an index for a foreign key. Add it yourself when you search or join by it.`,
      },
      {
        type: 'code',
        title: 'The tables',
        lang: 'sql',
        code: `CREATE TABLE products (
  id          bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  name        text NOT NULL,
  price_cents int  NOT NULL CHECK (price_cents >= 0),
  stock       int  NOT NULL CHECK (stock >= 0)
);
CREATE TABLE customers (
  id    bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  email text NOT NULL
);
CREATE UNIQUE INDEX customers_email ON customers (lower(email));
CREATE TABLE orders (
  id          bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  customer_id bigint NOT NULL REFERENCES customers (id),
  product_id  bigint NOT NULL REFERENCES products (id),
  paid_cents  int NOT NULL,
  created_at  timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX orders_by_customer ON orders (customer_id, created_at DESC);`,
      },
      {
        type: 'recipe',
        title: 'Catalogue: the right index',
        text: `Measured on PostgreSQL 16 with 1,000,000 orders, "the last 20 orders of one customer":
- no index: 62 ms, every row is read
- (created_at, customer_id): 6.9 ms, wrong order
- (customer_id, created_at): 0.6 ms
Rules:
1. First the columns you compare with =, then the column you sort by or use as a range
2. Every insert has to update every index, so build one for a real query
3. A function hides the column: WHERE lower(email) = ... needs an index on lower(email)
4. Check with EXPLAIN ANALYZE. A Seq Scan on a big table that returns few rows is the problem; on a small table it is fine.`,
      },
      {
        type: 'recipe',
        title: 'Basket: one trip',
        text: `N + 1: load 100 orders, then load each customer in a loop = 101 queries. Measured on one machine: 12.8 ms against 0.28 ms for one join. Over a network the gap grows, because every trip costs a round trip.
- Turn on the query log of your ORM and count the lines
- Select only the columns you need, always with a LIMIT
- Long lists: OFFSET 500000 took 27 ms, a cursor 0.4 ms:
  WHERE (created_at, id) < ($1, $2) ORDER BY created_at DESC, id DESC LIMIT 20`,
      },
      {
        type: 'code',
        title: 'Till: sell the last lamp only once (node-postgres)',
        lang: 'js',
        code: `export async function placeOrder(pool, { customerId, productId }) {
  const db = await pool.connect();
  try {
    await db.query('BEGIN');
    const item = await db.query(
      'UPDATE products SET stock = stock - 1 WHERE id = $1 AND stock > 0 RETURNING price_cents',
      [productId]);
    if (item.rowCount === 0) throw new Error('sold out');
    const order = await db.query(
      'INSERT INTO orders (customer_id, product_id, paid_cents) VALUES ($1, $2, $3) RETURNING id',
      [customerId, productId, item.rows[0].price_cents]);
    await db.query('COMMIT');
    return order.rows[0].id;
  } catch (err) {
    await db.query('ROLLBACK');
    throw err;
  } finally {
    db.release();
  }
}`,
      },
      {
        type: 'recipe',
        title: 'Why the one-line update matters',
        text: `Test: 10 lamps, 50 buyers at the same moment.
- read the stock, then write stock - 1: 50 sold
- the same inside BEGIN ... COMMIT: 50 sold again, because everybody reads the same number
- UPDATE ... SET stock = stock - 1 WHERE id = $1 AND stock > 0: exactly 10 sold, 40 get "sold out"
When you really must read first, use SELECT ... FOR UPDATE, which makes the others wait.
Keep transactions short and never call a payment provider inside one. Always release the connection in finally, or the pool runs empty.`,
      },
      {
        type: 'recipe',
        title: 'Renovation: migrations without downtime',
        text: `Old and new code run at the same time during a deploy, so never rename in one step.
1. Expand: ALTER TABLE customers ADD COLUMN contact_email text; the new code writes to both columns
2. Copy, in small groups, until 0 rows change:
   UPDATE customers SET contact_email = email WHERE id IN (SELECT id FROM customers WHERE contact_email IS NULL LIMIT 5000)
3. Clean: when nobody uses the old column anymore, drop it. This pattern is also called expand and contract.
Traps:
- Dropping a column silently removes its indexes too, also the unique one. Create the new unique index first.
- CREATE INDEX blocks writes until it is done (654 ms in the test). CREATE INDEX CONCURRENTLY kept the longest write at 30 ms. It cannot run inside a transaction.
- Test your backup by restoring it.`,
      },
      {
        type: 'tip',
        title: 'Recall drill',
        text: `Take the slowest page of your app, switch on the query log and count the queries. Make it one trip, then run EXPLAIN ANALYZE on it. Tomorrow, write the five pieces (drawers, catalogue, basket, till, renovation) from memory. Next lesson: login and security, done right.`,
      },
    ],
    mistakes: [
      'Reading a value, checking it in code, and writing it back while others do the same.',
      'Believing that a transaction alone prevents two buyers from taking the last item.',
      'Adding an index to every column instead of one index for the real query.',
      'Loading related rows inside a loop.',
      'Renaming or dropping a column while the old version of the code still runs.',
    ],
    watch: [['Lesson 11 - Databases for App Developers', 'Full Stack Lesson 11 · about 10 minutes', 'Full Stack']],
    challenges: [],
  },
  {
    slug: 'fs-login-and-security',
    track: 'fullstack',
    order: 12,
    level: 'Intermediate',
    title: 'Lesson 12: Login and Security, Done Right',
    goal: 'Know who a user is, remember it safely, and check on every request what they are allowed to do.',
    blocks: [
      {
        type: 'analogy',
        title: 'The memory story: a music festival',
        text: `Your app is a music festival with a guard at every door.
1. GATE = authentication: prove who you are
2. WRISTBAND = the session: nobody asks for your name again, and it can be cut
3. DAY PASS = a token: signed, readable, valid for a short time
4. PARTNER DESK = OAuth and OpenID Connect: someone you trust knows this person
5. BACKSTAGE = authorization: the wristband does not open every door`,
      },
      {
        type: 'recipe',
        title: 'Gate: passwords and passkeys',
        text: `- Store only a slow, salted hash: Argon2id, scrypt or bcrypt. In the test one core tried about 1.5 million fast hashes per second, but only about 4 scrypt hashes.
- Long is better than strange. Do not force special characters or regular changes, allow password managers and pasting, and refuse passwords that have already leaked.
- Offer a second factor, and require it for admins.
- Passkeys: the device keeps the private key, the website stores only the public key. The signature contains the real address of the site, so a fake page gets nothing useful. Use a WebAuthn library.`,
      },
      {
        type: 'recipe',
        title: 'Wristband or day pass?',
        text: `Session: a long random number in a cookie; the server remembers who it belongs to.
+ can be stopped at once, simple
- one lookup per request
Token (JWT): carries user, role and end time, with a signature.
+ checked without a database, good between services and for mobile apps
- readable by everybody, and valid until it expires
Default for a normal web app: a session in a cookie with HttpOnly, Secure and SameSite=Lax.
With tokens: access token about 15 minutes, refresh token used only once. If an old refresh token comes back, close the whole session. Never keep tokens in localStorage.
SameSite=Lax blocks most forged requests, but not GET links, so a GET request must never change data.`,
      },
      {
        type: 'recipe',
        title: 'Partner desk: sign in with Google',
        text: `1. Your app sends the user to the provider with a state value and a PKCE challenge
2. The user logs in there; your app never sees the password
3. The provider sends the browser back with a short code
4. Your server checks state, then exchanges the code and the PKCE verifier for tokens
OAuth answers "may this app use that data?". OpenID Connect answers "who is this person?".
Connect accounts only when the provider says that the email is verified.`,
      },
      {
        type: 'code',
        title: 'Login, session and the owner check (Express 5, only node:crypto)',
        lang: 'js',
        code: `import express from 'express';
import { createHash, randomBytes, scrypt, timingSafeEqual } from 'node:crypto';
import { promisify } from 'node:util';

const scryptAsync = promisify(scrypt);
const COST = { N: 2 ** 17, r: 8, p: 1, maxmem: 256 * 1024 * 1024 };   // slow on purpose
const DAY = 24 * 60 * 60 * 1000;
const sha256 = (text) => createHash('sha256').update(text).digest('hex');

export async function hashPassword(password) {
  const salt = randomBytes(16);                                       // different for every user
  const key = await scryptAsync(password, salt, 32, COST);
  return salt.toString('base64') + ':' + key.toString('base64');
}
export async function checkPassword(password, stored) {
  const [salt, key] = stored.split(':').map((part) => Buffer.from(part, 'base64'));
  return timingSafeEqual(key, await scryptAsync(password, salt, key.length, COST));
}

// In a real app these are database tables
export const users = new Map(), sessions = new Map(), orders = [];
const NOBODY = await hashPassword(randomBytes(16).toString('hex'));

export const app = express();
app.use(express.json());

app.post('/login', async (req, res) => {
  const user = users.get(String(req.body.email).toLowerCase());
  const ok = await checkPassword(String(req.body.password), user?.passwordHash ?? NOBODY);
  if (!user || !ok) return res.status(401).json({ error: 'Email or password is wrong' });

  const token = randomBytes(32).toString('base64url');                // a new random id for every login
  sessions.set(sha256(token), { user, expires: Date.now() + DAY });   // store only its hash
  res.cookie('__Host-session', token, { httpOnly: true, secure: true, sameSite: 'lax', path: '/', maxAge: DAY });
  res.json({ name: user.name });
});

function requireUser(req, res, next) {
  const token = /(?:^|; )__Host-session=([^;]+)/.exec(req.headers.cookie ?? '')?.[1] ?? '';
  const session = sessions.get(sha256(token));
  if (!session || session.expires < Date.now()) return res.status(401).json({ error: 'Please log in' });
  req.user = session.user;
  req.sessionId = sha256(token);
  next();
}

app.get('/orders/:id', requireUser, (req, res) => {
  const order = orders.find((o) => o.id === Number(req.params.id) && o.userId === req.user.id);   // backstage check
  if (!order) return res.status(404).json({ error: 'Not found' });
  res.json(order);
});

app.post('/logout', requireUser, (req, res) => {
  sessions.delete(req.sessionId);                                     // the wristband is cut on the server
  res.clearCookie('__Host-session', { secure: true, path: '/' }).sendStatus(204);
});`,
      },
      {
        type: 'recipe',
        title: 'Backstage: two checks on every request',
        text: `Broken access control is number 1 in the OWASP Top 10 (2025).
1. Role: is this person an admin?
2. Ownership: is this order really theirs? Put the owner into the query itself.
In the test, GET /orders/42 without the owner check returned the order of another user with 200. With the check it returned 404.
- Hiding a button is not a check
- A new route is closed until you open it
- Answer 404, so nobody learns what exists`,
      },
      {
        type: 'recipe',
        title: 'Five traps',
        text: `1. No limit on login attempts: limit per account and per address
2. Different answers for "unknown email" and "wrong password". Take the same time too: the sample always runs one slow hash (229 ms and 228 ms in the test)
3. Reset links that live long or work twice: random, once, short; then close the other sessions
4. No second question before a new email address or password
5. Home-made crypto: use a tested library or service, and log every login
The sample above still needs a rate limit and real tables before production.`,
      },
      {
        type: 'tip',
        title: 'Recall drill',
        text: `Log in to your own app with two accounts. Copy an address from the first one and open it with the second. Try it for every route with an id. Tomorrow, write the five pieces (gate, wristband, day pass, partner desk, backstage) from memory. Next lesson: caching, queues and real time.`,
      },
    ],
    mistakes: [
      'Checking only that a user is logged in, not that the record belongs to them.',
      'Storing passwords with a fast hash such as SHA-256.',
      'Keeping tokens in localStorage.',
      'Giving signed tokens a life of days and expecting to block a user at once.',
      'Telling visitors whether an email address exists.',
    ],
    watch: [['Lesson 12 - Login and Security', 'Full Stack Lesson 12 · about 10 minutes', 'Full Stack']],
    challenges: [],
  },
  {
    slug: 'fs-caching-queues-real-time',
    track: 'fullstack',
    order: 13,
    level: 'Intermediate',
    title: 'Lesson 13: Caching, Queues and Real Time',
    goal: 'Answer faster with a cache, protect the server with limits, move slow work into a queue, and push news to the browser.',
    blocks: [
      {
        type: 'analogy',
        title: 'The memory story: a train station',
        text: `Your server is a busy train station.
1. TIMETABLE = the cache: a copy in your hand is fast, but it can be old
2. TURNSTILE = the rate limit: people pass at a healthy speed
3. PARCEL OFFICE = the queue: drop it, take a receipt, walk away
4. LOUDSPEAKER = server-sent events: one voice, everybody hears it
5. RADIO = WebSockets: both sides talk`,
      },
      {
        type: 'recipe',
        title: 'Timetable: cache without surprises',
        text: `Measured with Redis 7 and PostgreSQL 16, best sellers from 1,000,000 sales: 81 ms from the database, 0.27 ms from Redis.
1. Look into the cache; if it is empty, ask the database and leave a copy
2. Every copy has an end date
3. After you change the data, delete the copy
4. If the answer depends on the user, the user id is part of the key
Stampede: 100 people miss the same copy. Without protection 100 queries and 1629 ms, with one loader 1 query and 88 ms. The loader below works per server, so four servers make at most four queries.
Ask first if a good index is enough.`,
      },
      { type: 'code', title: 'cache.js (node-redis)', lang: 'js', code: `// Read through a cache: one loader per key, a random extra lifetime, and a delete after every change
const running = new Map();

export async function cached(redis, key, seconds, load) {
  const hit = await redis.get(key);
  if (hit !== null) return JSON.parse(hit);
  if (!running.has(key)) {                                    // many wait, one works
    running.set(key, (async () => {
      const value = await load();
      const extra = Math.floor(Math.random() * seconds * 0.1); // not all at the same second
      await redis.set(key, JSON.stringify(value), { EX: seconds + extra });
      return value;
    })().finally(() => running.delete(key)));
  }
  return running.get(key);
}` },
      {
        type: 'recipe',
        title: 'Turnstile: limit the requests',
        text: `Counting per second has a hole: 10 requests at the end of one second and 10 at the start of the next are 20 in 78 ms.
A token bucket allows a short burst, but not a flood. With a bucket of 10 and 2 new coins per second, 30 requests at once gave 10 answers and 20 times 429.
- Answer 429 with Retry-After
- Keep the count in Redis, or four servers mean four times the limit
- For logged-in users, count per user id instead of per address
- Behind a proxy, configure "trust proxy", or everybody has the same address`,
      },
      { type: 'code', title: 'limit.js (Express middleware)', lang: 'js', code: `// Token bucket: \`size\` requests at once, then \`perSecond\` new ones. Runs inside Redis, so it is one single step.
const BUCKET = \`
local now = redis.call('TIME'); now = now[1] + now[2] / 1e6
local b = redis.call('HMGET', KEYS[1], 'left', 'at')
local size, rate = tonumber(ARGV[1]), tonumber(ARGV[2])
local left = math.min(size, (tonumber(b[1]) or size) + (now - (tonumber(b[2]) or now)) * rate)
local ok = left >= 1
if ok then left = left - 1 end
redis.call('HSET', KEYS[1], 'left', left, 'at', now)
redis.call('EXPIRE', KEYS[1], math.ceil(size / rate) + 1)
return { ok and 1 or 0, math.ceil((1 - left) / rate) }\`;

export const limit = (redis, { size, perSecond }) => async (req, res, next) => {
  const [ok, wait] = await redis.eval(BUCKET, { keys: [\`limit:\${req.ip}\`], arguments: [String(size), String(perSecond)] });
  if (ok) return next();
  res.set('Retry-After', String(Math.max(1, wait))).status(429).json({ error: 'Too many requests' });
};` },
      {
        type: 'recipe',
        title: 'Parcel office: do it later',
        text: `With a mail server that takes 1.5 s: waiting for it 1504 ms, queue and 202 Accepted 7 ms.
- The worker is its own process; add more when the queue grows
- Failed jobs run again with longer waits; after the last try they stay in the failed list
- A job can run twice. In the test the worker crashed after sending the mail, the job ran again, and two mails went out. With a key that the receiver remembers, it was one
- BullMQ looks for crashed jobs every 30 seconds by default, so the second try does not start at once
- Put only ids into a job, not whole records
- Use one Redis for the cache (it may evict) and another for the queue (maxmemory-policy noeviction)
Small start: a jobs table in PostgreSQL with SELECT ... FOR UPDATE SKIP LOCKED.`,
      },
      { type: 'code', title: 'queue.js (BullMQ)', lang: 'js', code: `import { Queue, Worker } from 'bullmq';
const connection = { host: '127.0.0.1', port: 6379 };

export const mails = new Queue('mails', {
  connection,
  defaultJobOptions: { attempts: 5, backoff: { type: 'exponential', delay: 200 }, removeOnComplete: 1000 },
});

// Runs in its own process. A job can arrive twice, so the work must be safe to repeat.
export const startWorker = (sendMail, options = {}) =>
  new Worker('mails', async (job) => sendMail(job.data, { idempotencyKey: job.id }), { connection, concurrency: 5, ...options });` },
      {
        type: 'recipe',
        title: 'Loudspeaker or radio?',
        text: `Asking every 3 seconds with 1000 users = 333 requests per second, mostly for nothing.
Server-sent events: normal HTTP, only the server speaks, the browser reconnects by itself and sends Last-Event-ID. Good for notifications, progress, live scores, AI answers. Browser side: new EventSource('/events').
WebSocket: both sides speak. You must build the reconnect, the ping every 30 s, the login check and the Origin check. Good for chat, games, shared documents.
Several servers: publish through Redis, every server passes it on (5 ms in the test). Pub/sub has no memory, so a stream keeps the last messages for those who come back.
Over HTTP/1.1 a browser opens only 6 connections per site, so serve events over HTTP/2.`,
      },
      { type: 'code', title: 'live.js (server-sent events for many servers)', lang: 'js', code: `// Server-sent events for many servers: Redis tells every server, a stream remembers the last 1000 messages
export async function live(app, redis) {
  const clients = new Set();
  const listener = await redis.duplicate().connect();
  await listener.subscribe('news', (text) => clients.forEach((send) => send(JSON.parse(text))));

  app.get('/events', async (req, res) => {
    res.set({ 'Content-Type': 'text/event-stream', 'Cache-Control': 'no-cache' }).flushHeaders();
    const write = ({ id, text }) => res.write(\`id: \${id}\\ndata: \${JSON.stringify(text)}\\n\\n\`);
    let waiting = [];                                          // hold new messages until the old ones are sent
    const send = (message) => (waiting ? waiting.push(message) : write(message));
    clients.add(send);
    const beat = setInterval(() => res.write(': still here\\n\\n'), 20_000);
    res.on('close', () => { clients.delete(send); clearInterval(beat); });

    const last = req.get('Last-Event-ID');                     // the browser sends this after a break
    const missed = last ? await redis.xRange('news', \`(\${last}\`, '+') : [];
    missed.forEach((m) => write({ id: m.id, text: m.message.text }));
    const sent = new Set(missed.map((m) => m.id));
    waiting.filter((m) => !sent.has(m.id)).forEach(write);
    waiting = null;
  });

  return async function publish(text) {
    const id = await redis.xAdd('news', '*', { text }, { TRIM: { strategy: 'MAXLEN', strategyModifier: '~', threshold: 1000 } });
    await redis.publish('news', JSON.stringify({ id, text }));
  };
}` },
      {
        type: 'tip',
        title: 'Recall drill',
        text: `Find one slow thing in your app that the user does not need to wait for, and move it into a queue. Then stop the worker in the middle of a job and look at what happens. Tomorrow, write the five pieces (timetable, turnstile, parcel office, loudspeaker, radio) from memory. Next lesson: files, payments and emails.`,
      },
    ],
    mistakes: [
      'Caching a personal answer under a key without the user id.',
      'Caching without an end date.',
      'Writing jobs that break when they run twice.',
      'Keeping rate limits in the memory of each server.',
      'Building WebSockets when only the server speaks.',
    ],
    watch: [['Lesson 13 - Caching, Queues and Real Time', 'Full Stack Lesson 13 · about 10 minutes', 'Full Stack']],
    challenges: [],
  },
  {
    slug: 'fs-files-payments-emails',
    track: 'fullstack',
    order: 14,
    level: 'Intermediate',
    title: 'Lesson 14: Files, Payments and Emails',
    goal: 'Accept uploads safely, take payments you can prove, handle webhooks exactly once in effect, and send emails that arrive.',
    blocks: [
      {
        type: 'analogy',
        title: 'The memory story: a harbour',
        text: `Your app is a harbour. Everything from the outside world arrives here.
1. DOCK = uploads: big ships unload at the storage, not in your office
2. CUSTOMS = file checks: every box is opened
3. BANK = payments: the bank takes the money, you never touch a card
4. MESSENGER = webhooks: a letter with a seal; broken seal, no trust
5. MAIL BOAT = emails: they must arrive, not fall into the sea`,
      },
      {
        type: 'recipe',
        title: 'Dock and customs: uploads',
        text: `1. The browser asks for permission; the server signs a link for one file, one size and five minutes
2. The browser sends the file straight to the storage
3. The browser says "done"; the server opens the file, checks it and builds a clean copy
Rules:
- Choose a random name yourself
- The name and the type come from the user, so look at the first bytes. A web page renamed to photo.png was stopped in the test, and so was an SVG with a script
- Save pictures again: the test photo lost its camera and place data
- Limit bytes and pixels, and check the size again after the upload
- Show user files from another domain, scan documents for viruses
- Add a rule in the storage that deletes everything in incoming/ after one day
- The storage must allow your website to send files (CORS)`,
      },
      { type: 'code', title: 'upload.js (S3 or any compatible storage)', lang: 'js', code: `import { randomUUID } from 'node:crypto';
import { DeleteObjectCommand, GetObjectCommand, PutObjectCommand } from '@aws-sdk/client-s3';
import { getSignedUrl } from '@aws-sdk/s3-request-presigner';
import { fileTypeFromBuffer } from 'file-type';
import sharp from 'sharp';

const MAX = 10 * 1024 * 1024;
const ALLOWED = new Set(['image/jpeg', 'image/png', 'image/webp']);

// 1. The server gives permission for one file, one size, five minutes
export async function startUpload(s3, bucket, userId, { size }) {
  if (!Number.isInteger(size) || size < 1 || size > MAX) throw new Error('File is too large');
  const key = \`incoming/\${userId}/\${randomUUID()}\`;                 // never the name from the user
  const url = await getSignedUrl(s3, new PutObjectCommand({ Bucket: bucket, Key: key, ContentLength: size }), { expiresIn: 300 });
  return { key, url };
}

// 2. After the upload: look inside, build a clean copy, throw the original away
export async function finishUpload(s3, bucket, userId, key) {
  if (!key.startsWith(\`incoming/\${userId}/\`)) throw new Error('Not your file');
  const file = await s3.send(new GetObjectCommand({ Bucket: bucket, Key: key }));
  const tooLarge = file.ContentLength > MAX;                        // check again, trust nobody
  const bytes = tooLarge ? file.Body.destroy() : Buffer.from(await file.Body.transformToByteArray());
  await s3.send(new DeleteObjectCommand({ Bucket: bucket, Key: key }));
  if (tooLarge) throw new Error('File is too large');

  const type = await fileTypeFromBuffer(bytes);                     // the real type, from the first bytes
  if (!ALLOWED.has(type?.mime)) throw new Error('This is not an image');
  const image = await sharp(bytes, { limitInputPixels: 50_000_000 }).rotate().resize({ width: 1600, withoutEnlargement: true }).webp({ quality: 80 }).toBuffer();
  const publicKey = \`images/\${randomUUID()}.webp\`;                  // no place and no camera data inside
  await s3.send(new PutObjectCommand({ Bucket: bucket, Key: publicKey, Body: image, ContentType: 'image/webp' }));
  return publicKey;
}` },
      {
        type: 'recipe',
        title: 'Bank and messenger: payments',
        text: `- The price comes from your database. In the test the browser sent price: 1, and the server still used 1999
- One idempotency key per order, so a double click stays one payment
- The thank-you page proves nothing: the browser can lose the network. Only the webhook changes the order to paid
Webhook rules:
1. Check the signature on the raw bytes. Parsing the JSON first breaks it, so this route stands before express.json()
2. Add to the queue, then answer 200. If the queue is down, the answer is 500 and the provider sends the event again
3. In the worker, save the event number and the work in one transaction. If you save the number first and crash, the retry is skipped and the payment is lost
4. Do not trust the order of events; when in doubt, ask the provider for the current state
Tested: real 200, no signature 400, one changed number 400, ten minutes old 400.`,
      },
      { type: 'code', title: 'pay.js (Stripe Checkout and webhook)', lang: 'js', code: `import express from 'express';

export function payments(app, { stripe, webhookSecret, db, queue, siteUrl }) {
  // The webhook needs the raw bytes, so it comes BEFORE express.json()
  app.post('/webhooks/stripe', express.raw({ type: 'application/json' }), async (req, res) => {
    let event;
    try {
      event = stripe.webhooks.constructEvent(req.body, req.get('Stripe-Signature'), webhookSecret);
    } catch {
      return res.sendStatus(400);                                   // wrong seal, or too old
    }
    await queue.add(event.type, event, { jobId: event.id });        // same number, same job
    res.sendStatus(200);                                            // answer fast, work later
  });

  app.use(express.json());

  app.post('/checkout', async (req, res) => {
    const order = await db.getOpenOrder(req.body.orderId);          // the price comes from OUR database
    if (!order) return res.sendStatus(404);
    const session = await stripe.checkout.sessions.create({
      mode: 'payment',
      client_reference_id: String(order.id),
      line_items: [{ quantity: 1, price_data: { currency: 'eur', unit_amount: order.totalCents, product_data: { name: order.title } } }],
      success_url: \`\${siteUrl}/orders/\${order.id}\`,
      cancel_url: \`\${siteUrl}/cart\`,
    }, { idempotencyKey: \`order-\${order.id}\` });                    // a double click stays one payment
    res.json({ url: session.url });
  });
}

// Runs in the worker. The number and the work are saved in ONE transaction: both, or none
export async function handleEvent(db, event) {
  await db.transaction(async (tx) => {
    if (!(await tx.rememberEvent(event.id))) return;                // already done
    const session = event.data.object;
    if (event.type === 'checkout.session.completed' && session.payment_status === 'paid') {
      await tx.markPaid(Number(session.client_reference_id));
    }
  });
}` },
      {
        type: 'recipe',
        title: 'Mail boat: emails that arrive',
        text: `Three records in your domain:
- SPF: which servers may send for you
- DKIM: a signature; it shows that the mail is yours and unchanged
- DMARC: what the inbox should do when neither of them passes for your domain. Start with p=none and read the reports, then go to quarantine and reject
Tested: our server passes; a forwarded mail still passes because of DKIM; a changed total and a stranger both fail.
Google asks senders of more than 5,000 mails a day to Gmail for all three, for one-click unsubscribe in newsletters, and for a spam rate that never reaches 0.3 percent.
Habits: send from the queue, keep password resets apart from newsletters, stop writing to addresses that do not exist, catch all mails in tests.`,
      },
      {
        type: 'recipe',
        title: 'Every outside service',
        text: `1. A timeout on every call, then a few retries with longer breaks
2. Keys only on the server, outside the code; different keys for test and live
3. One small file per service, so you can replace it and test without it
4. A daily job that compares your payments with the list of the provider`,
      },
      {
        type: 'tip',
        title: 'Recall drill',
        text: `Send the same webhook to your own app two times and look into your database: did it happen once? Then stop the queue and send a third one. Tomorrow, write the five pieces (dock, customs, bank, messenger, mail boat) from memory. Next lesson: testing that gives you confidence.`,
      },
    ],
    mistakes: [
      'Marking an order as paid on the thank-you page.',
      'Taking the price from the browser.',
      'Parsing the JSON before checking the webhook signature.',
      'Trusting the file name or the type that the browser sends.',
      'Sending emails inside the request instead of from a queue.',
    ],
    watch: [['Lesson 14 - Files, Payments and Emails', 'Full Stack Lesson 14 · about 9 minutes', 'Full Stack']],
    challenges: [],
  },
  {
    slug: 'fs-testing-confidence',
    track: 'fullstack',
    order: 15,
    level: 'Intermediate',
    title: 'Lesson 15: Testing That Gives Confidence',
    goal: 'Write unit, integration and end-to-end tests that notice real bugs, and know which parts to replace and which to keep real.',
    blocks: [
      {
        type: 'analogy',
        title: 'The memory story: a circus',
        text: `Artists fly high in the air, and a safety net hangs under them.
1. KNOTS = unit tests: every knot is pulled and checked
2. NET = integration tests: all knots together must hold a weight
3. REHEARSAL = end-to-end tests: the whole show, once
4. DUMMY = fakes and mocks: a doll flies first, not a person
5. DROP TEST = test your tests: throw a heavy sack into the net`,
      },
      {
        type: 'recipe',
        title: 'Which test for what',
        text: `- Unit: rules with an if (prices, dates, permissions). About 1 ms each. Test both sides of every border
- Integration: a real request, a real database, then look at the answer and the saved rows. Under 0.1 s each here. The best place for your time in most web apps
- End to end: a real browser. About 2 s for one test here, so only the most important paths
Old app without tests? Start with one end-to-end test for the most important path, then add an integration test for every route you touch.`,
      },
      { type: 'code', title: 'price.js (two small rules)', lang: 'js', code: `// Shipping is free from 50.00
export const shipping = (totalCents) => (totalCents >= 5000 ? 0 : 499);

// Split a bill into fair parts: nothing gets lost, nobody pays 2 cents more than another
export function splitBill(totalCents, people) {
  const part = Math.floor(totalCents / people);
  const rest = totalCents % people;
  return Array.from({ length: people }, (_, i) => part + (i < rest ? 1 : 0));
}` },
      { type: 'code', title: 'price.test.js (unit test and property test)', lang: 'js', code: `import test from 'node:test';
import assert from 'node:assert/strict';
import * as fc from 'fast-check';
import { shipping, splitBill } from './price.js';

test('shipping is free from 50.00', () => {
  assert.equal(shipping(4999), 499);     // one cent below
  assert.equal(shipping(5000), 0);       // exactly on the line
});

test('a split bill is always complete and fair', async () => {
  await fc.assert(fc.property(fc.integer({ min: 0, max: 1_000_000 }), fc.integer({ min: 1, max: 50 }), (total, people) => {
    const parts = splitBill(total, people);
    assert.equal(parts.reduce((a, b) => a + b, 0), total);
    assert.ok(Math.max(...parts) - Math.min(...parts) <= 1);
  }));
});` },
      {
        type: 'recipe',
        title: 'The net: how to keep it clean',
        text: `1. createApp({ db, mailer }) gets its helpers from outside, so the test can hand in a list instead of a mailbox
2. Every test runs inside BEGIN ... ROLLBACK
3. A test looks only at its own rows. The first version of this test counted all rows; one order left by a browser test turned both tests red
4. If your own code opens transactions, ROLLBACK around it does not work so simply: use savepoints, or empty the tables before each test
5. Use a separate database for tests, never the real one`,
      },
      { type: 'code', title: 'orders.test.js (integration test)', lang: 'js', code: `import test, { before, beforeEach, after, afterEach } from 'node:test';
import assert from 'node:assert/strict';
import pg from 'pg';
import { createApp } from './app.js';

const pool = new pg.Pool({ connectionString: process.env.TEST_DATABASE_URL });   // a real database, only for tests
let db, server, url, mails;

before(() => pool.query(\`CREATE TABLE IF NOT EXISTS orders (id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  email text NOT NULL, total_cents int NOT NULL CHECK (total_cents > 0), shipping_cents int NOT NULL)\`));

beforeEach(async () => {
  db = await pool.connect();
  await db.query('BEGIN');                                                       // every test starts clean ...
  mails = [];
  server = createApp({ db, mailer: { send: async (mail) => mails.push(mail) } }).listen(0);
  await new Promise((ready) => server.once('listening', ready));
  url = \`http://127.0.0.1:\${server.address().port}/orders\`;
});
afterEach(async () => {
  await new Promise((done) => server.close(done).closeAllConnections());
  await db.query('ROLLBACK');                                                    // ... and leaves nothing behind
  db.release();
});
after(() => pool.end());

const order = (body) => fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });

test('an order is saved, and one email goes out', async () => {
  const res = await order({ email: 'ana@example.com', totalCents: 5000 });
  assert.equal(res.status, 201);
  const { id } = await res.json();
  const { rows } = await db.query('SELECT email, shipping_cents FROM orders WHERE id = $1', [id]);   // only my own row
  assert.deepEqual(rows, [{ email: 'ana@example.com', shipping_cents: 0 }]);
  assert.equal(mails.length, 1);
});

test('a bad order is refused, and nothing is saved', async () => {
  assert.equal((await order({ email: 'bob@example.com' })).status, 400);
  assert.equal((await db.query("SELECT 1 FROM orders WHERE email = 'bob@example.com'")).rowCount, 0);
  assert.equal(mails.length, 0);
});` },
      { type: 'code', title: 'playwright.config.js', lang: 'js', code: `import { defineConfig } from '@playwright/test';
export default defineConfig({
  testDir: './e2e',
  use: { baseURL: 'http://127.0.0.1:5098', channel: 'chrome', trace: 'retain-on-failure' },
  webServer: { command: 'node start.js', url: 'http://127.0.0.1:5098' },
});` },
      { type: 'code', title: 'e2e/buy.spec.js (end-to-end test)', lang: 'js', code: `import { test, expect } from '@playwright/test';

test('a visitor can buy a lamp', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Buy' }).click();                    // like a person: by role and name
  await expect(page.getByRole('status')).toContainText('Thank you');          // waits until it is true
});` },
      {
        type: 'recipe',
        title: 'What was measured for this lesson',
        text: `- Weak tests covered 100 percent of the lines but noticed 1 of 5 planted bugs. The tests above noticed 5 of 5
- Column renamed in the database: the test with a mocked database stayed green, the test with the real one failed at once
- Fixed waiting time of 110 ms for answers that take 40 to 119 ms: 27 of 200 checks failed. Waiting for the result: 0 of 200
- 100 tests that each fail 1 time in 100 by chance: only about 37 of 100 runs are green (0.99 to the power of 100)
- assert.ok(isPaid()) without await is always green, because a promise counts as true`,
      },
      {
        type: 'recipe',
        title: 'Habits',
        text: `1. See every new test fail once before you believe it
2. A real bug? First write a test that shows it, then fix it
3. Replace what belongs to others (bank, mail). Keep what is yours (database)
4. Find things on the page by role and name, not by CSS class
5. A test that fails sometimes is repaired today or taken out
6. Mutation testing tools such as Stryker plant bugs for you
7. Run all tests for every change, before the merge`,
      },
      {
        type: 'tip',
        title: 'Recall drill',
        text: `Take one tested function and break one single sign in it, for example >= into >. Does a test turn red? If not, write the missing one. Tomorrow, write the five pieces (knots, net, rehearsal, dummy, drop test) from memory. Next lesson: from commit to production.`,
      },
    ],
    mistakes: [
      'Believing that 100 percent coverage means that bugs are noticed.',
      'Mocking your own database.',
      'Forgetting await in front of an async check.',
      'Waiting a fixed number of milliseconds.',
      'Tests that share data with each other.',
    ],
    watch: [['Lesson 15 - Testing That Gives Confidence', 'Full Stack Lesson 15 · about 9 minutes', 'Full Stack']],
    challenges: [],
  },
  {
    slug: 'fs-commit-to-production',
    track: 'fullstack',
    order: 16,
    level: 'Intermediate',
    title: 'Lesson 16: From Commit to Production',
    goal: 'Bring a change from your laptop to all users safely: small commits, pull requests, CI, one build, step-by-step deploys and a way back.',
    blocks: [
      {
        type: 'analogy',
        title: 'The memory story: a newspaper',
        text: `Every day, new pages go out to the readers, and nobody is nervous.
1. REPORTER = commits: short stories, one at a time
2. EDITOR = pull request: a person reads before it is printed
3. CHECKER = CI: a machine checks every page
4. PRESS = build: printed once, the same paper for everybody
5. VANS = deploy: street by street, not the whole city at once`,
      },
      {
        type: 'recipe',
        title: 'Reporter and editor',
        text: `- One commit is one idea, and the message says why
- Branches live one or two days
- Tidy up commits only on your own branch. In the test, git push --force deleted the commit of a colleague; git push --force-with-lease refused
- git fetch in the background can make force-with-lease believe that you have seen the new work, so look before you push
- Small pull requests. People ask: do we need it, is it clear, what happens if it fails? A formatter does the commas
- Protect main: no direct push, checks must be green`,
      },
      {
        type: 'recipe',
        title: 'Checker: rules for CI',
        text: `1. A fresh machine for every run
2. npm ci instead of npm install: it stops when package.json and the lock file do not fit
3. Under ten minutes, quick checks first, slow ones side by side
4. Two green branches can be red together: one renamed a function, the other one used the old name, Git found no conflict, and main was broken. A merge queue tests them together
5. The robot gets only the rights it needs: contents: read
6. Actions from other people run with your rights. Pin them to a full commit SHA, a tag like v7 can be moved
7. No long-lived cloud keys in CI: use short-lived tokens (OIDC)`,
      },
      { type: 'code', title: '.github/workflows/ci.yml', lang: 'yaml', code: `name: ci
on:
  pull_request:
  merge_group:            # the merge queue tests your change together with the others
  push:
    branches: [main]

permissions:
  contents: read          # the robot may only read

concurrency:              # a new push stops the old run of the same pull request
  group: ci-\${{ github.ref }}
  cancel-in-progress: \${{ github.event_name == 'pull_request' }}

jobs:
  check:
    runs-on: ubuntu-latest
    timeout-minutes: 10
    services:
      postgres:           # the real database from Lesson 15, only for this run
        image: postgres:16
        env:
          POSTGRES_PASSWORD: test
        ports: ['5432:5432']
        options: --health-cmd pg_isready --health-interval 5s --health-retries 10
    env:
      TEST_DATABASE_URL: postgres://postgres:test@localhost:5432/postgres
    steps:
      - uses: actions/checkout@v7       # safer: the full commit SHA instead of v7
      - uses: actions/setup-node@v7
        with:
          node-version: 24
          cache: npm
      - run: npm ci                     # exactly the versions of the lock file
      - run: npm run lint
      - run: npm test` },
      {
        type: 'recipe',
        title: 'Press and vans: the deploy',
        text: `- Build once, name the package after the commit, and use the same package for the test system and for production
- Settings and keys come from the environment, not from the code
Measured with steady traffic and a small load balancer:
- One server, stop then start: 27 to 29 requests failed
- Two servers, one after the other, killed at once: 10 to 21 failed
- Two servers, one after the other, polite stop: 0 failed
- Then 5 percent of the users, 25, 100. Look at errors and speed between the steps
- A feature flag separates "the code is there" from "users can see it". Delete old flags
- Something breaks: go back first, search for the reason later`,
      },
      { type: 'code', title: 'server.js (the polite stop)', lang: 'js', code: `import http from 'node:http';

let ready = true;

const server = http.createServer(async (req, res) => {
  if (req.url === '/healthz') return res.writeHead(ready ? 200 : 503).end();   // the load balancer asks here
  await new Promise((done) => setTimeout(done, 80));                           // some real work
  res.end(process.env.VERSION ?? 'dev');
});
server.listen(process.env.PORT ?? 3000);

process.on('SIGTERM', () => {                                                  // "please stop"
  ready = false;                                                               // 1. nobody new, please
  setTimeout(() => {
    server.close(() => process.exit(0));                                       // 2. finish what is open, then go
    server.closeIdleConnections();
  }, Number(process.env.DRAIN_MS ?? 5000));                                    // time for the load balancer to notice
});` },
      { type: 'code', title: 'rollout.js (5 percent of the users)', lang: 'js', code: `import { createHash } from 'node:crypto';

// Every user gets a fixed number from 0 to 99 for each feature. 5 percent on = numbers 0 to 4
export function isOn(feature, userId, percent) {
  const n = createHash('sha256').update(\`\${feature}:\${userId}\`).digest().readUInt32BE(0) % 100;
  return n < percent;
}` },
      {
        type: 'recipe',
        title: 'Changing a table without a break',
        text: `During a deploy, the old and the new version run together. A rename in one step broke every request of the old version. In five steps, 0 requests failed:
1. ADD the new column (empty values allowed)
2. The app writes into both, and still reads the old value where the new one is empty
3. COPY the old rows, in small packages (5,000 at a time)
4. The app reads and writes only the new column (first take NOT NULL away from the old one)
5. REMOVE the old column, one deploy later
On a big PostgreSQL table, set lock_timeout before ALTER TABLE and create indexes with CREATE INDEX CONCURRENTLY.`,
      },
      {
        type: 'code',
        title: 'Git lifesavers',
        lang: 'bash',
        code: `git reflog                       # where was I? every position of the last weeks
git reset --hard "HEAD@{1}"      # go back to one of them (this drops uncommitted work!)

git bisect start                 # which change broke it?
git bisect bad HEAD
git bisect good v1.4.0
git bisect run npm test          # 200 commits needed only 7 tests
git bisect reset

git revert a0be989               # take a public change back with a new commit
git log --oneline -S "sk_live"   # which commits added or removed this text?`,
      },
      {
        type: 'tip',
        title: 'Recall drill',
        text: `Write down how to go back to the last version of your app. Then do it once, on a quiet day, and stop the time. If a secret was ever in a commit, change it today: deleting the file leaves it in the history. Tomorrow, write the five pieces (reporter, editor, checker, press, vans) from memory. Next lesson: Docker, Kubernetes and serverless.`,
      },
    ],
    mistakes: [
      'Building again for production instead of using the tested package.',
      'Renaming or removing a column in the same deploy as the code.',
      'Stopping a server while requests are still open.',
      'Deleting a secret from the code but not changing it.',
      'Giant pull requests that nobody can really read.',
    ],
    watch: [['Lesson 16 - From Commit to Production', 'Full Stack Lesson 16 · about 9 minutes', 'Full Stack']],
    challenges: [],
  },
  {
    slug: 'fs-docker-kubernetes-serverless',
    track: 'fullstack',
    order: 17,
    level: 'Intermediate',
    title: 'Lesson 17: Docker, Kubernetes and Serverless',
    goal: 'Pack an app into a small and safe image, run it so that it can disappear at any time, and choose between a platform, Kubernetes and functions.',
    blocks: [
      {
        type: 'analogy',
        title: 'The memory story: ice cream',
        text: `You make ice cream, and it must taste the same in every city.
1. RECIPE = Dockerfile: every step is written down
2. TUB = image: closed, frozen, the same everywhere
3. STAND = container: opens a tub and sells; it can melt
4. BOSS = Kubernetes: wants three stands open, always
5. TRUCK = serverless: comes only when somebody calls`,
      },
      {
        type: 'recipe',
        title: 'Recipe and tub: rules for images',
        text: `1. Copy package.json and the lock file first, run npm ci, then copy the code. After a code change, the install step came from the cache in the test
2. Two stages: build with all tools, then copy only the result. Test app: 5 MB on top of the base image instead of 56 MB
3. .dockerignore keeps node_modules, .git and .env out
4. A deleted secret stays in the image: COPY . . and then RUN rm .env still had the key in an older layer. Give keys at the start, from outside
5. Name images after the commit, not "latest"
6. Build again regularly to get security fixes of the base image
7. USER node: do not run as root`,
      },
      { type: 'code', title: 'Dockerfile (TypeScript app with a build step)', lang: 'docker', code: `# 1. The big kitchen: all tools, only for building
FROM node:24-slim AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
RUN npm run build && npm prune --omit=dev

# 2. The small tub: only what the app needs to run
FROM node:24-slim
WORKDIR /app
ENV NODE_ENV=production
COPY --from=build /app/package.json ./
COPY --from=build /app/node_modules ./node_modules
COPY --from=build /app/dist ./dist
USER node
EXPOSE 3000
CMD ["node", "dist/server.js"]` },
      { type: 'code', title: '.dockerignore', lang: 'text', code: `node_modules
dist
.git
.env*` },
      {
        type: 'recipe',
        title: 'Stand: a container can disappear at any time',
        text: `- Files inside are gone with the container. In the test, a counter started again at 1; with a volume it went on to 2
- localhost inside a container is only this container. In one Docker network, call the others by name
- CMD npm start: the stop signal never reached the app, and it was killed (exit code 137). CMD ["node", "server.js"] with the polite stop of Lesson 16: closed after 0.7 seconds with exit code 0
- Node as the first process ignores SIGTERM if you do not handle it. Handle it, or start with docker run --init
- Your waiting time must be shorter than the one of the platform. The Docker docs say 10 seconds for Linux containers, Docker on the test laptop waited only 3; set it with --stop-timeout
- Exit code 137 means killed from outside, very often because of the memory limit (docker inspect shows OOMKilled)`,
      },
      {
        type: 'recipe',
        title: 'Boss: Kubernetes in six words',
        text: `- Pod: one stand (one or more containers together)
- Deployment: the wish, for example three pods with this image
- Service: one address in front of all pods
- Ingress or Gateway: the door for the internet
- ConfigMap and Secret: settings and keys from outside
- readinessProbe: not ready means no traffic. livenessProbe: not alive means restart. Never ask the database in the liveness probe, or a slow database restarts all pods at once
The file below was checked against the official types, not on a real cluster.`,
      },
      { type: 'code', title: 'shop.yaml (Deployment and Service)', lang: 'yaml', code: `# The wish: three stands, always open
apiVersion: apps/v1
kind: Deployment
metadata:
  name: shop
spec:
  replicas: 3
  selector:
    matchLabels: { app: shop }
  template:
    metadata:
      labels: { app: shop }
    spec:
      containers:
        - name: shop
          image: registry.example.com/shop:a0be989     # the commit, never "latest"
          ports:
            - containerPort: 3000
          readinessProbe:                              # not ready? then no visitors
            httpGet: { path: /healthz, port: 3000 }
            periodSeconds: 5
          resources:
            requests: { cpu: 100m, memory: 128Mi }     # so much is reserved
            limits: { memory: 256Mi }                  # more than this: killed
          envFrom:
            - secretRef: { name: shop-secrets }        # keys come from outside
          securityContext:
            runAsNonRoot: true
            runAsUser: 1000                            # a number: Kubernetes cannot check a name
---
# One address in front of the three
apiVersion: v1
kind: Service
metadata:
  name: shop
spec:
  selector: { app: shop }
  ports:
    - port: 80
      targetPort: 3000` },
      { type: 'code', title: 'boss.mjs (the idea of Kubernetes, only for learning)', lang: 'js', code: `// the idea of Kubernetes in a few lines: compare the wish with reality, again and again
import { execFileSync } from 'node:child_process';
const docker = (...a) => execFileSync('docker', a).toString().trim();
const wish = 3; const t0 = Date.now(); let n = 0, last = -1, killed = 0;
const list = () => docker('ps', '-q', '--filter', 'label=tiny-boss').split('\\n').filter(Boolean);
const log = (t) => console.log(((Date.now() - t0) / 1000).toFixed(1) + ' s', t);
while (Date.now() - t0 < 14000) {
  const now = list();
  if (now.length !== last) { log(\`running: \${now.length} of \${wish}\`); last = now.length; }
  for (let i = now.length; i < wish; i++) docker('run', '-d', '--rm', '--label', 'tiny-boss', '--name', \`stand-\${++n}\`, 'node:24-slim', 'node', '-e', 'setInterval(()=>{},1000)');
  if (!killed && Date.now() - t0 > 6000 && now.length === wish) { docker('kill', now[0]); killed = 1; log('one stand is broken'); }
  await new Promise((r) => setTimeout(r, 500));
}
for (const id of list()) docker('kill', id);` },
      {
        type: 'recipe',
        title: 'Truck: serverless and edge',
        text: `- You pay for calls, not for waiting. The first call after a pause is slower (cold start)
- Prepare expensive things outside of the function; the next call can use them again. Small packages start faster
- Never count on memory or files from the last call
- Many calls at once means many copies, and each one opens its own database connection. In the test, PostgreSQL with its normal limit of 100 refused 50 of 150. Use a pooler such as PgBouncer or the one of your provider
- Functions have a time limit, so long work belongs into a queue with a worker
- Edge: close to the user, good for redirects, sign-in checks and small answers. If the database is far away, run the function near the database instead`,
      },
      { type: 'code', title: 'handler.js (AWS Lambda style)', lang: 'js', code: `import pg from 'pg';

// Once, outside of the function: the next call uses it again. One truck needs only one connection
const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL, max: 1 });

export const handler = async (event) => {
  const { rows } = await pool.query('SELECT name, price_cents FROM products WHERE id = $1', [event.pathParameters.id]);
  if (!rows[0]) return { statusCode: 404, body: JSON.stringify({ error: 'not found' }) };
  return { statusCode: 200, body: JSON.stringify(rows[0]) };
};` },
      {
        type: 'recipe',
        title: 'Which one do you need?',
        text: `1. Only files: a CDN
2. One app and a small team: a platform that runs your container
3. Rare work or work in waves: a function
4. Many services and many teams: Kubernetes
Start with the simplest one that works. A container can move to the next one later.`,
      },
      {
        type: 'tip',
        title: 'Recall drill',
        text: `Put your own app into a container, delete the container and start a new one. What is missing? Then run docker stop and look at the exit code: 0 is polite, 137 is killed. Tomorrow, write the five pieces (recipe, tub, stand, boss, truck) from memory. Next lesson: see what happens in production, and keep it safe.`,
      },
    ],
    mistakes: [
      'Copying .env into the image and deleting it in the next step.',
      'Saving uploads or sessions inside the container.',
      'Starting the app with npm start, so the stop signal gets lost.',
      'Using localhost to reach another container.',
      'Starting with Kubernetes for one small app.',
    ],
    watch: [['Lesson 17 - Docker, Kubernetes and Serverless', 'Full Stack Lesson 17 · about 8 minutes', 'Full Stack']],
    challenges: [],
  },
  {
    slug: 'fs-observability-security',
    track: 'fullstack',
    order: 18,
    level: 'Intermediate',
    title: 'Lesson 18: See What Happens, Keep It Safe',
    goal: 'Know what your app is doing through logs, metrics, traces and alerts, and close the doors that attackers use most.',
    blocks: [
      {
        type: 'analogy',
        title: 'The memory story: a hospital',
        text: `Your app is the patient.
1. CHART = logs: everything that happened is written down
2. MONITOR = metrics: heartbeat and temperature, all the time
3. DYE = traces: the doctor follows it through the body
4. ALARM = alerts: wakes somebody only when help is needed
5. GUARD = security: does not believe everybody at the door`,
      },
      {
        type: 'recipe',
        title: 'Chart: logs',
        text: `- Write fields (JSON), not sentences: level, request id, path, status, duration
- Give every request its own id and put it on every line. With one shared variable, 195 of 200 requests read a wrong value; with AsyncLocalStorage, 0 lines were wrong
- Send the id back in a header, so a customer can tell it to you
- Black out passwords, tokens and cookies before the line is written
- Levels: error (someone must look), warn, info, debug
- Do not log whole request bodies, and decide how long you keep logs`,
      },
      { type: 'code', title: 'logger.js (request id and redaction, with pino)', lang: 'js', code: `import { AsyncLocalStorage } from 'node:async_hooks';
import { randomUUID } from 'node:crypto';
import pino from 'pino';

const store = new AsyncLocalStorage();

export const log = pino({
  mixin: () => store.getStore() ?? {},                       // every line gets the id of its request
  redact: ['headers.authorization', 'headers.cookie', '*.password', 'password'],   // secrets never reach the log
});

export function requestLog(req, res, next) {
  const requestId = randomUUID();                             // our own id, never one the visitor chose
  const start = performance.now();
  res.setHeader('x-request-id', requestId);                   // the customer can tell us this number
  store.run({ requestId }, () => {
    res.on('finish', () => log.info({ method: req.method, path: req.path, status: res.statusCode, ms: Math.round(performance.now() - start) }, 'request'));
    next();
  });
}` },
      {
        type: 'recipe',
        title: 'Monitor: metrics',
        text: `- Four things: traffic, errors, duration, saturation (how full)
- Look at percentiles. In the test the average was 120 ms, the median 60 ms, and 1 percent waited 3 s
- Labels with few values only. A user id as a label turned 10 lines of numbers into 100,000 lines
- Keep the /metrics page private`,
      },
      { type: 'code', title: 'metrics.js (with prom-client)', lang: 'js', code: `import client from 'prom-client';

export const duration = new client.Histogram({
  name: 'http_request_seconds',
  help: 'time of every request',
  labelNames: ['method', 'route', 'status'],          // a few values each, never a user id
  buckets: [0.05, 0.1, 0.25, 0.5, 1, 2.5, 5],
});

export function measure(req, res, next) {
  const stop = duration.startTimer({ method: req.method });
  res.on('finish', () => stop({ route: req.route?.path ?? 'unknown', status: res.statusCode }));
  next();
}

export async function metricsPage(_req, res) {       // Prometheus reads this every few seconds
  res.set('content-type', client.register.contentType).send(await client.register.metrics());
}` },
      {
        type: 'recipe',
        title: 'Dye: traces',
        text: `- A trace is one request; a span is one step of it
- The id travels in the traceparent header, the W3C standard
- In the example, the checkout took 691 ms: 401 ms for the email (move it to a queue) and 210 ms for eight questions one after the other (ask once)
- Use OpenTelemetry. Its ready-made instrumentation covers HTTP and databases; add your own spans for important steps`,
      },
      { type: 'code', title: 'tracing.js (own spans, OpenTelemetry API)', lang: 'js', code: `import { context, propagation, trace, SpanStatusCode } from '@opentelemetry/api';

const tracer = trace.getTracer('shop');

// One step of one request: how long it took, and whether it failed
export function step(name, work) {
  return tracer.startActiveSpan(name, async (span) => {
    try {
      return await work(span);
    } catch (error) {
      span.recordException(error);
      span.setStatus({ code: SpanStatusCode.ERROR });
      throw error;
    } finally {
      span.end();
    }
  });
}

// Hand the trace number to the next service, and take it over there
export const send = () => { const headers = {}; propagation.inject(context.active(), headers); return headers; };
export const receive = (headers, work) => context.with(propagation.extract(context.active(), headers), work);` },
      {
        type: 'recipe',
        title: 'Alarm: alerts',
        text: `- Alert on what users feel: error rate and slow requests, not a busy processor alone
- 99.9 percent over 30 days still allows 43.2 minutes of trouble (your error budget)
- Every alert has a short note: what it means, what to do
- Too many alerts and people stop reading them
- After an incident, ask what failed, not who`,
      },
      {
        type: 'recipe',
        title: 'Guard: OWASP Top 10, edition 2025',
        text: `1. Broken access control (now includes SSRF)
2. Security misconfiguration
3. Software supply chain failures
4. Cryptographic failures
5. Injection
6. Insecure design
7. Authentication failures
8. Software or data integrity failures
9. Security logging and alerting failures
10. Mishandling of exceptional conditions
Read the full text on owasp.org.`,
      },
      {
        type: 'recipe',
        title: 'What the tests showed',
        text: `- No owner check: user 1 got the order of user 2. One more condition in the query fixed it
- Text glued into SQL returned every row; the same text as a parameter returned none
- A review with a hidden script ran in Chrome and read a normal cookie. Escaping stopped it, a Content-Security-Policy stopped it too, and the httpOnly session cookie was never readable. React escapes text for you; dangerouslySetInnerHTML does not
- A server that loads any address loaded an internal page. An allow list without redirects stopped it
- A broken permission check that says "yes" lets everybody in
- Without NODE_ENV=production, the Express error page showed the message and file paths
- npm 11.19 only warned about an install script of a new package, and ran it. With --ignore-scripts it did not run
- npm audit marked lodash 4.17.15 as high`,
      },
      { type: 'code', title: 'safe.js (owner check, allowed addresses, fail closed)', lang: 'js', code: `// 1. Ask two things: does this order exist, AND is it yours? And never glue text into SQL
export async function getOrder(db, userId, orderId) {
  const { rows } = await db.query('SELECT id, item FROM orders WHERE id = $1 AND user_id = $2', [orderId, userId]);
  return rows[0] ?? null;                                   // "not yours" and "not there" look the same: 404
}

// 2. Your server only fetches from places that YOU chose
export async function fetchImage(address, { hosts = ['images.example.com'], protocol = 'https:' } = {}) {
  const url = new URL(address);
  if (url.protocol !== protocol || !hosts.includes(url.hostname)) throw new Error('address not allowed');
  return fetch(url, { redirect: 'error', signal: AbortSignal.timeout(3000) });   // no detours, no waiting for ever
}

// 3. When the check itself breaks, the answer is NO
export async function mayDelete(permissions, userId) {
  try {
    return (await permissions.of(userId)).includes('delete');
  } catch {
    return false;                                           // fail closed (and write it into the log)
  }
}` },
      {
        type: 'tip',
        title: 'Recall drill',
        text: `Take one address of your app with a number in it, log in as a second user, and ask for the number of the first one. Only do this on your own app. Then search your logs for the word password. Tomorrow, write the five pieces (chart, monitor, dye, alarm, guard) from memory. Next lesson: how to shape a whole system.`,
      },
    ],
    mistakes: [
      'Checking only that somebody is logged in, not that the data is theirs.',
      'Logging tokens, cookies or passwords.',
      'Watching only the average duration.',
      'Using a user id as a metric label.',
      'Catching an error in a permission check and allowing the action.',
    ],
    watch: [['Lesson 18 - See What Happens, Keep It Safe', 'Full Stack Lesson 18 · about 9 minutes', 'Full Stack']],
    challenges: [],
  },
];
