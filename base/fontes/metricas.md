# YouTube retention metrics, benchmarks, how the algorithm uses them, and how packaging connects to content

Method note: these notes come from web search excerpts. The session's network blocked direct fetches of support.google.com, blog.youtube and vidiq.com, so wording from official pages was seen only in search snippets. Check exact quotes before publishing them.

## 1. Metric definitions and what YouTube says about satisfaction and recommendations

### Takeaway
YouTube's key metrics are:
- Average view duration (AVD)
- Average percentage viewed (APV)
- The absolute and relative retention curves
- "Intro" (the share of viewers still watching at 30 seconds)
- Key moments: top moments, spikes and dips

YouTube says recommendations rely on predicted satisfaction ("valued watchtime", measured with surveys), not raw watch time or clicks alone.

### Cited Findings
- **Intro:** the percentage of viewers still watching after the first 30 seconds. YouTube says a high intro percentage "could mean the content in the first 30 seconds matched the viewer's expectation of the video's thumbnail and title." — [YouTube Help: Measure key moments for audience retention](https://support.google.com/youtube/answer/9314415?hl=en)
- **Key moments:** the categories are Intros, Top moments, Spikes and Dips.
  - Top moments are points where almost no one dropped off.
  - Dips are moments that viewers skipped, or where they stopped watching completely.
  - Key moments appear only for videos at least 60 seconds long with at least 100 views.
  - Source: [YouTube Help 9314415](https://support.google.com/youtube/answer/9314415)
- **Typical retention:** lets you compare against your 10 latest videos of similar length. — [YouTube Help 9314415](https://support.google.com/youtube/answer/9314415?hl=en-GB)
- **Absolute vs. relative retention:**
  - Absolute retention is the share of viewers still watching at each point in the video.
  - Relative retention compares your video with YouTube videos of similar length.
  - Source: [AIR Media-Tech](https://air.io/en/youtube-hacks/how-to-read-youtube-retention-graph); [YouTube Help 1715160](https://support.google.com/youtube/answer/1715160?hl=en)
- **Engaged views:** a YouTube explainer says that from August 24, 2026 a "view" counts from the first frame. The older definition (clicked to watch, or watched past the first seconds) became the "engaged view".
  - AVD, CTR and retention stay anchored on engaged views.
  - Recommendations and Partner Program eligibility are unchanged.
  - The date comes from a search summary and was not verified on the page.
  - Source: [YouTube blog: Engaged views explained](https://blog.youtube/inside-youtube/engaged-views-youtube-explained/)
- **AVD:** calculated from engaged views and their watch time. — [YouTube Help: content performance](https://support.google.com/youtube/answer/12220281?hl=en)
- **Recommendations and satisfaction:**
  - Watch time was added to recommendations in 2012 because clicks alone didn't show that someone actually watched.
  - "Valued watchtime" is measured with surveys where viewers rate a video 1–5 stars. Only 4–5 star ratings count as valued.
  - Survey answers are used to train predictions for viewers who never answer a survey.
  - Adding watch time initially cut views by about 20%.
  - Source: [YouTube blog, Cristos Goodrow, "On YouTube's recommendation system" (Sept 2021)](https://blog.youtube/inside-youtube/on-youtubes-recommendation-system/)
- YouTube's current help page says satisfaction surveys help the system understand satisfaction, not just watch time. — [How YouTube recommendations work](https://support.google.com/youtube/answer/16089387?hl=en)
- Todd Beaupré (YouTube growth and discovery) said in a Creator Insider interview that not all watch time is valuable: "We don't want to just assume that all time is valuable." His example was a viewer who keeps waiting for a payoff that never comes. Secondary reporting dates the interview to Sept 2026. — [PPC Land](https://ppc.land/subscribers-skip-90-of-uploads-in-their-feed-youtube-director-says/)
- A vidIQ summary of Beaupré's comments says performance data is an input, and the system works to "pull" the right video for each viewer. — [vidIQ/Rosetta](https://rosetta.to/u/vidiq/youtube-launches-new-algorithm-updates-2025)

### Inferences
- For a story video, a payoff that viewers feel is earned matters. Stretching a mystery without paying it off may hold viewers but hurt satisfaction signals.

### Gaps
- I could not read the full text of the official pages (network blocked). Exact wording comes only from snippets.

## 2. Realistic benchmarks for 10–15 minute videos

### Takeaway
YouTube publishes no official target. Third-party sources put typical APV for 10–15 minute videos at about 30–50%: around 30% is average, and 40–50%+ is strong. For first-30-second retention, about 60% is often cited as typical and 70%+ as strong. Compare against your own "typical retention" and the relative curve.

### Cited Findings
- **vidIQ (audience retention guide):**
  - About 30% APV is a realistic target for long-form videos.
  - The platform average is in the low-to-mid 20s.
  - vidIQ's own long-form channel averages 30.3% across 16.5M views.
  - Around 60% of viewers still watching after 30 seconds is cited as a reference.
  - Source: [vidIQ: Audience retention](https://vidiq.com/blog/post/increase-audience-retention-youtube/)
- **vidIQ (AVD guide):** 40–55% for 5–15 minute videos, and 30–45% for 15–30 minute videos. This is higher than vidIQ's other guide, so the two vidIQ sources are inconsistent. — [vidIQ: Average View Duration](https://vidiq.com/blog/post/average-view-duration/)
- **Uppbeat:**
  - 35–50% is strong for videos over 10 minutes.
  - 70%+ still watching at 30 seconds is a strong position.
  - Source: [Uppbeat](https://uppbeat.io/blog/youtube-growth/youtube-analytics/youtube-audience-retention)
- **Vidyard (2022, business videos, not YouTube):** about 39% of viewers finish 10–20 minute videos. This is a completion rate, not APV. — [MarketingProfs](https://www.marketingprofs.com/chirp/2023/49949/the-power-of-nostalgia-in-marketing)
- **CTR:** YouTube reportedly says half of channels have a CTR of 2–10%. This comes from a third-party blog. — [OutlierKit](https://outlierkit.com/resources/youtube-click-through-rate/)

### Inferences
- Suggested targets for a ~12-minute animated story:
  - APV: 35%+ is good and 45%+ is excellent. That is roughly 4–5.5 minutes of AVD.
  - Intro (30 seconds): 65–70%+.
  - Relative retention: above the "typical" line.

### Gaps
- I found no independent, large-scale study specifically on animated or storytelling videos. No benchmark figures came from Social Blade or TubeBuddy.

## 3. How to read the retention graph and fix specific patterns

### Takeaway
Read the absolute and relative curves together. Fix first the segments where both dip. Watch 10–20 seconds before and after each change in the curve. A steep early drop usually means slow pacing, or an opening that doesn't confirm the promise of the title and thumbnail. Spikes mark rewatched moments.

### Cited Findings
- Dips mean viewers abandoned or skipped that part. YouTube suggests reviewing why interest dropped there. — [YouTube Help 9314415](https://support.google.com/youtube/answer/9314415)
- A dip in absolute retention is normal. If relative retention falls below the benchmark line, the content is underperforming at that point. Fix segments where both curves dip sharply first. — [AIR Media-Tech](https://air.io/en/youtube-hacks/how-to-read-youtube-retention-graph)
- Usual causes of an early cliff: slow pacing, long pauses, rambling setup and dead air. One creator's example: cutting 12 seconds of dead air moved a segment from below to above average relative retention. — [faceless.so](https://faceless.so/blog/youtube-audience-retention-fix-viewer-drop-off); [Opus](https://www.opus.pro/blog/youtube-retention-graphs-explained)
- Open the video beside the graph and watch 10–20 seconds around each notable change. — [faceless.so](https://faceless.so/blog/youtube-audience-retention-fix-your-retention-graph)
- Spikes mean rewatches or skips to that point. Top moments are where almost no one leaves. — [YouTube Help 9314415](https://support.google.com/youtube/answer/9314415)

### Inferences
Pattern → likely fix:
- **Drop in the first 30 seconds:** the hook doesn't confirm the thumbnail; there's a slow intro, logo or long context. Fix: open in medias res and confirm the promise in the first 5–10 seconds.
- **Gradual, steep decline:** pacing is monotonous. Add an open loop or mini-reveal every 1–2 minutes and vary rhythm and visuals.
- **Sharp dip at one point:** an off-topic segment, a sponsor read or a dead scene. Cut it or tighten it.
- **Drop near the end:** a "conclusion" signal. Don't announce the ending; keep the last revelation for the end.
- **Spikes:** these moments work. Repeat that kind of moment in future videos.

### Gaps
- I found no Film Booth material in this search. Retention patterns specific to animation were not documented.

## 4. Thumbnail and title: how CTR and the promise interact with retention

### Takeaway
Packaging (title and thumbnail) sets an expectation. YouTube itself ties the intro metric to whether the first 30 seconds fulfil it. High CTR with low AVD is the classic clickbait signal and limits recommendations. Experts such as Paddy Galloway spend much more time on idea and packaging before production.

### Cited Findings
- YouTube says a high intro percentage suggests the first 30 seconds matched expectations set by the thumbnail and title. — [YouTube Help 9314415](https://support.google.com/youtube/answer/9314415?hl=en)
- A guide summarising Beaupré: high CTR with low AVD and below-expected impressions is YouTube's "test" for clickbait, where the packaging promised more than the video delivered. CTR alone does not make YouTube recommend a video, and no single metric indicates value. This is secondary and its accuracy is unverified. — [OutlierKit](https://outlierkit.com/resources/youtube-click-through-rate/)
- Even with excellent CTR and AVD, impressions can plateau because of audience-based factors. — [YouTube Help: Decoding CTR & impressions](https://support.google.com/youtube/answer/16767369?hl=en)
- CTR usually falls as YouTube shows the video to colder audiences. This is normal. — [YouMind](https://youmind.com/blog/good-youtube-ctr-and-average-view-duration-benchmarks-guide)
- High CTR with weak retention means overpromising or a failed opening. Low CTR with strong retention means a good video with a weak click promise. — [Overseer OS](https://www.overseeros.com/blog/youtube-click-promise)
- Paddy Galloway (consultant for MrBeast and others) shifted his time on idea, title and thumbnail from about 5% to about 30%. He uses 30+ title variations per video and predicts performance before upload. These are secondary summaries. — [Colin and Samir](https://www.colinandsamir.com/resources/the-new-rules-of-youtube-from-paddy-galloway); [Creator Science podcast](https://podcast.creatorscience.com/paddy-galloway/); [Transcript Desk](https://thetranscriptdesk.substack.com/p/the-new-rules-of-youtube-2025-edited)

### Inferences
- For an animated story, show in the first frames the scene or image used in the thumbnail, or a direct visual echo of it. Then quickly raise the central question the title promises.
- Plan packaging before the script.

### Gaps
- I found no direct quote from Galloway on the packaging-to-first-30-seconds link.
- I could not confirm the primary Creator Insider video from Sept 2026.
- I found no TubeBuddy or Think Media data.
