---
title: How to Change Your iPhone Wallpaper Automatically Every Day
description: Set up one Apple Shortcuts automation that draws a new Lock Screen wallpaper every morning and sets it without asking. Steps for iOS 26 and iOS 27.
label: Change your wallpaper automatically
h1: How to change your iPhone wallpaper automatically every morning
slug: guides/change-wallpaper-automatically-iphone
updated: 2026-12-24
---

Your iPhone can put a new wallpaper on your Lock Screen every morning by itself, with today's events and to-dos already on it. You set it up once in Apple's free **Shortcuts** app, in about two minutes.

::clip

## What you need

- The **Shortcuts** app, which comes with every iPhone. If you removed it, it's free in the App Store.
- [Lock Screen Studio](app-store), which adds the action that draws the wallpaper: **Generate Today's Wallpaper**. It works with the free templates.
- A **regular photo** as your current Lock Screen. Shortcuts can't replace a Photo Shuffle, Live Photo, Weather, Astronomy or plain-color wallpaper. Set any normal photo once and the automation takes it from there.

## On iOS 27

1. Open the **Shortcuts** app.
2. Tap **+** (New Shortcut). If a "Describe a Shortcut" box opens first, tap **Edit** in the top right for the manual editor.
3. In the action list along the bottom, tap **Automation**. The list narrows to triggers, grouped under **Daily Routine**, **Location** and so on.
4. Pick **Time of Day**, under **Daily Routine**. Tap the blue **Time** and set it to something like **7:00 AM**, then tap the **chevron** beside it to check that **Repeat** says **Every Day**.
5. Add the action **Generate Today's Wallpaper**. Search for it and pick the row with the Lock Screen Studio icon.
6. Add **Set Wallpaper Photo** right below it, targeting **Lock Screen**. It picks up the image from the step above.
7. **Don't skip this one:** open that action's options and turn **Show Preview** off. Left on, iOS asks you to confirm the new wallpaper every single morning.
8. Tap the **chevron** on the trigger. Leave **Automation** on and make sure **Notify** is off, so it doesn't announce itself every morning.
9. Tap **Back**. There is no save button: changes apply as you make them.

> **Tired of the "Describe a Shortcut" box?** **Settings → Apps → Shortcuts → Open shortcuts to → Editor** makes the editor the default.

## On iOS 26

1. Open the **Shortcuts** app.
2. Tap the **Automation** tab at the bottom, then **New Automation** (or **+** in the top right if you already have some).
3. Pick **Time of Day**, set a time like **7:00 AM**, and under **Repeat** make sure **Daily** is selected.
4. Choose **Run Immediately**. The default, **Run After Confirmation**, would ask you to approve it every morning.
5. Add the action **Generate Today's Wallpaper**, then **Set Wallpaper Photo** right below it, targeting **Lock Screen**.
6. Open the options of **Set Wallpaper Photo** and turn **Show Preview** off. Then save.

## Check that it works

You don't have to wait until tomorrow. Open the shortcut and tap the **▶** button to run it now, then lock your iPhone: the new wallpaper should already be there.

If it isn't, the four most common reasons are a **Show Preview** switch still on, a current wallpaper that isn't a regular photo, the two actions in the wrong order, and an automation set to ask first. [Wallpaper shortcut not working](troubleshooting) goes through all of them.

## Other times and triggers worth trying

The same two actions work with any trigger Shortcuts offers:

- **Alarm → Is Stopped:** stop your alarm and pick up your phone to a fresh Lock Screen.
- **A Focus turning on:** a work wallpaper when your Work Focus starts.
- **Arrive at a location:** your meetings on screen as you walk into work. Location automations need **Settings → Privacy & Security → Location Services → System Services → Alerts & Shortcuts Automations** turned on.
- **Sunset:** pick **Time of Day**, then **Sunset**, for a darker wallpaper in the evening.
- **A second time of day:** add one at noon if your afternoon tends to change.

## Only want your photos to change?

If you don't need events or to-dos, iOS can do that alone. Touch and hold the Lock Screen, tap **+**, choose **Photo Shuffle**, and pick the photos and how often they change: on tap, on lock, hourly or daily.

The two don't mix on the same Lock Screen, because Shortcuts can't replace a Photo Shuffle. Keep them as two separate Lock Screens and switch between them when you like.

## Questions

::faq

### Does it work while the iPhone is locked?

Yes. With Run Immediately on iOS 26, or Automation on and Show Preview off on iOS 27, the wallpaper changes while the phone sits on your nightstand.

### Does it use much battery?

No. The automation runs for a few seconds, once a day. Nothing stays open in between.

### Can an app change my wallpaper without Shortcuts?

No. iOS doesn't let any app set the wallpaper by itself. Shortcuts is Apple's own app and the only one allowed to, which is why the automation lives there.

### Does the daily change need a subscription?

No. The automation is free with the free templates. Pro adds more templates, backgrounds and colors.

### What if I restart my iPhone at night?

Unlock it once before the automation is due. After a restart, an iPhone keeps your calendar and photos sealed until the first unlock.

::end
