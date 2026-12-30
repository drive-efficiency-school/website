<script setup lang="ts">
  import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
  import { Badge } from '@/components/ui/badge'
  import { Button } from '@/components/ui/button'
  import {
    ExternalLinkIcon,
    Map,
    Cloud,
    Accessibility,
    BrainCircuit,
    Leaf,
    Banknote,
    Car,
    BarChart3,
    Minimize2,
    Watch,
    Layers,
    Sparkles,
    Compass,
    CircleStop,
    Users,
    Gauge,
    SlidersHorizontal,
    Crown,
    Settings,
    Plus,
    Minus
  } from 'lucide-vue-next'
  import { config } from '@/lib/config'
</script>

<template>
  <div class="container mx-auto px-6 sm:px-8 py-12 sm:py-16 max-w-4xl">
    <div class="text-center mb-12">
      <Badge variant="default" class="mb-4">CURRENT — v1.7</Badge>
      <h1 class="text-3xl md:text-4xl font-bold mb-3">Release notes</h1>
      <p class="text-lg text-muted-foreground">
        Every Efficiver release, in one place. Older entries are collapsed — tap to expand.
      </p>
    </div>

    <!-- v1.7 — every sentence comes from the owner-approved 1.7 truth sheet (T1–T8, release
         plan item I, 2026-11-07). Step 1.20 (owner-approved 2026-12-16) added the trial to T1
         and Redeem Code to T2. The store notes are not the same text (owner, step 1.21,
         2026-12-16): the App Store note words the trial and the Settings page for iPhone and
         adds Efficiver Pro Lifetime; the Play note has neither the trial nor redeeming a code.
         "November 2026" is provisional: plan K step 6 rechecks the month at the prod deploy. -->
    <Card class="mb-6 border-2 border-primary/30 shadow-md">
      <CardHeader>
        <div class="flex justify-between items-baseline gap-4">
          <CardTitle class="text-2xl">v1.7 — Efficiver Pro</CardTitle>
          <span class="text-sm text-muted-foreground whitespace-nowrap">November 2026</span>
        </div>
      </CardHeader>
      <CardContent class="space-y-6 text-base">
        <p class="text-muted-foreground">
          v1.7 adds optional Efficiver Pro, a clear subscription page in Settings, and a fleet
          consent that says exactly which drives are shared. Drives, scores and voice coaching stay
          free.
        </p>

        <div class="flex gap-4 items-start">
          <div class="bg-orange-500/10 p-2 rounded-full ring-4 ring-orange-500/5 shrink-0">
            <Crown class="size-5 text-orange-600 dark:text-orange-400" />
          </div>
          <div>
            <h4 class="font-semibold text-lg mb-1">Efficiver Pro (optional)</h4>
            <p class="text-muted-foreground">
              Optional Efficiver Pro adds score forecasts, driving patterns, idle-time insights, an
              annual savings projection and your full Year in Driving. Choose a monthly or annual
              subscription in the app. Where Apple or Google offers it, new subscribers get 2 weeks
              free, then the plan's price is charged unless they cancel at least a day before the
              trial ends. Drives, scores and voice coaching stay free.
            </p>
          </div>
        </div>

        <div class="flex gap-4 items-start">
          <div class="bg-blue-500/10 p-2 rounded-full ring-4 ring-blue-500/5 shrink-0">
            <Settings class="size-5 text-blue-600 dark:text-blue-400" />
          </div>
          <div>
            <h4 class="font-semibold text-lg mb-1">Efficiver Pro in Settings</h4>
            <p class="text-muted-foreground">
              Settings → Efficiver Pro shows your subscription and lets you manage it, request a
              refund, restore your purchases or redeem a code. If a renewal payment fails, it tells
              you there too.
            </p>
          </div>
        </div>

        <div class="flex gap-4 items-start">
          <div class="bg-green-500/10 p-2 rounded-full ring-4 ring-green-500/5 shrink-0">
            <Users class="size-5 text-green-600 dark:text-green-400" />
          </div>
          <div>
            <h4 class="font-semibold text-lg mb-1">Joining a fleet, made clear</h4>
            <p class="text-muted-foreground">
              Only drives on duty from start to end are shared with your fleet. Change duty part-way
              and that drive stays on your phone. If the app closes during an on-duty drive, the
              drive is sent the next time you open Efficiver, marked Partial.
            </p>
          </div>
        </div>

        <div>
          <h4 class="font-semibold text-lg mb-2">Smaller improvements</h4>
          <ul class="list-disc pl-6 space-y-1 text-muted-foreground">
            <li>
              Changes you make in Settings → Savings → Trends now apply when you go back to Trends,
              with no Refresh needed.
            </li>
            <li>
              On Android, Minimum drive distance now applies to Trends and the savings projection.
            </li>
            <li>On Android, Trends settings are now part of Efficiver Pro, as on iPhone.</li>
          </ul>
        </div>
      </CardContent>
    </Card>

    <!-- v1.6.3 — Auto-Start and Auto-Stop. Every sentence states what the code change does
         (docs Efficiver_AutoStart_Walks_And_Lost_Starts_DESIGN_v1.13.md, ADR-208, ADR-209), the
         same statements as the App Store and Play notes. Text unchanged from the live 1.6.3 site;
         collapsed since v1.7. -->
    <details class="mb-4 group">
      <summary class="cursor-pointer">
        <Card class="hover:border-primary/40 transition-colors">
          <CardHeader>
            <div class="flex justify-between items-center gap-4">
              <CardTitle class="text-xl">v1.6.3 — Drives start and end where you do</CardTitle>
              <div class="flex items-center gap-3">
                <span class="text-sm text-muted-foreground whitespace-nowrap">December 2026</span>
                <Plus class="size-5 text-muted-foreground group-open:hidden" />
                <Minus class="size-5 text-primary hidden group-open:inline" />
              </div>
            </div>
          </CardHeader>
        </Card>
      </summary>
      <Card class="mt-2 ml-2 border-l-2 border-l-primary/30">
        <CardContent class="pt-6 space-y-4 text-base">
          <p class="text-muted-foreground">
            v1.6.3 changes when Auto-Start begins a drive and where Auto-Stop ends it. How the
            Efficiency Score is worked out is unchanged.
          </p>
          <ul class="list-disc pl-6 space-y-2 text-muted-foreground">
            <li>
              Auto-Start now waits until you go faster than 12 km/h (about 7 mph), well above
              walking speed, for a few seconds and are at least 50 metres from where you set off.
            </li>
            <li>
              The drive still counts from where you pulled away, as long as your phone already had a
              GPS position there.
            </li>
            <li>
              When Auto-Stop ends a drive after you have parked and walked away, the drive now ends
              where the car stood. The walk is left out. Where GPS is poor, for example in covered
              parking, the drive can end later and include some of the walk.
            </li>
            <li>
              When Auto-Start continues your last drive, the distance between the two parts is now
              added.
            </li>
            <!-- iPhone only: design rule 2.1 and ADR-209. -->
            <li>
              On iPhone, Auto-Stop now always follows the speed of the drive that is running, and a
              drive is closed and saved in one step.
            </li>
            <!-- Android only: ADR-209. -->
            <li>
              On Android, a drive is saved in the background, so the screen does not wait for it.
            </li>
            <li>
              Two things to know: a journey that never goes faster than 12 km/h has to be started by
              hand, and a slow last crawl into a parking space, after a stop of 5 seconds or more,
              is not counted.
            </li>
          </ul>
        </CardContent>
      </Card>
    </details>

    <!-- v1.6.2 — the Auto-Start fix release. Every sentence states what the code change does
         (docs analysis/Efficiver_AutoStart_RCA_1.6.2_v1.3.md, causes 1, 2, 3, 4, 7, 8). The
         iPhone "location paused while parked" change is NOT claimed: it has only ever met an
         injected pause. Text unchanged from the live 1.6.2 site; collapsed since v1.6.3. -->
    <details class="mb-4 group">
      <summary class="cursor-pointer">
        <Card class="hover:border-primary/40 transition-colors">
          <CardHeader>
            <div class="flex justify-between items-center gap-4">
              <CardTitle class="text-xl">v1.6.2 — Auto-Start fixes</CardTitle>
              <div class="flex items-center gap-3">
                <span class="text-sm text-muted-foreground whitespace-nowrap">November 2026</span>
                <Plus class="size-5 text-muted-foreground group-open:hidden" />
                <Minus class="size-5 text-primary hidden group-open:inline" />
              </div>
            </div>
          </CardHeader>
        </Card>
      </summary>
      <Card class="mt-2 ml-2 border-l-2 border-l-primary/30">
        <CardContent class="pt-6 space-y-4 text-base">
          <p class="text-muted-foreground">
            v1.6.2 fixes Auto-Start missing journeys after the first one. The Efficiency Score is
            unchanged.
          </p>
          <ul class="list-disc pl-6 space-y-2 text-muted-foreground">
            <li>
              Auto-Start now stays ready whichever screen you leave the app on. Before, leaving the
              app from Settings or Insights switched Auto-Start off until you opened the app again.
            </li>
            <li>
              When a drive ends, Efficiver gets ready for your next journey straight away — however
              the drive was stopped, and also when the app is in the background.
            </li>
            <li>
              Auto-Start no longer waits for a very precise GPS position before it counts your
              speed, so a phone in a pocket or a bag is less likely to hold the start back.
            </li>
            <!-- iPhone only: RCA causes 3 and 8. -->
            <li>
              On iPhone, Auto-Start comes back by itself when Location is set to Always again, and a
              drive you have minimized now stops automatically when you park.
            </li>
          </ul>
        </CardContent>
      </Card>
    </details>

    <!-- v1.6.1 — every sentence comes from the 1.6.1 truth sheet (ADR-200 revision 6), the
         same text as the App Store and Play notes. Collapsed since v1.7 (1.6.2 and 1.6.3 had kept it
         open as the score explainer; 1.7 is a feature release, so it collapses like the rest). -->
    <details class="mb-4 group">
      <summary class="cursor-pointer">
        <Card class="hover:border-primary/40 transition-colors">
          <CardHeader>
            <div class="flex justify-between items-center gap-4">
              <CardTitle class="text-xl">v1.6.1 — A fairer Efficiency Score</CardTitle>
              <div class="flex items-center gap-3">
                <span class="text-sm text-muted-foreground whitespace-nowrap">October 2026</span>
                <Plus class="size-5 text-muted-foreground group-open:hidden" />
                <Minus class="size-5 text-primary hidden group-open:inline" />
              </div>
            </div>
          </CardHeader>
        </Card>
      </summary>
      <Card class="mt-2 ml-2 border-l-2 border-l-primary/30">
        <CardContent class="pt-6 space-y-6 text-base">
          <p class="text-muted-foreground">
            v1.6.1 makes the Efficiency Score measure what it promises: the fuel your driving
            mistakes waste. It works the same way on iPhone and Android.
          </p>

          <div class="flex gap-4 items-start">
            <div class="bg-green-500/10 p-2 rounded-full ring-4 ring-green-500/5 shrink-0">
              <Gauge class="size-5 text-green-600 dark:text-green-400" />
            </div>
            <div>
              <h4 class="font-semibold text-lg mb-1">The score is the fuel your mistakes waste</h4>
              <p class="text-muted-foreground">
                Your score starts at 100 and goes down only when a mistake wastes fuel: hard
                braking, hard acceleration, idling with the engine on for 30 seconds or more, or
                driving above a moderate speed for your car. A bigger or longer mistake costs more,
                and driving on cleanly brings the score back up, because the same waste is shared
                over more distance. Hills don't count against you. On an electric car, only hard
                braking and driving above a moderate speed count.
              </p>
            </div>
          </div>

          <div class="flex gap-4 items-start">
            <div class="bg-blue-500/10 p-2 rounded-full ring-4 ring-blue-500/5 shrink-0">
              <Car class="size-5 text-blue-600 dark:text-blue-400" />
            </div>
            <div>
              <h4 class="font-semibold text-lg mb-1">Judged by your car</h4>
              <p class="text-muted-foreground">
                What counts as a hard brake or a hard acceleration now follows your car's engine
                size and fuel type, the Turbocharged setting for a petrol car, or an electric car's
                power — never your speed, gear or proficiency level. The moderate-speed line is set
                by engine size: 70 km/h below 1,000 cc, 80 below 1,400 cc, 90 below 1,800 cc,
                otherwise 105.
              </p>
            </div>
          </div>

          <div class="flex gap-4 items-start">
            <div class="bg-orange-500/10 p-2 rounded-full ring-4 ring-orange-500/5 shrink-0">
              <SlidersHorizontal class="size-5 text-orange-600 dark:text-orange-400" />
            </div>
            <div>
              <h4 class="font-semibold text-lg mb-1">The same score at every level</h4>
              <p class="text-muted-foreground">
                Your proficiency level now changes only how strict the mistake rings and voice are —
                and, on iPhone, the vibration. The score is the same at every level. At the lowest
                level the rings count exactly the moments the score counts; higher levels also flag
                slightly gentler ones. A false jump in GPS speed counts as neither a mistake nor
                waste.
              </p>
            </div>
          </div>

          <div>
            <h4 class="font-semibold text-lg mb-2">Smaller improvements</h4>
            <ul class="list-disc pl-6 space-y-1 text-muted-foreground">
              <li>
                In 1.6.0, every mistake took points off for good, however far you drove, and a
                higher proficiency level gave a lower score for the same drive. Most drives with
                mistakes now score higher. Past drives keep their saved score, so Trends may show a
                step at 1.6.1.
              </li>
              <!-- Android only: bb6f48b, 15f1b3f, 7636d89, 2881197. -->
              <li>On Android, the screen stays on for the whole drive.</li>
              <li>
                On Android tablets and foldables, the app rotates freely; phones stay in portrait.
              </li>
              <li>
                On Android, pages use more of the screen's width, and the keyboard no longer covers
                buttons or the Notes counter.
              </li>
            </ul>
          </div>
        </CardContent>
      </Card>
    </details>

    <!-- v1.6 — every sentence comes from the owner-approved truth sheet
         (docs/Efficiver_v1.6_Release_Tracker.md, ADR-194..199). Collapsed since v1.6.1. -->
    <details class="mb-4 group">
      <summary class="cursor-pointer">
        <Card class="hover:border-primary/40 transition-colors">
          <CardHeader>
            <div class="flex justify-between items-center gap-4">
              <CardTitle class="text-xl">v1.6 — Trustworthy trips and savings</CardTitle>
              <div class="flex items-center gap-3">
                <span class="text-sm text-muted-foreground whitespace-nowrap">October 2026</span>
                <Plus class="size-5 text-muted-foreground group-open:hidden" />
                <Minus class="size-5 text-primary hidden group-open:inline" />
              </div>
            </div>
          </CardHeader>
        </Card>
      </summary>
      <Card class="mt-2 ml-2 border-l-2 border-l-primary/30">
        <CardContent class="pt-6 space-y-6 text-base">
          <p class="text-muted-foreground">
            v1.6 makes every drive say honestly how it went: drives cut short are marked, past
            savings stop moving when you edit today’s price, and fleet drives arrive complete — or
            marked Partial.
          </p>

          <div class="flex gap-4 items-start">
            <div class="bg-blue-500/10 p-2 rounded-full ring-4 ring-blue-500/5 shrink-0">
              <CircleStop class="size-5 text-blue-600 dark:text-blue-400" />
            </div>
            <div>
              <h4 class="font-semibold text-lg mb-1">Every drive tells the truth</h4>
              <p class="text-muted-foreground">
                If your phone closes the app before a drive ends — a force-quit, a restart, or the
                system stepping in — the drive is kept up to its last automatic save and marked
                Interrupted, in your Sessions list and in its details. It isn’t continued; your next
                drive starts fresh. Each new drive also records how it started and ended: Session
                Details now shows Start Reason and Stop Reason.
              </p>
            </div>
          </div>

          <div class="flex gap-4 items-start">
            <div class="bg-orange-500/10 p-2 rounded-full ring-4 ring-orange-500/5 shrink-0">
              <Banknote class="size-5 text-orange-600 dark:text-orange-400" />
            </div>
            <div>
              <h4 class="font-semibold text-lg mb-1">Savings that stay put</h4>
              <p class="text-muted-foreground">
                Each finished drive keeps the fuel price and typical consumption that were set when
                it ended, so editing today’s price no longer changes past savings. After a currency
                change, older drives use today’s price, since there are no exchange rates. Savings
                in per-gallon regions, such as the US, were shown too high before this release; they
                are now correct.
              </p>
            </div>
          </div>

          <div class="flex gap-4 items-start">
            <div class="bg-green-500/10 p-2 rounded-full ring-4 ring-green-500/5 shrink-0">
              <Users class="size-5 text-green-600 dark:text-green-400" />
            </div>
            <div>
              <h4 class="font-semibold text-lg mb-1">Fleet: on duty from start to end</h4>
              <p class="text-muted-foreground">
                A drive reaches your fleet only if it was on duty from start to end — start a drive
                off duty and it stays on your phone, even if you go on duty mid-way. An on-duty
                drive interrupted mid-way is now sent the next time you open the app, marked
                Partial, as long as your duty status hasn’t changed since. While you’re on duty, a
                short stop starts a new drive, so every leg reaches the fleet.
              </p>
            </div>
          </div>

          <div>
            <h4 class="font-semibold text-lg mb-2">Smaller improvements</h4>
            <ul class="list-disc pl-6 space-y-1 text-muted-foreground">
              <!-- D4 (owner 2026-10-17, truth sheet line 4; iOS b32c1ad). -->
              <li>
                iPhone scores were too generous before 1.6: they barely reacted to driving mistakes,
                and idling pushed them up. Drives with mistakes now score lower and idling no longer
                raises the score, the same as on Android. Past drives keep their saved score.
              </li>
              <li>
                Route maps draw only trusted GPS positions — a gap between dots means GPS couldn’t
                be trusted there.
              </li>
              <li>
                The Efficiency Score no longer counts air-conditioning or tyre-pressure inputs the
                phone can’t measure. That change alone moves a score by under one point.
              </li>
              <!-- Truth sheet line 7 (owner-approved 2026-10-17; iOS 745fbf9, 1484736). -->
              <li>
                On iPhone, your music or podcast returns to full volume after Efficiver’s last voice
                prompt — also when prompts overlap or a phone call interrupts one.
              </li>
              <li>
                On iPhone, the CarPlay start screen no longer flickers. The Live Activity card on
                the CarPlay Home Screen and the Apple Watch Smart Stack shows your driving status
                and score; it has no Stop button, because Live Activity buttons don’t work in
                CarPlay. Stop from the Efficiver CarPlay screen, the Lock Screen, the Dynamic Island
                or Siri.
              </li>
              <li>
                The live idle count now adds up every 30-second idle period across the whole drive,
                instead of restarting at each stop.
              </li>
            </ul>
          </div>
        </CardContent>
      </Card>
    </details>

    <!-- v1.5 -->
    <details class="mb-4 group">
      <summary class="cursor-pointer">
        <Card class="hover:border-primary/40 transition-colors">
          <CardHeader>
            <div class="flex justify-between items-center gap-4">
              <CardTitle class="text-xl">v1.5 — Converged Trends, AidOps Edge</CardTitle>
              <div class="flex items-center gap-3">
                <span class="text-sm text-muted-foreground whitespace-nowrap">July 2026</span>
                <Plus class="size-5 text-muted-foreground group-open:hidden" />
                <Minus class="size-5 text-primary hidden group-open:inline" />
              </div>
            </div>
          </CardHeader>
        </Card>
      </summary>
      <Card class="mt-2 ml-2 border-l-2 border-l-primary/30">
        <CardContent class="pt-6 space-y-6 text-base">
          <p class="text-muted-foreground">
            v1.5 converges your recorded history and forecast into one interactive chart you can
            scrub day by day, gives the on-device intelligence behind your insights a name and an
            honest status — AidOps Edge — and makes every Insights card say where it leads. Trends,
            the forecast and AidOps Edge insights ship in v1.5's code and are part of Efficiver Pro,
            which is coming — the subscription that unlocks them hasn't rolled out yet.
          </p>
          <!-- Same "Current behaviour" pattern as v1.2 iCloud and the v1.4 card: the history
               stays, the present is stated (1.7.0, plan item H, owner-approved 2026-11-07). -->
          <p class="text-muted-foreground mt-2 text-sm">
            <strong>Current behaviour:</strong> since v1.7, these are part of optional Efficiver
            Pro, available in the app.
          </p>

          <div class="flex gap-4 items-start">
            <div class="bg-blue-500/10 p-2 rounded-full ring-4 ring-blue-500/5 shrink-0">
              <BarChart3 class="size-5 text-blue-600 dark:text-blue-400" />
            </div>
            <div>
              <h4 class="font-semibold text-lg mb-1">One chart, your whole story</h4>
              <p class="text-muted-foreground">
                Trends used to show your recorded days and your forecast as separate cards. They're
                now a single continuous chart: your observed daily scores flow into your projection,
                split by a "Today" divider. Drag across it to scrub — the headline swaps to that
                exact day's score, labelled Observed or Predicted, with the likely range for
                forecast days. Your average, your patterns, and the idle lever sit right below.
              </p>
            </div>
          </div>

          <div class="flex gap-4 items-start">
            <div class="bg-purple-500/10 p-2 rounded-full ring-4 ring-purple-500/5 shrink-0">
              <Sparkles class="size-5 text-purple-600 dark:text-purple-400" />
            </div>
            <div>
              <h4 class="font-semibold text-lg mb-1">AidOps Edge, on your phone</h4>
              <p class="text-muted-foreground">
                The on-device intelligence that narrates your Year Recap and Your Patterns is now
                called AidOps Edge, and it tells you its state wherever it appears — active, off, or
                unavailable — instead of quietly falling back. A new Assistance page in Settings
                shows whether Apple Intelligence is switched on, and how to enable it if it isn't.
                The numbers are always computed by Efficiver; AidOps Edge only phrases them, on your
                phone. Nothing leaves your device. Year Recap and Your Patterns are part of
                Efficiver Pro, coming soon.
              </p>
            </div>
          </div>

          <div class="flex gap-4 items-start">
            <div class="bg-green-500/10 p-2 rounded-full ring-4 ring-green-500/5 shrink-0">
              <Compass class="size-5 text-green-600 dark:text-green-400" />
            </div>
            <div>
              <h4 class="font-semibold text-lg mb-1">Insights that say where they go</h4>
              <p class="text-muted-foreground">
                The Savings and Efficiency cards on Insights now name their destination — Recap,
                Trends, or Set Up — so tapping one is never a surprise. Deeper pages across the app
                share one consistent branded title style.
              </p>
            </div>
          </div>

          <div>
            <h4 class="font-semibold text-lg mb-2">Smaller improvements</h4>
            <ul class="list-disc pl-6 space-y-1 text-muted-foreground">
              <li>
                Refreshing your forecast keeps the chart on screen — your recorded history stays
                visible while the new projection is calculated.
              </li>
              <li>
                Your Patterns shows when it's being rewritten, instead of silently swapping the text
                once the new coaching lands.
              </li>
              <li>
                Joining a fleet now explains clearly when the fleet's subscription is what's
                blocking you, rather than failing generically.
              </li>
            </ul>
          </div>
        </CardContent>
      </Card>
    </details>

    <!-- v1.4 -->
    <details class="mb-4 group">
      <summary class="cursor-pointer">
        <Card class="hover:border-primary/40 transition-colors">
          <CardHeader>
            <div class="flex justify-between items-center gap-4">
              <CardTitle class="text-xl"
                >v1.4 (iPhone) — Apple Watch companion, refined fuel and CO₂ estimates</CardTitle
              >
              <div class="flex items-center gap-3">
                <span class="text-sm text-muted-foreground whitespace-nowrap">July 2026</span>
                <Plus class="size-5 text-muted-foreground group-open:hidden" />
                <Minus class="size-5 text-primary hidden group-open:inline" />
              </div>
            </div>
          </CardHeader>
        </Card>
      </summary>
      <Card class="mt-2 ml-2 border-l-2 border-l-primary/30">
        <CardContent class="pt-6 space-y-4 text-base">
          <p class="text-muted-foreground">
            v1.4 brings Efficiver to your wrist with a full Apple Watch companion, makes your fuel
            and CO₂ savings more accurate by calculating them from your actual driving physics, and
            puts your live drive card on CarPlay and your Watch's Smart Stack. (This release
            predates the Android app.)
          </p>

          <div class="flex gap-4 items-start">
            <div class="bg-blue-500/10 p-2 rounded-full ring-4 ring-blue-500/5 shrink-0">
              <Watch class="size-5 text-blue-600 dark:text-blue-400" />
            </div>
            <div>
              <h4 class="font-semibold text-lg mb-1">Apple Watch companion (iPhone)</h4>
              <p class="text-muted-foreground">
                Your drive on your wrist — Efficiver's first watchOS companion. See your live score,
                accel and braking mistakes, and elapsed time at a glance; start or stop a drive with
                a tap on the watch or by asking Siri. Feel a distinct haptic buzz for every harsh
                acceleration or braking event. Before you drive, check the weather and today's drive
                advisory right on your wrist. After you're done, your last drive's score and yearly
                savings sit on your watch face as a complication.
              </p>
            </div>
          </div>

          <div class="flex gap-4 items-start">
            <div class="bg-orange-500/10 p-2 rounded-full ring-4 ring-orange-500/5 shrink-0">
              <Banknote class="size-5 text-orange-600 dark:text-orange-400" />
            </div>
            <div>
              <h4 class="font-semibold text-lg mb-1">Refined fuel and CO₂ estimates</h4>
              <p class="text-muted-foreground">
                Estimated fuel and CO₂ impact is now calculated from your actual speed,
                acceleration, and road grade for every second of the drive — not derived from your
                Efficiency Score. The math still runs entirely on your device, and older drives keep
                their original numbers.
              </p>
            </div>
          </div>

          <div class="flex gap-4 items-start">
            <div class="bg-green-500/10 p-2 rounded-full ring-4 ring-green-500/5 shrink-0">
              <Layers class="size-5 text-green-600 dark:text-green-400" />
            </div>
            <div>
              <h4 class="font-semibold text-lg mb-1">Your drive card, everywhere</h4>
              <p class="text-muted-foreground">
                On iPhone, the Live Activity card that shows your drive on the Lock Screen now also
                appears on your car's CarPlay screen and your Apple Watch's Smart Stack — the same
                live score and a Stop button, wherever you glance.
              </p>
              <!-- Same "Current behaviour" pattern as the v1.2 iCloud note: history stays, the
                   present is stated. Live Activity buttons don't perform actions in CarPlay
                   (Apple), and the CarPlay + Watch card is one .small layout (iOS 1484736). -->
              <p class="text-muted-foreground mt-2 text-sm">
                <strong>Current behaviour:</strong> since v1.6 the card on CarPlay and the Smart
                Stack shows your driving status and score without a Stop button — Live Activity
                buttons don't work in CarPlay. The Lock Screen card keeps its Stop button.
              </p>
            </div>
          </div>

          <div>
            <h4 class="font-semibold text-lg mb-2">Smaller improvements</h4>
            <ul class="list-disc pl-6 space-y-1 text-muted-foreground">
              <li>
                Gear Shift Speed rows in Settings now show the true range for each gear, instead of
                an overlapping edit range.
              </li>
              <li>
                Auto-Track Drive starts more reliably, with clearer handling of the Always-location
                permission it needs.
              </li>
              <li>Sharper, higher-contrast live drive card on iPhone, CarPlay and Apple Watch.</li>
            </ul>
          </div>
        </CardContent>
      </Card>
    </details>

    <!-- v1.3 -->
    <details class="mb-4 group">
      <summary class="cursor-pointer">
        <Card class="hover:border-primary/40 transition-colors">
          <CardHeader>
            <div class="flex justify-between items-center gap-4">
              <CardTitle class="text-xl"
                >v1.3 (iPhone) — CarPlay, redesigned Insights, minimizable drive</CardTitle
              >
              <div class="flex items-center gap-3">
                <span class="text-sm text-muted-foreground whitespace-nowrap">June 2026</span>
                <Plus class="size-5 text-muted-foreground group-open:hidden" />
                <Minus class="size-5 text-primary hidden group-open:inline" />
              </div>
            </div>
          </CardHeader>
        </Card>
      </summary>
      <Card class="mt-2 ml-2 border-l-2 border-l-primary/30">
        <CardContent class="pt-6 space-y-4">
          <div class="flex gap-4 items-start">
            <div class="bg-blue-500/10 p-2 rounded-full ring-4 ring-blue-500/5 shrink-0">
              <Car class="size-5 text-blue-600 dark:text-blue-400" />
            </div>
            <div>
              <h4 class="font-semibold mb-1">CarPlay support</h4>
              <p class="text-muted-foreground">
                Drive with your phone in your pocket. Efficiver appears as a Driving Task on your
                car's CarPlay screen — tap Drive to start tracking, see your live score, distance,
                and time on the head unit, tap Stop to save. Voice prompts route through your car's
                audio. Works wired or wireless.
              </p>
            </div>
          </div>

          <div class="flex gap-4 items-start">
            <div class="bg-orange-500/10 p-2 rounded-full ring-4 ring-orange-500/5 shrink-0">
              <BarChart3 class="size-5 text-orange-600 dark:text-orange-400" />
            </div>
            <div>
              <h4 class="font-semibold mb-1">Redesigned Insights tab</h4>
              <p class="text-muted-foreground">
                The Insights tab opens on an Analytics view that puts your estimated impact and
                efficiency front and centre — your estimated fuel, cost and CO₂ impact so far this
                year, and your average efficiency score, all free. Flip to a searchable list of
                every drive whenever you want. The year-end forecast is coming with Efficiver Pro.
              </p>
              <p class="text-muted-foreground mt-2 text-sm">
                <strong>Current behaviour:</strong> since v1.7, these are part of optional Efficiver
                Pro, available in the app.
              </p>
            </div>
          </div>

          <div class="flex gap-4 items-start">
            <div class="bg-green-500/10 p-2 rounded-full ring-4 ring-green-500/5 shrink-0">
              <Minimize2 class="size-5 text-green-600 dark:text-green-400" />
            </div>
            <div>
              <h4 class="font-semibold mb-1">Minimize the drive</h4>
              <p class="text-muted-foreground">
                Swipe the drive screen down and it shrinks to a live mini-bar instead of ending the
                drive — your score and distance stay one tap away while you change a setting or open
                another screen. The bar stays put wherever you navigate; tap it to jump back in, or
                end the drive right there.
              </p>
            </div>
          </div>

          <div>
            <h4 class="font-semibold mb-2">Smaller improvements</h4>
            <ul class="list-disc pl-6 space-y-1 text-muted-foreground">
              <li>Search your past drives by name or date from the Sessions list.</li>
              <li>Anomaly Detection flags drives that fall outside your usual pattern.</li>
              <li>
                Smarter auto-stop — Efficiver senses when your engine is actually off and ends
                parked drives sooner, while protecting long waits at traffic lights.
              </li>
              <li>
                The full Year Recap, the Smart Forecast on Trends, and the "cut idle by X%" lever
                are part of Efficiver Pro — coming soon.
              </li>
              <li>
                Live Activity Stop button is now reliable even after the app has been closed — uses
                Apple's documented orphan-activity recovery pattern.
              </li>
              <li>
                CarPlay voice prompts come through at normal volume regardless of whether the head
                unit is on FM or playing music.
              </li>
              <li>Welcome onboarding text scales cleanly at the largest Dynamic Type sizes.</li>
            </ul>
          </div>
        </CardContent>
      </Card>
    </details>

    <!-- v1.2 -->
    <details class="mb-4 group">
      <summary class="cursor-pointer">
        <Card class="hover:border-primary/40 transition-colors">
          <CardHeader>
            <div class="flex justify-between items-center gap-4">
              <CardTitle class="text-xl"
                >v1.2 (iPhone) — Live drive map, iCloud sync, accessibility</CardTitle
              >
              <div class="flex items-center gap-3">
                <span class="text-sm text-muted-foreground whitespace-nowrap">May 2026</span>
                <Plus class="size-5 text-muted-foreground group-open:hidden" />
                <Minus class="size-5 text-primary hidden group-open:inline" />
              </div>
            </div>
          </CardHeader>
        </Card>
      </summary>
      <Card class="mt-2 ml-2 border-l-2 border-l-primary/30">
        <CardContent class="pt-6 space-y-4">
          <div class="flex gap-4 items-start">
            <div class="bg-blue-500/10 p-2 rounded-full ring-4 ring-blue-500/5 shrink-0">
              <Map class="size-5 text-blue-600 dark:text-blue-400" />
            </div>
            <div>
              <h4 class="font-semibold mb-1">Live drive map</h4>
              <p class="text-muted-foreground">
                A full-screen Apple Maps view that follows you smoothly as you drive. Pinch to zoom,
                two-finger drag to rotate. Acceleration and braking events render as colored markers
                (green / orange / red) along your route — on the live map and again on the past-trip
                Route card in Session Detail. When iPhone is in Low Power Mode (with Prioritize Low
                Power on in <em>Settings → General</em>), the map pauses with a clear placeholder.
              </p>
            </div>
          </div>

          <div class="flex gap-4 items-start">
            <div class="bg-orange-500/10 p-2 rounded-full ring-4 ring-orange-500/5 shrink-0">
              <Cloud class="size-5 text-orange-600 dark:text-orange-400" />
            </div>
            <div>
              <h4 class="font-semibold mb-1">iCloud sync</h4>
              <p class="text-muted-foreground">
                Your driving sessions and the Smart Detection model now sync across your iPhones and
                iPad via your own private iCloud database. Sign in to iCloud on each device and
                Efficiver picks up where you left off. Optional and off by default; toggle in
                <em>Settings</em>.
              </p>
              <p class="text-muted-foreground mt-2 text-sm">
                <strong>Current behaviour:</strong> iCloud synchronization now occurs automatically
                while you're signed in to iCloud — there is no separate synchronization switch in
                Efficiver.
              </p>
            </div>
          </div>

          <div class="flex gap-4 items-start">
            <div class="bg-green-500/10 p-2 rounded-full ring-4 ring-green-500/5 shrink-0">
              <Accessibility class="size-5 text-green-600 dark:text-green-400" />
            </div>
            <div>
              <h4 class="font-semibold mb-1">Built accessibility-first</h4>
              <p class="text-muted-foreground">
                On iPhone: full VoiceOver support, Dynamic Type from default through AX5, Reduce
                Motion across every animation, Reduce Transparency, Differentiate Without Color,
                Bold Text, and lifecycle announcements for drive started / stopped / saved. Drive
                your way. (This release predates the Android app — see the
                <strong>Accessibility</strong> page for what each platform supports today.)
              </p>
            </div>
          </div>

          <div>
            <h4 class="font-semibold mb-2">Smaller improvements</h4>
            <ul class="list-disc pl-6 space-y-1 text-muted-foreground">
              <li>"Eco Route" is now "Efficient Route" everywhere in the app.</li>
              <li>
                Drive gauge inner circle is now visible in light mode (was effectively invisible).
              </li>
              <li>Page-bullet and Stop button tap targets grown to Apple's 44pt minimum.</li>
              <li>
                Calibration phase-change confirmations spell out the transition before saving.
              </li>
              <li>Wallet Watch Save button moved to the toolbar.</li>
            </ul>
          </div>
        </CardContent>
      </Card>
    </details>

    <!-- v1.1 -->
    <details class="mb-4 group">
      <summary class="cursor-pointer">
        <Card class="hover:border-primary/40 transition-colors">
          <CardHeader>
            <div class="flex justify-between items-center gap-4">
              <CardTitle class="text-xl"
                >v1.1 (iPhone) — Smart Detection, Efficient Route, Wallet Watch</CardTitle
              >
              <div class="flex items-center gap-3">
                <span class="text-sm text-muted-foreground whitespace-nowrap">May 2026</span>
                <Plus class="size-5 text-muted-foreground group-open:hidden" />
                <Minus class="size-5 text-primary hidden group-open:inline" />
              </div>
            </div>
          </CardHeader>
        </Card>
      </summary>
      <Card class="mt-2 ml-2 border-l-2 border-l-primary/30">
        <CardContent class="pt-6 space-y-4">
          <div class="flex gap-4 items-start">
            <div class="bg-green-500/10 p-2 rounded-full ring-4 ring-green-500/5 shrink-0">
              <BrainCircuit class="size-5 text-green-600 dark:text-green-400" />
            </div>
            <div>
              <h4 class="font-semibold mb-1">Smart Detection</h4>
              <p class="text-muted-foreground">
                Efficiver learns your car on its own. No more rev-range setup — tap
                <em>Calibrate Smart Detection</em> on first launch (about a minute) and acceleration
                and braking are picked up automatically. Everything runs on your iPhone; nothing
                leaves your device.
              </p>
            </div>
          </div>
          <div class="flex gap-4 items-start">
            <div class="bg-blue-500/10 p-2 rounded-full ring-4 ring-blue-500/5 shrink-0">
              <Leaf class="size-5 text-blue-600 dark:text-blue-400" />
            </div>
            <div>
              <h4 class="font-semibold mb-1">Efficient Route</h4>
              <p class="text-muted-foreground">
                Plan an efficient route inside Efficiver and open it in Apple or Google Maps for
                turn-by-turn directions. Efficiver quietly logs the drive for you and saves it when
                you arrive — no need to keep the app open. Turn it on in
                <em>Settings → Driving → Auto-Track Drive</em>.
              </p>
            </div>
          </div>
          <div class="flex gap-4 items-start">
            <div class="bg-orange-500/10 p-2 rounded-full ring-4 ring-orange-500/5 shrink-0">
              <Banknote class="size-5 text-orange-600 dark:text-orange-400" />
            </div>
            <div>
              <h4 class="font-semibold mb-1">Wallet Watch</h4>
              <p class="text-muted-foreground">
                See how much money and CO₂ you saved on every drive, in your local currency (₹, $,
                £, and more). Set your fuel price and baseline consumption in
                <em>Settings → Wallet Watch</em>.
              </p>
            </div>
          </div>
          <div>
            <h4 class="font-semibold mb-2">Smaller improvements</h4>
            <ul class="list-disc pl-6 space-y-1 text-muted-foreground">
              <li>Rename a session straight from the in-drive top bar.</li>
              <li>Add notes to any session, up to 255 characters.</li>
              <li>
                Weather widget shows live vs cached data, counts down to the next refresh, and flags
                failed refresh attempts.
              </li>
              <li>Refreshed launch animation and a clearer banner when a drive auto-continues.</li>
            </ul>
          </div>
        </CardContent>
      </Card>
    </details>

    <!-- v1.0.1 -->
    <details class="mb-4 group">
      <summary class="cursor-pointer">
        <Card class="hover:border-primary/40 transition-colors">
          <CardHeader>
            <div class="flex justify-between items-center gap-4">
              <CardTitle class="text-xl"
                >v1.0.1 (iPhone) — Notifications, privacy & app size</CardTitle
              >
              <div class="flex items-center gap-3">
                <span class="text-sm text-muted-foreground whitespace-nowrap">April 2026</span>
                <Plus class="size-5 text-muted-foreground group-open:hidden" />
                <Minus class="size-5 text-primary hidden group-open:inline" />
              </div>
            </div>
          </CardHeader>
        </Card>
      </summary>
      <Card class="mt-2 ml-2 border-l-2 border-l-primary/30">
        <CardContent class="pt-6 space-y-4">
          <div>
            <h4 class="font-semibold mb-1">🔔 Notifications</h4>
            <p class="text-muted-foreground">
              Auto-detection alerts (drive started/stopped) no longer pile up in Notification Center
              across multiple drives — newer alerts now replace older ones of the same type.
            </p>
          </div>
          <div>
            <h4 class="font-semibold mb-1">🛡️ Privacy & permissions</h4>
            <p class="text-muted-foreground">
              Clearer permission prompt for motion sensors, explaining how Efficiver detects when
              your engine is running.
            </p>
          </div>
          <div>
            <h4 class="font-semibold mb-1">📦 App size</h4>
            <p class="text-muted-foreground">
              Optimized internal code for a smaller, more efficient app.
            </p>
          </div>
        </CardContent>
      </Card>
    </details>

    <!-- v1.0 -->
    <details class="mb-4 group">
      <summary class="cursor-pointer">
        <Card class="hover:border-primary/40 transition-colors">
          <CardHeader>
            <div class="flex justify-between items-center gap-4">
              <CardTitle class="text-xl">v1.0 (iPhone) — Initial release</CardTitle>
              <div class="flex items-center gap-3">
                <span class="text-sm text-muted-foreground whitespace-nowrap">Q1 2026</span>
                <Plus class="size-5 text-muted-foreground group-open:hidden" />
                <Minus class="size-5 text-primary hidden group-open:inline" />
              </div>
            </div>
          </CardHeader>
        </Card>
      </summary>
      <Card class="mt-2 ml-2 border-l-2 border-l-primary/30">
        <CardContent class="pt-6">
          <p class="text-muted-foreground">
            The first public release of Efficiver — the free, offline efficient-driving coach for
            iPhone. Calibrate for petrol, diesel or EV; track acceleration, braking and idle time in
            real time; get estimated fuel and CO₂ impact with personalised coaching, all entirely on
            your device.
          </p>
        </CardContent>
      </Card>
    </details>

    <!-- Both stores since 2026-08-23. "Download the latest version" pointed only at
         the App Store, which read as iOS-only on a page that lists the shared
         release history. -->
    <div class="mt-12 flex flex-col sm:flex-row justify-center items-center gap-3">
      <Button as-child variant="default">
        <a :href="config.app.ios" target="_blank" rel="noopener">
          Download on the App Store
          <ExternalLinkIcon class="size-4 ml-2" />
        </a>
      </Button>
      <Button v-if="config.app.android" as-child variant="default">
        <a :href="config.app.android" target="_blank" rel="noopener">
          Get it on Google Play
          <ExternalLinkIcon class="size-4 ml-2" />
        </a>
      </Button>
    </div>
  </div>
</template>

<style scoped>
  summary {
    list-style: none;
  }
  summary::-webkit-details-marker {
    display: none;
  }
</style>
