# Recommendation Rules (MVP)

## Time Segment
Determine segment by local time:
- breakfast / lunch / dinner / late-night / non-fixed

## Scoring (explainable)
Score = w_pref * PrefMatch + w_dist * DistScore + w_rate * RatingScore

- PrefMatch:
  - dietType match => +1
  - allergies conflict => filter out OR heavy penalty
  - taste keywords match => +0~1

- DistScore:
  - if distanceKm available:
    DistScore = clamp(1 - distanceKm / maxDistanceKm, 0, 1)
  - else: DistScore = 0.5 (neutral)

- RatingScore:
  - if rating available (0~5):
    RatingScore = rating / 5
  - else: RatingScore = 0.5

## Output
Return Top 3 for each meal (breakfast/lunch/dinner).
Each item must include:
- restaurant fields
- score
- reason: short text explaining why (e.g., "matches your diet type; 1.2km away; rating 4.6")
