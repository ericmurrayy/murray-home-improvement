/* local-seo.mjs — the "local relevance" layer, applied by build.mjs to the built pages (Dec 2026).

   Why: for "<service> <town> MA" searches, the contractor sites that outrank the directories
   (Angi, HomeAdvisor, BBB, Houzz) have one page per town that says "<Service/Remodeling>
   Contractor in <Town>, MA" in the title and <h1>, carry roughly 1,000 words that are actually
   about that town (housing stock, permits, typical projects), and answer town-specific
   questions. Our town pages were the same template with the town name swapped (~650 words), and
   the service pages' <h1> didn't name the town at all. This layer:
     • town pages: "Remodeling Contractor in <Town>, MA" title/og/twitter/<h1>; a
       "<Town> homes and what they need" section (unique per town) after the intro; two
       town-specific FAQs, in the page and in its FAQPage structured data
     • service pages: the <h1> names the town ("Kitchen Remodeling in Chelmsford, MA")
   Town facts are kept to what's publicly checkable (historic district commissions, septic
   rules, housing types); no invented numbers. */

const TOWNS = {
  lowell: {
    name: 'Lowell',
    body: [
      'Lowell is a city of multi-families and older single-family homes: triple-deckers and two-families in the neighborhoods around downtown, and capes, colonials and ranches out toward Belvidere, Pawtucketville and the Highlands. Much of that housing is decades past its last major update, which is why kitchens, bathrooms, porches and exterior work make up most of what Lowell homeowners ask us for.',
      'Lowell permits go through the city’s Inspectional Services. Exterior changes to buildings in Lowell’s historic districts can also need sign-off from the Lowell Historic Board before work starts, so we check that on day one. On a multi-family, we plan the work so tenants keep a working kitchen and bath for as much of the job as possible.',
    ],
    faq: [
      ['Do you remodel multi-family homes in Lowell?', 'Yes. We work on two-families and triple-deckers as well as single-family homes: kitchens, baths, porches, siding and windows. We schedule the work unit by unit so the building stays livable.'],
      ['Does my Lowell project need historic approval?', 'Only if the building is in one of Lowell’s historic districts and the work changes the exterior. We check the address before we quote and handle the Lowell Historic Board application if one is needed.'],
    ],
  },
  billerica: {
    name: 'Billerica',
    body: [
      'Billerica grew fast after the war, and much of the town is mid-century ranches, capes and split-levels on quarter- to half-acre lots. Those houses are solid, but the kitchens are small and closed in, the bathrooms are original, and there is rarely enough room for a growing family.',
      'That makes Billerica a town of open-concept kitchens, bathroom remodels, dormers and second-story additions, and finished basements. We pull the building permit through Billerica’s Building Department and take care of inspections, so you deal with one person, Eric, from estimate to final sign-off.',
    ],
    faq: [
      ['Can you add a second story to a Billerica ranch or cape?', 'Often, yes. Many Billerica ranches and capes are good candidates for a full second story or a large dormer. We check the foundation, framing and setbacks during the free estimate and tell you plainly whether it works.'],
      ['How long does a kitchen remodel take in Billerica?', 'Most full kitchens take about 4 to 8 weeks on site once materials are in, depending on size and whether walls come out. You get a written schedule before we start.'],
    ],
  },
  westford: {
    name: 'Westford',
    body: [
      'Westford’s housing is mostly colonials and capes, from older homes near the town center to the large 1980s and 1990s colonials in its subdivisions. Many of those newer homes now have original builder-grade kitchens and baths, and owners want to update them rather than move.',
      'Parts of Westford are on private septic systems, which matters when a project adds a bedroom: in Massachusetts the septic design (Title 5) is sized by bedroom count, so an addition or finished basement with a bedroom may need Board of Health review. We check that up front, along with the Westford building permit, so there are no surprises mid-project.',
    ],
    faq: [
      ['Do I need Board of Health approval to add a bedroom in Westford?', 'If your home is on a septic system, adding a bedroom usually means the Board of Health reviews it against the system’s design under Title 5. We look at your septic paperwork during the estimate and plan around it.'],
      ['Do you update 1980s and 1990s colonials?', 'Yes, it is some of our most common work in Westford: opening up kitchens, redoing primary baths, finishing basements and replacing siding, windows and decks.'],
    ],
  },
  tyngsborough: {
    name: 'Tyngsborough',
    body: [
      'Tyngsborough mixes older homes along the Merrimack and near the town center with newer colonials and capes on larger wooded lots. Many homes rely on private wells and septic systems, and the town sits right on the New Hampshire line, so plenty of families here are settled in for the long term and want to improve rather than move.',
      'Common Tyngsborough projects are additions, decks and porches that take advantage of the bigger lots, kitchen and bath updates, and exterior work. If an addition adds a bedroom on a septic system, Title 5 rules mean the Board of Health reviews it; we check that and pull the building permit through Tyngsborough’s Building Department.',
    ],
    faq: [
      ['Can you build an addition on a house with a septic system?', 'Yes. We confirm what your septic system is designed for before we design the addition. A family room or larger kitchen usually isn’t affected; a new bedroom generally needs Board of Health review under Title 5.'],
      ['Do you build decks in Tyngsborough?', 'Yes, pressure-treated and composite decks and covered porches, with the permit, footings and inspections handled by us.'],
    ],
  },
  carlisle: {
    name: 'Carlisle',
    body: [
      'Carlisle is a rural town of large lots, antique farmhouses and custom homes. There is no town sewer, so every home has its own septic system, and many have private wells. That shapes remodeling here more than anywhere else we work.',
      'Because septic systems in Massachusetts are sized by bedroom count under Title 5, any addition, finished basement or conversion that adds a bedroom needs to be checked with the Carlisle Board of Health before it is designed. We start every Carlisle project with that check, then handle the building permit and inspections. Older farmhouses also get extra care: we open walls expecting surprises and price for them honestly.',
    ],
    faq: [
      ['Does Carlisle have town sewer?', 'No. Carlisle homes are on private septic systems, so we check your septic design and the Board of Health requirements before planning any addition or bedroom.'],
      ['Do you work on antique and farmhouse-style homes?', 'Yes. We remodel older homes regularly and plan for what is usually behind the walls: out-of-square framing, old wiring and past repairs. We match the house’s character in trim and millwork.'],
    ],
  },
  acton: {
    name: 'Acton',
    body: [
      'Acton’s neighborhoods are mostly colonials and capes, with antique homes in the old village centers. Families tend to stay in Acton for the schools, so we see a lot of kitchens, additions, second stories and finished basements that make a house work for the long haul.',
      'Acton has local historic districts, including Acton Centre, South Acton and West Acton, where exterior changes visible from the street need approval from the Historic District Commission before a building permit is issued. We check your address up front, prepare the drawings and paperwork, and keep the design in keeping with the neighborhood.',
    ],
    faq: [
      ['Does my Acton project need Historic District Commission approval?', 'Only if your home is inside one of Acton’s local historic districts and the work changes the exterior in a way visible from a public way. We check before quoting and handle the application if it applies.'],
      ['Do you build additions and second stories in Acton?', 'Yes, it is some of our most requested work in Acton: family-room and kitchen bump-outs, in-law suites and full second stories, from permit through final inspection.'],
    ],
  },
  concord: {
    name: 'Concord',
    body: [
      'Concord has some of the oldest and most carefully kept homes in Massachusetts, from antique colonials near the center to mid-century and newer homes across town. Remodeling here is about doing high-quality work that respects the house, inside and out.',
      'Concord has several local historic districts. Exterior work in them, from additions and porches to windows and siding, needs a Certificate of Appropriateness from the Historic Districts Commission before the building permit. We plan for that review in the schedule, prepare the drawings, and choose materials and details that fit the commission’s design guidelines.',
    ],
    faq: [
      ['Do I need Historic Districts Commission approval in Concord?', 'If your home is in one of Concord’s local historic districts and the work changes what is visible from the street, yes: you need a Certificate of Appropriateness before the building permit. We check the address and prepare the application.'],
      ['Do you work on antique homes in Concord?', 'Yes. We match original trim, siding and window details, and we plan for what older framing and past repairs reveal once walls are open.'],
    ],
  },
  bedford: {
    name: 'Bedford',
    body: [
      'Bedford is a mix of antique homes near the town center, mid-century capes, ranches and split-levels, and newer colonials. The mid-century homes in particular are prime for opened-up kitchens, updated baths, dormers and second stories.',
      'Bedford has a Historic District Commission that reviews exterior changes to homes in the town’s historic district, so exterior work near the center may need its approval before the building permit. Everywhere else, we pull the permit through Bedford’s Code Enforcement and handle inspections from start to finish.',
    ],
    faq: [
      ['Does my Bedford project need historic approval?', 'Only if the home is in Bedford’s historic district and the work changes the exterior. We check the address before we quote and prepare the Historic District Commission application if needed.'],
      ['Can you add space to a Bedford cape or ranch?', 'Often, yes: a dormer, a full second story or a rear addition. We look at the structure, setbacks and lot during the free estimate and give you options with honest costs.'],
    ],
  },
};

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export function applyLocalSeo(rel, html, fail) {
  const town = rel.match(/^towns\/([a-z-]+)\.html$/);
  if (town) {
    const t = TOWNS[town[1]];
    if (!t) fail(`local SEO layer: no town copy for ${rel} in scripts/local-seo.mjs`);
    const N = t.name;
    let s = html;
    const swap = (from, to, what) => { if (!s.includes(from)) fail(`local SEO layer: ${rel} has no ${what}`); s = s.split(from).join(to); };
    swap(`Remodeling in ${N}, MA | Murray Home Improvement`, `Remodeling Contractor in ${N}, MA | Murray Home Improvement`, 'title');
    swap(`<h1>Remodeling in <span class="accent">${N}</span>, MA</h1>`, `<h1>Remodeling Contractor in <span class="accent">${N}</span>, MA</h1>`, '<h1>');
    // Town section right after the intro section.
    const section = `<section class="page-section alt local-know"><div class="wrap"><div class="prose" style="max-width:820px">`
      + `<span class="eyebrow">Local know-how</span><h2 class="section-title" style="margin-top:12px">${N} homes and what they need</h2>`
      + t.body.map(p => `<p>${esc(p)}</p>`).join('') + `</div></div></section>`;
    const intro = s.match(/<section class="page-section"><div class="wrap"><div class="prose-grid">[\s\S]*?<\/section>/);
    if (!intro) fail(`local SEO layer: ${rel} has no intro section`);
    s = s.replace(intro[0], intro[0] + '\n' + section);
    // FAQs: in the page and in the FAQPage JSON-LD.
    const faqHtml = t.faq.map(([q, a]) => `<details><summary>${esc(q)}<span class="pm">+</span></summary><p>${esc(a)}</p></details>`).join('');
    if (!/<div class="faq">[\s\S]*?<\/div><\/div><\/section>/.test(s)) fail(`local SEO layer: ${rel} has no FAQ block`);
    s = s.replace(/(<div class="faq">[\s\S]*?)(<\/div><\/div><\/section>)/, (m, a, b) => a + faqHtml + b);
    const ld = s.match(/<script type="application\/ld\+json">(\{"@context":"https:\/\/schema.org","@type":"FAQPage"[\s\S]*?)<\/script>/);
    if (!ld) fail(`local SEO layer: ${rel} has no FAQPage structured data`);
    const data = JSON.parse(ld[1]);
    for (const [q, a] of t.faq) data.mainEntity.push({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } });
    s = s.replace(ld[1], JSON.stringify(data).replace(/</g, '\\u003c'));
    return s;
  }
  if (/^services\/[a-z-]+\.html$/.test(rel)) {
    // "<h1>Kitchen Remodeling</h1>" -> "<h1>Kitchen Remodeling <span class="h1-loc">in Chelmsford, MA</span></h1>"
    const m = html.match(/<h1>([^<]+)<\/h1>/);
    if (!m) fail(`local SEO layer: ${rel} has no plain <h1> to localize`);
    return html.replace(m[0], `<h1>${m[1].trim()} <span class="h1-loc">in Chelmsford, MA</span></h1>`);
  }
  return html;
}

export const LOCAL_TOWN_SLUGS = Object.keys(TOWNS);
