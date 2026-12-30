<script setup lang="ts">
  import { config } from '@/lib/config'
</script>

<template>
  <div class="reading-page mx-auto px-6 sm:px-8 py-12 sm:py-16">
    <!-- Document Title (excluded from opacity-80) -->
    <h1 class="text-3xl font-bold mb-6 text-center">Help & Support for Efficiver</h1>

    <p class="text-center text-sm text-muted-foreground mb-10">
      Last updated: {{ config.lastUpdated.help }}
    </p>

    <!-- Section 1: Getting Started -->
    <section class="mb-8">
      <h2 class="text-2xl font-semibold mb-4">Getting Started</h2>
      <div class="opacity-80">
        <p>Welcome to Efficiver! The onboarding flow gets you ready to drive in a few minutes.</p>
        <h3 class="text-xl font-semibold mt-4 mb-2">Onboarding Steps</h3>
        <ol class="list-decimal pl-6">
          <li><strong>Welcome:</strong> Introduction to Efficiver's features</li>
          <li>
            <strong>Permissions:</strong> <em>Required:</em> Grant location access — it drives GPS
            tracking and the automatic start/stop of drives — and Motion &amp; Fitness access, which
            Efficiver uses to detect when your engine is running and to track idle time
          </li>
          <li>
            <strong>Vehicle Setup:</strong> Configure your fuel type (petrol, diesel, electric),
            engine size, and transmission settings
          </li>
          <li>
            <strong>Driving Experience:</strong> Set your proficiency level (0-5) for personalized
            tips
          </li>
          <li><strong>Hands-Free Driving:</strong> Learn about automatic drive detection</li>
          <li>
            <strong>Idle Stop:</strong> Configure how Efficiver detects when your engine is idling
          </li>
          <li>
            <strong>Smart Detection:</strong> An initial two-minute calibration you run while parked
            — about a minute with the engine running, a minute with it off, then a few seconds of
            training. Park, keep the engine warm and idling, and tap <em>Calibrate</em>.
          </li>
          <li><strong>Start Your Drive:</strong> Setup complete — tap the Drive button and go</li>
        </ol>
      </div>
    </section>

    <!-- Section 2: How Efficiver Works -->
    <section class="mb-8">
      <h2 class="text-2xl font-semibold mb-4">How Efficiver Works</h2>
      <div class="opacity-80">
        <p>
          Efficiver uses your phone's built-in sensors to track your driving and give instant
          feedback intended to support smoother, more efficient driving — entirely on-device, no OBD
          hardware required.
        </p>
        <h3 class="text-xl font-semibold mt-4 mb-2">Key Features</h3>
        <ul class="list-disc pl-6">
          <li>
            <strong>Smart Detection:</strong> Identifies when your engine is running from its
            vibration while parked. You run the initial calibration yourself — about two minutes —
            with no rev-range setup and no OBD dongle. Recalibrate from
            <em>Settings → Vehicle</em> if your phone's position in the car changes.
          </li>
          <li>
            <strong>Real-time Efficiency Score:</strong> Live score of the fuel your driving
            mistakes waste, updated every second.
          </li>
          <li>
            <strong>CarPlay support (v1.3, iPhone):</strong> Efficiver appears as a Driving Task on
            your car's CarPlay screen — tap Drive to start, see your live score, distance, and time
            on the head unit, tap Stop to save. Voice prompts route through your car's audio. Wired
            or wireless.
          </li>
          <li>
            <strong>Redesigned Insights tab (v1.3):</strong> Opens on an Analytics view — your
            estimated fuel, cost and CO₂ impact so far this year, and average efficiency score, all
            free. Flip to a searchable list of every drive.
          </li>
          <li>
            <strong>Minimize the drive (v1.3):</strong> Swipe the drive screen down to shrink it to
            a live mini-bar instead of ending the drive; your score and distance stay one tap away
            while you do other things.
          </li>
          <li>
            <strong>Anomaly Detection (v1.3):</strong> Drives that fall outside your usual pattern
            get flagged on the Sessions list.
          </li>
          <li>
            <strong>Pattern Insights + Year Recap (v1.3):</strong> AI-generated coaching on what's
            driving your scores, plus a shareable Year Recap. The AI copy uses Apple Intelligence
            where available; the full Year Recap, Smart Forecast, and idle lever are part of
            optional Efficiver Pro.
          </li>
          <li>
            <strong>Watch companions:</strong> Live score, mistakes and elapsed time on your wrist,
            start or stop with a tap, and a watch-face complication — on Apple Watch (v1.4) and on
            Wear OS (v1.5.4). Siri start/stop and the haptic buzz on every harsh accel or brake are
            iPhone and Apple Watch only today.
          </li>
          <li>
            <strong>More accurate savings (v1.4):</strong> Fuel and CO₂ savings are now calculated
            from your actual speed, acceleration, and road grade, not just your Efficiency Score.
          </li>
          <li>
            <strong>Converged Trends (v1.5):</strong> Your recorded daily scores and your forecast
            share one interactive chart, split by a "Today" divider. Drag across it to scrub any day
            — the headline shows that day's score, labelled Observed or Predicted.
          </li>
          <li>
            <strong>AidOps Edge (v1.5):</strong> The on-device intelligence behind your Year Recap
            and Your Patterns now shows an honest status wherever it appears, with a new
            <strong>Settings → Assistance</strong> page telling you whether Apple Intelligence is
            active. Insights are generated on your phone; nothing leaves your device.
          </li>
          <li>
            <strong>Live drive map (v1.2):</strong> Full-screen map that follows you as you drive —
            Apple Maps on iPhone, Google Maps on Android. Pinch to zoom, two-finger drag to rotate.
            Acceleration and braking events render as colored markers (green / orange / red) along
            your route.
          </li>
          <li>
            <strong>Per-waypoint event markers (v1.2):</strong> Colored markers appear on the live
            map and again on the past-trip Route card in Session Detail, so you can spot exactly
            where each event happened.
          </li>
          <li>
            <strong>Low Power Mode-aware map (v1.2):</strong> When iPhone is in Low Power Mode and
            <em>Prioritize Low Power</em> is on in <em>Settings → General</em>, the map pauses with
            a clear placeholder to save battery.
          </li>
          <li>
            <strong>iCloud sync (v1.2):</strong> Your sessions and the trained Smart Detection model
            sync across your iPhones and iPad via your own private iCloud database. No separate
            switch — it syncs automatically once you're signed in to iCloud.
          </li>
          <li>
            <strong>Efficient Route (v1.1):</strong> Plan an efficient route inside Efficiver and
            open it in Apple or Google Maps. Efficiver logs the drive in the background and saves it
            when you arrive.
          </li>
          <li>
            <strong>Wallet Watch (v1.1):</strong> View estimated fuel or energy use, cost and CO₂
            impact in your local currency, per session and per month.
          </li>
          <li>
            <strong>Accessibility (v1.2):</strong> Screen-reader support — VoiceOver on iPhone,
            TalkBack on Android — plus larger text, reduced motion and lifecycle announcements. See
            the Accessibility page for what each platform supports and what is not covered yet.
          </li>
          <li>
            <strong>Voice Guidance:</strong> Audio feedback in multiple languages to help you drive
            better.
          </li>
          <li>
            <strong>Auto-Start/Stop:</strong> Automatically begins and ends drives when you
            start/stop moving.
          </li>
          <li>
            <strong>Mistake Detection:</strong> Tracks hard acceleration, hard braking and idling;
            the score also counts driving above a moderate speed.
          </li>
          <li>
            <strong>Gear Recommendations:</strong> Suggests optimal gear changes for manual
            transmissions.
          </li>
          <li>
            <strong>Session History:</strong> Detailed analytics for each of your driving sessions.
          </li>
          <li>
            <strong>GPS Required:</strong> Speed, distance, route, and scoring come from your
            iPhone's GPS. Best results outdoors with a clear view of the sky. The app shows an
            orange <em>"GPS Warming Up"</em> label for the first few seconds, and a red
            <em>"Low GPS"</em> label whenever signal accuracy drops below ~30 m.
          </li>
          <li>
            <strong>Offline Operation:</strong> Recording and scoring need only GPS and run with no
            connection. Weather, the live map, Efficient Route planning, iCloud sync on iPhone,
            Android's own backup and fleet upload use a connection when one is available.
          </li>
        </ul>
      </div>
    </section>

    <!-- Section 3: Driving Interface -->
    <section class="mb-8">
      <h2 class="text-2xl font-semibold mb-4">Driving Interface</h2>
      <div class="opacity-80">
        <p>The drive screen has two pages — swipe up to switch.</p>
        <h3 class="text-xl font-semibold mt-4 mb-2">Page 1 — Gauge + Metrics</h3>
        <ul class="list-disc pl-6">
          <li><strong>Speed Display:</strong> Your current speed with efficiency color coding</li>
          <li>
            <strong>Efficiency Score:</strong> Real-time percentage showing driving efficiency
          </li>
          <li><strong>Altitude:</strong> Current elevation (affects fuel consumption)</li>
          <li><strong>Temperature:</strong> Weather temperature (optional, requires location)</li>
          <li><strong>GPS Status:</strong> Signal strength indicator</li>
          <li><strong>Distance:</strong> Total distance traveled in current session</li>
          <li><strong>Elevation Change:</strong> Total altitude gained / lost</li>
          <li><strong>Mistakes:</strong> Counts of harsh accelerations and braking events</li>
          <li>
            <strong>Gear & Idle:</strong> Recommended gear, idle time, engine-status indicator
          </li>
        </ul>
        <h3 class="text-xl font-semibold mt-4 mb-2">Page 2 — Live drive map (v1.2)</h3>
        <ul class="list-disc pl-6">
          <li>
            Full-screen map that follows you smoothly as you drive — Apple Maps on iPhone, Google
            Maps on Android
          </li>
          <li>Pinch to zoom, two-finger drag to rotate</li>
          <li>+/- and recenter buttons in the corner</li>
          <li>
            Colored markers along your route — green (clean), orange (minor event), red (major
            event)
          </li>
          <li>
            Paused with a placeholder when iPhone is in Low Power Mode and Prioritize Low Power is
            on
          </li>
        </ul>

        <h3 class="text-xl font-semibold mt-4 mb-2">Minimize the drive (v1.3)</h3>
        <p>
          Swipe the drive screen down and it shrinks to a live mini-bar instead of ending the drive
          — your score and distance stay one tap away while you change a setting or open another
          screen. The bar stays put wherever you navigate; tap it to jump back in, or end the drive
          right there.
        </p>

        <h3 class="text-xl font-semibold mt-4 mb-2">CarPlay (v1.3, iPhone)</h3>
        <p>
          With your iPhone connected to CarPlay, Efficiver appears as a Driving Task tile. Tap Drive
          to start, watch your live Efficiency Score, distance, and time on the head unit, and tap
          Stop to save. Voice prompts play through your car's audio. See the CarPlay entries under
          Troubleshooting if prompts are missing or faint.
        </p>
      </div>
    </section>

    <!-- Section 4: Efficient-Driving Tips -->
    <section class="mb-8">
      <h2 class="text-2xl font-semibold mb-4">Efficient-Driving Tips</h2>
      <div class="opacity-80">
        <h3 class="text-xl font-semibold mt-4 mb-2">General Efficiency Tips</h3>
        <ul class="list-disc pl-6">
          <li>Keep to a moderate speed and avoid rapid acceleration</li>
          <li>
            Anticipate traffic flow and brake gently. Coasting towards a stoplight rather than
            braking abruptly will boost your efficiency score.
          </li>
          <li>
            Avoid quick starts from traffic lights — gentle acceleration saves fuel and raises your
            score
          </li>
          <li>Use appropriate gears for your speed (manual transmission)</li>
          <li>
            Minimize idling — Efficiver counts idling once you have been stopped with the engine
            running for 30 seconds
          </li>
          <li>Keep tires properly inflated and the vehicle well-maintained</li>
          <li>Reduce unnecessary weight in your vehicle</li>
          <li>Plan routes to avoid heavy traffic when possible</li>
        </ul>
        <h3 class="text-xl font-semibold mt-4 mb-2">Understanding Your Score</h3>
        <!-- v1.6.1 (ADR-200 §2, D6): the score is 100 × (1 − waste ÷ fuel needed), so the old
             80-100 / 60-79 / 40-59 / 0-39 bands no longer described it — real drives land
             between 95 and 100, and 80 would mean a fifth of the fuel wasted. -->
        <p>
          Your score is the share of your drive's fuel that mistakes did not waste: a score of 97
          means your mistakes wasted fuel equal to 3% of what the drive needed. A smooth drive stays
          close to 100.
        </p>
        <p class="mt-4">
          <strong>How your score works (v1.6.1):</strong> your score starts at 100 and goes down
          only when a mistake wastes fuel — hard braking, hard acceleration, idling with the engine
          on for 30 seconds or more, or driving above a moderate speed for your car. It compares
          that waste with the fuel your drive needs, so driving on cleanly brings it back up. The
          moderate-speed line is set by engine size: 70 km/h below 1,000 cc, 80 below 1,400 cc, 90
          below 1,800 cc, otherwise 105. Hills don't count against you. On an electric car, only
          hard braking and driving above a moderate speed count. Past drives keep their saved score,
          so Trends may show a step at 1.6.1.
        </p>
        <!-- v1.6.1 (ADR-200 R8, R9, §3): one detector; the lines follow the car; the level
             scales only the rings (1.0 at the lowest level = the score's own seconds). -->
        <p class="mt-4">
          <strong>Note:</strong> what counts as a hard brake or a hard acceleration follows your car
          — its engine size and fuel type, the Turbocharged setting for a petrol car, or an electric
          car's power — never your speed, gear or proficiency level. Your proficiency level sets how
          strict the mistake rings and voice are: at the lowest level they count exactly the moments
          the score counts, and higher levels also flag slightly gentler ones. A false jump in GPS
          speed counts as neither.
        </p>
        <h3 class="text-xl font-semibold mt-4 mb-2">Vehicle-Specific Tips</h3>
        <ul class="list-disc pl-6">
          <li>
            <strong>Petrol/Diesel:</strong> Focus on smooth acceleration and optimal gear usage
          </li>
          <li><strong>Electric:</strong> Maintain steady speeds to optimize battery range</li>
          <li>
            <strong>Manual Transmission:</strong> Follow the optimal gear from Voice Guidance or the
            Gear Indicator
          </li>
          <li>
            <strong>Automatic Transmission:</strong> Let the vehicle manage gear shifts naturally
          </li>
        </ul>
      </div>
    </section>

    <!-- Section 5: Troubleshooting -->
    <section class="mb-8">
      <h2 class="text-2xl font-semibold mb-4">Troubleshooting</h2>
      <div class="opacity-80">
        <p>If something isn't working right, try these common fixes first.</p>
        <h3 class="text-xl font-semibold mt-4 mb-2">Common Issues</h3>
        <dl class="space-y-4">
          <!-- The phone app ships arm64-v8a native code only (app/build.gradle.kts abiFilters),
               so Google Play hides or refuses it on 32-bit Android. Testers hit this (2026-10). -->
          <dt class="font-semibold">Google Play says the app isn't compatible with my phone</dt>
          <dd>
            Efficiver for Android needs Android 12 or later, running a 64-bit version of Android.
            Many older phones run a 32-bit version of Android, even when the chip is 64-bit, and
            can't install it.
          </dd>

          <dt class="font-semibold">App not detecting drives automatically</dt>
          <dd>
            Ensure <em>Auto-Start Drive</em> and <em>Auto-Stop Drive</em> are enabled in
            <em>Settings → Driving</em>. Automatic start/stop runs on location, so on iPhone set
            Location to <em>Always</em> with <em>Precise Location</em> on in
            <em>iOS Settings → Privacy &amp; Security → Location Services → Efficiver</em>. On
            Android, set Location to <em>Allow all the time</em> and grant
            <em>Physical activity</em> in
            <em>Android Settings → Apps → Efficiver → Permissions</em>. A journey that never goes
            faster than 12 km/h (about 7 mph) has to be started by hand.
          </dd>

          <dt class="font-semibold">Engine detection not working properly</dt>
          <dd>
            Re-run Smart Detection calibration while your vehicle is stationary and the engine is
            warm. Ensure your phone is securely mounted so the app can record your engine's unique
            vibration signature accurately.
          </dd>

          <dt class="font-semibold">No voice feedback</dt>
          <dd>
            Check <em>Settings → Voice → Voice Assistance</em>. Verify device volume and Do Not
            Disturb settings. Try changing the voice language.
          </dd>

          <dt class="font-semibold">GPS signal weak or accuracy degraded</dt>
          <dd>
            GPS is <em>required</em> for Efficiver to function, and accuracy matters as much as
            signal presence. Watch for the orange <em>"GPS Warming Up"</em> label at the start of
            each drive — wait for it to clear before relying on the score. A red
            <em>"Low GPS"</em> label (and the
            <em>"GPS Signal Weak — Scores may be affected"</em> banner on the gauge) means signal
            accuracy has dropped below the ~30 m threshold; scoring continues but accuracy may be
            reduced. To fix: ensure location permissions are granted and precise location is enabled
            — on iPhone in
            <em>iOS Settings → Privacy &amp; Security → Location Services → Efficiver</em>, on
            Android in <em>Android Settings → Apps → Efficiver → Permissions → Location</em> with
            <em>Use precise location</em> on. Drive outdoors with a clear view of the sky. After
            exiting a tunnel or underground area, expect a one-or-two-second recovery before scoring
            resumes normally.
          </dd>

          <dt class="font-semibold">High battery usage during drives</dt>
          <dd>
            Enable <em>Prioritize Low Power</em> in <em>Settings → General</em>. With iOS Low Power
            Mode on, the live drive map automatically pauses (v1.2).
          </dd>

          <dt class="font-semibold">iCloud sync not working (iPhone)</dt>
          <dd>
            Ensure you're signed in to the same iCloud account on each device, and that
            <em>iCloud Drive</em> is enabled in <em>iOS Settings → [Your Name] → iCloud</em>.
            Initial sync may take a minute. Sessions sync incrementally as you save them.
          </dd>

          <dt class="font-semibold">Live drive map looks blank or laggy</dt>
          <dd>
            Confirm <em>Apple Maps</em> is enabled in <em>Settings → General</em>. Check for an iOS
            update; map tile rendering benefits from recent iOS versions. Disable Low Power Mode if
            you want the map active.
          </dd>

          <dt class="font-semibold">Incorrect vehicle parameters</dt>
          <dd>
            Go to <em>Settings → Vehicle</em> and update fuel type, engine size, and transmission to
            match your actual vehicle. Since v1.6.1 these settings also decide what counts as a hard
            brake or a hard acceleration, so turn on Turbocharged for a turbo petrol car.
          </dd>

          <dt class="font-semibold">App not responding or crashing</dt>
          <dd>
            Force quit and restart the app. Check for iOS updates. If issues persist, contact
            <a href="mailto:contact@efficiver.com" class="underline">contact@efficiver.com</a>
            with your iOS version and phone model. If a drive was running, it is kept up to its last
            automatic save and shows as Interrupted.
          </dd>

          <!-- v1.6 (ADR-196): both apps autosave every 10 s; launch reconciliation marks a row
               still recording as interrupted and never reopens it as a continuation. -->
          <dt class="font-semibold">A drive shows "Interrupted"</dt>
          <dd>
            The app was closed before the drive ended — for example it was force-quit, the phone
            restarted, or the system closed it. Efficiver saves a running drive every 10 seconds, so
            the drive is kept up to its last save; its Stop Reason reads Interrupted and it is not
            continued — your next drive starts fresh. To avoid it, end drives with Stop, or let
            Auto-Stop end them, rather than force-quitting the app.
          </dd>
        </dl>

        <h3 class="text-xl font-semibold mt-4 mb-2">CarPlay (v1.3, iPhone)</h3>
        <dl class="space-y-4">
          <dt class="font-semibold">Efficiver doesn't appear on the CarPlay screen</dt>
          <dd>
            Make sure Efficiver is updated to v1.3 or later and your iPhone is connected to CarPlay
            (wired or wireless). Efficiver appears as a <em>Driving Task</em> tile on the CarPlay
            Home screen. If you don't see it, open
            <em>iOS Settings → General → CarPlay → [your car] → Customize</em> and confirm Efficiver
            is in the included apps.
          </dd>

          <dt class="font-semibold">CarPlay voice prompts are missing or faint</dt>
          <dd>
            Voice prompts play through your car's audio. If you can't hear them: make sure
            <strong>CarPlay is the selected audio source</strong> on your head unit (some cars stay
            on FM or AUX until CarPlay takes over), turn up the car volume, and confirm
            <em>Voice Assistance</em> is on and not muted (use the <em>Mute</em> button on the
            CarPlay screen — tap it again to hear "Voice unmuted"). Head units vary; if prompts are
            quiet right after connecting, starting the drive again usually re-selects CarPlay audio.
          </dd>

          <!-- Truth sheet line 7 (iOS 745fbf9): the audio session is released after the last
               prompt, also across overlapping prompts and interruptions. -->
          <dt class="font-semibold">Music or a podcast stays quiet after a voice prompt</dt>
          <dd>
            Fixed in v1.6: your audio returns to full volume once Efficiver's last voice prompt
            ends, including when prompts overlap or a phone call interrupts one. Update to the
            latest version. If a podcast stays paused, tap play once in your podcast app.
          </dd>

          <dt class="font-semibold">Score, distance, or mistakes stay at zero on CarPlay</dt>
          <dd>
            CarPlay drives use your iPhone's GPS, so give it a few seconds to acquire a signal. You
            don't need to open the app on your phone — the drive runs in the background. If values
            stay at zero, set Location to <em>Always</em> with <em>Precise Location</em> on in
            <em>iOS Settings → Privacy &amp; Security → Location Services → Efficiver</em>.
          </dd>

          <dt class="font-semibold">Started a drive on CarPlay but it didn't save</dt>
          <dd>
            <!-- Verified in StopDriveIntent.swift:66-93: with the drive state gone after a
                 force-quit, Stop only ends the orphaned Live Activity ("Drive stopped."). -->
            Tap <em>Stop</em> on the CarPlay screen, or use the <em>Stop</em> button on the Lock
            Screen Live Activity — the drive saves automatically. If the app was force-quit during
            the drive, <em>Stop</em> only closes the Live Activity: the drive is kept up to its last
            automatic save and shows as Interrupted.
          </dd>
        </dl>
      </div>
    </section>

    <!-- Section 6: Settings & Customization -->
    <section class="mb-8">
      <h2 class="text-2xl font-semibold mb-4">Settings & Customization</h2>
      <div class="opacity-80">
        <h3 class="text-xl font-semibold mt-4 mb-2">User Mode</h3>
        <ul class="list-disc pl-6">
          <li><strong>Technical:</strong> Detailed vehicle settings and advanced options</li>
          <li><strong>Non-Technical:</strong> Simplified interface with guided explanations</li>
        </ul>
        <h3 class="text-xl font-semibold mt-4 mb-2">Vehicle</h3>
        <ul class="list-disc pl-6">
          <li><strong>Fuel Type:</strong> Petrol, Diesel, or Electric</li>
          <li><strong>Engine Size:</strong> Capacity in cc (petrol/diesel) or kW (electric)</li>
          <li>
            <strong>Transmission:</strong> Specify if the vehicle has an automatic transmission
          </li>
          <li><strong>Turbocharged:</strong> Enable for turbo engines</li>
          <li><strong>Number of Gears:</strong> For manual transmissions (4-8 gears)</li>
        </ul>
        <h3 class="text-xl font-semibold mt-4 mb-2">Driving</h3>
        <ul class="list-disc pl-6">
          <li>
            <strong>Proficiency Level:</strong> 0-5 scale (0 = Beginner, 5 = Expert) — sets how
            strict the mistake rings and voice are; the score is the same at every level
          </li>
          <li>
            <strong>Auto-Start Drive:</strong> Automatically begin tracking when you go faster than
            12 km/h (about 7 mph) for a few seconds and are at least 50 metres from where you set
            off; the drive counts from where you pulled away
          </li>
          <li>
            <strong>Auto-Stop Drive:</strong> Automatically end tracking when the vehicle has stood
            for 2 to 5 minutes; a walk away from the parked car is left out. Where GPS is poor, for
            example in covered parking, the drive can end later and include some of the walk.
          </li>
          <li>
            <strong>Auto-Track Drive:</strong> Background-log a drive when you start it from
            Efficient Route in Apple/Google Maps
          </li>
        </ul>
        <h3 class="text-xl font-semibold mt-4 mb-2">Voice</h3>
        <ul class="list-disc pl-6">
          <li><strong>Voice Assistance:</strong> Enable / disable audio feedback</li>
          <li><strong>Language:</strong> Choose from available voice languages</li>
          <li><strong>Voice Volume:</strong> Adjust feedback loudness</li>
        </ul>
        <h3 class="text-xl font-semibold mt-4 mb-2">General</h3>
        <ul class="list-disc pl-6">
          <li><strong>Units:</strong> Kilometers / Miles or Liters / Gallons</li>
          <li>
            <strong>Prioritize Low Power:</strong> Battery-saving mode (pauses the live map in iOS
            Low Power Mode)
          </li>
          <li>
            <strong>Apple Maps</strong> (called <strong>Google Maps</strong> on Android): Enable the
            live drive map (increases battery usage)
          </li>
          <li><strong>Temperature in Gauge:</strong> Show weather temperature</li>
          <li>
            <strong>iCloud sync (iPhone):</strong> Managed by iOS, not a switch inside Efficiver —
            sessions and the Smart Detection model sync automatically while you're signed in to
            iCloud, via your own private iCloud database.
          </li>
        </ul>
        <h3 class="text-xl font-semibold mt-4 mb-2">Savings</h3>
        <p class="mb-2">
          Umbrella for savings-related sub-features. Currently contains Wallet Watch (fuel / energy
          cost tracking); more sub-features will land in future releases.
        </p>
        <h4 class="font-semibold mt-3 mb-1">Wallet Watch</h4>
        <ul class="list-disc pl-6">
          <li><strong>Fuel Price:</strong> Set per litre / gallon in your local currency</li>
          <li><strong>Baseline Consumption:</strong> Your vehicle's typical fuel economy</li>
          <li><strong>Currency:</strong> Auto-detected from your iOS region; override if needed</li>
          <!-- v1.6 (ADR-198): the pricing inputs are stamped at drive end; the exceptions are
               the resolver's own (currency mismatch, interrupted/legacy rows). -->
          <li>
            <strong>Past drives (v1.6):</strong> Each finished drive keeps the price and baseline
            that were set when it ended, so editing them later changes only new drives. After a
            currency change, older drives use today's price (there are no exchange rates).
            Interrupted drives and drives from before v1.6 use today's settings.
          </li>
        </ul>
        <h3 class="text-xl font-semibold mt-4 mb-2">Security</h3>
        <ul class="list-disc pl-6">
          <li>
            <strong>Biometric Lock:</strong> device biometric protection on app launch — Face ID /
            Touch ID on iPhone, fingerprint or face unlock on Android
          </li>
        </ul>
        <h3 class="text-xl font-semibold mt-4 mb-2">Accessibility (v1.2)</h3>
        <p>
          Efficiver respects your platform's accessibility settings — from
          <em>iOS Settings → Accessibility</em> on iPhone and
          <em>Android Settings → Accessibility</em> on Android. No special in-app toggle is needed.
        </p>
        <p class="mt-2"><strong>On iPhone:</strong></p>
        <ul class="list-disc pl-6">
          <li>VoiceOver — supported throughout the app + drive lifecycle announcements</li>
          <li>Dynamic Type — default size through AX5</li>
          <li>Reduce Motion — animation gating across the app</li>
          <li>Reduce Transparency — Material backgrounds fall back to solids</li>
          <li>Differentiate Without Color — markers carry shape + label</li>
          <li>Bold Text — semantic text bolds; brand title font is a known limitation</li>
        </ul>
        <p class="mt-2"><strong>On Android:</strong></p>
        <ul class="list-disc pl-6">
          <li>TalkBack — every interactive control carries a spoken label</li>
          <li>Larger text — all text scales with your system font size</li>
          <li>Reduce motion — animation gating across the app</li>
          <li>Dark theme — follows your system setting</li>
          <li>Touch targets — interactive controls meet the 48dp minimum</li>
        </ul>
        <p class="mt-2 text-sm">
          Differentiate Without Color and Voice Control are iPhone-only today — see the
          <strong>Accessibility</strong> page for the full per-platform list and current
          limitations.
        </p>
      </div>
    </section>

    <!-- Section 7: Session History -->
    <section class="mb-8">
      <h2 class="text-2xl font-semibold mb-4">Session History & Analytics</h2>
      <div class="opacity-80">
        <p>Track your driving improvement over time with detailed session analytics.</p>
        <h3 class="text-xl font-semibold mt-4 mb-2">Session Details</h3>
        <ul class="list-disc pl-6">
          <li><strong>Efficiency Score:</strong> Overall session performance</li>
          <li><strong>Distance:</strong> Total kilometres / miles driven</li>
          <li><strong>Duration:</strong> Total time of the driving session</li>
          <li><strong>Mistakes:</strong> Breakdown of acceleration, braking, and idle events</li>
          <li><strong>Fuel Impact:</strong> Estimated fuel or energy impact (Wallet Watch)</li>
          <li><strong>Environmental Impact:</strong> Estimated CO₂ impact (Wallet Watch)</li>
          <li>
            <strong>Route card:</strong> Past-trip map with per-waypoint event markers (v1.2). Every
            dot is a trusted GPS position; a gap between dots means GPS couldn't be trusted there
            (v1.6)
          </li>
          <!-- v1.6 (ADR-196 + WP3 D1/D2): the renamed rows and the Interrupted value, as the app
               shows them. The contract maps manual/Siri/CarPlay/Watch stops to Manual. -->
          <li>
            <strong>Start Reason / Stop Reason:</strong> How the drive began and ended — Manual when
            you started or stopped it yourself, Automatic or Inactivity when Efficiver did.
            Interrupted means the app was closed before the drive ended. Drives recorded before v1.6
            show N/A for the stop reason (v1.6)
          </li>
          <li><strong>Notes:</strong> Tap to add a note (up to 255 characters, v1.1)</li>
          <li><strong>Rename:</strong> Tap the title to rename the session inline (v1.1)</li>
        </ul>
        <h3 class="text-xl font-semibold mt-4 mb-2">Insights tab (v1.3)</h3>
        <ul class="list-disc pl-6">
          <li>
            <strong>Analytics view:</strong> Your estimated fuel, cost and CO₂ impact so far this
            year, and average efficiency score — all free.
          </li>
          <li>
            <strong>Sessions view:</strong> A searchable list of every drive — search by name or
            date. Interrupted drives are marked in the list (v1.6).
          </li>
          <li>
            <strong>Trends:</strong> Efficiency forecast with a "cut idle by X%" lever and a
            Patterns card. The full Year Recap, Smart Forecast, and idle lever are part of optional
            Efficiver Pro; the AI coaching uses Apple Intelligence where available.
          </li>
          <li>
            <strong>Anomaly flags:</strong> Drives outside your usual pattern are marked on the
            Sessions list.
          </li>
        </ul>
      </div>
    </section>

    <!-- Section 8: Privacy & Data -->
    <section class="mb-8">
      <h2 class="text-2xl font-semibold mb-4">Privacy & Data Security</h2>
      <div class="opacity-80">
        <p>
          Your driving data is yours: it is stored on your phone, and where it syncs it syncs
          through your OWN cloud account — never to Efficiver's servers. See the full
          <a href="#privacy" class="underline">Privacy Policy</a> for details.
        </p>
        <h3 class="text-xl font-semibold mt-4 mb-2">Data Storage</h3>
        <ul class="list-disc pl-6">
          <li>
            <strong>On your phone:</strong> Driving sessions, vehicle settings and the trained Smart
            Detection model are stored locally — SwiftData on iPhone, SQLite on Android.
          </li>
          <li>
            <strong>iCloud sync (iPhone):</strong> When you are signed in to iCloud, sessions and
            the Smart Detection model sync through <em>your own</em> private iCloud database.
            Efficiver has no access to it. On Android there is no Efficiver cloud sync; Android's
            own backup, if you leave it on, saves to <em>your</em> Google account.
          </li>
          <li>
            <strong>No ads or ad tracking:</strong> Driving analytics help you understand your
            trips. We do not include third-party usage analytics SDKs, advertising IDs or usage
            telemetry. Weather and maps are served by Apple on iPhone and by OpenWeather and Google
            on Android — see the Privacy Policy for what each receives.
          </li>
        </ul>
        <h3 class="text-xl font-semibold mt-4 mb-2">Permissions</h3>
        <ul class="list-disc pl-6">
          <li>
            <strong>Location:</strong> <em>Required</em> for GPS tracking and efficiency
            calculations
          </li>
          <li>
            <strong>Motion &amp; Fitness:</strong> Used to detect when your engine is running and to
            track idle time. Automatic start/stop uses location, not this permission.
          </li>
          <li>
            <strong>Siri (iPhone):</strong> Start and stop a drive hands-free with Siri. Efficiver
            requests no microphone or speech-recognition permission of its own.
          </li>
        </ul>
        <h3 class="text-xl font-semibold mt-4 mb-2">Data Deletion</h3>
        <ul class="list-disc pl-6">
          <li>Delete individual sessions from history</li>
          <li>Reset all settings to defaults</li>
          <li>Uninstall the app to remove all locally-stored data</li>
          <li>
            On iPhone, manage Efficiver's iCloud access through iOS Settings. Disabling access stops
            future synchronization. For data already stored in iCloud, use Apple's own iCloud
            controls, or contact Efficiver support and we'll help you get to the right place.
          </li>
        </ul>
      </div>
    </section>

    <!-- Section 9: Support & Contact -->
    <section class="mb-8">
      <h2 class="text-2xl font-semibold mb-4">Support & Contact</h2>
      <div class="opacity-80">
        <p>Need help? We're here.</p>
        <h3 class="text-xl font-semibold mt-4 mb-2">Contact Information</h3>
        <ul class="list-disc pl-6">
          <li>
            <strong>Email:</strong>
            <a href="mailto:contact@efficiver.com" class="underline">contact@efficiver.com</a>
          </li>
          <li>
            <strong>Website:</strong>
            <a :href="config.contact.website" class="underline">{{ config.contact.website }}</a>
          </li>
          <li><strong>Response Time:</strong> We aim to respond within a few business days</li>
        </ul>
        <h3 class="text-xl font-semibold mt-4 mb-2">Before Contacting Support</h3>
        <ul class="list-disc pl-6">
          <li>Check this help page for solutions to common issues</li>
          <!-- No hardcoded version: this line went stale at v1.3 and stayed wrong through
               v1.4 and v1.5. The instruction is useful without a number. -->
          <li>
            Ensure your app is updated to the latest version from the App Store or Google Play
          </li>
          <li>Note your iOS version and iPhone model</li>
          <li>Include screenshots if describing visual issues</li>
          <li>Describe the problem with specific steps to reproduce</li>
        </ul>
        <h3 class="text-xl font-semibold mt-4 mb-2">Quick FAQ</h3>
        <dl class="space-y-4">
          <dt class="font-semibold">Which vehicles does Efficiver work with?</dt>
          <dd>
            Cars running on petrol, diesel or electricity — you pick your fuel type in
            <em>Settings → Vehicle</em>. There is no hybrid setting yet, and two- and three-wheelers
            and trucks are not modelled: those need their own consumption model rather than a new
            entry in the picker.
          </dd>

          <dt class="font-semibold">Is Efficiver free?</dt>
          <dd>
            Yes. Efficiver is free to download and use, with no ads: drives, scores, voice coaching
            and fuel, cost and CO₂ estimates are all free. If you want more, optional
            <strong>Efficiver Pro</strong> adds score forecasts, driving patterns, idle-time
            insights, an annual savings projection and your full Year in Driving. It's a monthly or
            annual subscription in the app, priced in your local currency by the App Store or Google
            Play. Where Apple or Google offers it, new subscribers get 2 weeks free, then the plan's
            price is charged unless they cancel at least a day before the trial ends.
          </dd>

          <dt class="font-semibold">Does Efficiver require internet?</dt>
          <dd>
            Not for the core of it. Recording a drive, your Efficiency Score, engine detection and
            your saved sessions run on your phone's own sensors with no connection at all. A
            connection is used for weather (Apple WeatherKit on iPhone, OpenWeather on Android), the
            live map and Efficient Route planning, iCloud sync on iPhone, Android's own backup, and
            fleet upload if you have joined a fleet.
          </dd>

          <dt class="font-semibold">How accurate is the efficiency scoring?</dt>
          <dd>
            The score estimates the fuel your mistakes waste — hard braking, hard acceleration,
            idling and driving above a moderate speed — with the same fuel model as Wallet Watch and
            your car's settings. It has not been validated against measured fuel use, so treat it as
            a consistent way to compare your own drives rather than an absolute measurement.
          </dd>

          <dt class="font-semibold">Can I use Efficiver while driving?</dt>
          <dd>
            Efficiver is designed for hands-free use via voice feedback. Do not manually operate the
            App while driving — use a passenger or pull over to interact with the screen. See
            <a href="#terms" class="underline">Terms of Use</a> §3.
          </dd>
        </dl>
      </div>
    </section>

    <!-- Section 10: Updates & Roadmap -->
    <section class="mb-8">
      <h2 class="text-2xl font-semibold mb-4">Updates & Roadmap</h2>
      <div class="opacity-80">
        <p>
          We regularly update Efficiver with new features and improvements. Check the App Store or
          Google Play for updates, or read the full
          <a href="#releases" class="underline">release notes</a>.
        </p>
        <h3 class="text-xl font-semibold mt-4 mb-2">Recently Shipped</h3>
        <ul class="list-disc pl-6">
          <!-- v1.7 (truth sheet T1–T8, owner-approved 2026-11-07; the trial and Redeem Code added
               at step 1.20, owner-approved 2026-12-16). "November 2026" is provisional:
               plan K step 6 rechecks the month at the prod deploy. -->
          <li>
            <strong>v1.7 (November 2026):</strong> optional Efficiver Pro, a monthly or annual
            subscription in the app (where Apple or Google offers it, new subscribers get 2 weeks
            free, then the plan's price is charged unless they cancel at least a day before the
            trial ends); Settings → Efficiver Pro to manage it, request a refund, restore purchases
            or redeem a code; the Join-a-fleet consent states that only drives on duty from start to
            end are shared; Trends settings apply when you go back to Trends; on Android, Minimum
            drive distance applies to Trends and the savings projection, and Trends settings are
            part of Efficiver Pro
          </li>
          <!-- v1.6.3 (Auto-Start and Auto-Stop, ADR-208 and ADR-209). Month set at the prod deploy. -->
          <li>
            <strong>v1.6.3 (December 2026):</strong> Auto-Start waits for more than 12 km/h (about 7
            mph) and 50 metres, and the drive still counts from where you pulled away; Auto-Stop
            ends the drive where the car was parked. Where GPS is poor, for example in covered
            parking, the drive can end later and include some of the walk.
          </li>
          <!-- v1.6.2 (the Auto-Start fix release). Month set at the prod deploy. -->
          <li>
            <strong>v1.6.2 (November 2026):</strong> Auto-Start stays ready for the next journey
            whichever screen you leave the app on, and gets ready again as soon as a drive ends; it
            no longer waits for a very precise GPS position
          </li>
          <!-- v1.6.1 (ADR-200). Month set at the prod deploy, like v1.6. -->
          <li>
            <strong>v1.6.1 (October 2026):</strong> the Efficiency Score is now the fuel your
            driving mistakes waste, judged by your car and the same at every proficiency level; GPS
            glitches no longer count; on Android the screen stays on for the whole drive and tablets
            can rotate
          </li>
          <li>
            <strong>v1.6 (October 2026):</strong> interrupted drives are marked and each drive
            records how it started and ended; past savings keep the price in effect when the drive
            ended; savings in per-gallon regions were shown too high and are now correct; route maps
            draw only trusted GPS positions; iPhone scores react properly to mistakes and idling
            (they were too generous before), and the score no longer assumes air-conditioning or
            tyre inputs; on iPhone, music and podcasts return to full volume after voice prompts and
            the CarPlay start screen no longer flickers; on-duty fleet drives interrupted mid-way
            now arrive marked Partial
          </li>
          <li>
            <strong>v1.5 (July 2026):</strong> converged Trends chart (recorded history and forecast
            in one scrubbable chart), AidOps Edge on-device insights with an honest status and a new
            Assistance page in Settings, Insights cards that name their destination
          </li>
          <li>
            <strong>v1.4 (July 2026, iPhone):</strong> Apple Watch companion (live glance,
            Start/Stop + Siri, haptics, watch-face complication), more accurate fuel &amp; CO₂
            savings from your actual driving physics, live drive card on CarPlay and Watch Smart
            Stack. The Android app arrived later.
          </li>
          <li>
            <strong>v1.3 (June 2026, iPhone):</strong> CarPlay support, redesigned Insights tab
            (Analytics + searchable Sessions), minimize the drive, Anomaly Detection, AI-powered
            Pattern Insights and recap narrative (Apple Intelligence), smarter auto-stop, more
            reliable Live Activity Stop
          </li>
          <li>
            <strong>v1.2 (May 2026, iPhone):</strong> Live drive map with per-waypoint event
            markers, iCloud sync across your devices, deep accessibility pass, Low Power Mode-aware
            map
          </li>
          <li>
            <strong>v1.1 (May 2026):</strong> Smart Detection calibration, Efficient Route planning,
            Wallet Watch fuel + CO₂ savings, in-drive session rename + notes
          </li>
          <li>
            <strong>v1.0.x (Q1-Q2 2026):</strong> Initial release with vibration-based engine
            detection, voice feedback in multiple languages, biometric lock, weather integration
          </li>
        </ul>
        <!-- "On the Roadmap" removed in 1.7.0 (plan item H, owner-approved 2026-11-07): its only
             item was Efficiver Pro, which ships in 1.7.0. -->
        <p class="mt-4 text-sm">
          Efficiver ships today on iOS (iPhone, iPad, CarPlay, Apple Watch) and on Android via
          Google Play, with a Wear OS companion. Android requires Android 12 or later, running a
          64-bit version of Android; the watch companion needs Wear OS 3 or later, paired to that
          phone.
        </p>
      </div>
    </section>
  </div>
</template>
