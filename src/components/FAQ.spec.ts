import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import FAQ from './FAQ.vue'
import { config } from '@/lib/config'

const TRIAL =
  "Where Apple or Google offers it, new subscribers get 2 weeks free, then the plan's price is charged unless they cancel at least a day before the trial ends."

describe('FAQ', () => {
  it('lists all eleven questions', () => {
    // 10 numbered entries (item-1..item-10) PLUS item-gps, spliced in between
    // item-4 and item-5 in the source array - 11 in total.
    const wrapper = mount(FAQ)
    const triggers = wrapper.findAll('.AccordionRoot button')
    expect(triggers).toHaveLength(11)
    expect(triggers[0].text()).toContain('How does Efficiver detect my engine without hardware?')
    expect(triggers[10].text()).toContain('What happened to Efficient Driver?')
  })

  it("interpolates the support answer with the site's own contact email", async () => {
    const wrapper = mount(FAQ)
    // Radix's AccordionContent is not merely visually hidden while closed - its
    // text is genuinely absent from the DOM, so the item has to be opened
    // before its answer is checkable at all.
    const triggers = wrapper.findAll('.AccordionRoot button')
    const supportTrigger = triggers.find((t) => t.text().includes('How can I get support'))!
    await supportTrigger.trigger('click')
    expect(wrapper.text()).toContain(`Contact us at ${config.contact.email} for assistance`)
  })

  it('offers the same email as a working mailto link below the list', () => {
    const wrapper = mount(FAQ)
    const link = wrapper.get('a[href^="mailto:"]')
    expect(link.attributes('href')).toBe(`mailto:${config.contact.email}`)
    expect(link.text()).toBe(config.contact.email)
  })

  async function openAnswer(wrapper: ReturnType<typeof mount>, question: string) {
    const trigger = wrapper
      .findAll('.AccordionRoot button')
      .find((t) => t.text().includes(question))!
    await trigger.trigger('click')
    return wrapper.text()
  }

  it('explains a gap on the route map as untrusted GPS (W3, v1.6 ADR-197)', async () => {
    const text = await openAnswer(mount(FAQ), 'Does Efficiver need a clear GPS signal')
    expect(text).toContain(
      "On a drive's route map, every dot is a trusted position — a gap between dots means GPS couldn't be trusted there."
    )
  })

  it('says a false jump in GPS speed costs nothing (v1.6.1, ADR-200 R5)', async () => {
    const text = await openAnswer(mount(FAQ), 'Does Efficiver need a clear GPS signal')
    expect(text).toContain(
      'A false jump in GPS speed counts as neither a mistake nor a cost to your score.'
    )
  })

  it('states the fleet exception as on duty from start to end (W4, v1.6 ADR-199 D10)', async () => {
    const text = await openAnswer(mount(FAQ), 'Is my data safe with Efficiver?')
    expect(text).toContain('drives that are on duty from start to end are shared with them')
    expect(text).not.toContain('the drives you record on duty are shared')
  })

  // The phone app is arm64-only: the requirement is a 64-bit version of ANDROID, not
  // merely a 64-bit chip (testers on older phones could not install, 2026-10-17).
  it('states the Android requirement as a 64-bit version of Android', async () => {
    const wrapper = mount(FAQ)
    const trigger = wrapper
      .findAll('.AccordionRoot button')
      .find((t) => t.text().includes('Which devices are compatible'))!
    await trigger.trigger('click')
    expect(wrapper.text()).toContain(
      'for Android 12 and later, on phones running a 64-bit version of Android'
    )
    expect(wrapper.text()).not.toContain('on 64-bit devices')
  })

  // 1.7.0 free-first sweep (plan item H, owner-approved 2026-11-07): free first, Pro optional,
  // priced by the stores — the same answer as Help's "Is Efficiver free?" without its "Yes.".
  it('answers pricing free-first, with Pro as an optional in-app subscription', async () => {
    const text = await openAnswer(mount(FAQ), 'What are the pricing plans for Efficiver?')
    expect(text).toContain(
      'Efficiver is free to download and use, with no ads: drives, scores, voice coaching and fuel, cost and CO₂ estimates are all free.'
    )
    expect(text).toContain(
      'If you want more, optional Efficiver Pro adds score forecasts, driving patterns, idle-time insights, an annual savings projection and your full Year in Driving.'
    )
    expect(text).toContain(
      "It's a monthly or annual subscription in the app, priced in your local currency by the App Store or Google Play."
    )
    expect(text).not.toMatch(/nothing to buy|still being finalised|which is coming/i)
    expect(text).not.toContain('Yes. Efficiver')
  })

  // Step 1.20 (owner-approved 16 Dec): the one trial sentence, with how to avoid paying.
  it('states the free trial and how to avoid paying in the pricing answer', async () => {
    const text = await openAnswer(mount(FAQ), 'What are the pricing plans for Efficiver?')
    expect(text).toContain(TRIAL)
  })

  it('expands an answer when its question is clicked', async () => {
    const wrapper = mount(FAQ)
    expect(wrapper.text()).not.toContain('An initial calibration')

    await wrapper.get('.AccordionRoot button').trigger('click')

    expect(wrapper.text()).toContain('An initial calibration')
  })
})
