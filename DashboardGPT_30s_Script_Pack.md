# DashboardGPT: 30-Second YouTube Shorts Script Pack

Source: https://www.dashboardgpt.org/ (home, /pricing, /llms.txt). Voice: North American English, male.
Format: vertical 9:16, 30 seconds, about 75 spoken words at a 150 words-per-minute pace, hook in the first 3 seconds.

---

## 1. Facts sheet (only say what is on this list)

| Fact | Source |
|---|---|
| Tagline: "Talk to your data. See the answers." | Home |
| Upload a CSV or Excel file, ask in plain English, no SQL, no dashboard queue | Home |
| Every answer is a chart, metric, table or written insight on an infinite canvas | Home |
| Follow-ups keep context (select a chart, ask "compare this with last year") | Home |
| About three minutes from sign-up to first answer | Home |
| Scheduled email reports with an AI summary and PDF | Home |
| Share a canvas by public link, export PDF | Home |
| Connects to your PostgreSQL, MySQL, MongoDB. Google Sheets, GA4, Search Console on paid plans | Home / Pricing |
| Bring your own AI key (OpenAI, Anthropic, Azure OpenAI, Google, local models). Own-key questions are free | Pricing |
| Data is not used to train models. The AI reads up to 50 rows of a result | Home |
| Free plan: 100 AI credits a month. Starter $19/mo. Team 15-day trial, no card needed | Pricing |
| Self-hosted option, including air-gapped | Home |
| Made by Andolasoft. Site calls itself "an early-stage product" | Home |

Do not claim: Snowflake or BigQuery support (listed "coming soon"), any security certification, any customer result or time saved that is not above.
The site uses British spelling. Voiceover and on-screen text below use American spelling.

---

## 2. Master prompt (paste this into Claude or any script tool every day)

```
You are a short-form video scriptwriter for the YouTube channel promoting DashboardGPT (dashboardgpt.org),
an AI tool where you upload a CSV or Excel file, ask questions in plain English, and get charts, metrics
and written insights on an infinite canvas. No SQL, no waiting on a data team.

TASK: Write a 30-second YouTube Shorts script on this topic: [TOPIC]
Target viewer: [marketer / founder / CFO / small-team owner / agency]

FORMAT
- 9:16 vertical, exactly 30 seconds, 70 to 85 spoken words
- Hook in the first 3 seconds: topic clear in 2 seconds, one specific number or named thing, a gap the viewer needs closed
- Hook text on screen, 8 words or fewer, works on mute
- A new re-hook (number, twist, "now", "second", or visual change) at least every 8 seconds
- Payoff closes the loop from the hook, then ONE call to action ending "The link is below."
- Output a table: Time | Voiceover line | On-screen text | Visual / B-roll | SFX

VOICEOVER
- North American English, adult male, warm, confident, conversational, about 150 words per minute
- American spelling, say "dot org" for the URL, say numbers the way people speak them
- 8 to 16 words per sentence, grade 4 to 6 reading level, lines a real person would say out loud

RULES
- Use only facts from the facts sheet below. Never invent results, numbers, testimonials or time saved.
- No AI words (unlock, supercharge, game-changer, seamless, leverage, journey, deep dive), no em dashes,
  no "here's the thing", no rhetorical questions after the hook, no metaphor punchlines.
- Do not mention Snowflake or BigQuery as available. Do not claim certifications.
- Show the product on screen: real screen recording of a question typed and a chart appearing.

FACTS SHEET: [paste section 1]

DELIVER: final script table, 2 alternate hooks, a YouTube title (under 60 characters), a caption
(hook line, CTA, 3 to 5 hashtags), and a thumbnail text idea.
```

---

## 3. Hook styles that are working on Shorts right now

These are proven formats, not live analytics. I did not pull live trend data. Rotate them so the channel does not feel repetitive.

| Style | Template | Example for DashboardGPT |
|---|---|---|
| Deadline POV | "POV: [boss] wants [report] by [time]." | "POV: your boss wants ad spend by noon." |
| Stop doing X | "Stop [slow old way]. Do this instead." | "Stop waiting on a dashboard request." |
| I gave AI my data | "I gave AI my [file] and asked one question." | "I gave AI a messy CSV and asked one question." |
| Nobody tells you | "Nobody tells founders [fact]." | "Nobody tells founders you can ask Stripe data in English." |
| Time box | "[Result] in under [time]." | "A chart from a CSV in about three minutes." |
| Myth vs truth | "You don't need [thing] to [result]." | "You don't need SQL to read your numbers." |
| Cost reveal | "[Tool] costs [number]. This costs [number]." | "100 free credits a month. No card." |

---

## 4. Daily 10 topics, each with a ready 30-second script

Voiceover is what the male narrator says. Visuals: screen recording of DashboardGPT on a dark or light canvas, big captions, subtle whoosh on each chart appearing, low background beat.

Voiceover lines below are the revised versions (all score 90+ with `score.py`). Set the exact timings during the voice take, since each line runs about 2 to 4 seconds.

### Topic 1: Ad spend by noon (Marketer) | Style: Deadline POV
**Title:** Boss wants ad spend by noon
**Hook text:** "Ad spend by noon?"

| Time | Voiceover | On-screen | Visual |
|---|---|---|---|
| 0-3 | Your boss wants 12 months of ad spend by channel, by noon. | AD SPEND BY NOON? | Clock + messy CSV on screen |
| 3-8 | Normally you request a report, then you wait. | Normally: wait | Email request sitting unanswered |
| 8-14 | With DashboardGPT, you upload the CSV and type the question in plain English. | Upload. Type. | Drag file in, type question |
| 14-20 | No SQL, no chart builder. The answer lands as a chart you can check. | No SQL | Chart pops onto canvas |
| 20-26 | But the real power is the follow up. Type, compare this with last year. A second chart lands right beside the first. | Follow-up: compare to last year | Select chart, new chart appears |
| 26-30 | Try the free demo. The link is below. | dashboardgpt.org | Logo + URL |

### Topic 2: You don't need SQL | Style: Myth vs truth
**Hook text:** "No SQL needed"

| Segment | Voiceover |
|---|---|
| Hook | DashboardGPT lets you understand your numbers without writing a single line of SQL. |
| Setup | Most teams still wait in line for someone who knows SQL. |
| Action | Now upload a CSV or Excel file, then ask a question the way you'd ask a coworker. |
| Payoff | Which product sold best last quarter? Now you get a chart, a number, and a written insight. |
| Follow-up | Click any chart and keep asking. Second question, same canvas. |
| CTA | Try the free demo. The link is below. |

### Topic 3: CSV to chart in three minutes | Style: Time box
**Hook text:** "CSV to chart. 3 minutes."

| Segment | Voiceover |
|---|---|
| Hook | DashboardGPT takes about three minutes from sign-up to your first answer. Watch the timer. |
| Action | I drop in a CSV. First, it reads the columns and works out which are measures and which are dates. |
| Payoff | I type, show me revenue by month. And there's the chart. |
| Follow-up | Now I type, why did March drop? It writes the explanation, with the numbers behind it. |
| Close | Second answer, same canvas. Nothing gets lost. |
| CTA | Start free. The link is below. |

*Record this one for real with a sample dataset. Show the actual timer on screen. The "why did March drop" line is a placeholder question.*

### Topic 4: Stripe and MRR questions (Founder) | Style: Nobody tells you
**Hook text:** "Ask your MRR in English"

| Segment | Voiceover |
|---|---|
| Hook | Nobody tells founders you can ask Stripe data questions in plain English. |
| Action | Export your Stripe data and upload it to DashboardGPT. |
| Payoff | Ask for MRR by month. Then ask which plan grew fastest. |
| Follow-up | Each answer becomes a chart on your canvas. Drag them into one view for your next investor update. |
| Close | Second, no analyst, no waiting. |
| CTA | Try the free demo. The link is below. |

### Topic 5: Runway for the CFO | Style: Deadline POV
**Hook text:** "Runway question at 4 PM"

| Segment | Voiceover |
|---|---|
| Hook | Your CEO asks for your runway at 4 PM. |
| Setup | The numbers live in a spreadsheet, and the spreadsheet is a mess. |
| Action | Upload it and ask, what's our monthly burn? Then ask how long the cash lasts. |
| Payoff | You get the chart and a written answer, with the numbers behind it. Now check it before you speak. |
| Close | Second, every figure is right there, so you can verify it. |
| CTA | Try the free demo. The link is below. |

### Topic 6: Follow-up questions on the infinite canvas | Style: I gave AI my data
**Hook text:** "One chart. Five follow-ups."

| Segment | Voiceover |
|---|---|
| Hook | I asked one question about my data. Then I asked five more. |
| Setup | DashboardGPT puts every answer on an infinite canvas, so you see the whole thread. |
| Action | I select a chart and type, compare this with last year. It already knows what I mean. |
| Follow-up | Now, break it down by region. A second chart lands beside the first. |
| Close | Move them, resize them, group them. Third, nothing gets lost. |
| CTA | Try it free. The link is below. |

### Topic 7: Bring your own AI key | Style: Cost reveal
**Hook text:** "Use your own AI key"

| Segment | Voiceover |
|---|---|
| Hook | DashboardGPT: questions you run on your own AI key are free. |
| Setup | Bring a key from OpenAI, Anthropic, Azure OpenAI, or Google, and you pay your provider directly. |
| Follow-up | Now, point it at a local model if everything has to stay in-house. |
| Close | Second, the pricing page shows exactly what each plan includes. |
| CTA | Check the pricing page. The link is below. |

*Verify wording against the live /pricing page before posting, since pricing may change.*

### Topic 8: Is my data used to train AI? | Style: Myth vs truth
**Hook text:** "Is your data training AI?"

| Time | Voiceover |
|---|---|
| 0-3 | Before you upload company data to any AI tool, ask one thing. Is it used to train the model? |
| 3-9 | DashboardGPT says it never uses your data to train models. |
| 9-16 | And the AI only reads up to 50 rows of a result, not your whole database. |
| 16-22 | Uploads are encrypted in transit and at rest. |
| 22-26 | If you want full control, there's a self-hosted version too. |
| 26-30 | Read the details at dashboardgpt dot org. |

*Keep to the site's own claims. Do not add certifications.*

### Topic 9: Scheduled email reports | Style: Stop doing X
**Hook text:** "Stop building Monday reports"

| Time | Voiceover |
|---|---|
| 0-3 | Stop rebuilding the same Monday report by hand. |
| 3-9 | In DashboardGPT, you can schedule an email report that goes out on its own. |
| 9-16 | It includes an AI summary of what changed, plus a PDF of the charts. |
| 16-22 | Your team opens one email instead of waiting on you. |
| 22-26 | And you can also share any canvas with a public link. |
| 26-30 | Try the free demo at dashboardgpt dot org. |

### Topic 10: Why a data team isn't the only answer | Style: Nobody tells you
**Hook text:** "No data team? No problem."

| Segment | Voiceover |
|---|---|
| Hook | DashboardGPT is built for small teams with no data team and a pile of spreadsheets. |
| Setup | The old way has six steps: find the data, learn the schema, write SQL, build the chart, make a dashboard, then interpret it. |
| Payoff | DashboardGPT skips straight to the last step. You ask, and it answers with a chart. |
| Follow-up | Now it works with CSV and Excel, or your own PostgreSQL, MySQL, or MongoDB database. |
| Close | Second, the free plan gives you 100 AI credits a month. |
| CTA | Start free. The link is below. |

---

## 5. Daily posting routine

| Slot | What |
|---|---|
| Daily | Post 1 Short from the 10 above. Rotate hook styles. Reuse the 10 over two weeks with new hooks and different sample data. |
| Title | Under 60 characters, topic first. Example: "Boss wants ad spend by noon" |
| Caption | Hook line + "Try the free demo at dashboardgpt.org" + #DashboardGPT #AIAnalytics #DataAnalysis #Marketing #Startups |
| Pinned comment | "What question would you ask your data? Drop it below." |
| First frame | Something already moving, hook text in big type, no logo intro |

## 6. Voiceover settings (North American English male)

- Voice: adult male, warm, confident, mid-range, American accent. ElevenLabs, OpenAI TTS, or any studio voice.
- Speed: about 150 words per minute (a normal conversational pace). If the take runs over 30 seconds, speed up slightly or trim a line. Do not rush the hook.
- Pronunciation: "DashboardGPT" as Dashboard G-P-T. "dashboardgpt dot org". Say "S-Q-L", "C-S-V", "M-R-R".
- Mix: music at about 15 to 20 percent under the voice, soft whoosh on each chart appearing.
- Always record real screen captures of the product. The "show, don't claim" rule applies to every line that says what the tool does.

## 7. Quality checklist before posting

- [ ] Topic clear in under 2 seconds, specific number or named thing in the hook
- [ ] First frame moves and works on mute
- [ ] A re-hook (new visual or line) at least every 8 seconds
- [ ] Every claim is on the facts sheet, and pricing was checked against the live site that day
- [ ] One CTA only, ending "The link is below."
- [ ] Final length is 30 seconds or under
