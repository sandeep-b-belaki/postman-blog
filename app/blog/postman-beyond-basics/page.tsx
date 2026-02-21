import { Metadata } from 'next';
import {
    BlogThemeProvider, ThemeToggle, ProgressBar,
    TableOfContents, MobileTOC, CopyHeadingButton, BackToTop, ShareArticleButton
} from './client-components';

export const metadata: Metadata = {
    title: 'Postman Beyond the Basics: Chaining Requests & Environment Management',
    description: 'Most QA engineers know how to send a request in Postman. But are you using pre-request scripts, dynamic variables, and Newman for CI integration? This article covers it all.',
    authors: [{ name: 'Sandeep B Belaki' }],
    openGraph: {
        title: 'Postman Beyond the Basics: Chaining Requests & Environment Management',
        description: 'Learn how to master Postman with chaining requests, dynamic variables, scripts, and CI integration.',
        type: 'article',
        authors: ['Sandeep B Belaki'],
    },
};

const TOC_SECTIONS = [
    { id: 'introduction', title: '1. Intro to Postman Beyond the Basics' },
    { id: 'chaining-requests', title: '2. Chaining Requests' },
    { id: 'dynamic-variables', title: '3. Using Dynamic Variables' },
    { id: 'pre-request-scripts', title: '4. Pre-request Scripts' },
    { id: 'environments', title: '5. Postman Environments' },
    { id: 'newman-ci', title: '6. Newman for CI Integration' },
    { id: 'best-practices', title: '7. Best Practices' },
    { id: 'conclusion', title: '8. Conclusion' }
];

export default function PostmanBlogPage() {
    return (
        <BlogThemeProvider>
            <ProgressBar />

            {/* 
        PREMIUM AURORA BACKGROUND 
        Combines a very deep slate base with subtle pulsing mesh gradients for a stunning dark mode.
      */}
            <div className="relative min-h-screen bg-[#fafafa] dark:bg-[#030712] text-neutral-800 dark:text-neutral-300 font-sans selection:bg-cyan-200 dark:selection:bg-cyan-900/70 selection:text-neutral-900 dark:selection:text-cyan-50 transition-colors duration-500 overflow-hidden">

                {/* Background Gradients */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-[1000px] h-[500px] bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-200/40 via-cyan-100/20 to-transparent dark:from-indigo-600/20 dark:via-cyan-900/10 dark:to-transparent pointer-events-none blur-3xl opacity-60"></div>
                <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] bg-cyan-400/10 dark:bg-cyan-600/10 rounded-full blur-[120px] pointer-events-none opacity-50 dark:opacity-30"></div>
                <div className="absolute top-[20%] right-[-10%] w-[500px] h-[500px] bg-indigo-500/10 dark:bg-indigo-700/10 rounded-full blur-[120px] pointer-events-none opacity-50 dark:opacity-30"></div>

                {/* Navigation / Header */}
                <header className="sticky top-0 z-40 w-full backdrop-blur-2xl bg-white/50 dark:bg-[#030712]/50 border-b border-white/40 dark:border-white/5 transition-colors duration-500 shadow-sm dark:shadow-none">
                    <div className="max-w-[1280px] mx-auto px-6 lg:px-12 h-20 flex items-center justify-between">
                        <div className="font-extrabold text-xl tracking-tight transition-colors cursor-pointer text-neutral-900 dark:text-white flex items-center gap-1.5">
                            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-400 to-indigo-600 flex items-center justify-center shadow-lg shadow-cyan-500/20">
                                <span className="text-white text-xs font-black">SB</span>
                            </div>
                            <span className="ml-2">
                                Sandeep<span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-500 to-indigo-500">.</span>Dev
                            </span>
                        </div>
                        <div className="flex items-center gap-5">
                            <span className="text-sm font-semibold tracking-wide uppercase text-neutral-500 dark:text-neutral-400 hidden sm:inline-block">
                                ~ 8 min read
                            </span>
                            <ThemeToggle />
                        </div>
                    </div>
                </header>

                <main className="relative max-w-[1280px] mx-auto px-6 lg:px-12 py-16 xl:py-24 xl:grid xl:grid-cols-[1fr_280px] gap-20 items-start">

                    {/* Main Article Content */}
                    <article className="prose prose-neutral dark:prose-invert prose-lg max-w-none w-full xl:max-w-[800px] pt-0 mt-0">

                        {/* Hero Header */}
                        <header className="mb-20 not-prose animate-in fade-in slide-in-from-bottom-8 duration-1000">
                            <div className="flex flex-wrap items-center gap-3 mb-8">
                                <span className="px-4 py-1.5 text-xs font-bold uppercase tracking-widest bg-cyan-100/50 text-cyan-800 dark:bg-cyan-500/10 dark:text-cyan-400 rounded-full border border-cyan-200/50 dark:border-cyan-500/20 shadow-sm">API Testing</span>
                                <span className="px-4 py-1.5 text-xs font-bold uppercase tracking-widest bg-neutral-200/50 text-neutral-700 dark:bg-white/5 dark:text-neutral-300 rounded-full border border-neutral-300/50 dark:border-white/10 shadow-sm">Automation</span>
                            </div>

                            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight mb-8 leading-[1.1] text-transparent bg-clip-text bg-gradient-to-br from-neutral-900 via-neutral-800 to-neutral-500 dark:from-white dark:via-neutral-200 dark:to-neutral-500 drop-shadow-sm">
                                Postman Beyond the Basics: Chaining Requests & Environment Management
                            </h1>

                            <p className="text-xl sm:text-2xl text-neutral-600 dark:text-neutral-400 font-normal mb-10 leading-[1.6] max-w-4xl" style={{ textWrap: "balance" } as never}>
                                Most QA engineers know how to send a request in Postman. But are you using pre-request scripts, dynamic variables, and Newman for CI integration? This article covers it all.
                            </p>

                            <div className="flex items-center gap-5 pt-8 border-t border-neutral-200/60 dark:border-white/10">
                                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-cyan-400 to-indigo-600 flex items-center justify-center text-white font-bold text-xl shadow-xl shadow-cyan-500/20 transform rotate-3">
                                    <div className="w-full h-full rounded-2xl border border-white/20 flex items-center justify-center backdrop-blur-sm bg-white/10">
                                        SB
                                    </div>
                                </div>
                                <div>
                                    <div className="font-bold text-lg text-neutral-900 dark:text-white">Sandeep B Belaki</div>
                                    <div className="text-sm font-medium text-neutral-500 dark:text-neutral-400">QA Automation Engineer &bull; Feb 19, 2026</div>
                                </div>
                                <div className="ml-auto hidden sm:block">
                                    <ShareArticleButton />
                                </div>
                            </div>
                        </header>

                        <MobileTOC sections={TOC_SECTIONS} />

                        <div className="space-y-16 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-300 fill-mode-both leading-[1.8] text-lg text-neutral-700 dark:text-neutral-300">

                            {/* Introduction */}
                            <section id="introduction" className="scroll-mt-32">
                                <CopyHeadingButton id="introduction">
                                    <h2 className="text-3xl font-extrabold mt-0 mb-8 text-neutral-900 dark:text-white tracking-tight">1. Introduction to Postman Beyond the Basics</h2>
                                </CopyHeadingButton>
                                <p className="mb-6">
                                    If you are working in software testing, chances are you already have Postman installed. We've all been there: pasting a URL, slapping on an Authorization header, and clicking the big blue <strong className="text-blue-600 dark:text-blue-400">Send</strong> button. It's incredibly intuitive for one-off API validations.
                                </p>
                                <p className="mb-6">
                                    However, as your application grows, standalone requests won't cut it. Modern user journeys require intricate workflows: fetching a dynamic token, creating a resource, retrieving that resource's ID, and modifying it. Doing this manually by copying and pasting tokens between tabs is a massive waste of time—and a recipe for human error.
                                </p>
                                <p>
                                    In this guide, we are going to dive deep into Postman's true power. We'll explore chaining requests, leveraging dynamic variables, injecting setup logic via pre-request scripts, and finally tying it all together into an automated CI pipeline using Newman. Let's elevate your API testing game.
                                </p>
                            </section>

                            {/* Chaining Requests */}
                            <section id="chaining-requests" className="scroll-mt-32">
                                <CopyHeadingButton id="chaining-requests">
                                    <h2 className="text-3xl font-extrabold mt-16 mb-8 text-neutral-900 dark:text-white tracking-tight">2. Chaining Requests in Postman</h2>
                                </CopyHeadingButton>
                                <p className="mb-6">
                                    Chaining is the act of taking data from one response and automatically passing it into the next request. Think of it as passing the baton in a relay race. A classic example is the authentication flow:
                                </p>
                                <ol className="pl-6 space-y-3 mb-8 marker:text-cyan-500 font-medium">
                                    <li><strong>Request A:</strong> Send <code>POST /login</code> with credentials. Receive a Bearer token.</li>
                                    <li><strong>Request B:</strong> Send <code>GET /profile</code> using that exact same token.</li>
                                </ol>
                                <div className="bg-cyan-50/50 dark:bg-cyan-950/20 p-6 rounded-2xl border border-cyan-200 text-cyan-500 dark:border-cyan-800/60 my-8 shadow-lg shadow-cyan-900/5">
                                    <h4 className="font-bold text-cyan-800 dark:text-cyan-300 mb-3 pb-3 border-b border-cyan-200 dark:border-cyan-800/60 flex items-center gap-3">
                                        <span className="text-xl">💡</span> Pro Tip
                                    </h4>
                                    <p className="text-[16px] text-cyan-900/80 dark:text-cyan-200/80 mb-0 leading-relaxed">
                                        Always use the <strong>Tests</strong> tab in Request A to extract values programmatically. Postman executes script written in the Tests tab immediately <em>after</em> a request completes.
                                    </p>
                                </div>
                                <p className="mb-6">
                                    Here is the snippet you would put in the Tests tab of your <code>/login</code> request to capture the token:
                                </p>
                                <div className="relative group rounded-2xl overflow-hidden border border-neutral-200 dark:border-white/10 shadow-2xl bg-[#0d1117] dark:bg-black/40 backdrop-blur-xl mb-8">
                                    <div className="flex p-3 border-b border-white/10 bg-white/5 items-center gap-2">
                                        <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
                                        <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
                                        <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
                                        <span className="text-xs ml-2 text-neutral-400 font-mono">Tests Tab Snippet</span>
                                    </div>
                                    <pre className="p-6 overflow-x-auto text-[15px] leading-relaxed text-blue-200 font-mono m-0 bg-transparent">
                                        <code>
                                            {`// Parse the JSON response
const response = pm.response.json();

// Store the token in the environment
pm.environment.set("auth_token", response.token);

// Optional: Add a quick assertion
pm.test("Status code is 200", function () {
    pm.response.to.have.status(200);
});`}
                                        </code>
                                    </pre>
                                </div>
                                <p>
                                    Now, in Request B, you simply use <code>{`{{auth_token}}`}</code> in the Authorization header. No more manual copying! This foundational technique dramatically speeds up end-to-end integration testing.
                                </p>
                            </section>

                            {/* Dynamic Variables */}
                            <section id="dynamic-variables" className="scroll-mt-32">
                                <CopyHeadingButton id="dynamic-variables">
                                    <h2 className="text-3xl font-extrabold mt-16 mb-8 text-neutral-900 dark:text-white tracking-tight">3. Using Dynamic Variables</h2>
                                </CopyHeadingButton>
                                <p className="mb-6">
                                    Have you ever run a test suite that fails the second time because a user with email <code>testuser@demo.com</code> already exists? Hardcoding test data limits replayability. Dynamic variables solve this by letting Postman generate random data on the fly at request execution time.
                                </p>
                                <p className="mb-6">
                                    Postman utilizes the Faker library under the hood. You can inject these pseudo-random values directly into your request URLs, headers, or JSON bodies using the double-curly brace syntax.
                                </p>
                                <ul className="list-disc pl-6 space-y-3 my-8 marker:text-cyan-500">
                                    <li><code className="text-cyan-600 dark:text-cyan-400 bg-cyan-100/50 dark:bg-cyan-900/30 px-2 py-1 rounded-md">{`{{$randomEmail}}`}</code> — Generates a random email address.</li>
                                    <li><code className="text-cyan-600 dark:text-cyan-400 bg-cyan-100/50 dark:bg-cyan-900/30 px-2 py-1 rounded-md">{`{{$randomUUID}}`}</code> — Generates a version 4 UUID.</li>
                                    <li><code className="text-cyan-600 dark:text-cyan-400 bg-cyan-100/50 dark:bg-cyan-900/30 px-2 py-1 rounded-md">{`{{$timestamp}}`}</code> — Inserts the current UNIX timestamp.</li>
                                    <li><code className="text-cyan-600 dark:text-cyan-400 bg-cyan-100/50 dark:bg-cyan-900/30 px-2 py-1 rounded-md">{`{{$randomFirstName}}`}</code> — Generates a random first name.</li>
                                </ul>
                                <p className="mb-6">
                                    For example, when creating a new user, your JSON body might look like this:
                                </p>
                                <div className="relative group rounded-2xl overflow-hidden border border-neutral-200 dark:border-white/10 shadow-2xl bg-[#0d1117] dark:bg-black/40 backdrop-blur-xl mb-8">
                                    <pre className="p-6 overflow-x-auto text-[15px] leading-relaxed text-green-300 font-mono m-0 bg-transparent">
                                        <code>
                                            {`{
  "name": "{{$randomFullName}}",
  "email": "{{$randomEmail}}",
  "password": "SecurePassword123!"
}`}
                                        </code>
                                    </pre>
                                </div>
                            </section>

                            {/* Pre-request Scripts */}
                            <section id="pre-request-scripts" className="scroll-mt-32">
                                <CopyHeadingButton id="pre-request-scripts">
                                    <h2 className="text-3xl font-extrabold mt-16 mb-8 text-neutral-900 dark:text-white tracking-tight">4. Pre-request Scripts</h2>
                                </CopyHeadingButton>
                                <p className="mb-6">
                                    While the Tests tab runs <em>after</em> your request, the <strong>Pre-request Script</strong> tab runs immediately <em>before</em>. This is where you prepare your environment, calculate cryptographic signatures, or modify custom dynamic variables.
                                </p>
                                <p className="mb-6">
                                    Let's say your API requires a custom <code>X-Request-Date</code> header formatted as an ISO timestamp. Instead of manually updating it, you write this pre-request script:
                                </p>
                                <div className="relative group rounded-2xl overflow-hidden border border-neutral-200 dark:border-white/10 shadow-2xl bg-[#0d1117] dark:bg-black/40 backdrop-blur-xl mb-8">
                                    <pre className="p-6 overflow-x-auto text-[15px] leading-relaxed text-amber-300 font-mono m-0 bg-transparent">
                                        <code>
                                            {`// Generate current date
const currentDate = new Date().toISOString();

// Set it as a local variable
pm.variables.set("requestDate", currentDate);`}
                                        </code>
                                    </pre>
                                </div>
                                <blockquote className="border-l-4 border-cyan-500 bg-white/60 dark:bg-white/5 p-6 rounded-r-2xl my-8 italic text-neutral-700 dark:text-neutral-300 shadow-md backdrop-blur-md">
                                    &quot;Pre-request scripts turn Postman from a simple REST client into a highly programmable integration tool. If you find yourself doing repetitive math or string formatting before hitting Send, script it.&quot;
                                </blockquote>
                            </section>

                            {/* Environments */}
                            <section id="environments" className="scroll-mt-32">
                                <CopyHeadingButton id="environments">
                                    <h2 className="text-3xl font-extrabold mt-16 mb-8 text-neutral-900 dark:text-white tracking-tight">5. Postman Environments: Managing Scope</h2>
                                </CopyHeadingButton>
                                <p className="mb-6">
                                    In a professional QA setup, you test against multiple stages: Local, Development, Staging, and Production. Changing your base URLs and credentials per request is an anti-pattern.
                                </p>
                                <p className="mb-6">
                                    <strong>Environments</strong> let you abstract these configuration variables. Instead of explicitly typing <code>https://api.staging.myapp.com/users</code>, you define your URL as <code>{`{{baseUrl}}/users`}</code>.
                                </p>
                                <div className="bg-rose-50/50 dark:bg-rose-950/20 p-6 rounded-2xl border border-rose-200 dark:border-rose-900/40 my-8 shadow-lg shadow-rose-900/5">
                                    <h4 className="font-bold text-rose-800 dark:text-rose-400 mb-3 pb-3 border-b border-rose-200 dark:border-rose-900/40 flex items-center gap-3">
                                        <span className="text-xl">⚠️</span> Common Pitfall
                                    </h4>
                                    <p className="text-[16px] text-rose-900/80 dark:text-rose-200/80 mb-0 leading-relaxed">
                                        Do not store sensitive tokens (like Production API Keys) in the <strong>Initial Value</strong> column of an Environment if it's synced to a shared workspace! The Initial Value syncs to the Postman cloud. Always use the <strong>Current Value</strong> for sensitive data, as it stays strictly local to your machine.
                                    </p>
                                </div>
                            </section>

                            {/* Newman */}
                            <section id="newman-ci" className="scroll-mt-32">
                                <CopyHeadingButton id="newman-ci">
                                    <h2 className="text-3xl font-extrabold mt-16 mb-8 text-neutral-900 dark:text-white tracking-tight">6. Using Newman for CI Integration</h2>
                                </CopyHeadingButton>
                                <p className="mb-6">
                                    Writing great Postman tests is only half the battle. They deliver the most value when they run automatically on every single Pull Request. Enter <strong>Newman</strong>.
                                </p>
                                <p className="mb-6">
                                    Newman is Postman's official command-line collection runner. Because it's an NPM package, it plugs beautifully into Jenkins, GitHub Actions, GitLab CI, and CircleCI.
                                </p>
                                <p className="mb-4">To try it out locally, export your collection and environment to JSON files, then run:</p>
                                <div className="relative group rounded-2xl overflow-hidden border border-neutral-200 dark:border-white/10 shadow-2xl bg-[#0d1117] dark:bg-black/40 backdrop-blur-xl mb-8">
                                    <pre className="p-6 overflow-x-auto text-[15px] leading-relaxed text-neutral-300 font-mono m-0 bg-transparent">
                                        <code>
                                            {`npm install -g newman
newman run qa-test-suite.json -e staging-env.json`}
                                        </code>
                                    </pre>
                                </div>
                                <p>
                                    This triggers the collection sequentially, running all your pre-request scripts, injecting variables, and validating response tests seamlessly from the terminal. Adding this to your pipeline guarantees that any broken endpoints are caught before they reach production.
                                </p>
                            </section>

                            {/* Best Practices */}
                            <section id="best-practices" className="scroll-mt-32">
                                <CopyHeadingButton id="best-practices">
                                    <h2 className="text-3xl font-extrabold mt-16 mb-8 text-neutral-900 dark:text-white tracking-tight">7. Best Practices for API Testing in Postman</h2>
                                </CopyHeadingButton>
                                <p className="mb-6">To maintain a scalable and healthy collection, follow these architectural guidelines:</p>
                                <ul className="list-disc pl-6 space-y-4 my-8 marker:text-cyan-500">
                                    <li><strong>Modularize by Domain:</strong> Group your APIs into granular folders (e.g., <code>/Auth</code>, <code>/Payments</code>, <code>/Users</code>) rather than a flat list.</li>
                                    <li><strong>Assert Everything:</strong> Don't just check for a <code>200 OK</code> status. Validate the JSON schema, check response times, and verify specific nested object properties.</li>
                                    <li><strong>Clean Up After Yourself:</strong> If your suite creates 10 dummy users, ensure the final request of the suite calls the <code>DELETE</code> endpoint to keep the test database pristine.</li>
                                </ul>
                            </section>

                            {/* Conclusion */}
                            <section id="conclusion" className="scroll-mt-32 mb-12">
                                <CopyHeadingButton id="conclusion">
                                    <h2 className="text-3xl font-extrabold mt-16 mb-8 text-neutral-900 dark:text-white tracking-tight">8. Conclusion</h2>
                                </CopyHeadingButton>
                                <p className="mb-6">
                                    Postman is far more than a simple scratchpad. By leveraging request chaining, you can simulate true-to-life user journeys. With dynamic variables and environments, your tests become flexible and secure. And by bringing it all together with Newman, you transition from manual validation to robust, automated continuous integration.
                                </p>
                                <p className="font-semibold text-xl text-transparent bg-clip-text bg-gradient-to-r from-neutral-800 to-neutral-500 dark:from-white dark:to-neutral-400 mt-8">
                                    It's time to stop manually updating tokens. Start scripting your workflows today, and watch your QA velocity soar. If you implement even half of these techniques, you'll be writing resilient API test suites that your entire engineering team relies upon.
                                </p>
                            </section>
                        </div>

                        <hr className="my-16 border-neutral-200/60 dark:border-white/10" />

                        {/* CTA Section - Beautiful Dark Glass Card */}
                        <div className="relative rounded-[2rem] p-10 sm:p-14 text-white text-center shadow-2xl overflow-hidden group border border-white/20 dark:border-white/10 isolate">
                            <div className="absolute inset-0 bg-gradient-to-br from-indigo-600 via-blue-600 to-cyan-500 z-[-2]"></div>
                            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10 mix-blend-overlay z-[-1]"></div>
                            <div className="absolute top-0 right-0 w-80 h-80 bg-white/20 rounded-full blur-[80px] -mr-20 -my-20 group-hover:scale-110 transition-transform duration-1000 z-[-1]"></div>
                            <div className="absolute bottom-0 left-0 w-80 h-80 bg-cyan-400/20 rounded-full blur-[80px] -ml-20 -mb-20 group-hover:scale-110 transition-transform duration-1000 z-[-1]"></div>

                            <h3 className="text-3xl font-black mb-5 tracking-tight drop-shadow-sm">Enjoyed this article?</h3>
                            <p className="text-blue-50 text-lg mb-10 max-w-xl mx-auto leading-relaxed opacity-90">
                                Connect with me on LinkedIn and GitHub for more advanced tips on API testing, automation frameworks, and QA best practices.
                            </p>
                            <div className="flex flex-wrap justify-center gap-4">
                                <a
                                    href="https://www.linkedin.com/in/sandeep-belaki-490219187/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-block bg-white text-indigo-900 hover:bg-neutral-100 font-bold py-3 px-8 rounded-full shadow-2xl transition-all duration-300 hover:-translate-y-1 hover:shadow-cyan-400/30 active:scale-95 text-lg flex items-center gap-2"
                                >
                                    Connect on LinkedIn
                                </a>
                                <a
                                    href="https://github.com/sandeep-b-belaki"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-block bg-white/10 text-white hover:bg-white/20 backdrop-blur-md border border-white/30 font-bold py-3 px-8 rounded-full shadow-2xl transition-all duration-300 hover:-translate-y-1 hover:shadow-cyan-400/30 active:scale-95 text-lg flex items-center gap-2"
                                >
                                    Follow on GitHub
                                </a>
                            </div>
                        </div>

                    </article>

                    {/* Sidebar / Desktop TOC */}
                    <aside className="hidden xl:block w-[280px]">
                        <div className="sticky top-28">
                            <TableOfContents sections={TOC_SECTIONS} />
                        </div>
                    </aside>
                </main>

                {/* Footer */}
                <footer className="w-full border-t border-neutral-200/60 dark:border-white/10 mt-20 bg-white/20 dark:bg-black/20 backdrop-blur-xl pb-24 xl:pb-10">
                    <div className="max-w-[1280px] mx-auto px-6 lg:px-12 py-10 flex flex-col md:flex-row items-center justify-between gap-6 text-sm font-medium text-neutral-500 dark:text-neutral-400">
                        <p>© {new Date().getFullYear()} Sandeep B Belaki. All rights reserved.</p>
                        <div className="flex gap-6">
                            <a href="https://x.com/belakisandy" target="_blank" rel="noopener noreferrer" className="hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors">Twitter (X)</a>
                            <a href="https://www.linkedin.com/in/sandeep-belaki-490219187/" target="_blank" rel="noopener noreferrer" className="hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors">LinkedIn</a>
                            <a href="https://github.com/sandeep-b-belaki" target="_blank" rel="noopener noreferrer" className="hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors">GitHub</a>
                        </div>
                    </div>
                </footer>

                <BackToTop />

            </div>
        </BlogThemeProvider>
    );
}
