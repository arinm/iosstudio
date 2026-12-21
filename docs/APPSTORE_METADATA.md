# App Store metadata — version 1.16.0

Ready to paste into App Store Connect. Lengths are checked against Apple's limits.
Rationale: [ASO_ANALIZA_2026-12.md](ASO_ANALIZA_2026-12.md).

Rules followed:
- No word appears twice across title, subtitle and the keyword fields: Apple
  combines them, so a repeat wastes characters.
- Keywords are comma-separated with no spaces, singular, lower case.
- es-MX is indexed by the US storefront as well. Until the app itself speaks
  Spanish (step 5 of the plan), the es-MX page uses **English** text, so it
  promises nothing the app does not deliver and adds a second set of English
  keywords for the US. Once the app is localized, es-MX gets real Spanish
  metadata.

---

## English (U.S.) — primary

**Name** (28/30)
```
Lock Screen Calendar & To-Do
```

**Subtitle** (30/30)
```
Daily Planner Wallpaper Widget
```

**Keywords** (95/100)
```
list,todo,schedule,countdown,habit,streak,pixels,year,week,month,focus,tasks,dashboard,shortcut
```

**Promotional Text** (127/170). Can be changed at any time without review.
```
New year, new Lock Screen: your 2027 calendar, to-dos and goals right on your wallpaper, refreshed every morning automatically.
```

**Description**
```
Put your calendar and your to-do list right on your Lock Screen.

Lock Screen Calendar turns today's events, your tasks and your priorities into a beautiful wallpaper. See your day every time you pick up your phone, without unlocking it. Pair it with Apple Shortcuts and your Lock Screen updates itself every morning.

WORKS WITH YOUR CALENDARS
• Every calendar on your iPhone: iCloud, Google, Outlook and Exchange accounts added in iOS Settings
• Today's agenda, or the whole month as a calendar grid
• Apple Reminders: pick a list, filter by today or the next 7 days

YOUR TO-DO LIST ON YOUR LOCK SCREEN
• To-do lists and Top 3 priorities, right on your wallpaper
• Interactive Home Screen widget: tap to check off a to-do without opening the app
• Lock Screen widgets: today's progress above the clock
• Todo history with streak stats and a 13-week completion heatmap

UPDATES ITSELF EVERY MORNING
Set it up once with Apple Shortcuts and your iPhone generates a fresh wallpaper on a schedule: every morning at 7 AM, after your alarm, when a Focus turns on, when you arrive at work, or at sunset. The new wallpaper is applied to your Lock Screen automatically, with no tapping and no confirmation. The app ships 5 ready-made recipes with step-by-step instructions for iOS 26 and iOS 27.

MORE ON YOUR LOCK SCREEN
• Countdowns to the days that matter
• Consistency streak from your completed to-dos or your Apple Health steps
• Year in Pixels: a full-page widget with your whole year at a glance (iOS 27)
• Daily quotes: hand-picked Stoic, Focus, Calm and Motivation packs, or write your own
• Notes

MAKE IT YOURS
• 14 built-in templates, or build your own
• Your photos as the background, with blur and dim, or up to 10 photos that rotate daily
• Dark, light and gradient themes, 9 font colors, adjustable size and position
• Exports for every iPhone from the 12 to the 18 series
• Share templates with friends via AirDrop or Files

PRO
Unlock all templates, unlimited exports, premium gradients, photo backgrounds, quote packs, custom panels and advanced Shortcuts automation. The yearly plan starts with a 7-day free trial.

PRIVATE BY DESIGN
No account, no ads, no third-party tracking. Your data never leaves your device. Health data is read only: never written back, never sent anywhere.

Terms of Use (EULA): https://www.apple.com/legal/internet-services/itunes/dev/stdeula/
Privacy Policy: https://www.lockscreenstudio.com/privacy
```

**What's New in This Version**
```
• Rate the app any time from Settings → About
• New App Store look: your calendar and to-do list, right on your Lock Screen
• Bug fixes
```

---

## Spanish (Mexico) — second English keyword set for the US, for now

**Name** (27/30)
```
Calendar Wallpaper & Agenda
```

**Subtitle** (29/30)
```
Lock Screen Notes & Reminders
```

**Keywords** (98/100)
```
automation,timetable,goals,routine,progress,priority,memo,checklist,life,quote,journal,event,study
```

**Promotional Text, Description, What's New:** same as English (U.S.).

---

## Phrases this set covers (title + subtitle + keywords)

lock screen calendar (exact) · calendar wallpaper (exact, es-MX) ·
lock screen to do list · to do list wallpaper · daily planner wallpaper (exact) ·
planner wallpaper (exact) · lock screen widget · lock screen planner ·
lock screen agenda · lock screen notes (exact, es-MX) · lock screen reminders ·
lock screen schedule · countdown widget · habit streak · year in pixels ·
life calendar · class timetable / study planner · wallpaper shortcut / automation

## In-App Event (step 2 of the plan; separate review, no new build)

A January challenge built only on what version 1.15.0 already has, all of it
free: to-dos, the History screen (current and longest streak, heatmap) and the
"Your Year" widget (Year in Pixels, iOS 27).

Why a Challenge and not "Plan 2027 on Your Lock Screen" (Special Event), the
first draft: Apple rejects "general promotions that raise awareness about your
app", wants the metadata to "pertain to the event itself, rather than the app
more generally" (guideline 2.3.13), and expects a Special Event to bring "new
content, features, or goods". A challenge with a goal and an end date is the
kind of event Apple lists as a good candidate, and this one really happens in
the app on the dates set: the year grid starts empty on January 1.

App Store Connect → the app → In-App Events → (+):

| Field | Value |
|---|---|
| Reference name (≤64, not shown) | `January 2027 Streak Challenge` |
| Badge | **Challenge** |
| Event name (≤30) | `New Year 31-Day Streak` (22) |
| Short description (≤50) | `Check off a to-do every day of January.` (39) |
| Long description (≤120) | `Check off at least one to-do each day, January 1 to 31, and watch your streak and your year fill in, pixel by pixel.` (116) |
| Event card media (16:9) | `build/appstore/out/event/card_3840x2160.png` |
| Event details page media (9:16) | `build/appstore/out/event/details_2160x3840.png` |
| Event purpose | Attract new users |
| Priority | High |
| Purchase requirement | None (to-dos, History and the widgets are free) |
| Deep link | Leave empty (see below) |
| Primary language | English (U.S.) |
| Countries or regions | All |
| Event start | 1 Jan 2027, 00:00 |
| Event end | 31 Jan 2027, 23:59 (Apple's maximum is 31 days) |
| Publish start | Today. Apple allows at most 14 days before the start, so any date from 18 Dec on |

- **Deep link.** The app has no URL scheme yet, so there is nothing to link
  to. Without one, Open launches the app on the gallery, and History is the
  chart button in its toolbar. Apple's pages don't say whether the field is
  required. If App Store Connect won't save the event without one, the event
  needs a version with a URL scheme first.
- **Media.** Both images show the app's own "Your Year" widget, redrawn as it
  looks on 31 January 2027 for someone who finished the challenge. They
  contain no event or app name, border or gradient, as Apple asks. The bottom
  third is left calm, because the store lays the event's text over it. Check
  that in the preview App Store Connect shows after the upload. Script:
  `build/appstore/event.py`.
- **Review.** 1.15.0 is approved, so the event can go in on its own
  (Add for Review), without a new version. It is reviewed against 1.15.0,
  which already has History and the widget. Submit it before Christmas, when
  reviews slow down.
- **Wording rules followed:** no prices, no "best" or "#1", no all caps, no
  call to action as the name, and no event-type word in the name, since the
  badge already says "Challenge".
