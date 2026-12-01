const config = {
    name: "Khoirul Anam",
    heroSubtitle: "Full-Stack & AI Engineer",
    heroDescription: "Shipping production software for Indonesian MSMEs — POS systems, AI e-commerce, and multi-tenant platforms — for 4+ years.",
    cvDescription: "Full-Stack & AI Engineer with {years}+ years delivering end-to-end production systems across web and mobile. Built POS platforms used by thousands of MSME merchants, AI-driven Model Context Protocol (MCP) servers deployed on Cloudflare edge for store & catalog management, and stock analysis engines — using TypeScript, React Native, Next.js, Node.js, Rust, and LangChain. Focused on systems that ship fast, scale cleanly, and create measurable business value.",
    careerStartYear: 2022,
    profilePictureUrl: "assets/images/profile.jpeg",
    email: "anamskansamal@gmail.com",
    socials: {
        github: "https://github.com/kanam129",
        linkedin: "https://www.linkedin.com/in/k-anam/",
        instagram: "https://www.instagram.com/a_im88/",
        facebook: "https://facebook.com/aimagination88",
        website: "https://kanam.web.id"
    },
    skills: [
        "JavaScript (ES6+)",
        "TypeScript",
        "Rust",
        "Python",
        "LangChain",
        "MCP",
        "Langflow",
        "n8n",
        "Node.js",
        "Next.js",
        "React",
        "React Native",
        "Expo",
        "Express.js",
        "Fastify",
        "MySQL",
        "PostgreSQL",
        "Cloudflare Wrangler",
        "Git",
        "Tailwind CSS",
        "HTML5 & CSS3",
    ],
    experience: [
        {
            company: "PT Mitra Pedagang Indonesia",
            role: "Full Stack Developer",
            period: "Jan 2022 - Present",
            description: "Delivered a full-stack POS system used daily by MSME merchants across Indonesia — covering real-time inventory, QRIS payment processing, and automated financial reporting — by owning the complete cycle from React Native frontend to Node.js and Express.js backend."
        },
        {
            company: "Solvin",
            role: "Front End Developer",
            period: "Jun 2023 - 2025",
            description: "Shipped a dual cross-platform legal consultation app from zero to production on Android and iOS, enabling real-time client–lawyer communication, by building both the user and lawyer interfaces using React Native and Firebase."
        }
    ],
    education: [
        {
            degree: "Information Systems",
            institution: "University of Trunojoyo Madura",
            level: "S1",
            period: "08/2019 - 08/2025",
            gpa: "3.83",
            description: "Balanced high academic performance with active participation in competitions and research, honing practical skills alongside theoretical knowledge.",
            achievements: [
                "2nd Place — Essay Competition, English Festival 2021",
                "Bronze Medal — National Applied Science Project Olympiad 2020",
                "Author — Khazanah: Jurnal Mahasiswa Volume 12 Issue 2",
                "2nd Place — TREN LKTIN 2020"
            ]
        }
    ],
    projects: [
        {
            id: 'digital-stream',
            title: 'Digital Stream — Encrypted HLS Video Platform',
            description: 'Engineered a serverless encrypted HLS video streaming and transcoding platform on Cloudflare Workers, R2, and Containers — combining zero-wait Fast-Cut ingestion, 4-shard parallel 480p ABR transcoding, and a domain-locked embed player.',
            longDescription: `
                <p>Built an end-to-end encrypted HLS video streaming service on Cloudflare's edge stack — handling resumable 8 MB chunked uploads into private R2 storage via scoped upload tokens, followed by retry-safe FFmpeg Fast-Cut (<code>-c:v copy</code>) packaging with per-video AES-128-CBC encryption so videos become playable immediately without waiting for full re-encoding.</p>
                <p>Automated multi-resolution Adaptive Bitrate (ABR) upgrades by fanning out background 480p transcoding across a fixed pool of up to 4 parallel Cloudflare Container shards (2 concurrent FFmpeg workers each) — maintaining active jobs with outbound heartbeat renewals, issuing instant auto-stop on completion to scale to zero, and dynamically upgrading <code>master.m3u8</code> once all shards finish.</p>
                <p>Protected digital video delivery behind stateless HMAC-SHA256 signed tokens (cached <code>CryptoKey</code> for near-zero verification overhead), timing-safe admin auth, and edge segment caching via <code>caches.default</code> with <code>ReadableStream.tee()</code> — paired with a custom HLS.js player supporting standalone and domain-locked frameless <code>/embed</code> playback (CSP <code>frame-ancestors</code> + <code>postMessage</code> events).</p>
                <br>
                <h4>Key Features:</h4>
                <ul>
                    <li>Resumable 8 MB chunked upload pipeline with scoped temporary upload sessions &amp; retry-safe finalization</li>
                    <li>Zero-wait FFmpeg Fast-Cut (<code>-c:v copy</code>) HLS packaging with per-video AES-128-CBC segment encryption</li>
                    <li>4-shard parallel Cloudflare Container transcoding pool (Original + 480p ABR) with instant auto-stop scale-to-zero</li>
                    <li>Private R2 streaming gated by stateless HMAC-SHA256 tokens and Cloudflare Edge caching (<code>ETag</code> / <code>304</code>)</li>
                    <li>Frameless embed player (<code>/embed/:token/:video_id</code>) with CSP <code>frame-ancestors</code> domain lock, <code>no-referrer</code>, and <code>postMessage</code> lifecycle events</li>
                    <li>Custom HLS.js player with live canvas buffer bar, ABR quality switcher, 3-zone gestures (double-tap &plusmn;10s, press-and-hold 2x speed), keyboard shortcuts, PiP, and <code>localStorage</code> watch-progress resume</li>
                </ul>
                <br>
                <h4>Technical Stack:</h4>
                <p>TypeScript, Cloudflare Workers, Cloudflare Containers, Durable Objects, Cloudflare R2, Node.js, FFmpeg, Docker (Alpine), HLS.js, Web Crypto API (HMAC-SHA256 &amp; AES-128), Bun</p>
            `,
            tags: ['Cloudflare Workers', 'Cloudflare Containers', 'Cloudflare R2', 'FFmpeg', 'TypeScript', 'HLS Streaming', 'Fullstack'],
            imageUrls: [
                'assets/images/digital-stream/1.png',
            ],
            liveUrl: '#',
            sourceUrl: '#',
        },
        {
            id: 'cuanki-ai-assistant',
            title: 'Cuanki AI — Agentic Personal Finance Assistant',
            description: 'Built a tool-calling AI financial assistant on Cloudflare Workers AI (DeepSeek with Llama 3.3 failover) and a stateless MCP server — enabling natural-language expense logging, live affordability checks, interactive wallet/goal disambiguation, and dual-persona coaching.',
            longDescription: `
                <p>Built an edge-native agentic financial assistant running on Cloudflare Workers AI with DeepSeek as the primary model and automatic failover to Llama 3.3 70B — orchestrating multi-turn tool execution (up to 5 tool calls per turn with 10-turn conversation memory), reasoning-tag cleanup, and deterministic persona-matched fallbacks for low-latency mobile chat.</p>
                <p>Engineered 11 financial domain tools shared across both the in-app chat agent and a JWT-authenticated stateless MCP (JSON-RPC 2.0) server — enforced with strict intent-safety guardrails so purchase-permission questions ("can I buy lunch for 35k today?") always cross-check live wallet balances and daily/cycle budgets, while inter-wallet transfers, balance adjustments, and goal deposits are never mislogged as expenses.</p>
                <p>Designed a human-in-the-loop chat UX in React Native where ambiguous requests render one-tap disambiguation chips (<code>pendingAction</code> to pick a source wallet, saving goal, or quick action) alongside tappable auto-logged transaction cards for instant editing, dual-persona coaching (supportive vs. witty roast), and an offline Indonesian natural-language parser supporting multi-item phrases and Rupiah slang.</p>
                <br>
                <h4>Key Features:</h4>
                <ul>
                    <li>Edge tool-calling AI agent on Cloudflare Workers AI (DeepSeek primary + Llama 3.3 70B automatic failover)</li>
                    <li>11 financial tools shared with a JWT-scoped stateless MCP (JSON-RPC 2.0) server covering transactions, wallets, transfers, balance reconciliation, saving goals, habits &amp; summaries</li>
                    <li>Real-time purchase affordability advisor cross-checking live wallet balances, remaining daily allowance, and cycle savings targets</li>
                    <li>Human-in-the-loop interactive disambiguation chips (<code>pendingAction</code>) and tappable logged-transaction edit cards inside chat bubbles</li>
                    <li>Context-aware dual persona (supportive vs. witty roast) injected with live budget, streak, and payday-cycle context</li>
                    <li>Offline Indonesian NLP fallback parser supporting multi-item splitting and Rupiah slang (<code>gopek</code>–<code>cepek</code>, <code>rb</code>/<code>jt</code>)</li>
                </ul>
                <br>
                <h4>Technical Stack:</h4>
                <p>TypeScript, Cloudflare Workers AI (DeepSeek, Llama 3.3 70B), MCP (JSON-RPC 2.0), Hono, Cloudflare Workers, Cloudflare D1, Zod, React Native, Expo, Zustand</p>
            `,
            tags: ['AI Agent', 'Cloudflare Workers AI', 'DeepSeek', 'MCP Server', 'TypeScript', 'React Native', 'Fintech'],
            imageUrls: [
                'assets/images/cuanki-ai/1.jpeg',
                'assets/images/cuanki-ai/2.jpeg',
                'assets/images/cuanki-ai/3.jpeg',
            ],
            liveUrl: '#',
            sourceUrl: '#',
        },
        {
            id: 'cuanki-finance-companion',
            title: 'Cuanki — Gamified Personal Finance App',
            description: 'Built a gamified personal finance app featuring an 8-mood interactive mascot, payday-aware adaptive daily budgeting, multi-wallet & virtual pocket saving goals, behavioral analytics, and Cloudflare D1 cloud sync.',
            longDescription: `
                <p>Built a cross-platform personal finance app in React Native (Expo SDK 54) designed to make daily expense tracking effortless and habit-forming — pairing a responsive 3-tab interface (Overview, History, Reports) with an 8-mood animated mascot, 48 custom emotes, a 580-template contextual speech engine, daily quests, and streak &amp; level progression.</p>
                <p>Engineered a complete cashflow and planning engine featuring payday-aware adaptive daily budgets with auto-allocation presets (50/30/20, 70/20/10, Safe-to-Spend), multi-wallet management (Cash, Bank, E-Wallet, Savings) with inter-wallet transfers and balance reconciliation, and virtual pocket saving goals (Celengan) that earmark funds inside linked wallets — supporting both target-based and ongoing targetless savings.</p>
                <p>Backed by an edge-first Hono API on Cloudflare Workers and Cloudflare D1 delivering seamless cloud sync, behavioral spending analytics (weekly comparisons, month-end burn forecasts, habit tips), one-tap Excel (.xlsx) &amp; CSV report exports, and Cloudflare Cron-scheduled FCM HTTP v1 daily check-in and No-Spend reminders.</p>
                <br>
                <h4>Key Features:</h4>
                <ul>
                    <li>Interactive 8-mood animated mascot with poke feedback, 48 custom animated emotes, 580-template contextual speech engine, levels, daily quests &amp; streaks</li>
                    <li>Adaptive daily budgeting synced to monthly/weekly payday cycles with auto-allocation planner and tomorrow's allowance projection</li>
                    <li>Multi-wallet tracking (Cash, Bank, E-Wallet, Savings) with inter-wallet transfers, balance reconciliation, and free vs. earmarked balance breakdown</li>
                    <li>Virtual pocket saving goals (Celengan) supporting target-based &amp; targetless ongoing savings, leftover budget prompts, withdrawals, and goal archiving</li>
                    <li>Behavioral spending analytics (weekly comparisons, month-end burn forecast, habit tips) plus one-tap Excel (.xlsx) &amp; CSV monthly report export</li>
                    <li>Cloudflare D1 cloud sync and Cron-scheduled FCM HTTP v1 daily check-in &amp; No-Spend reminders</li>
                </ul>
                <br>
                <h4>Technical Stack:</h4>
                <p>React Native, Expo (SDK 54), Expo Router, TypeScript, NativeWind, Redux Toolkit, Zustand, React Native Reanimated, Hono, Cloudflare Workers, Cloudflare D1, Zod, Firebase Cloud Messaging (FCM), SheetJS (xlsx)</p>
            `,
            tags: ['React Native', 'Expo', 'TypeScript', 'Cloudflare Workers', 'Cloudflare D1', 'Fintech', 'Gamification'],
            imageUrls: [
                'assets/images/cuanki/1.png',
                'assets/images/cuanki/2.png',
                'assets/images/cuanki/3.png',
                'assets/images/cuanki/4.png',
            ],
            liveUrl: '#',
            sourceUrl: '#',
        },
        {
            id: 'mpix-store-mcp',
            title: 'MPIX Store MCP & Cashier AI — Full-Store AI Operations',
            description: 'Powered an in-app multimodal Cashier AI (text, photo, voice) and external MCP clients by building a 50-tool Model Context Protocol server on Cloudflare Workers, Durable Objects, KV, and R2 — letting merchants run POS sales, batch stock intake, purchasing, finance, and Excel/PDF reporting conversationally with atomic human-in-the-loop approvals.',
            longDescription: `
                <p>Transformed store and cashier operations into a conversational, multimodal workflow by pairing a <strong>50-tool Model Context Protocol (MCP) server</strong> on Cloudflare Workers (<code>mcp.mpix.ai</code>) with a built-in <strong>Cashier AI Assistant</strong> inside the React Native &amp; Electron POS app — allowing merchants and staff to run nearly any store operation via text, supplier receipt photos, or native voice notes, as well as from external MCP clients (Claude, Cursor) and a PIN-gated Telegram bot.</p>
                <p>Engineered complete end-to-end store coverage across 22 read/analytics tools, 23 guarded write tools, and 5 report generators: multi-branch queries, catalog &amp; online publishing CRUD, batch stock intake from receipt photos (<code>add_stock_batch</code>), purchasing with supplier debt journals, FIFO POS checkout &amp; kasbon/open-bill recording, finance account/cash-mutation bookkeeping, and downloadable <strong>Excel (.xlsx) &amp; PDF</strong> reports hosted on Cloudflare R2 with 1-hour expiring links.</p>
                <p>Built enterprise-grade multi-tenant safety on the edge: every state-changing tool passes through a two-step <strong>atomic confirmation gate</strong> backed by <strong>Cloudflare Durable Objects</strong> (preventing double-execution with read-and-delete atomicity, isolated per tenant and <code>staff_id</code>), combined with OAuth 2.0 &amp; direct cashier token authentication, per-merchant rate limiting (120 req/min), cross-branch write protection, RBAC permission checks, and multi-row approval cards with auto-continue flows inside the cashier UI.</p>
                <br>
                <h4>Key Features:</h4>
                <ul>
                    <li><strong>50-Tool Production MCP Server:</strong> 22 read/analytics tools, 23 write tools, and 5 report generators covering products, batch stock, POS sales (FIFO), purchasing/kulakan, contacts, finance journals, online orders, and multi-branch operations</li>
                    <li><strong>Multimodal In-App Cashier AI (Mobile &amp; Desktop):</strong> Supports text prompts, compressed camera/gallery photo attachments (e.g., supplier invoices for batch stock-in), and native voice recording (<code>expo-audio</code>) with transcription</li>
                    <li><strong>Atomic Human-in-the-Loop Approvals:</strong> Every write/delete action renders structured multi-row approval cards with tool execution traces and auto-continue multi-step confirmation backed by Cloudflare Durable Objects</li>
                    <li><strong>Instant R2 Report Exports:</strong> 5 dedicated seller report tools (financial, inventory, cashier shifts, customers, staff) generating 1-hour Cloudflare R2 Excel (<code>.xlsx</code>) &amp; PDF download links directly in chat</li>
                    <li><strong>Multi-Tenant Edge Security:</strong> OAuth 2.0 provider (<code>OAUTH_KV</code>) + direct cashier session tokens (<code>MCP_KV</code>), per-tenant rate limiting, staff-level isolation, cross-branch write guards, audit logging, and Owner PIN-gated Telegram/MCP access</li>
                </ul>
                <br>
                <h4>Technical Stack:</h4>
                <p>TypeScript, Model Context Protocol (MCP v2), Cloudflare Workers, Cloudflare Durable Objects, Cloudflare R2, Cloudflare KV, OAuth 2.0, Zod, React Native, Expo, Electron, JSON-RPC, REST API</p>
            `,
            tags: ['TypeScript', 'MCP Server', 'AI Agent', 'Cloudflare Workers', 'Durable Objects', 'React Native', 'POS'],
            imageUrls: [
                'assets/images/mpix-mcp/6.jpeg',
                'assets/images/mpix-mcp/4.jpeg',
                'assets/images/mpix-mcp/5.jpeg',
                'assets/images/mpix-mcp/7.jpeg',
                'assets/images/mpix-mcp/3.png',
                'assets/images/mpix-mcp/1.png',
                'assets/images/mpix-mcp/2.png',
            ],
            liveUrl: 'https://mcp.mpix.ai/mcp',
            sourceUrl: '#'
        },
        {
            id: 'mpstore',
            title: 'MPStore App',
            description: 'Reduced daily checkout friction for thousands of MSME merchants by delivering a full POS system — inventory, QRIS payments, and financial reports — built end-to-end with React Native and Node.js.',
            longDescription: `
                <p>Delivered a full-stack POS system that became the daily operational backbone for thousands of Indonesian MSME merchants — by owning every layer from the React Native cashier UI to the Node.js/Express.js backend, within a SuperApp ecosystem targeting traditional warung and kiosk businesses.</p>
                <p>Reduced checkout complexity and payment failure rate by building a real-time cashier interface covering inventory look-up, QRIS payment processing, and automated receipt generation — then scaled to full-stack ownership to design the backend data model and integrate financial reporting used in daily reconciliation.</p>
                <br>
                <h4>Key Features:</h4>
                <ul>
                    <li>Real-time Point of Sale (POS) system</li>
                    <li>Inventory management</li>
                    <li>QRIS digital payment processing</li>
                    <li>Financial report generation</li>
                    <li>PPOB (digital product sales)</li>
                </ul>
                <br>
                <h4>Technical Stack:</h4>
                <p>React Native, Node.js, Express.js, MySQL, Redis</p>
            `,
            tags: ['React Native', 'Mobile', 'POS', 'Fullstack', 'MSME'],
            imageUrls: [
                'https://kanam.web.id/assets/images/mpstore_1.jpg',
                'https://kanam.web.id/assets/images/mpstore_2.jpg',
                'https://kanam.web.id/assets/images/mpstore_3.jpg',
            ],
            liveUrl: 'http://mpstore.co.id/app',
            sourceUrl: '#'
        },
        {
            id: 'garsindo-erp-dashboard',
            title: 'Garsindo ERP Dashboard',
            description: 'Built a comprehensive end-to-end ERP dashboard — covering Inventory, Sales, Purchasing, and Service Management — with real-time stock tracking and automated document generation using Next.js, TypeScript, and MySQL.',
            longDescription: `
                <p>Streamlined enterprise operations for a distribution and service company by architecting a custom full-stack ERP system built with Next.js, TypeScript, and MySQL — unifying Inventory, Sales, Purchasing, and Service Management into one seamless platform.</p>
                <p>Delivered an integrated sales and purchasing cycle (Quotation → Order → Delivery/Receiving → Invoicing → Payment) with automated document generation, stock deduction, and account reconciliation.</p>
                <p>Engineered a dedicated Service Management module to handle repair ticketing, sparepart allocation, unit diagnostic tracking, and warranty history — significantly improving technician turnaround time and service transparency for clients.</p>
                <br>
                <h4>Key Features:</h4>
                <ul>
                    <li><strong>Inventory Management:</strong> Multi-warehouse stock tracking, real-time stock cards, and low-stock alerts</li>
                    <li><strong>Sales Module:</strong> End-to-end Quotation → Sales Order → Delivery Order (DO) → Sales Invoice → Account Receivables workflow</li>
                    <li><strong>Purchasing Module:</strong> Purchase Order (PO) → Goods Receiving → Purchase Invoice → Account Payables management</li>
                    <li><strong>Service Management:</strong> Repair/service ticketing, spare part allocation & cost estimates, technician work order tracking, and service billing</li>
                    <li>Automated document generation (Invoices, POs, Delivery Orders, Service Work Orders) with printable templates</li>
                    <li>Role-based access control & user activity audit trails</li>
                </ul>
                <br>
                <h4>Technical Stack:</h4>
                <p>Next.js, React, TypeScript, Tailwind CSS, Node.js, MySQL</p>
            `,
            tags: ['Next.js', 'TypeScript', 'Fullstack', 'ERP', 'MySQL', 'Tailwind CSS'],
            imageUrls: [
                'assets/images/garsindo/1.png',
                'assets/images/garsindo/2.png',
                'assets/images/garsindo/3.png',
                'assets/images/garsindo/4.png',
                'assets/images/garsindo/5.png',
            ],
            liveUrl: '#',
            sourceUrl: '#',
        },
        {
            id: 'auto-transcript',
            title: 'Auto-Transcript — Realtime Offline Meeting Captions',
            description: 'Cut perceived transcription latency from 11.7s to 2.5s by building a Rust + Tauri desktop app that captures system audio with no virtual driver and runs Whisper entirely on-device — no audio ever leaves the machine.',
            longDescription: `
                <p>Enabled people to follow meetings in a language they are still learning by building a desktop app that captures the audio <strong>coming out</strong> of the computer, transcribes it locally with whisper.cpp, and renders it as large type in a window pinned next to Zoom — architected end-to-end in Rust and React as the sole developer.</p>
                <p>Reduced the delay between a sentence being spoken and its text appearing from 10.5&ndash;11.7 s to 2.45&ndash;2.74 s (worst case 17.9 s to 4.3 s) by treating latency as a measurement problem rather than a model problem: a replay harness proved inference was steady at ~0.7 s and that the real cost sat in the segmenter, the 30-second encoder window Whisper pays for regardless of chunk length, and a language-detection pass that alone cost 1.75 s.</p>
                <p>Removed the usual BlackHole-style virtual audio driver from the install path by building capture on a CoreAudio process tap on macOS and WASAPI loopback on Windows &mdash; the user's output device is untouched, volume keys keep working, and setup is a drag to Applications instead of a driver install.</p>
                <br>
                <h4>Engineering Highlights:</h4>
                <ul>
                    <li><strong>4.7&times; latency reduction, measured not estimated:</strong> a replay harness (<code>examples/sim.rs</code>) feeds a WAV file through the real pipeline at real speed and records user-perceived delay &mdash; the number a person actually feels, not real-time factor</li>
                    <li><strong>Dual-model pipeline:</strong> <code>large-v3-turbo</code> produces the kept text while <code>small</code> drives the ~600 ms grey preview and doubles as the language detector, sidestepping a full extra encoder pass in the large model</li>
                    <li><strong>Adaptive segmentation:</strong> hangover drops from 320 ms to 260 ms once a chunk passes 3.5 s, with a 6 s hard cap cut at the quietest frame &mdash; the single largest latency contributor, which no amount of model speed could offset</li>
                    <li><strong>Hallucination filtering:</strong> Whisper invents text on silence, so segments are dropped on high <code>no_speech_prob</code>, a stock-phrase blacklist, word-repetition, and verbatim repeats of the previous segment</li>
                    <li><strong>Two audio tracks, one invisible:</strong> the microphone is transcribed separately for summaries but never shown live &mdash; speaker separation for free, with no diarisation model on an 8 GB machine</li>
                    <li><strong>Evidence-driven decisions:</strong> flash attention and prefix locking (LocalAgreement-2) adopted; a faster 450 ms preview cadence and a large-model preview both measured, found worse, and rejected</li>
                </ul>
                <br>
                <h4>Product Features:</h4>
                <ul>
                    <li>Fully offline &mdash; the app makes no network connection except to download the model you choose</li>
                    <li>Two deliberately different views: a live view with a fixed reading line and no scrolling, and a history view with timestamps, full-text search across every session, and inline editing</li>
                    <li>Automatic handling of meetings that switch between English and Indonesian mid-sentence</li>
                    <li>Export to Markdown, plain text, SRT, and JSON</li>
                    <li>Quality levels that configure the main and preview models together</li>
                    <li>Cross-platform release pipeline: GitHub Actions builds macOS (Apple silicon + Intel) and Windows installers, gated on a version-vs-tag check and published only when every platform succeeds</li>
                </ul>
                <br>
                <h4>Technical Stack:</h4>
                <p>Rust, Tauri 2, whisper.cpp (whisper-rs, Metal backend), cpal, rubato, SQLite (rusqlite), React 19, TypeScript, Zustand, Vite, GitHub Actions</p>
                <br>
                <p><em>Latency and memory figures measured on a MacBook Pro (M2, 8 GB) with the Metal backend; full methodology and the rejected experiments are documented in the repository's BENCHMARK.md.</em></p>
            `,
            tags: ['Rust', 'Tauri', 'React', 'TypeScript', 'Whisper', 'On-Device AI', 'Desktop App', 'Open Source'],
            imageUrls: [
                'https://github.com/kanam129/auto-transcript/raw/main/docs/screenshots/live.png',
                'https://github.com/kanam129/auto-transcript/raw/main/docs/screenshots/onboarding.png',
                'https://github.com/kanam129/auto-transcript/raw/main/docs/screenshots/history.png',
            ],
            liveUrl: 'https://github.com/kanam129/auto-transcript/releases/latest',
            sourceUrl: 'https://github.com/kanam129/auto-transcript',
        },
        {
            id: 'mpstore-payment-link',
            title: 'MPStore Payment Link & Invoice',
            description: 'Eliminated payment integration complexity for merchants by building a shareable invoice link system supporting QRIS, multi-bank Virtual Account, and Credit Card — with dynamic fee calculation and edge deployment on Cloudflare Workers.',
            longDescription: `
                <p>Eliminated payment friction for MPStore merchants by building a shareable invoice link system — customers open a link, review the invoice, and pay without installing any app — handling three integration modes (Standard, H2H, and Web) with separate encryption logic and status polling per mode, as the sole fullstack developer.</p>
                <p>Prevented payment amount discrepancies by implementing dynamic admin fee calculation: reverse QRIS fee formula, flat credit card percentage, and real-time Virtual Account fee fetched from the payment provider API — ensuring the amount customers see before confirming is always accurate.</p>
                <p>Maintained fast page load for all payment flows by deploying on Cloudflare Workers edge via OpenNext, with client-side QR code generation for payment proof — eliminating the server roundtrip at the final confirmation step.</p>
                <br>
                <h4>Key Features:</h4>
                <ul>
                    <li>Shareable invoice links with order ID encryption for enhanced security</li>
                    <li>Multi-method payment: QRIS, multi-bank Virtual Accounts, and Credit Cards</li>
                    <li>Dynamic admin fee calculator (reverse QRIS fee formula, flat CC rate, real-time VA fee)</li>
                    <li>Three integration modes: Standard, Host-to-Host (H2H), and Web</li>
                    <li>Automated real-time payment status polling</li>
                    <li>Client-side QR code generation for digital payment confirmation</li>
                    <li>Edge deployment via Cloudflare Workers (OpenNext / Wrangler)</li>
                </ul>
                <br>
                <h4>Technical Stack:</h4>
                <p>Next.js 15, TypeScript, Tailwind CSS, Cloudflare Workers, OpenNext, Wrangler, Axios, Moment.js</p>
            `,
            tags: ['Next.js', 'TypeScript', 'Cloudflare Workers', 'Fullstack', 'Payment'],
            imageUrls: [
                'assets/images/payment-link/1.jpeg',
                'assets/images/payment-link/2.jpeg',
                'assets/images/payment-link/3.jpeg',
            ],
            liveUrl: '#',
            sourceUrl: '#',
        },
        {
            id: 'stock-analysis-mcp-server',
            title: 'Stock Analysis MCP Server',
            description: 'Built a 16-tool IDX stock analysis engine — covering technical indicators, fundamental screening, and real-time news — runnable as both a REST API and a native MCP Server for Claude Desktop, using Python and FastAPI.',
            longDescription: `
                <p>Enabled advanced market analysis for Indonesian stocks without paid API costs by building a dual-mode engine — REST API and native MCP Server — that integrates 15+ technical/fundamental filters and real-time news feeds directly into Claude Desktop.</p>
                <p>Improved analytical accuracy by shipping version 3, which included bug fixes for Bollinger Bands, updated 2026 IDX constituent data, and the addition of 9 advanced market indicators (Stochastic, Ichimoku, VWAP, etc.), enabling professional-grade screening within an AI conversational interface.</p>
                <p>Minimized infrastructure overhead by implementing in-memory caching for redundant API requests, ensuring fast performance for the 16 available analysis tools while leveraging real-time data from 9 Indonesian and global sources.</p>
                <br>
                <h4>Key Features:</h4>
                <ul>
                    <li>Dual-mode: REST API (FastAPI) + MCP Server (stdio) in a unified codebase</li>
                    <li>16 analytical tools: fundamental screening, basic & advanced technical indicators, market news</li>
                    <li>Advanced technical indicators: Stochastic, ATR, ADX, OBV, VWAP, Williams %R, CCI, Ichimoku Cloud, Golden/Death Cross</li>
                    <li>IDX stock screening (LQ45/IDX30/IDX80/Sectoral) with 15+ fundamental & technical filters + 7 ready presets</li>
                    <li>Real-time financial news via DuckDuckGo Search + 9 Indonesian & global RSS feeds (no API key required)</li>
                    <li>In-memory caching layer for optimized API request performance</li>
                </ul>
                <br>
                <h4>Technical Stack:</h4>
                <p>Python, FastAPI, Uvicorn, MCP (Model Context Protocol), pandas, pandas-ta, NumPy, DuckDuckGo Search, feedparser</p>
            `,
            tags: ['Python', 'MCP Server', 'FastAPI', 'Stock Analysis', 'AI Tools'],
            imageUrls: [
                'assets/images/mcp-saham/1.png',
                'assets/images/mcp-saham/2.png',
                'assets/images/mcp-saham/3.png',
                'assets/images/mcp-saham/4.png',
            ],
            liveUrl: '#',
            sourceUrl: '#',
        },
        {
            id: 'mpstore-miniweb',
            title: 'MPStore Miniweb',
            description: 'Enabled zero-config branded storefronts for every MPStore merchant by architecting a multi-tenant Next.js 14 platform with AI chat checkout, deployed globally on Cloudflare Workers edge.',
            longDescription: `
                <p>Enabled zero-configuration branded storefronts for every MPStore merchant — each accessible at a unique URL with no setup required — by designing a dynamic multi-tenant routing system in Next.js 14 App Router, owning the full architecture from product browsing to QRIS payment completion.</p>
                <p>Improved merchant conversion by integrating an AI-powered chat checkout, allowing customers to browse products and complete the entire purchase through natural conversation — without leaving the page or installing an app.</p>
                <p>Reduced global latency for all storefronts by deploying the entire platform on Cloudflare Workers via OpenNext edge, with client-side QR code generation for digital product delivery — eliminating server roundtrips at the moment of purchase.</p>
                <br>
                <h4>Key Features:</h4>
                <ul>
                    <li>Multi-tenant storefront — unique URL per merchant</li>
                    <li>Full e-commerce flow: product listing, cart, checkout, order tracking</li>
                    <li>AI chat-based checkout</li>
                    <li>Interactive map & geolocation for delivery address</li>
                    <li>Digital product download support with QR code</li>
                    <li>Secure payment gateway integration</li>
                    <li>Edge deployment via Cloudflare Workers (OpenNext)</li>
                </ul>
                <br>
                <h4>Technical Stack:</h4>
                <p>Next.js 14, TypeScript, Tailwind CSS, Leaflet, next-auth, Cloudflare Workers (OpenNext / Wrangler)</p>
            `,
            tags: ['Next.js', 'TypeScript', 'E-commerce', 'Multi-tenant', 'AI Chatbot', 'Cloudflare Workers', 'Fullstack'],
            imageUrls: ['https://kanam.web.id/assets/images/miniweb_1.jpg', 'https://kanam.web.id/assets/images/miniweb_2.jpg'],
            liveUrl: 'https://toko.mpstore.co.id/mpixcafe',
            sourceUrl: '#'
        },
        {
            id: 'personal-project-erpnext-ai',
            title: 'ERPNext AI Integration',
            description: 'Enabled natural language control of ERP business data — full CRUD operations via conversational commands — by integrating a Langflow AI agent directly into the ERPNext interface via its REST API.',
            longDescription: `
                <p>Enabled non-technical staff to perform full CRUD operations on ERPNext business data by integrating a Langflow AI agent into the dashboard, which interprets natural language commands and executes them via REST API calls.</p>
                <p>Reduced data entry and operational complexity by streamlining tasks like "create sales order" or "check inventory" into conversational prompts, effectively removing the need for manual navigation through deep menu trees.</p>
                <p>Demonstrated the feasibility of AI-driven business process automation by deploying the Langflow-to-API bridge, allowing for scalable, text-based interaction with complex ERP datasets.</p>
                <br>
                <h4>Key Features:</h4>
                <ul>
                    <li>Conversational AI assistant for ERPNext</li>
                    <li>Create, Read, Update, Delete (CRUD) operations via natural language</li>
                    <li>API-based interaction with ERPNext</li>
                </ul>
                <br>
                <h4>Technical Stack:</h4>
                <p>Langflow, Python, ERPNext API, Docker</p>
            `,
            tags: ['AI', 'ERPNext', 'Langflow', 'API', 'Fullstack'],
            imageUrls: [
                'https://kanam.web.id/assets/images/erpnext_1.png',
                'https://kanam.web.id/assets/images/erpnext_2.jpeg',
                'https://kanam.web.id/assets/images/erpnext_3.jpeg',
            ],
            liveUrl: '#',
            sourceUrl: '#'
        },
        {
            id: 'mpstore-cashier-dashboard',
            title: 'MPStore Cashier Dashboard',
            description: 'Reduced multi-branch data reconciliation effort by building a centralized dashboard with Advanced JSON filter builder and bulk product sync, using a performant Rust (Axum + SeaORM) backend and a Next.js frontend.',
            longDescription: `
                <p>Reduced multi-branch reconciliation effort for administrators by building a centralized management dashboard — using a Rust (Axum + SeaORM) backend and Next.js BFF frontend — that aggregates complex store data from multiple branches into a single unified interface.</p>
                <p>Increased operational efficiency for large inventories by engineering a server-side JSON filter builder, allowing admins to execute complex queries across thousands of records with zero performance degradation.</p>
                <p>Ensured consistent pricing and catalog management across branches by developing a "Sapu Jagat" bulk product sync system, providing granular control over price overrides while maintaining branch-specific operational flexibility.</p>
                <br>
                <h4>Key Features:</h4>
                <ul>
                    <li>Multi-branch aggregation dashboard with dynamic branch filtering</li>
                    <li>Product catalog management with JSON-based Advanced Filter Builder</li>
                    <li>Cross-branch product synchronization (including bulk sync)</li>
                    <li>Granular branch price editing permissions via <code>sync_allow_custom_price</code> flag</li>
                    <li>URL-synchronized filter states for consistent UX and shareable URLs</li>
                    <li>Secure authentication and server-side data fetching with BFF architecture</li>
                </ul>
                <br>
                <h4>Technical Stack:</h4>
                <p>Rust, Axum, SeaORM, Next.js, TypeScript, Shadcn UI, React, PostgreSQL</p>
            `,
            tags: ['Rust', 'Next.js', 'Fullstack', 'Dashboard', 'TypeScript', 'SeaORM'],
            imageUrls: [
                'assets/images/cashier-dashboard/1.jpeg',
                'assets/images/cashier-dashboard/2.jpeg',
                'assets/images/cashier-dashboard/3.jpeg',
            ],
            liveUrl: '#',
            sourceUrl: '#',
        },
        {
            id: 'agendakota-app',
            title: 'AgendaKota — Event Management App',
            description: 'Built an end-to-end event management platform enabling ticket sales, QR-based attendee check-in, and multi-org management — secured with layered auth (Google OAuth, OTP, 2FA) — using React Native, Expo SDK 54, and TypeScript.',
            longDescription: `
                <p>Enabled end-to-end event management by building a multi-platform mobile application — handling ticket sales, revenue tracking, and real-time QR check-ins — using React Native with Expo SDK 54 and TypeScript.</p>
                <p>Secured sensitive user and financial data against unauthorized access by implementing a multi-layered authentication strategy: combining Google OAuth, OTP, and 2FA with AES-256-CBC payload encryption and JWT-signed API keys for every request.</p>
                <p>Optimized frontend development velocity by creating a custom design system and reusable component library, ensuring UI consistency across dashboard, finance, and ticketing screens while maintaining high performance via Expo Router.</p>
                <br>
                <h4>Key Features:</h4>
                <ul>
                    <li>Multi-organization and multi-event management within a single account</li>
                    <li>Paid and free event ticketing system with promotional discount vouchers</li>
                    <li>Real-time QR Code scanner for rapid attendee check-in</li>
                    <li>Organizer analytics dashboard (active events, gross revenue, attendee counts, check-in stats)</li>
                    <li>Multi-method authentication: Email/Password, Google OAuth, Email OTP, and 2FA</li>
                    <li>API security layer with JWT x-api-key headers and AES-256-CBC payload encryption</li>
                </ul>
                <br>
                <h4>Technical Stack:</h4>
                <p>React Native, Expo (SDK 54), TypeScript, NativeWind, Expo Router, React Hook Form, Zod, Axios, Day.js, expo-camera, expo-auth-session</p>
            `,
            tags: ['React Native', 'Expo', 'TypeScript', 'Mobile', 'Event Management'],
            imageUrls: [
                'assets/images/agendakota/1.jpeg',
                'assets/images/agendakota/2.jpeg',
                'assets/images/agendakota/3.jpeg',
                'assets/images/agendakota/4.jpeg',
            ],
            liveUrl: '#',
            sourceUrl: '#',
        },
        {
            id: 'solvin-app',
            title: 'Solvin App',
            description: 'Shipped a dual cross-platform app — client and lawyer interfaces — enabling real-time legal consultation via chat with document sharing, built from zero to production on Android and iOS using React Native and Firebase.',
            longDescription: `
                <p>Enabled direct access to professional legal advice by shipping a dual-interface mobile application (Client and Lawyer apps) from zero to production on Android and iOS, using a unified React Native codebase.</p>
                <p>Reduced the friction of hiring lawyers by building a real-time, secure chat system that supports document sharing and case file management, allowing users to consult and receive professional guidance instantly from their mobile devices.</p>
                <p>Streamlined the entire legal consultation workflow by integrating Firebase for real-time state management, providing immediate communication between lawyers and clients while maintaining secure data handling for sensitive legal records.</p>
                <br>
                <h4>Key Features:</h4>
                <ul>
                    <li>Dual mobile applications for clients and legal experts</li>
                    <li>Real-time chat for legal consultations</li>
                    <li>Document sharing and case management</li>
                    <li>Cross-platform support (Android & iOS)</li>
                </ul>
                <br>
                <h4>Technical Stack:</h4>
                <p>React Native, Firebase, WebSocket</p>
            `,
            tags: ['React Native', 'Mobile', 'Frontend', 'Legal Tech', 'Chat'],
            imageUrls: [
                'https://kanam.web.id/assets/images/solvin_1.jpg',
                'https://kanam.web.id/assets/images/solvin_2.jpg',
            ],
            liveUrl: '#',
            sourceUrl: '#'
        },
        {
            id: 'pay-access',
            title: 'Pay Access',
            description: 'Built a cross-platform fintech app enabling international money transfers with real-time currency conversion and multi-method payment support (QRIS, Credit Card) — delivered for Android, iOS, and web from a single React Native + Expo codebase.',
            longDescription: `
                <p>Enabled international money transfers and cross-platform financial management by delivering a unified mobile and web application built with React Native and Expo, architected to run seamlessly on Android, iOS, and browsers via Expo Router.</p>
                <p>Ensured smooth user performance under heavy financial workflows by applying advanced memoization techniques (useCallback, useMemo) and event-driven state management to track currency conversion and payment selection without Redux overhead.</p>
                <p>Enhanced accessibility for global users by implementing multi-language support (i18n) and a date-grouped transaction history system, delivering a clean, readable financial interface regardless of the user's region or device.</p>
                <br>
                <h4>Key Features:</h4>
                <ul>
                    <li>International money transfers with real-time currency conversion (USD ↔ IDR and multi-currency)</li>
                    <li>Multi-method payment support for QRIS and credit/debit cards with dedicated workflows</li>
                    <li>Recipient directory management (add, save, select bank & account numbers)</li>
                    <li>Date-grouped transaction history (Today, Yesterday, This Week)</li>
                    <li>Secure authentication with Expo Secure Store & encrypted session management</li>
                    <li>Multi-language support (i18n) and fully responsive layouts across mobile & web</li>
                </ul>
                <br>
                <h4>Technical Stack:</h4>
                <p>React Native, Expo SDK 54, Expo Router, TypeScript, NativeWind (Tailwind CSS), Redux Toolkit, Axios, React Native Reanimated, i18n-js, Expo Secure Store, Expo Haptics</p>
            `,
            tags: ['React Native', 'Expo', 'Fintech', 'TypeScript', 'NativeWind', 'Fullstack'],
            imageUrls: [
                'https://placehold.co/600x400/0d1628/63b3ed?text=Pay+Access',
            ],
            liveUrl: '#',
            sourceUrl: '#',
        },
        {
            id: 'personal-project-puppeteer-langflow',
            title: 'AI Browser Automation',
            description: 'Enabled natural language browser control — click, fill, navigate — without explicit scripts, by connecting an AI agent with Puppeteer to interpret and execute user intent on live web pages.',
            longDescription: `
                <p>Enabled end-to-end web automation via natural language by connecting an AI agent with Puppeteer, allowing users to execute complex browser tasks — navigating, clicking, and form filling — through simple plain-text prompts without writing a single script.</p>
                <p>Reduced manual script authoring by building an intent-to-action pipeline where the AI agent translates user commands into specific Puppeteer directives, enabling rapid prototyping and automation of standard web operations.</p>
                <p>Demonstrated AI-driven browser control for routine tasks, proving that complex web interactions can be handled autonomously without hard-coded logic for every individual step.</p>
                <br>
                <h4>Key Features:</h4>
                <ul>
                    <li>Natural language control of a web browser</li>
                    <li>Automated web tasks (form filling, navigation, etc.)</li>
                    <li>AI agent-driven browser execution pipeline</li>
                </ul>
                <br>
                <h4>Technical Stack:</h4>
                <p>Puppeteer, Node.js, Python</p>
            `,
            tags: ['AI', 'Puppeteer', 'Automation', 'Node.js'],
            imageUrls: ['https://placehold.co/400x250/a1a1aa/3f3f46?text=AI+Browser+Automation'],
            liveUrl: '#',
            sourceUrl: '#'
        },
        {
            id: 'al-asror-website',
            title: 'Pondok Tahfizil Qur’an Al-Asror Website',
            description: 'Delivered a full institutional web presence — public company profile plus an internal management system for students, alumni, classes, and achievements — using Laravel and MySQL.',
            longDescription: `
                <p>Delivered a full institutional web presence for Pondok Tahfizil Qur'an Al-Asror — including a public profile with article management and a complete internal management system — by building end-to-end in Laravel and MySQL as the sole developer.</p>
                <p>Reduced administrative overhead for institution staff by centralizing all operational data into one internal system: student and alumni records, class and building management, dormitory tracking, and achievement logs — replacing scattered spreadsheet-based management with a single structured database.</p>
                <p>Demonstrated the ability to manage full-stack requirements, from creating secure public content delivery to architecting database schemas for complex administrative internal operations, significantly modernizing the institution's digital capabilities.</p>
                <br>
                <h4>Key Features:</h4>
                <ul>
                    <li>Public-facing company profile with article management</li>
                    <li>Internal management system for students, classes, and dormitories</li>
                    <li>Alumni and achievement tracking</li>
                </ul>
                <br>
                <h4>Technical Stack:</h4>
                <p>Laravel, PHP, MySQL, Bootstrap</p>
            `,
            tags: ['Laravel', 'PHP', 'Web Development', 'Fullstack', 'CMS'],
            imageUrls: ['https://placehold.co/400x250/a1a1aa/3f3f46?text=Al-Asror+Website'],
            liveUrl: '#',
            sourceUrl: '#'
        },
    ]
};

// Make projects available globally for other scripts
const projects = config.projects;
