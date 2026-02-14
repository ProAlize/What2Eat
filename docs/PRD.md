# PRD — What2Eat  / 今天吃什么 (MVP)

## Goal
Solve "What to eat today?" by collecting meal info + thinking through options.

## MVP Must Close the Loop (Flow is fixed; do not change)
2) Requirement Asking
- Inputs: peopleCount, dietaryRestrictions, priceIntent("eat good?"), specialNeed("something special?")

3) Preference Search
a) From Meituan / Dianping / Taobao Flash etc. history:
- MVP allowed: simulated import / manual input + LLM summarization
- Output: structured preferences saved for the user (see Preferences model)

4) Location-based Restaurant Search
a) Get GPS + time segment:
- breakfast / lunch / dinner / late-night / non-fixed
b) Return restaurant list fields:
- name, category, rating(optional), distance(optional), address

5) Meal Logging
a) Create a meal record:
- restaurantName OR dishName, time, portion(1-5), note
b) View history list

6) Daily Recommendations (Rule-based)
a) Based on preferences + time segment + distance/rating weighted scoring
- Output Top 3 for each meal (breakfast/lunch/dinner)
- Each item must include reason text

7) Demo
- Must run locally with one command and be reproducible

## Non-goals (MVP)
- No complex personalization beyond rule-based scoring
- No mandatory real restaurant API (mock is acceptable; real API optional but must fallback)
