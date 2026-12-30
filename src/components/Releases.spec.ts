import { describe, it, expect, vi } from 'vitest'
import { mount } from '@vue/test-utils'

vi.mock('@/lib/config', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@/lib/config')>()
  return { config: { ...actual.config, app: { ...actual.config.app } } }
})

import Releases from './Releases.vue'
import { config } from '@/lib/config'

describe('Releases', () => {
  it('lists every version, current one first, each dated', () => {
    const wrapper = mount(Releases)
    const titles = wrapper.findAll('h4, .text-2xl, .text-xl').map((el) => el.text())
    expect(wrapper.text()).toContain('v1.7 — Efficiver Pro')
    expect(wrapper.text()).toContain('v1.6.3 — Drives start and end where you do')
    expect(wrapper.text()).toContain('v1.6.2 — Auto-Start fixes')
    expect(wrapper.text().indexOf('v1.7 — ')).toBeLessThan(wrapper.text().indexOf('v1.6.3 — '))
    expect(wrapper.text()).toContain('v1.6.1 — A fairer Efficiency Score')
    expect(wrapper.text()).toContain('v1.6 — Trustworthy trips and savings')
    expect(wrapper.text()).toContain('v1.5 — Converged Trends, AidOps Edge')
    expect(wrapper.text().indexOf('v1.6.3 — ')).toBeLessThan(wrapper.text().indexOf('v1.6.2 — '))
    expect(wrapper.text().indexOf('v1.6.2 — ')).toBeLessThan(wrapper.text().indexOf('v1.6.1 — '))
    expect(wrapper.text().indexOf('v1.6.1 — ')).toBeLessThan(wrapper.text().indexOf('v1.6 — '))
    expect(wrapper.text().indexOf('v1.6 — ')).toBeLessThan(wrapper.text().indexOf('v1.5 — '))
    expect(wrapper.text()).toContain('v1.4 (iPhone)')
    expect(wrapper.text()).toContain('v1.3 (iPhone)')
    expect(wrapper.text()).toContain('v1.2 (iPhone)')
    expect(wrapper.text()).toContain('v1.1 (iPhone)')
    expect(wrapper.text()).toContain('v1.0.1 (iPhone)')
    expect(wrapper.text()).toContain('v1.0 (iPhone) — Initial release')
    expect(titles.length).toBeGreaterThan(0)
  })

  it('badges v1.7 as CURRENT, always expanded (no <details> wrapper)', () => {
    const wrapper = mount(Releases)
    expect(wrapper.text()).toContain('CURRENT — v1.7')
    expect(wrapper.text()).not.toContain('CURRENT — v1.6.3')
    expect(wrapper.text()).not.toContain('CURRENT — v1.6.2')
    expect(wrapper.text()).not.toContain('CURRENT — v1.6.1')
    // The current card must not sit inside a <details>: it should be visible
    // without any interaction, unlike every older version.
    const current = wrapper
      .findAll('.container > *')
      .find((el) => el.text().includes('v1.7 — Efficiver Pro'))
    expect(current).toBeDefined()
    expect(current?.element.tagName).not.toBe('DETAILS')
    // v1.6.3, v1.6.2 and v1.6.1 are history now, collapsed like every older version (1.6.2 and
    // 1.6.3 had kept the v1.6.1 score card open; 1.7 is a feature release, so it collapses too).
    const v163 = wrapper
      .findAll('.container > *')
      .find((el) => el.text().includes('v1.6.3 — Drives start and end where you do'))
    expect(v163?.element.tagName).toBe('DETAILS')
    const v162 = wrapper
      .findAll('.container > *')
      .find((el) => el.text().includes('v1.6.2 — Auto-Start fixes'))
    expect(v162?.element.tagName).toBe('DETAILS')
    const v161 = wrapper
      .findAll('.container > *')
      .find((el) => el.text().includes('v1.6.1 — A fairer Efficiency Score'))
    expect(v161?.element.tagName).toBe('DETAILS')
  })

  it('collapses every older version by default', () => {
    const wrapper = mount(Releases)
    const detailsEls = wrapper.findAll('details')
    expect(detailsEls).toHaveLength(11) // v1.6.3, v1.6.2, v1.6.1, v1.6, v1.5, v1.4, v1.3, v1.2, v1.1, v1.0.1, v1.0
    detailsEls.forEach((d) => expect(d.attributes('open')).toBeUndefined())
  })

  it('expands a version when its summary is tapped, native <details> behaviour', async () => {
    const wrapper = mount(Releases)
    const first = wrapper.get('details')
    expect(first.attributes('open')).toBeUndefined()

    await first.get('summary').trigger('click')

    expect(first.attributes('open')).toBeDefined()
  })

  describe('claims that must stay accurate', () => {
    // v1.7 truth sheet (T1–T8, owner-approved 2026-11-07), with the trial and Redeem Code of
    // step 1.20; the store notes word these differently or leave them out (owner, step 1.21,
    // 16 Dec).
    it('states the v1.7 truths — optional Pro, the Settings page, the fleet rule, T6–T8', () => {
      const text = mount(Releases).text()
      expect(text).toContain(
        'Optional Efficiver Pro adds score forecasts, driving patterns, idle-time insights, an annual savings projection and your full Year in Driving.'
      )
      expect(text).toContain(
        "Choose a monthly or annual subscription in the app. Where Apple or Google offers it, new subscribers get 2 weeks free, then the plan's price is charged unless they cancel at least a day before the trial ends. Drives, scores and voice coaching stay free."
      )
      expect(text).toContain(
        'Settings → Efficiver Pro shows your subscription and lets you manage it, request a refund, restore your purchases or redeem a code. If a renewal payment fails, it tells you there too.'
      )
      // A renewal date is iPhone-only (Play's client gives none) — the shared card never claims it.
      expect(text).not.toMatch(/when it renews/)
      expect(text).toContain('Only drives on duty from start to end are shared with your fleet.')
      expect(text).toContain(
        'Changes you make in Settings → Savings → Trends now apply when you go back to Trends'
      )
      expect(text).toContain(
        'On Android, Minimum drive distance now applies to Trends and the savings projection.'
      )
      expect(text).toContain(
        'On Android, Trends settings are now part of Efficiver Pro, as on iPhone.'
      )
    })

    // Moved from WhatsNew.spec when the home page moved to v1.7: these v1.6 lines now live only
    // here, in the v1.6 entry.
    it('keeps the v1.6 route-map and idle-count lines', () => {
      const text = mount(Releases).text()
      expect(text).toContain('Route maps draw only trusted GPS positions')
      expect(text).toContain('The live idle count now adds up every 30-second idle period')
    })

    // v1.6.3 (ADR-208, ADR-209): what the code change does, with its limits. No outcome
    // claim ("fixed", "never"): GPS noise or a run above 12 km/h can still start a drive.
    it('states the v1.6.3 start and end rules with their limits', () => {
      const card = mount(Releases)
        .findAll('.container > *')
        .find((el) => el.text().includes('v1.6.3 — Drives start and end where you do'))
      const text = (card?.text() ?? '').replace(/\s+/g, ' ')
      expect(text).toContain('December 2026')
      expect(text).toContain('How the Efficiency Score is worked out is unchanged')
      expect(text).toContain('faster than 12 km/h (about 7 mph), well above walking speed')
      expect(text).toContain('at least 50 metres from where you set off')
      expect(text).toContain('still counts from where you pulled away, as long as your phone')
      expect(text).toContain(
        'the drive now ends where the car stood. The walk is left out. Where GPS is poor, for example in covered parking, the drive can end later and include some of the walk.'
      )
      expect(text).toContain('the distance between the two parts is now added')
      expect(text).toContain('On iPhone, Auto-Stop now always follows the speed of the drive')
      expect(text).toContain('On Android, a drive is saved in the background')
      expect(text).toContain('has to be started by hand')
      expect(text).toContain(
        'a slow last crawl into a parking space, after a stop of 5 seconds or more, is not counted'
      )
      expect(text).not.toMatch(/\b(fixed|never starts|does not start|guarantee)/i)
    })

    // v1.6.2 (docs analysis/Efficiver_AutoStart_RCA_1.6.2_v1.3.md): what the code change does,
    // in plain words. The iPhone "location paused while parked" change is deliberately not
    // claimed: it has only ever met an injected pause.
    it('states the v1.6.2 Auto-Start fixes, and that the score is unchanged', () => {
      const card = mount(Releases)
        .findAll('.container > *')
        .find((el) => el.text().includes('v1.6.2 — Auto-Start fixes'))
      const text = card?.text() ?? ''
      expect(text).toContain('November 2026')
      expect(text).toContain('fixes Auto-Start missing journeys after the first one')
      expect(text).toContain('The Efficiency Score is unchanged')
      expect(text).toContain('Auto-Start now stays ready whichever screen you leave the app on')
      expect(text).toContain('switched Auto-Start off until you opened the app again')
      expect(text).toContain('gets ready for your next journey straight away')
      expect(text).toContain('no longer waits for a very precise GPS position')
      expect(text).not.toMatch(/paused/i)
    })

    it('labels the iPhone-only v1.6.2 changes as iPhone', () => {
      const text = mount(Releases).text()
      expect(text).toContain(
        'On iPhone, Auto-Start comes back by itself when Location is set to Always again'
      )
      expect(text).toContain('a drive you have minimized now stops automatically when you park')
    })

    // v1.6.1 truth sheet (ADR-200 revision 6).
    it('states the v1.6.1 score truths — fuel wasted, judged by the car, same at every level', () => {
      const text = mount(Releases).text()
      expect(text).toContain('goes down only when a mistake wastes fuel')
      expect(text).toContain('driving on cleanly brings the score back up')
      expect(text).toContain(
        'On an electric car, only hard braking and driving above a moderate speed count'
      )
      expect(text).toContain('never your speed, gear or proficiency level')
      expect(text).toContain(
        '70 km/h below 1,000 cc, 80 below 1,400 cc, 90 below 1,800 cc, otherwise 105'
      )
      expect(text).toContain('The score is the same at every level')
      expect(text).toContain('A false jump in GPS speed counts as neither a mistake nor waste')
    })

    it('says plainly how 1.6.1 scores compare with 1.6.0, and that saved scores stay (D5)', () => {
      const text = mount(Releases).text()
      expect(text).toContain('In 1.6.0, every mistake took points off for good')
      expect(text).toContain('Most drives with mistakes now score higher')
      expect(text).toContain('Past drives keep their saved score, so Trends may show a step')
    })

    it('lists the Android-only 1.6.1 changes, each labelled Android', () => {
      const text = mount(Releases).text()
      expect(text).toContain('On Android, the screen stays on for the whole drive')
      expect(text).toContain('On Android tablets and foldables, the app rotates freely')
    })

    it('states the v1.6 truths — interrupted drives, savings history, gallon fix, fleet rule', () => {
      const text = mount(Releases).text()
      expect(text).toContain('marked Interrupted')
      expect(text).toContain('Session Details now shows Start Reason and Stop Reason')
      expect(text).toContain(
        'Each finished drive keeps the fuel price and typical consumption that were set when it ended'
      )
      expect(text).toContain(
        'Savings in per-gallon regions, such as the US, were shown too high before this release; they are now correct.'
      )
      expect(text).toContain('A drive reaches your fleet only if it was on duty from start to end')
    })

    // D4 (owner 2026-10-17): replaces the D2/D3-only "under one point, saved scores unchanged".
    it('says plainly that iPhone scores were too generous before v1.6 (D4)', () => {
      const text = mount(Releases).text()
      expect(text).toContain(
        'iPhone scores were too generous before 1.6: they barely reacted to driving mistakes'
      )
      expect(text).toContain('Past drives keep their saved score.')
      expect(text).toContain('That change alone moves a score by under one point.')
      expect(text).not.toContain('saved scores are unchanged')
    })

    // Truth sheet line 7 (owner-approved 2026-10-17).
    it('states the v1.6 in-car iPhone changes and the card without Stop', () => {
      const text = mount(Releases).text()
      expect(text).toContain(
        'your music or podcast returns to full volume after Efficiver’s last voice prompt'
      )
      expect(text).toContain('the CarPlay start screen no longer flickers')
      expect(text).toContain('because Live Activity buttons don’t work in CarPlay')
    })

    it('keeps the v1.4 history but states the current card behaviour', () => {
      const text = mount(Releases).text()
      expect(text).toContain('the same live score and a Stop button, wherever you glance')
      expect(text).toContain(
        'since v1.6 the card on CarPlay and the Smart Stack shows your driving status and score without a Stop button'
      )
      expect(text).toContain('The Lock Screen card keeps its Stop button.')
    })

    it('states AidOps Edge computation happens on-device (v1.5)', () => {
      const wrapper = mount(Releases)
      expect(wrapper.text()).toContain('Nothing leaves your device')
      expect(wrapper.text()).toContain('The numbers are always computed by Efficiver')
    })

    it('states Smart Detection runs entirely on-device (v1.1)', () => {
      const wrapper = mount(Releases)
      expect(wrapper.text()).toContain('Everything runs on your iPhone; nothing leaves your device')
    })

    it('marks the Year Recap forecast lever as part of Pro, not shipped free (v1.3)', () => {
      const wrapper = mount(Releases)
      expect(wrapper.text()).toContain('are part of Efficiver Pro — coming soon')
    })

    // 1.7.0 free-first sweep (plan item H, owner-approved 2026-11-07): the v1.5 and v1.3 history
    // keeps its "coming" wording, and each gains the page's "Current behaviour" note.
    it('states, under the v1.5 and v1.3 history, that Pro is now available', () => {
      const text = mount(Releases).text()
      const note =
        'Current behaviour: since v1.7, these are part of optional Efficiver Pro, available in the app.'
      expect(text.split(note)).toHaveLength(3)
      // Each note sits inside its own release, after that release's history text.
      expect(text.indexOf(note)).toBeGreaterThan(text.indexOf('v1.5 — Converged Trends'))
      expect(text.indexOf(note)).toBeLessThan(text.indexOf('v1.4 (iPhone)'))
      expect(text.lastIndexOf(note)).toBeGreaterThan(
        text.indexOf('The year-end forecast is coming with Efficiver Pro.')
      )
      expect(text.lastIndexOf(note)).toBeLessThan(text.indexOf('v1.2 (iPhone)'))
    })

    it('notes that v1.2 and earlier predate the Android app', () => {
      const wrapper = mount(Releases)
      expect(wrapper.text()).toContain('This release predates the Android app')
    })
  })

  describe('store buttons', () => {
    it('links the App Store button to the configured iOS URL', () => {
      config.app.ios = 'https://apps.apple.com/test-app'
      const wrapper = mount(Releases)
      expect(wrapper.get('a[href="https://apps.apple.com/test-app"]').text()).toContain(
        'Download on the App Store'
      )
    })

    it('shows the Play Store button only when an Android link is configured', () => {
      config.app.android = 'https://play.google.com/test-app'
      const wrapper = mount(Releases)
      expect(wrapper.text()).toContain('Get it on Google Play')
    })

    it('hides the Play Store button with no Android link', () => {
      config.app.android = ''
      const wrapper = mount(Releases)
      expect(wrapper.text()).not.toContain('Google Play')
    })
  })
})
