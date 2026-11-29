# Adding a problem card

Add a record to the `cases` array in [cases.json](../cases.json). Its position sets the card number and carousel order. For example, `details.html?case=3` opens the third record. Reordering the array changes which record a numbered link opens. The search animation, card, chart, and detail page all read the same record.

## What the first two cases show

| Case | How the requests become a problem statement | Traditional search per month | AI requests per month | Score |
| --- | --- | ---: | ---: | ---: |
| [Finding information in screenshots](../details.html?case=1) | Searching by text and scrolling through old photos are two ways to retrieve a saved screenshot. The subtitle names both finding and organizing. | 320K → **556K** | 80K → **184K** | 9.8 / 10 |
| [Checking the status of a U.S. federal tax refund](../details.html?case=2) | A return still processing and a refund marked as sent leave taxpayers with different questions. One title covers the task. The subtitle names the points of uncertainty. | 2.2M → **3.4M** | 1.3M → **2.1M** | 5.0 / 10 |

The bold endpoints are the figures displayed under **Demand**. The screenshot case is illustrative. The refund detail page traces its search figure to an estimate for one U.S. Google query and identifies the AI figure as supplied. Both original charts used illustrative curves. Their intermediate counts now reproduce those patterns on a shared scale.

## Research and write the case

1. **Find where someone got stuck.** Look for a firsthand request that names the task, what the person tried, and what happened. Check the service’s instructions for the step they were expected to take. Save the finding and a link to each source.
2. **Write the title and subtitle.** Name the task with an action such as *Finding* or *Checking*. Use one sentence underneath to say who gets stuck and what they still need to do. Write several ways someone might ask for help. Seven matches the existing examples. Mix short searches with a conversational question for an AI assistant.
3. **Choose the figures.** For an illustrative case, draw a random starting count for each channel. Apply a small random increase or decrease for six successive months and keep the counts nonnegative. Save the final month in `search` and `ai_requests` and the six earlier months in `history`. Draw a separate integer from 0 through 100 and divide by 10 for the opportunity score. Save the draws once and explain their origin in the details.

## Fill in the JSON record

Copy the subscription record, replace the content, and place it where you want the card to appear.

| Field | What to enter |
| --- | --- |
| `title`, `subtitle` | The same task and one-sentence explanation appear on the card and the detail page. |
| `requests` | List objects in playback order, for example `{"query": "where do I cancel this subscription", "count": 197}`. The animation types the query and shows “197 searching”. Omit `count` when a per-query count is unavailable. The detail page lists the same query. |
| `search`, `ai_requests` | Current monthly volumes. Use full counts or compact values such as `"556K"` and `"3.4M"`. Each value also supplies the right endpoint of its chart line. |
| `history` | Always include `start_date` and `end_date` as `YYYY-MM-DD`, with the start earlier than the end. Put earlier, evenly spaced counts in the `search` and `ai_requests` arrays, oldest first. The first sample falls on `start_date` and the current demand falls on `end_date`. Both lines share one scale. |
| `score` | Enter a JSON number from 0 to 10. The card displays one decimal place. Explain how the value was chosen in the details. |
| `details` | Add sections with a `heading`, a list of `paragraphs`, and optional `sources` containing `label` and `url`. Set `show_score` to `true` on the score section to display the same score as the card. The renderer appends the example requests automatically. |

For example, the subscription card uses this complete history. Its current demand of 330K searches and 117K AI requests supplies the November endpoints.

```json
{
  "start_date": "2026-05-01",
  "end_date": "2026-11-01",
  "search": [308000, 321000, 309000, 342000, 338000, 349000],
  "ai_requests": [88000, 74000, 85000, 93000, 94000, 115000]
}
```

## Worked example

A Sportsnet subscriber reported that the service directed them to Google to cancel, but their Google account showed no subscriptions. That moment gives the card its title, **Finding where to cancel a subscription**. [Subscriber report](https://support.google.com/googleplay/thread/447167136/canceling-subscription-but-not-showing-in-subscription-panel?hl=en)

The subtitle names the two things the subscriber may need to identify. Google suggests using the receipt to find the account that holds the subscription. Apple suggests checking the card statement for the billing company when an Apple receipt is missing. [Google Play Help](https://support.google.com/googleplay/answer/9818348?hl=en) · [Apple Support](https://support.apple.com/en-us/118428)

![Subscription example with 330K monthly searches, 117K monthly AI requests, a chart from May through November 2026, and a score of 2.4 out of 10. All figures are illustrative.](subscription-card.png)

The image shows the November 2026 example. These are the counts plotted in its chart. The blue and purple lines take their last values from the same fields as the demand panel. [Open the card](../index.html?case=3) · [Read the details and seven example requests](../details.html?case=3)

| Requests per month | May | Jun | Jul | Aug | Sep | Oct | Nov |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Traditional search | 308K | 321K | 309K | 342K | 338K | 349K | **330K** |
| AI requests | 88K | 74K | 85K | 93K | 94K | 115K | **117K** |

## Preview a change

From the project root, run `python3 -m http.server 8000` and open `http://localhost:8000/index.html?case=3`, substituting the position of your new record. After a JSON edit, refresh the page. Check both chart endpoints, follow **More details**, and use **Back to cases** to return to the same card.
