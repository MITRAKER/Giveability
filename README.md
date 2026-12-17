# GiveAbility

**Everyone has something to give. Everyone has something to gain.**

[Try GiveAbility](https://giveability.vercel.app) · [Follow Marisol’s story](https://giveability.vercel.app/#story) · [Explore the community board](https://giveability.vercel.app/#community) · [Join the project](#join-the-project)

[![GiveAbility’s five clay characters peeking in around the words “Help comes in many shapes.”](GiveAbility.webp)](https://giveability.vercel.app)

**What does a spare laptop have to do with a neighborhood cooking class?**

Marisol has years of experience in a professional kitchen. She’s looking for work in New York, speaking Spanish at home, and trying to fill out a job application on her phone. A computer would help. So would a volunteer who could walk her through the form and give her a chance to practice an interview.

In GiveAbility, Marisol can start with one sentence about what she needs. She gets a checklist, finds a laptop offer in Queens, and practices sending her résumé. The next time she applies, she can do it on her own. Later, she offers to teach a cooking class in Spanish. A neighborhood group is looking for someone to share a recipe.

That last step is an invitation. **Nobody owes a contribution in exchange for support.**

> [!NOTE]
> GiveAbility is an interactive prototype. Marisol, the organizations, and the listings are fictional. Use sample details only. Matches stay in your browser. No message is sent, no appointment is booked, and no goods or money change hands.

## Join the project

We’re looking for people who want to make it easier to ask for help, share a skill, or coordinate a small community program. If you’ve ever translated a form for a neighbor, scheduled volunteers, or helped someone use a computer for the first time, your perspective belongs here.

**[Tell us what you’d like to build](https://github.com/MITRAKER/Giveability/issues/new)** or [see what others are working on](https://github.com/MITRAKER/Giveability/issues). A useful first contribution can be a single sentence that makes a confusing step clearer.

| If you enjoy… | Try this first | What would make it useful? |
| --- | --- | --- |
| Community work | Walk through a laptop pickup as a volunteer coordinator. | Describe one missing handoff and suggest the smallest change that would help. |
| Writing or translation | Read the Spanish support plan aloud. | Suggest clearer phrasing for one instruction and explain who would benefit. |
| Accessibility | Complete the demo with a keyboard, then repeat with reduced motion. | Report the first point where focus, meaning, or control becomes unclear. |
| Frontend development | Add a “Why this match?” explanation to a listing. | Show the shared category or topic in both languages, with a test for an unrelated offer. |
| 3D art and motion | Tune a character’s reaction on a small screen. | Show a before-and-after clip and confirm the controls stay reachable. |
| Testing | Add a fictional example where one request spans several pillars. | Check the step order, avoid duplicate tasks, and keep the local guide working offline. |

**A good first issue** names the person, the step, and the obstacle. For example, “As a volunteer, I can see that a laptop is available in Queens, but I can’t tell if pickup is possible after work. Could we show an availability window before I request it?” Please keep names, addresses, and case details fictional.

## Five ways to give

The five clay characters are a visual key to the app. Their colors and icons follow a person from the homepage into the dashboard, listings, and impact view.

| Character | Pillar | A small thing you can offer | Where it shows up |
| --- | --- | --- | --- |
| 🩵 Sky blue · Clock | **Give Time** | An hour to help arrange a pickup | A scheduling step and calendar reminder |
| 💜 Lavender · Speech bubble | **Give a Voice** | Practice reading a form in another language | Bilingual prompts and a read-aloud option on supported devices |
| 💛 Butter yellow · Door | **Give a Chance** | A practice interview or résumé review | A coaching offer on the community board |
| 🧡 Coral · Laptop | **Give Resources** | A working laptop and its charger | A request paired with an available offer |
| 💚 Mint · Sprout | **Give Independence** | A lesson someone can repeat on their own | A practice task and an optional way to teach someone else |

## Take the two-minute tour

### 1. Ask for a hand

1. Open the [homepage](https://giveability.vercel.app) and select **I need a hand**.
2. Choose **Try Marisol’s example**. Read the sample aloud or replace it with a fictional situation in English or Spanish.
3. Choose **Create my plan**. The dashboard opens with five practical steps. A new plan replaces the previous checklist.

### 2. Find the laptop

1. Under **My support plan**, find **Get connected** and select **Find offers**.
2. Open **A refurbished laptop**. Check its description, location, and organization.
3. Select **Request this offer**, review the details, and choose **Save pairing**.
4. Look under **My matches**. Imagine that pickup has happened, then select **Mark complete**.
5. Visit [Our impact](https://giveability.vercel.app/#impact). The completed match appears under **Resources**. Undo completion on the dashboard to see the count change.

### 3. Take the next step independently

The final task asks Marisol to save her résumé as a PDF, attach it to a practice email, and open it again. Checking a plan task and completing a community match are separate actions. The first tracks personal progress. The second changes the impact count.

Complete the five practice steps to reveal **Give back**. Marisol’s example suggests teaching a cooking class in Spanish. Enter “Queens, Saturday mornings” under **When and where**, then choose **Save and find matches**. Look for **Share a favorite recipe** from Kitchen Circle.

### 4. Try another perspective

- **I want to give** lets you describe an offer, select a pillar or request a category suggestion, and review possible matches before saving a pairing.
- **I represent an organization** opens a request form. Try “A mentor for a practice interview” with a fictional group name. Review the suggested offers.
- **Dashboard** brings your plan, listings, matches, and activity counts together. **Export activity** downloads a local JSON file. **Reset demo** asks before clearing local activity.

## Meet the characters

Select **Play together** or a character on the homepage. Move the pointer to guide their gaze, choose **Jump together**, then try **Group hug**. Each character forms one piece of a heart before jumping back. Use **Pause** to hold a pose or press **Escape** to return.

On the dashboard, hover over a character or use touch or the keyboard to discover its pillar. The dashboard has its own animation clock so checking a task can preserve the scene. The app includes a lighter fallback when WebGL is unavailable and a reduced-motion treatment for the heart sequence.

## How a match is made

The default demo works without an API key. The local guide recognizes English and Spanish terms, normalizes accents, and maps a request to relevant pillars. For the laptop example, it also includes coordination and practice steps. It orders the tasks so someone can work through them one at a time.

When comparing a listing with the board, the app first filters for available entries of the opposite kind in the same pillar. It scores overlap in meaningful words and shared topics, then returns up to three candidates. A person reviews the suggestion and decides whether to pair it.

**Location and availability still need human review.** A strong text match says nothing about whether a pickup time works, a device is suitable, or a provider has verified a listing. If you improve ranking, please include a case where a superficially similar offer would be a poor fit.

## Run locally

Use Node.js 22 or newer and a modern browser. Three.js, the clay artwork, and the interface assets are included. The normal build has no package dependencies to install.

```sh
git clone https://github.com/MITRAKER/Giveability.git
cd Giveability
npm run build
npm test
npm run validate
npm start
```

Open [http://127.0.0.1:4367](http://127.0.0.1:4367). The local server uses the same request handler as the preview. To work offline, open the built `public/index.html` directly. Browser storage rules can differ for local files. Use the local server for repeatable tests.

| Command | What it does |
| --- | --- |
| `npm run build` | Bundles the UI, art, and Three.js into a standalone page and generates the worker. A local build also writes a sibling `GiveAbility.html` one level above the project. |
| `npm test` | Exercises English and Spanish flows, matching, forms, reminders, plan logic, and simulated 3D scene behavior. Build first. |
| `npm run validate` | Verifies that the built server module exports a fetch handler. |
| `npm start` | Starts the local HTTP preview. Rebuild after source edits, then refresh the page. |

The animation tests use real geometry with a simulated renderer. Before submitting a visual change, inspect it in a WebGL-capable browser as well.

## Where to edit

| Area | Files |
| --- | --- |
| Homepage, character art, and lettering | `src/home.js`, `src/graphics.js` |
| Community board, forms, and impact | `src/views.js`, `src/boot.js` |
| Dashboard and character reactions | `src/dashboard.js`, `src/shelf.js` |
| Sample listings, local guide, ranking | `src/match.js` |
| Geometry, light, and rendering | `src/sculpt.js`, `src/light.js`, `src/studio.js` |
| Jump timing, heart shapes, and controls | `src/performance.js`, `src/hug.js`, `src/stage.js` |
| Layout and handmade surfaces | Stylesheets in `src/`, especially `zzz-dashboard.css`, `zzzz-clay.css`, and `zzzz-workspace.css` |
| Bundled artwork and engine | `art/`, `art/relief/`, `vendor/` |
| Optional planning API | `src/server.js`, `api/[action].js` |
| Build and tests | `scripts/assemble.mjs`, `scripts/build.mjs`, `scripts/test.mjs` |

Stylesheets are assembled in filename order. The scripts share a scope, with graphics and homepage helpers loaded first and event handling last. Make edits in the source files and rebuild. The generated page embeds its assets so the core experience can travel as a single file.

To regenerate the clay textures, install FFmpeg and run `node scripts/clay.mjs` or `node scripts/relief.mjs` from the project root. Review the changed artwork before committing. Regeneration is optional.

## Deployment and the optional Claude guide

The [live demo](https://giveability.vercel.app) runs on Vercel. Import the repo at its root, use `node scripts/build.mjs` as the build command, and set the output directory to `public`. The repository’s `vercel.json` provides these settings and response headers. Test changes on a preview before promoting them.

- **Local guide** works by default. The browser uses the bundled examples and rules. No paid service is required.
- **Optional Claude guide** becomes available when the server has an `ANTHROPIC_API_KEY`. A server-only `ANTHROPIC_MODEL` can override the default model. Use a protected test deployment for this integration. Never paste a key into the client, a commit, an issue, or a recording.
- **Consent** is explicit. When configured, the form includes a choice to send the sample situation for a tailored plan. Without that choice the browser stays on the local path. If the remote request fails the app falls back to local guidance.
- **Quick check** — [the status endpoint](https://giveability.vercel.app/api/status) reports only whether the integration is configured. A response of `{"claude":false}` means the local guide is active.

## Privacy and boundaries

Demo activity is stored in the current browser when storage is available. A second browser or device has a separate set of examples. A calendar download creates a personal reminder. It does not invite a volunteer. The export may contain text you entered, so review it before sharing.

A real community rollout would need verified partners, permission checks, secure shared storage, safeguards for sensitive information, abuse prevention, accessible ways to withdraw consent, and a human process for correcting a match. The example impact counts describe activity on this device only.

## Help shape the next release

The following are proposals. Pick one, challenge an assumption, or bring a problem you’ve seen firsthand.

1. **Availability-aware matching.** Let someone specify evenings or weekends and show when a strong suggestion conflicts with their schedule.
2. **A printable support plan.** Create a large-type, bilingual checklist that someone can carry away from a library computer.
3. **More languages.** Make the translation strings easier to review, then test the full journey with a fluent speaker.
4. **A coordinator workspace.** Design a consent-based handoff where two volunteers can share responsibility without exposing a person’s private story.
5. **Meaningful outcomes.** Explore how someone might voluntarily report that they completed a task independently, without turning a personal milestone into a public score.

### Send a contribution

1. [Open an issue](https://github.com/MITRAKER/Giveability/issues/new) describing the problem and how someone would know it was solved. For a small typo, feel free to go straight to a pull request.
2. Fork the repository, create a short-lived branch, and make one focused change.
3. Build, test, and validate. For a UI change, check English and Spanish, keyboard and touch, a narrow screen, and reduced motion.
4. [Open a pull request](https://github.com/MITRAKER/Giveability/compare) explaining the user benefit, how you tested it, and any known limitations. Include a screenshot or short clip for visual changes. Keep private information out of attachments.

## License

GiveAbility is available under the [MIT License](LICENSE). The bundled Three.js r160 distribution includes its [own MIT notice](vendor/LICENSE-three.txt).

**What’s one thing you could help a neighbor do on their own next time?** [Bring that idea to GiveAbility.](https://github.com/MITRAKER/Giveability/issues/new)
