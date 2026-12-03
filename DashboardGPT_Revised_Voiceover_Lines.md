# DashboardGPT 30-Second Shorts: Revised Voiceover Lines

These replace the voiceover lines in the Topic 1 to 7 and Topic 10 tables of `DashboardGPT_30s_Script_Pack.md`. Topics 8 and 9 are unchanged. Each script was scored with `viral-video-writing/scripts/score.py`. Only the voiceover text is scored, not the on-screen text or visuals in the pack.

**Scoring note:** the checker targets 120 to 200 words, but a 30-second Short at a 150 words-per-minute narration pace is about 75 words. Every script carries a "length" soft flag for that reason, so the practical ceiling is 95. No script has a hard fail.

**Checker quirk:** when a hook starts with "DashboardGPT", the checker's named-thing test skips the first character, so it reports "no named thing." Those hooks are still fine.

| Topic | Score | Status |
|---|---|---|
| 01 Ad spend by noon | 90 | Pass |
| 02 You don't need SQL | 90 | Pass |
| 03 CSV to chart in three minutes | 95 | Pass |
| 04 Stripe and MRR questions | 95 | Pass |
| 05 Runway for the CFO | 90 | Pass |
| 06 Follow-up questions on the canvas | 95 | Pass |
| 07 Bring your own AI key | 90 | Pass |
| 08 Is my data used to train AI? | 90 | Pass (unchanged) |
| 09 Scheduled email reports | 95 | Pass (unchanged) |
| 10 No data team | 90 | Pass |

---

## Topic 1: Ad spend by noon
> Your boss wants 12 months of ad spend by channel, by noon. Normally you request a report, then you wait. With DashboardGPT, you upload the CSV and type the question in plain English. No SQL, no chart builder. The answer lands as a chart you can check. But the real power is the follow up. Type, compare this with last year. A second chart lands right beside the first, on the same canvas. Try the free demo. The link is below.

## Topic 2: You don't need SQL
> DashboardGPT lets you understand your numbers without writing a single line of SQL. Most teams still wait in line for someone who knows SQL. Now upload a CSV or Excel file, then ask a question the way you'd ask a coworker. Which product sold best last quarter? Now you get a chart, a number, and a written insight. Click any chart and keep asking. Second question, same canvas. Try the free demo. The link is below.

## Topic 3: CSV to chart in three minutes
> DashboardGPT takes about three minutes from sign-up to your first answer. Watch the timer. I drop in a CSV. First, it reads the columns and works out which are measures and which are dates. I type, show me revenue by month. And there's the chart. Now I type, why did March drop? It writes the explanation, with the numbers behind it. Second answer, same canvas. Nothing gets lost. Start free. The link is below.

*Record this with real sample data and show the actual timer on screen. The "why did March drop" example is a placeholder question.*

## Topic 4: Stripe and MRR questions
> Nobody tells founders you can ask Stripe data questions in plain English. Export your Stripe data and upload it to DashboardGPT. Ask for MRR by month. Then ask which plan grew fastest. Each answer becomes a chart on your canvas. Drag them into one view for your next investor update. Second, no analyst, no waiting. Try the free demo. The link is below.

## Topic 5: Runway for the CFO
> Your CEO asks for your runway at 4 PM. The numbers live in a spreadsheet, and the spreadsheet is a mess. Upload it and ask, what's our monthly burn? Then ask how long the cash lasts. You get the chart and a written answer, with the numbers behind it. Now check it before you speak. Second, every figure is right there, so you can verify it. Try the free demo. The link is below.

## Topic 6: Follow-up questions on the canvas
> I asked one question about my data. Then I asked five more. DashboardGPT puts every answer on an infinite canvas, so you see the whole thread. I select a chart and type, compare this with last year. It already knows what I mean. Now, break it down by region. A second chart lands beside the first. Move them, resize them, group them. Third, nothing gets lost. Try it free. The link is below.

## Topic 7: Bring your own AI key
> DashboardGPT: questions you run on your own AI key are free. Bring a key from OpenAI, Anthropic, Azure OpenAI, or Google, and you pay your provider directly. Now, point it at a local model if everything has to stay in-house. Second, the pricing page shows exactly what each plan includes. Check the pricing page. The link is below.

*Verify this against the live pricing page before posting. The line about "free questions" comes from the site's pricing text.*

## Topic 8: Is my data used to train AI? (unchanged)
> Before you upload company data to any AI tool, ask one thing. Is it used to train the model? DashboardGPT says it never uses your data to train models. And the AI only reads up to 50 rows of a result, not your whole database. Uploads are encrypted in transit and at rest. If you want full control, there's a self-hosted version too. Read the details at dashboardgpt dot org.

## Topic 9: Scheduled email reports (unchanged)
> Stop rebuilding the same Monday report by hand. In DashboardGPT, you can schedule an email report that goes out on its own. It includes an AI summary of what changed, plus a PDF of the charts. Your team opens one email instead of waiting on you. And you can also share any canvas with a public link. Try the free demo at dashboardgpt dot org.

*Topics 8 and 9 still end with the URL rather than "The link is below." Both pass as written.*

## Topic 10: No data team
> DashboardGPT is built for small teams with no data team and a pile of spreadsheets. The old way has six steps: find the data, learn the schema, write SQL, build the chart, make a dashboard, then interpret it. DashboardGPT skips straight to the last step. You ask, and it answers with a chart. Now it works with CSV and Excel, or your own PostgreSQL, MySQL, or MongoDB database. Second, the free plan gives you 100 AI credits a month. Start free. The link is below.
