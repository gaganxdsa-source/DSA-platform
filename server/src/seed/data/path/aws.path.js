/** AWS track: from basic to advanced, with what it costs. Videos are made for this app and live in Google Drive > AWS.
    Prices come from the AWS public price list for Asia Pacific (Mumbai), read on 29 December 2026, in US dollars before tax.
    Monthly totals are estimates for one assumed app; the assumptions are written next to them. */
export const awsSteps = [
  {
    slug: 'aws-the-map-and-the-bill',
    track: 'aws',
    order: 1,
    level: 'Basic',
    title: 'The Map and the Bill',
    goal: 'Know the main AWS services, which one to pick and why, how the bill works, and what a site costs from 100 to 1,000,000 users a day.',
    blocks: [
      {
        type: 'analogy',
        title: 'Think of it like this: a rented city',
        text: `AWS is a city where you rent everything and every shop has a meter.
- 1. The rented city = regions (a city, for example Mumbai) with availability zones inside (separate data centres).
- 2. The shops = services. Pick each one for the job it does.
- 3. The meter = you pay for time, size, count, and data going out.
- 4. The ladder = as the crowd grows, the setup and the bill grow.
- 5. The leak = things that keep charging while nobody is watching.

Golden rule: start small, and add a shop only when a number asks for it.`,
      },
      {
        type: 'recipe',
        title: 'Which service to pick, and why',
        text: `- A computer to run your code: EC2. Full control, good for steady traffic. Lightsail is the same idea with a fixed monthly price, good for a first small site.
- Code that runs only when a request arrives: Lambda. No server to look after, good for small or bursty traffic.
- Containers without managing servers: ECS on Fargate. Use EKS (Kubernetes) only if your team already needs Kubernetes; the cluster alone is about $73 a month.
- Files (images, videos, backups): S3, never the server disk.
- Related records, orders, money: RDS (PostgreSQL or MySQL). Aurora when one RDS database is no longer enough.
- Simple lookups by one key with very large or spiky traffic: DynamoDB.
- Repeated answers: ElastiCache (Valkey is cheaper per hour than Redis).
- Send files fast, near the visitor: CloudFront.
- More than one server: an Application Load Balancer.
- Domain name: Route 53. Work that can wait: SQS. Messages to many listeners: SNS. Email: SES.
- Watching logs and alarms: CloudWatch. Blocking attacks: WAF.

Server or Lambda, same work (100 ms per request with 512 MB of memory, Mumbai):
- 1.5 million requests a month: Lambda with an HTTP API about $3, one small server about $14.
- 150 million requests a month: Lambda with an HTTP API about $290, four large servers with a load balancer about $235.
- 1.5 billion requests a month: Lambda with an HTTP API about $2,750, 24 servers with a load balancer about $2,460.`,
      },
      {
        type: 'recipe',
        title: 'Price book (Mumbai, US dollars, before tax)',
        text: `Servers, per hour (a month is about 730 hours):
- t4g.small (2 vCPU, 2 GB): 0.0112, about 8 a month
- t4g.medium (2 vCPU, 4 GB): 0.0224, about 16 a month
- m7g.large (2 vCPU, 8 GB): 0.0583, about 43 a month
- m7g.xlarge (4 vCPU, 16 GB): 0.1166, about 85 a month
- A 1-year commitment takes about 34% off these.
Disks and files, per GB per month:
- Server disk (gp3): 0.0912. Database disk: 0.131, or 0.262 with a standby copy.
- S3 Standard: 0.025. Snapshot backup: 0.05.
Databases, per hour (RDS PostgreSQL, one copy; two copies cost double):
- db.t4g.micro 0.021, db.t4g.medium 0.084, db.m7g.large 0.24, db.r7g.xlarge 0.544
- ElastiCache Valkey: cache.t4g.micro 0.016, cache.r7g.large 0.179
Pay per use:
- Lambda: 0.20 per million requests, plus 0.0000133 per GB-second
- API Gateway HTTP API: 1.05 per million requests
- DynamoDB on demand: 0.71 per million writes, 0.14 per million reads
- SQS: 0.40 per million requests, the first million each month free
Network:
- Data into AWS: free. Data out to the internet: first 100 GB a month free, then 0.109 per GB.
- CloudFront (India): first 1 TB and 10 million requests a month free, then 0.109 per GB and 0.012 per 10,000 HTTPS requests.
- CloudFront flat plans: Free 0 (1 million requests, 100 GB), Pro 15 (10 million, 50 TB), Business 200 (125 million, 50 TB), Premium 1,000 (500 million, 50 TB). No overage charges, but delivery can be slowed if you stay far above the allowance.
Always running:
- Load balancer: about 17 a month before traffic. NAT gateway: about 41 a month plus 0.056 per GB.
- Public IPv4 address: about 3.65 a month. EKS cluster: about 73 a month. Route 53 zone: 0.50 a month.`,
      },
      {
        type: 'recipe',
        title: 'Crowd to cost: what a month costs',
        text: `Assumed app: each daily user makes 50 requests and downloads 3 MB a day; the rush hour is 5 times the average. 1 US dollar is about 93 rupees. These are estimates, not quotes.

- 100 users a day: one small Lightsail server. About $8 (750 rupees).
- 1,000 users (3 requests a second at peak): one t4g.small server and one db.t4g.micro database. About $34 (3,200 rupees).
- 10,000 users (29 a second at peak): load balancer, 2 t4g.medium servers, database with standby, 2 small cache nodes. About $275 (26,000 rupees).
- 100,000 users (290 a second at peak): 4 m7g.large servers, db.r7g.xlarge with standby and 1 read copy, 2 cache nodes, firewall. About $3,200 (2.9 lakh rupees). Database about $1,200, CloudFront about $1,000, app servers only about $170.
- 1,000,000 users (2,900 a second at peak): 24 m7g.xlarge servers, an Aurora cluster (1 writer, 2 readers), 6 cache nodes. About $20,000 (19 lakh rupees). CloudFront alone is about $9,300 at list price; at this size companies negotiate discounts.

Estimate your own app:
- 1. Requests per month = daily users x requests per user x 30.
- 2. Data out per month = daily users x MB per user x 30.
- 3. Peak requests per second = monthly requests / 2,592,000 x 5.
- 4. Load test one server to learn how many requests a second it really carries.
- 5. Price each meter, add the always-running things, and keep a 20 to 30% margin.`,
      },
      {
        type: 'recipe',
        title: 'How to scale, in order',
        text: `1. One server with everything on it.
- 2. Move the database to RDS.
- 3. Move files to S3 and put CloudFront in front.
- 4. Two or more servers behind a load balancer, with auto scaling. Keep no user data on the servers.
- 5. A cache for answers that repeat.
- 6. Read copies of the database.
- 7. A queue for slow work.
- 8. Only then: splitting into services, sharding, or a second region.

At each step, measure first. Add the next piece when a number (CPU, memory, database connections, response time) asks for it.`,
      },
      {
        type: 'recipe',
        title: 'Money traps and the free tier',
        text: `- Create a budget alert in AWS Budgets on day one. It warns you, it does not switch anything off.
- A NAT gateway, an idle load balancer, public IPv4 addresses and a forgotten database charge all month.
- A stopped server still pays for its disk and any public address you keep for it.
- Logs cost about 0.67 per GB written to CloudWatch in Mumbai; a chatty app can spend more on logs than on servers.
- Free tier for new accounts: 100 dollars of credits, up to 100 more for trying services; the free plan ends after 6 months or when the credits run out. Check the current terms on the AWS site before you sign up.`,
      },
      {
        type: 'recipe',
        title: 'Interview corner',
        text: `Q: How would you estimate the monthly AWS bill for a new app?
A: Start from users, turn them into requests per second, data sent out and storage, price each meter, add what runs all day, and keep a margin. State your assumptions.

Q: Your one server is at its limit. What first?
A: Measure what is full. Move the database off the server, keep the server stateless, then add a second one behind a load balancer.

Q: Server or Lambda?
A: Lambda for small or bursty traffic and event work. Servers or containers for big, steady traffic. Check both with real numbers.`,
      },
      {
        type: 'tip',
        title: 'The 12 lessons of this course',
        text: `- Part 1, build it: 1 The map and the bill, 2 Your first server, 3 Files and delivery, 4 Databases.
- Part 2, grow it: 5 Many servers, 6 Networks and safety, 7 Caches and queues, 8 Serverless and containers.
- Part 3, run it: 9 Watch and deploy, 10 The bill doctor, 11 Design for any crowd, 12 Interview round.
- Prices change often: check the AWS pricing pages and the AWS Pricing Calculator before you decide.`,
      },
    ],
    mistakes: [
      'Starting with a large cluster for a site that has few users.',
      'Forgetting the meters that run all day: NAT gateway, load balancer, public addresses, idle databases.',
      'Estimating only servers and leaving out the database and the data sent out.',
      'Opening an account and building before setting a budget alert.',
    ],
    watch: [['AWS 01 - The Map and the Bill', 'AWS 01 · about 9 minutes', 'AWS']],
    challenges: [],
  },
  {
    slug: 'aws-your-first-server',
    track: 'aws',
    order: 2,
    level: 'Basic',
    title: 'Your First Server',
    goal: 'Pick a server size, know what it really costs each month, launch it, and lock it so strangers cannot get in.',
    blocks: [
      {
        type: 'analogy',
        title: 'Think of it like this: five things about your first server',
        text: `- 1. The name tag = the size name, for example t4g.small: family, generation, chip, size.
- 2. The battery = burstable (T) servers save up processor power and charge you when it runs out.
- 3. The tickets = three prices for the same server: on demand, a 1-year promise, Spot.
- 4. The guard = the security group. Only web ports open to everyone.
- 5. The switch = running, stopped, terminated. Stopped is not free.`,
      },
      {
        type: 'recipe',
        title: 'Which way to rent, which size, and why',
        text: `- Lightsail: one fixed price with disk, public address and some data transfer. 2 GB is 12 dollars a month (60 GB disk, 1.5 TB transfer in Mumbai). Good for a simple first site.
- EC2: you choose system, size, disk and network rules. Pick it for control and room to grow.
- T family (t4g): quiet with sudden bursts. M family: balanced. C family: more processor per GB. R family: more memory.
- t4g.small reads as: T family, generation 4, g for the Graviton (Arm) chip, size small.
- t4g.small costs half as much per hour as the Intel t3.small. Node, Python and Java run on Arm; Intel-only software does not.
- Small Node or Python app: start with t4g.small (2 GB). Java app: start with t4g.medium (4 GB). Then measure and adjust.`,
      },
      {
        type: 'recipe',
        title: 'Price book (Mumbai, US dollars, before tax, read 30 December 2026)',
        text: `Per month, running day and night (730 hours):
- t4g.micro (1 GB) 4.09, t4g.small (2 GB) 8.18, t4g.medium (4 GB) 16.35, t4g.large (8 GB) 32.70
- m7g.large (8 GB) 42.56, c7g.large (4 GB) 35.84, r7g.large (16 GB) 54.82
Three prices for t4g.small:
- On demand: 8.18, stop any time.
- 1-year reserved, no upfront: 5.18, billed even while the server is off.
- Spot: up to 90% cheaper, but it can be taken back with 2 minutes of warning.
One t4g.small, whole bill:
- Computer 8.18, 20 GB disk 1.82, public address 3.65, 20 GB of backups 1.00: total 14.65 (about 1,400 rupees).
- The first 100 GB sent out to the internet each month is free, shared by the whole account.
- Stopped with a fixed address: about 6.50 (disk, backups, address).`,
      },
      {
        type: 'recipe',
        title: 'The battery: CPU credits',
        text: `- A t4g.small has 2 virtual CPUs and a steady baseline of 20% of each. Micro is 10%, large is 30%.
- Below the baseline it earns credits; above it, it spends them.
- T4g servers run in unlimited mode by default: with no credits left they keep running fast and charge 0.04 dollars per extra vCPU-hour.
- Flat out all month: 8.18 plus 46.72 extra = about 55 dollars. An m7g.large with four times the memory is about 43.
- Quiet then bursty: T family. Always busy: M or C family.`,
      },
      {
        type: 'recipe',
        title: 'Launch checklist',
        text: `- Region Mumbai, system Ubuntu or Amazon Linux (Arm version), size t4g.small.
- Key pair, security group, 20 GB disk, launch.
- Connect, install Node, copy your code, run it under a process manager so it restarts after a crash.
- Give it an Elastic IP, point your domain at it, put Nginx in front, add a free Let's Encrypt certificate.
- When you finish practising: terminate the server AND release the Elastic IP, or the address keeps billing.`,
      },
      {
        type: 'recipe',
        title: 'Lock the door',
        text: `- Open ports 80 and 443 to everyone. Nothing else to everyone.
- SSH (port 22): only your own IP, or no SSH port at all and connect with Session Manager. The launch screen may suggest "anywhere"; change it.
- Never open the database port to the internet.
- Turn on multi factor login for the root user and stop using root daily.
- Give the server an IAM role; never put access keys in code or on the server.
- Keep the key pair safe (AWS has no copy of the private key), install updates, take snapshots and try restoring one.`,
      },
      {
        type: 'recipe',
        title: 'Interview corner',
        text: `Q: When would you not use a burstable T instance?
A: When the processor is busy all the time. Credits run out, extra charges start, and an M or C instance is cheaper and steadier.

Q: How do you secure a new EC2 server?
A: Open only web ports, keep SSH closed or limited to your address, use a role instead of keys, patch it and keep backups.`,
      },
    ],
    mistakes: [
      'Leaving SSH open to the whole internet because the launch screen suggested it.',
      'Running an always-busy app on a T instance and paying for extra CPU every hour.',
      'Thinking a stopped server costs nothing.',
      'Terminating a practice server and forgetting its Elastic IP.',
    ],
    watch: [['AWS 02 - Your First Server', 'AWS 02 · about 9 minutes', 'AWS']],
    challenges: [],
  },
];
