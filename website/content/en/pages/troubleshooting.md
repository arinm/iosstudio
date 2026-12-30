---
title: Wallpaper Shortcut Not Working? How to Fix It on iPhone
description: Your iPhone wallpaper automation asks every time, runs without changing anything or shows an error? Find the symptom and the fix, for iOS 26 and iOS 27.
label: Wallpaper shortcut not working
h1: Wallpaper shortcut not working? How to fix it
slug: guides/wallpaper-shortcut-not-working
updated: 2026-12-24
---

Start by running the shortcut by hand: open it in the **Shortcuts** app and tap the **▶** button. If the wallpaper changes, the actions are fine and the problem is in the automation. If it doesn't, the problem is in the actions. Then find your symptom below.

## It asks me to confirm every morning

There are two separate settings, and both have to be right.

- **Show Preview is still on.** Open the options of the **Set Wallpaper Photo** action and turn **Show Preview** off. This is the most common reason by far.
- **The automation is set to ask first.** On iOS 26, open the automation and choose **Run Immediately** instead of **Run After Confirmation**.

## "Photos cannot be set on the selected wallpaper"

Shortcuts can only replace a wallpaper made from a regular photo. If your current one is a Photo Shuffle, Live Photo, Weather, Astronomy or plain-color wallpaper, it stops here.

1. Open **Photos** and pick any normal photo.
2. Tap **Share**, then **Use as Wallpaper**, then **Add**.
3. Run the shortcut again.

You only need to do this once. From then on the shortcut replaces that photo.

## It runs, but the wallpaper doesn't change

- **The two actions are in the wrong order.** **Generate Today's Wallpaper** has to come first, with **Set Wallpaper Photo** right below it.
- **No image is connected.** The second action should mention the result of the first one. If the image field is empty, delete the action and add it again below the first.
- **It targets the wrong screen.** Tap the target in **Set Wallpaper Photo** and make sure **Lock Screen** is selected.
- **You're looking at another Lock Screen.** If you have several and a Focus switches between them, the shortcut changes only the one in use at that moment.

## It works by hand, but not in the morning

- **The automation is off.** On iOS 27, tap the **chevron** on the trigger and check that **Automation** is on. On iOS 26, open the **Automation** tab and look at the entry itself.
- **It repeats on the wrong days.** Check that **Repeat** says every day, not one day of the week.
- **The phone was off or had just restarted.** After a restart, your iPhone keeps your data locked until you enter your passcode once. If it updated overnight, the first morning can be missed.
- **It's a location trigger.** Those need **Settings → Privacy & Security → Location Services → System Services → Alerts & Shortcuts Automations** turned on.

## I can't find the action

- The action that sets the image is called **Set Wallpaper Photo**. The one called **Switch Between Wallpapers** only changes between Lock Screens you already have.
- **Generate Today's Wallpaper** appears after you've installed [Lock Screen Studio](app-store) and opened it once.

## The wallpaper changes, but the content is wrong

- **Events are missing:** open **Settings → Privacy & Security → Calendars** and give the app **Full Access**. If the events are missing from the Calendar app too, the account isn't syncing: see [Google Calendar and Outlook on your Lock Screen](google-outlook).
- **Reminders are missing:** the same, under **Settings → Privacy & Security → Reminders**.
- **It uses the wrong template:** open the app and check which template is marked for the automation.
- **It shows yesterday:** the shortcut hasn't run today. Look at the previous section.

## Still stuck?

Delete the automation and set it up again from [the step-by-step guide](automation). It takes about two minutes and is often faster than looking for the one switch that's off.

## Questions

::faq

### Can the wallpaper update several times a day?

Yes. Make a second automation with another time, or with another trigger such as a Focus or your alarm.

### Does it use a lot of battery?

No. It draws one picture and stops. Nothing runs in the background for the rest of the day.

### Why can't the app just change the wallpaper by itself?

Apple doesn't let any app set your wallpaper. Shortcuts is the one way to do it without tapping, and that's why it's part of the setup.

::end
