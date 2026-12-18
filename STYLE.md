# Radar docs style guide

How pages in this repository are written and formatted. People and coding agents both follow it. When a page and this guide disagree, fix the page.

The bar is the best developer documentation you have used: every page gets a developer to a working result, says only what is true, and reads as if one person wrote all of it.

## Principles

1. **Lead with the task.** A page opens with one or two sentences that say what the reader has working at the end. No "This page describes", no welcome, no product pitch.
2. **Say what to do, then how to check it worked.** Every procedure ends with something the reader can observe.
3. **One home per fact.** A guide gives the workflow. Reference defines methods and fields. Link to the canonical place instead of restating it. Shared procedures live in `snippets/`. When a page summarizes its capabilities and later details them, both name the same things.
4. **Only verified facts.** Every method, field, default, limit, and UI label matches the released SDK, the API, or the current dashboard. If you can't verify it, leave it out.
5. **Formatting carries meaning.** Bold, code, and callouts each mean one thing (below). If everything is emphasized, nothing is.

## Length

A reader should finish a page thinking "that was simple" and "that was everything". Completeness lives in the reference; guides stay short.

| Page type | Budget (prose words, not counting code) |
| --- | --- |
| Product overview and quickstart | 700 |
| Implementation guide | 1,800 |
| Fundamentals page | 1,300 |
| Integration page | 1,200, including its tables |
| Choose your integration | 500 |
| SDK and API reference | No budget. Be complete. |

Count with `python3 tools/wc.py <page.mdx>`, which counts prose words including imported snippets. If a page is over budget, cut before you add.

How pages stay short:

- **The complete example carries the code.** Steps explain it. A step gets its own code block only when it shows something the complete example doesn't.
- **One home per procedure.** Token validation lives on [Geolocation token schema](/api/geolocation-tokens). Permissions live on the permissions page. Block and bypass testing lives on the testing page. Guides say the one sentence that matters and link.
- **No operations manual in a guide.** Rollout plans, shadow testing, data inspection, reporting, and investigation walkthroughs belong on a Fundamentals page or the product overview, once.
- **No asides for gated features.** If something needs the account team to turn it on, it gets one line in reference, not a section in a guide.
- **One table for errors.** Not a section per error.
- **Cut decision tables for choices most readers don't face.** State the common path. Mention the variation in a sentence with a link.
- **One section per topic.** Don't split a topic across sibling sections, such as a first-run walkthrough and a separate examples section. Put them under one heading.
- **No explanatory notes after a table or list.** If a table or list seems to need a paragraph or a caveats subsection after it, cut the note. Move any fact the reader can't do without into the table or into Limitations.

## Voice

- Second person, present tense, active voice: "Radar returns a token", not "a token will be returned".
- One exception: the opening sentence that states the outcome uses the future tense, because it describes what the reader has not built yet: "By the end of this guide, your app will run a verified location check." Start it with "By the end of this guide" or "By the end of this page".
- Use contractions for negatives: don't, can't, isn't, doesn't.
- Use plain verbs: use (not utilize), let (not allow you to), need (not require) where it reads naturally.
- No filler or selling: seamlessly, powerful, robust, industry-leading, easily, simply, just, please, note that, in order to.
- "For example", not "e.g.". "That is", not "i.e.". "And so on", not "etc.".
- Straight quotes. No em dashes or en dashes; use a comma, a colon, or two sentences.
- State requirement strength exactly: "must" for required, "we recommend" for recommended, "can" for optional. Don't use "should".
- Don't write change history into a page ("previously", "earlier versions of this page said"). Describe current behavior. Version-specific behavior goes in the reference page's upgrade notes.
- Don't write disclaimers about how an example was produced or tested. An example in a page is one we stand behind; if we don't, it isn't in the page.

## Page structure

### Frontmatter

```mdx
---
title: "Track pickups, deliveries, and workers"
sidebarTitle: "Trips"
description: "Start, update, and complete trips to power pickup, delivery, and workforce tracking with live ETAs and arrival detection."
---
```

- `title`: sentence case. Guides start with a verb. Reference pages are a noun phrase ("Trips API", "iOS SDK").
- `sidebarTitle`: set it when the title is longer than about 30 characters. Two to four words.
- `description`: required. One sentence, under 160 characters, that says what the reader can do with the page. A CI check fails without it.
- Imports for snippets go directly after the frontmatter.

### Headings

- Don't repeat the title as an H1. Sections start at `##`.
- Sentence case, no trailing punctuation, no bold, no links.
- Task sections start with an imperative verb: "Create a geofence", "Validate the token on your backend". Not gerunds ("Creating a geofence") and not labels ("Geofence creation").
- Reference sections are noun phrases or the operation name: "Trip object", "List trips", "Errors".
- Code in a heading only when the heading is the identifier being documented, such as an event name or method.
- `##` and `###` in guides. `####` only in reference pages, for the parts of one operation.
- Don't skip levels. Don't put a heading directly under another heading with no text between them unless the lower heading starts a list of parallel items.
- **Don't rename a published heading.** Headings are link anchors. Customers, other pages, and the legacy-link pages (`api.mdx`, `faqs.mdx`, `geofencing/fraud.mdx`) depend on them. Headings that predate this guide stay as they are even if they break the rules above.

### Implementation guides

The product guides use these `##` sections, in this order.

| Order | Heading | Contents | Size |
| --- | --- | --- | --- |
| 1 | (opening, no heading) | What works at the end, in the future tense. One idea per sentence. | 1 to 3 sentences |
| 2 | Complete example | The whole implementation, one tab per platform. See [Complete examples](#complete-examples). | 1 sentence plus code |
| 3 | Prerequisites | What the reader needs first. | 3 to 5 bullets |
| 4 | Task headings | Four to six steps in the order the reader does them, each explaining one part of the complete example. | About 150 words each |
| 5 | Handle results and errors | One table: result or error, what it means, what to do. | 8 rows at most |
| 6 | Test the integration | One passing case and one failing case, with a link to [Test, troubleshoot, and go live](/fundamentals/testing-and-launch). | About 150 words |
| 7 | Production checklist | A task list (`- [ ]`). | 6 items at most |
| 8 | Build with an agent | The copyable prompt. See [Agent prompts](#agent-prompts). | 12 lines at most |
| 9 | See also | Reference and related guides. | 6 links at most |

There is no "How it works" section. If the reader needs to know who does what, say it in the opening or in the step where it matters.

Name task headings for the task. Don't use generic headings such as "Set up and implement".

### Reference pages

API operations follow one shape:

```mdx
## List trips

One sentence saying what the operation does.

- **Endpoint**: `GET /v1/trips`
- **Authentication**: Secret key
- **Rate limit**: 10 requests per second

### Query parameters

| Parameter | Type | Required | Description |

### Response

### Example

### Errors
```

SDK methods give, in order: one sentence of purpose, the signature, a parameter table, what the callback or return value contains, errors, and one example.

## Text formatting

### Bold

Use bold for exactly two things:

1. **Dashboard and other UI labels**, written exactly as they appear: click **Reset key**, the **API keys** section.
2. **The term that opens a list item or definition**, followed by a colon outside the bold: `- **Authentication**: Secret key`.

Don't use bold for emphasis, for whole sentences, for product or company names, for links, in headings, or in callouts. If a sentence needs emphasis, rewrite it so the important part comes first, or use a `<Warning>` if it qualifies.

### Italic

Don't use italics. Not for UI labels (bold), not for emphasis (rewrite), not for introducing a term (define it in the sentence).

### Code formatting

Use backticks for anything the reader types, or that a system returns:

- Methods, with parentheses: `Radar.trackOnce()`
- Parameters, fields, and values: `userId`, `passed`, `true`, `"car"`
- Event names: `user.entered_geofence`
- Endpoints, with the method: `GET /v1/geofences`
- HTTP status codes, headers, file names, paths, package names, environment variables, key prefixes: `402`, `X-Radar-Signing-Id`, `Info.plist`, `prj_test_pk_`

Don't use code formatting for product names, UI labels, or version numbers in prose ("iOS SDK 3.46.0 or later").

### Numbers and units

Numerals with a unit and a space: 5 seconds, 100 meters, 10 requests per second. Spell out the unit. In tables, name the unit in the description ("Radius in meters.").

## Callouts

Three callouts, each with one meaning. Most sections need none.

| Component | Use it for | Example |
| --- | --- | --- |
| `<Warning>` | Something that exposes credentials or user data, loses data, breaks a production integration, or can't be undone if the reader misses it. | Never put a secret key in client code. |
| `<Info>` | Availability: the feature depends on a plan, on account enablement, or on a minimum version. | Multi-leg trips must be enabled for your project. |
| `<Note>` | A fact that prevents a likely wrong assumption and doesn't fit the flow of the text. | Sync and import both upsert. Rows missing from the file aren't deleted. |

Rules:

- At most two sentences. Plain text, inline code, and links only. No bold lead-in, no heading, no list, no code block.
- A callout never contains a step. Required instructions go in the body, in order.
- Don't stack callouts, and don't open a page with one unless it's an `<Info>` saying the whole page is plan-gated.
- Don't use `<Tip>`, `<Check>`, or `<Danger>`.
- Before adding a callout, try writing it as a normal sentence in the right place. Keep the callout only if the reader would be harmed or blocked by skimming past it.
- A fact stated in a callout isn't repeated in the body next to it.

Standard wording:

```mdx
<Info>
  The Braze integration is available on the [Enterprise plan](https://radar.com/pricing).
</Info>

<Info>
  Multi-leg trips must be enabled for your project. Contact your Radar account team.
</Info>

<Warning>
  Use publishable keys in client code. Never put a secret key in an app or web page.
</Warning>
```

## The dashboard

- The product is the **Radar dashboard** on first mention in a page, then "the dashboard". Lowercase "dashboard".
- Name the page and link the page name the first time it appears in a section. "page" stays outside the link:

  ```mdx
  On the [Settings](https://dashboard.radar.com/settings) page, under **API keys**, click **Reset key**.
  ```

- Later mentions in the same section are plain text: "the Settings page".
- Sections, tabs, buttons, fields, and options are bold and match the UI label exactly, including its capitalization.
- A path through nested UI uses `>`: **Organization settings** > **Connectors**.
- One verb per control type:

  | Control | Verb |
  | --- | --- |
  | Button or link | click |
  | Option, tab, dropdown item, checkbox, radio button | select |
  | Text field | enter |
  | Toggle | turn on, turn off |
  | Page | open |

- Say what the reader sees afterward: "The new rule appears in the list with the status **Enabled**."
- Dashboard steps are written in words. Don't refer to a screenshot or to on-screen position ("in the top right").
- Use these URLs. Don't link to a dashboard URL that isn't on this list without checking that it exists.

  | Page | URL |
  | --- | --- |
  | Settings | `https://dashboard.radar.com/settings` |
  | Integrations | `https://dashboard.radar.com/integrations` |
  | Users | `https://dashboard.radar.com/geofencing/users` |
  | Locations | `https://dashboard.radar.com/geofencing/locations` |
  | Events | `https://dashboard.radar.com/geofencing/events` |
  | Geofences | `https://dashboard.radar.com/geofencing/geofences` |
  | Beacons | `https://dashboard.radar.com/geofencing/beacons` |
  | Simulator | `https://dashboard.radar.com/geofencing/simulate` |

## Plans, access, and support

- Plan-gated: "X is available on the [Enterprise plan](https://radar.com/pricing)." in an `<Info>` at the top of the page or section it applies to. Link the plan name, not bold.
- Account-gated: "X must be enabled for your project. Contact your Radar account team."
- The people are "your Radar account team". Not "your CSM", "the Radar team", or "your Radar representative".
- For help: "contact [Radar support](https://radar.com/support)".

## Links

- Link text is the destination's title or heading, or a phrase that names it. Never "here", "this page", or a bare URL.
- Internal links are root-relative with no extension: `/geofencing/trips#track-pickups`.
- Cross-references use "See": "See [Trips API](/api/trips)." With a reason when it helps: "For every parameter, see [Create a trip](/api/trips#create-a-new-trip)." Don't use "Learn more", "Refer to", "Check out", or "Read".
- Link a given destination once per section, at the point the reader needs it.
- External links go to the primary source (Apple, Android, the partner's docs), and only where the reader needs them.
- Before you add an anchor link, check that the heading exists.

## Lists, steps, and tables

- **Steps**: use `<Steps>` for a procedure of three or more steps in a guide. Step titles are imperative, sentence case, no trailing period. Use a plain numbered list for short procedures inside reference pages and snippets.
- **Bullets**: for unordered items. Parallel grammar. A full sentence ends with a period; a fragment doesn't. Don't mix the two in one list.
- **Definition-style lists**: `- **Term**: explanation.`
- **Tables**: for anything with two or more attributes per item. Header cells are sentence case. Standard columns:

  | Table | Columns |
  | --- | --- |
  | API parameters | Parameter, Type, Required, Description |
  | Object fields | Field, Type, Description |
  | SDK options | Option, Type, Default, Description |
  | Errors | Status or Code, Meaning, What to do |
  | Platform support | Capability, then one column per platform |

  Type cells use one vocabulary: string, number, integer, boolean, object, array of X, GeoJSON geometry, ISO 8601 string.

  The first column is code-formatted. Required is "Yes", "No", or "Conditional" with the condition in the description. An absent default is "None". Platform support cells are "Yes", "No", or "Partial" with a short reason. Descriptions are full sentences with periods.
- **State machines and decisions**: a table, not a diagram.
- **Tabs and accordions**: `<Tabs>` only for mutually exclusive paths the reader picks once (Expo or bare React Native). `<Accordion>` only for long optional material. Never put required setup in an accordion.

## Code

- Every block has a language, and it is the real one: `swift`, `objc`, `kotlin`, `java`, `javascript`, `typescript`, `jsx`, `dart`, `csharp`, `python`, `json`, `xml`, `html`, `gradle`, `ruby`, `yaml`, `sql`, `csv`, `powershell`. Shell is `bash`, not `sh`. Output, prompts, and anything with no language is `text`.
- Multi-platform examples go in a `<CodeGroup>`. Labels and order:

  Swift, Objective-C, Kotlin, Java, JavaScript, React Native, Flutter, then others.

  Server examples: Node.js, Python. A block that shows a file's contents is labeled with the file name (`AndroidManifest.xml`).
- Include only platforms the page supports. Don't add a tab that says "not supported".
- Examples are complete enough to paste: imports, initialization or a link to it, error handling, and a visible success condition.
- Idiomatic for the language. Not a translation of another platform's sample.
- Comments are rare, sentence case, and explain why, not what.
- Synthetic data only: `user-123`, `store-42`, `order-789`, `example.com`. No customer names, real IDs, or real keys.
- Keys: `prj_test_pk_...`, `prj_live_pk_...`, `prj_test_sk_...`, `prj_live_sk_...`. Client examples use publishable keys only. Server examples read the secret key from an environment variable.
- Don't log tokens or precise locations in examples.
- JSON is valid JSON. Shorten a response by removing fields, never with `...` or comments.
- Pseudocode is labeled as pseudocode in the sentence that introduces it, and uses the `text` language.
- Introduce every block with a sentence that says what it does. Don't put two blocks back to back with nothing between them.

## Complete examples

Each implementation guide has a `## Complete example` section directly after the opening, so a reader sees the whole implementation before the explanation. Keep each tab as short as a correct implementation allows.

- One sentence above the code. The sections below it explain each part.
- A `<CodeGroup>` with one tab per platform that can do the whole task: imports, initialization, identifying the user, permission where needed, the core call, and handling the result, including failure.
- Every tab does the same thing in the same order, so platforms compare line by line.
- If the task has a backend half, a second `<CodeGroup>` follows with Node.js, and Python where the page has it.
- Desktop tabs (macOS, Windows) appear only on Geo-compliance guides.
- The complete example and the step-by-step sections use the same method names, options, and result handling.

## Results and decisions

Describe results in Radar's own terms: `passed`, `failureReasons`, warnings, expiry, a risk level, an error status. Don't invent a decision vocabulary on top ("allow", "deny", "step up" enums, policy modules, wrapper result types). A backend example verifies the token, reads Radar's fields, and rejects the action when `passed` is `false`.

Don't frontload edge-case lifecycle code such as logout resets. Don't show clearing `userId` at logout, and link to the page that covers user switching.

## Live demos

Live demos are defined in this repo, in `snippets/radar-demos.jsx`, and each one runs in an iframe on the page. Because a demo is part of the docs source, it appears in local preview and on PR preview links like any other change.

To embed a demo, import `RadarDemo` and pass the demo's markup and script. The Radar web SDK is already loaded and initialized inside `js`, with `mapStyle` set for the current theme.

```mdx
import { RadarDemo } from '/snippets/radar-demos.jsx';

<RadarDemo
  label="Radar.ui.map()"
  height={400}
  html={`<div id="map" style="height: 100%"></div>`}
  js={`
    const map = Radar.ui.map({ container: 'map', style: mapStyle, center: [-73.9905, 40.7359], zoom: 14 });
  `}
/>
```

`RadarMapDemo`, `RadarAutocompleteDemo`, and `RadarStoreLocatorDemo` are ready-made demos built the same way. Use `height="auto"` for a demo whose height changes, such as an autocomplete with a dropdown.

- The demos share one publishable test key, set in the snippet. The key only works on the sites in its allowed domains list, so a demo shows "could not load" on a site that isn't on the list.
- Keep the SDK versions in the snippet. The iframe inherits the docs' Content Security Policy, which blocks the worker that maps plugin v1.2.0 loads from `js.radar.com`, so the demos use v1.1.0.
- Place a demo directly under the page opening, or next to the code it demonstrates, and make sure the code shown on the page produces what the demo shows.
- A demo never replaces instructions or code. The page must work as Markdown without it.
- In that file, only exported components can be used as JSX tags. Shared pieces are plain functions.

## Agent prompts

Each implementation guide has a `## Build with an agent` section near the end, before See also.

- First line, exactly: "Copy this prompt into a coding agent that has access to your repository."
- The prompt is one `text` code block of 12 lines at most: the task in one sentence, the guide's own Markdown URL (`https://docs.radar.com/<path>.md`) and one or two reference URLs to read, the two or three constraints that matter for this task, and the tests to add. The guide itself carries the detail, and the Copy page menu gives an agent the whole page.

## Example questions

Pages that give readers questions to copy into an AI assistant, such as the MCP server page, follow these rules. These aren't the coding-agent prompts in [Agent prompts](#agent-prompts).

- Keep every example under one section.
- Group the questions by product, in sidebar order: Geo-compliance, Fraud, Geofencing, Maps. Each group is a `###` heading named for the product, followed by one sentence that links to that product's overview. Combine closely related products into one group when that reads better, such as Geo-compliance and fraud.
- Leave out a product that has no strong example. Don't pad a group to fill it.
- Format each question as inline code. Mark the values readers replace with brackets, such as `[user ID]` and `[geofence tag and external ID]`.

## Words we use

| Use | Not |
| --- | --- |
| Geo-compliance, Fraud, Geofencing, Maps (section names) | Radar Fraud, Radar Geofencing, Radar Maps, Radar Geo-compliance, Protect, Engage, Optimize, Reveal, Geofencing Platform, Maps Platform |
| Track API, Autocomplete API, Geocoding API, Routing API | Tracking API, Search API (for autocomplete), Context API, Project settings API |
| Radar dashboard, the dashboard | Dashboard (capitalized), back office, admin |
| publishable key, secret key | public key, private key, API key (when the type matters) |
| Test environment, Live environment | sandbox, production environment, test mode |
| your app (client), your backend (server) | application, your server, server-side code |
| verified location check, then "check" | verification call, verified request |
| geolocation token, then "token" | JWT (unless describing the format), location token |
| geofence, place, trip, beacon (lowercase) | Geofence, Trip |
| Places (the feature), Radar SDK, Radar API | Radar Places, places feature, the SDK's API |

Don't turn a section name into a product name. Describe what Radar does in the words radar.com uses: geo-compliance for gaming and predictions, fraud prevention and location verification, location tracking and geofencing SDKs, and maps, geocoding, autocomplete, and routing APIs. Write "Radar gives you base maps", not "Radar Maps gives you base maps". Geofences, Places, Regions, Trips, and Beacons are context types, never "Radar Places" or "Radar Trips". Radar Verify, the desktop companion app, is the one product name that keeps the prefix.

The context endpoint (`GET /v1/context`) and the Places settings endpoints aren't documented for now. Don't link to or mention a Context API or a Project settings API.
| user ID (concept), `userId` (field) | UserID, user id |
| iOS, Android, web (lowercase web) | Web, the browser SDK |
| turn on, turn off | enable, disable (for toggles) |
| sign in, sign out (dashboard accounts) | log in, login |
| your Radar account team | CSM, account rep |

Keep exact technical identifiers even when they contain a retired name: `Radar.revealRisk()`, `@radarlabs/plugin-fraud`.

## Images

Pages currently have no screenshots or illustrations. Don't add one, and don't write text that depends on one. When screenshots return, they'll be current-UI captures with synthetic data and alt text, and the written step must still work without them.

## Before you open a pull request

- `mint dev` renders the page with no MDX errors (needs Node 22).
- `mint broken-links` passes.
- Every new anchor link resolves, and no published heading was renamed.
- The page's Markdown export (`<page-url>.md`) contains the full instructions, including snippet content.
- No customer names, real identifiers, keys, or internal links.
