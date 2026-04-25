/**
 * Restore the full English article bodies that were ported from the legacy
 * www.basicmedical.com site as short stubs. The original team migrated only
 * excerpt-length text into Sanity; this script replaces body.en with the
 * full multi-section content.
 *
 * Usage: cd web && pnpm exec node scripts/restore-article-bodies.mjs
 *
 * Idempotent: re-running with same content is a no-op (Sanity dedupes the
 * patch). Use --force-zh-vi to also clear out body.zh / body.vi (they will
 * then fall back to body.en via the loader's pick() helper until proper
 * long-form translations are written in a follow-up).
 */
import { createClient } from '@sanity/client'
import { readFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)
const WEB_DIR = resolve(__dirname, '..')

function loadEnv() {
  try {
    const env = readFileSync(join(WEB_DIR, '.env.local'), 'utf-8')
    for (const line of env.split('\n')) {
      const m = line.match(/^([A-Z_][A-Z0-9_]*)=(.*)$/)
      if (m) process.env[m[1]] = m[2].trim()
    }
  } catch {}
}
loadEnv()

const TOKEN = process.env.SANITY_API_TOKEN
if (!TOKEN) {
  console.error('Missing SANITY_API_TOKEN')
  process.exit(1)
}

const FORCE_CLEAR_TRANSLATIONS = process.argv.includes('--force-zh-vi')

const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || 'oe2ukiu0',
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || 'production',
  apiVersion: '2026-04-06',
  token: TOKEN,
  useCdn: false,
})

function randomKey() {
  return Math.random().toString(36).slice(2, 10)
}

/**
 * Convert a flat list of {style, text, listItem?} into Sanity Portable Text.
 * Supported styles: 'normal' (paragraph), 'h2', 'h3'. listItem='bullet' makes
 * the block a list item at level 1.
 */
function toPortableText(blocks) {
  return blocks.map((b) => {
    const node = {
      _key: randomKey(),
      _type: 'block',
      style: b.style ?? 'normal',
      markDefs: [],
      children: [
        { _key: randomKey(), _type: 'span', marks: [], text: b.text },
      ],
    }
    if (b.listItem) {
      node.listItem = b.listItem
      node.level = 1
    }
    return node
  })
}

// ============================================================
// ARTICLE 1: Black Nitrile Gloves (30 blocks ported from legacy)
// ============================================================
const BLACK_NITRILE = [
  { style: 'normal', text: 'In workplaces where hand protection, hygiene, and professional appearance matter, choosing the right gloves is more than a safety requirement—it\u2019s a strategic decision. For industries that deal with stains, chemicals, or delicate tasks, black nitrile gloves have emerged as a go-to solution, combining durability, functionality, and aesthetic appeal. As a leader in disposable protective products, BASIC Medical understands the unique needs of diverse sectors, and our black nitrile gloves are designed to meet and exceed those expectations. Whether you\u2019re a tattoo artist, mechanic, chef, or industrial worker, BASIC\u2019s black nitrile gloves deliver the protection, comfort, and reliability you need to focus on the job at hand.' },
  { style: 'h2', text: 'Who Uses Black Nitrile Gloves?' },
  { style: 'normal', text: 'Black nitrile gloves aren\u2019t just a protective accessory—they\u2019re a tool that enhances performance across multiple industries. Their dark colour masks stains from oils, inks, food juices, and bodily fluids, while their nitrile construction offers superior resilience compared to latex or vinyl alternatives. Below are the key professionals who trust BASIC\u2019s black nitrile gloves for their daily work:' },
  { style: 'h3', text: 'Tattoo Artists' },
  { style: 'normal', text: 'Tattooing demands precision, safety, and professionalism—all areas where BASIC\u2019s black nitrile gloves shine. Beyond being durable and puncture-resistant, these gloves are engineered for comfort and dexterity, allowing artists to handle needles, ink, and skin with accuracy even during 4+ hour sessions. While any glove could technically protect hands, black nitrile gloves have become synonymous with tattooing for both functional and aesthetic reasons. BASIC\u2019s black nitrile gloves hide ink stains that would be unsightly on lighter-colored gloves, maintaining a sleek, professional look that clients appreciate. Additionally, as latex-free options, they\u2019re safe for artists and clients with latex allergies, ensuring no compromises on safety.' },
  { style: 'h3', text: 'Mechanics' },
  { style: 'normal', text: 'Automotive workshops are messy environments, filled with oils, greases, and harsh chemicals—making BASIC\u2019s black nitrile gloves a mechanic\u2019s best friend. The dark hue camouflages stubborn stains from car fluids, so gloves look clean and professional throughout the workday. But it\u2019s not just about appearance: BASIC\u2019s nitrile gloves are extremely durable, offering strong resistance to cuts, punctures, and chemical exposure. This is critical for mechanics who regularly handle abrasive materials, sharp tools, and corrosive substances like motor oil or brake fluid. A proper fit is another priority, and BASIC\u2019s black nitrile gloves are designed to contour to hands, ensuring dexterity when unscrewing small bolts, handling delicate engine components, or performing intricate repairs. In high-pressure automotive settings, BASIC gloves balance functionality and professionalism seamlessly.' },
  { style: 'h3', text: 'Chefs and Food Bloggers' },
  { style: 'normal', text: 'Traditionally, blue gloves were common in food preparation because their colour makes contamination easy to spot. However, BASIC\u2019s black nitrile gloves have recently become a favourite among high-end chefs and food bloggers—thanks to their ability to elevate presentation and mask mess. Meat juices, marinades, and spice rubs that would stand out on clear or blue gloves are nearly invisible on black ones, creating a cleaner, more polished look. For food bloggers, this is a game-changer: BASIC\u2019s black nitrile gloves ensure their photos and videos maintain the high-end professionalism their audiences expect. Many BBQ pitmasters and chefs also pair BASIC\u2019s black disposable gloves with cotton liners for extra protection against heat (from grills or hot pans) and cuts (when shredding or slicing meats). This layered approach combines BASIC\u2019s reliable nitrile protection with added comfort, making it ideal for busy kitchen environments.' },
  { style: 'h2', text: 'What Makes Black Nitrile Gloves Superior?' },
  { style: 'normal', text: 'Black nitrile gloves stand out from other protective gloves not just for their color, but for their unmatched performance. BASIC Medical\u2019s black nitrile gloves are crafted to address the most common pain points in workplaces—from chemical exposure to latex allergies—while delivering the flexibility needed for precise tasks. Here are the key features that make BASIC\u2019s nitrile gloves a top choice:' },
  { style: 'h3', text: 'Resistance to Punctures, Tears, and Chemicals' },
  { style: 'normal', text: 'Nitrile is inherently more durable than latex or vinyl, and BASIC\u2019s black nitrile gloves take this durability to the next level. They\u2019re tested to withstand punctures from sharp objects (like tattoo needles or metal shavings) and tears from abrasive materials (such as engine parts or cleaning tools). This makes them ideal for high-risk industries like automotive repair, chemical handling, and industrial manufacturing—where a glove failure could lead to injury or contamination. BASIC\u2019s nitrile gloves also resist a wide range of chemicals, including oils, solvents, and acids, ensuring hands stay protected even when working with harsh substances.' },
  { style: 'h3', text: 'Latex-Free for Universal Safety' },
  { style: 'normal', text: 'Latex allergies are a common concern in workplaces, affecting both employees and clients. BASIC\u2019s black nitrile gloves are 100% latex-free, eliminating the risk of allergic reactions. This is especially important in sectors like healthcare, tattooing, and food service, where close contact with others is frequent. Unlike latex gloves, which can cause itching, redness, or even severe reactions, BASIC\u2019s nitrile gloves are hypoallergenic, making them safe for everyone to use.' },
  { style: 'h3', text: 'Excellent Sensitivity and Dexterity' },
  { style: 'normal', text: 'Protection shouldn\u2019t come at the cost of precision. BASIC\u2019s black nitrile gloves are designed to be thin enough to maintain tactile sensitivity—critical for tasks like tattooing (where artists need to feel skin texture), printing (handling delicate paper), or working with small electronic components. Despite their thin profile, they don\u2019t sacrifice durability; the nitrile material retains its strength even when stretched. This balance of sensitivity and resilience means workers can perform detailed tasks with confidence, knowing their hands are protected.' },
  { style: 'h3', text: 'Stain Camouflage and Enhanced Visibility' },
  { style: 'normal', text: 'The black colour of BASIC\u2019s nitrile gloves serves two key purposes: hiding stains and highlighting issues. On one hand, it masks unsightly residues from blood, food juices, inks, or grease—keeping gloves looking clean and professional in industries like tattooing, food service, and automotive. On the other hand, any tears or contaminants (like white flour or dust) are easier to spot on black gloves than on lighter colours. This helps workers quickly identify glove damage and replace gloves before exposure occurs, reducing the risk of cross-contamination.' },
  { style: 'h2', text: 'Why Choose BASIC Gloves? Quality, Sustainability, and Trust' },
  { style: 'normal', text: 'With so many options for black nitrile gloves on the market, why should you choose BASIC Medical? The answer lies in our unwavering commitment to quality, sustainability, and customer satisfaction. BASIC isn\u2019t just a supplier—we\u2019re a partner in protecting what matters most: your hands, your health, and your trust.' },
  { style: 'h3', text: 'State-of-the-Art Production and Quality Control' },
  { style: 'normal', text: 'BASIC uses state-of-the-art production technologies to create black nitrile gloves that balance durability, comfort, and flexibility. Our factories are equipped with advanced machinery that ensures uniform thickness, proper fit, and strong seams. We also have a strict quality management system in place: every batch of gloves is tested for puncture resistance, chemical resistance, and allergen safety. This attention to detail means you\u2019ll never have to compromise on quality—whether you\u2019re buying 100 pairs or 10,000.' },
  { style: 'h3', text: 'Eco-Friendly Options Without Sacrificing Performance' },
  { style: 'normal', text: 'Sustainability is a core value at BASIC Medical. We understand that disposable products can have an environmental impact, which is why we offer eco-friendly black nitrile gloves. These gloves are made with recycled materials and are designed to be biodegradable, reducing their carbon footprint without sacrificing the protection or durability you expect from BASIC. Whether you\u2019re a small business or a large corporation, choosing BASIC\u2019s eco-friendly gloves allows you to prioritise sustainability while keeping your team safe.' },
  { style: 'h3', text: 'Global Service, Local Support' },
  { style: 'normal', text: 'As an international enterprise, BASIC Medical serves customers worldwide—from North America to Europe, Asia, and beyond. We have a global network of distributors and support teams, ensuring that you can get the black nitrile gloves you need when you need them. Our customer service team is available to answer questions, help you choose the right product for your industry, and assist with customisation requests. At BASIC, we believe in building long-term relationships with our customers, and we go above and beyond to ensure your satisfaction.' },
  { style: 'h2', text: 'Conclusion' },
  { style: 'normal', text: 'Black nitrile gloves are more than just protective gear—they\u2019re a versatile tool that enhances safety, professionalism, and performance across industries. From tattoo artists to mechanics, chefs to industrial workers, professionals trust black nitrile gloves for their durability, stain resistance, and latex-free design. And when it comes to black nitrile gloves, BASIC Medical stands out as a leader. Our gloves are tailored to meet the unique needs of each sector, from food-safe options for kitchens to heavy-duty protection for factories. With customisation options, eco-friendly alternatives, and a commitment to quality, BASIC gloves deliver the reliability you need and the professionalism you want.' },
  { style: 'normal', text: 'Whether you\u2019re looking for black nitrile gloves to keep your team safe, enhance your brand, or reduce your environmental impact, BASIC Medical has the solution. Choose BASIC gloves—because protecting what matters starts with the right tools.' },
]

// ============================================================
// ARTICLE 2: Nitrile vs Vinyl (16 blocks)
// ============================================================
const NITRILE_VS_VINYL = [
  { style: 'normal', text: 'In the realm of disposable protective gloves, vinyl and nitrile stand as two widely used options, each with distinct properties that make them suitable for specific scenarios. Understanding their differences is essential for selecting the right hand protection—whether for professional tasks or personal use. From material composition to durability, comfort, and cost-effectiveness, each factor plays a key role in determining which glove type aligns with your needs.' },
  { style: 'h2', text: 'Material Composition and Allergenicity: Key Considerations for Safety' },
  { style: 'normal', text: 'Vinyl gloves are crafted from polyvinyl chloride (PVC), a synthetic plastic material. A primary benefit of vinyl is its latex-free nature, which eliminates the risk of allergic reactions associated with natural rubber latex—reactions that can range from mild skin redness and itching to severe anaphylaxis. However, vinyl gloves often rely on plasticisers to achieve flexibility, and in some cases, these additives may cause skin irritation in users who wear the gloves for extended periods, particularly those with sensitive skin.' },
  { style: 'normal', text: 'Nitrile gloves, by contrast, are made from a synthetic rubber copolymer of butadiene and acrylonitrile (ACN). Like vinyl, they are 100% latex-free, addressing latex allergy concerns. What sets nitrile apart is its protein-free composition: unlike some latex alternatives, it does not contain natural rubber proteins that trigger allergies, and it uses fewer harsh additives. This makes nitrile a more hypoallergenic choice for environments where prolonged glove use is common—such as healthcare settings, salons, or laboratories—where skin health and long-term comfort are priorities.' },
  { style: 'h2', text: 'Durability and Resistance: Which Glove Stands Up to Wear?' },
  { style: 'normal', text: 'Durability is a make-or-break factor for gloves used in high-stress or high-risk tasks, and here, nitrile outperforms vinyl by a significant margin. Nitrile\u2019s molecular structure is inherently strong, giving it excellent puncture resistance. It can withstand contact with sharp objects like needles, metal shavings, broken glass, or rough mechanical parts—items that would easily tear or puncture vinyl gloves. For example, in automotive repair, where mechanics handle sharp tools and corrosive fluids, nitrile gloves maintain their integrity, while vinyl gloves would likely fail within minutes of use.' },
  { style: 'normal', text: 'Nitrile also offers superior chemical resistance: it can stand up to oils, solvents, cleaning agents, and even some acids that would degrade vinyl. Vinyl gloves, on the other hand, have low puncture and tear resistance. Their thin, flexible structure makes them prone to ripping when exposed to friction, sharp edges, or moderate pressure. This limits vinyl to low-risk tasks—such as light janitorial work, basic food handling (with no sharp instruments), or short-term hygiene checks—where gloves are changed frequently and the risk of exposure to hazards is minimal.' },
  { style: 'h2', text: 'Comfort and Dexterity: Balancing Protection and Precision' },
  { style: 'normal', text: 'Comfort and dexterity are critical for tasks that require fine motor skills, and the two glove types differ sharply in this area. Vinyl gloves typically have a loose, baggy fit. While this may feel lightweight initially, the excess material reduces tactile sensitivity—making it hard to handle small objects, use tools, or perform detailed tasks like applying bandages or assembling electronics. The loose fit also increases the risk of slippage, especially when hands are damp, which can compromise both safety and efficiency.' },
  { style: 'normal', text: 'Nitrile gloves are designed for a snug, form-fitting feel that conforms to the natural shape of the hand. This fit enhances tactile sensitivity, allowing users to detect subtle textures or movements—essential for tasks like drawing blood, tattooing, or working with delicate machinery. The material also has balanced stretch: it moves with the hand to reduce fatigue during long shifts (e.g., 8+ hours in a hospital or factory) without stretching thin or losing durability. For professionals who need both protection and precision, nitrile is the clear choice.' },
  { style: 'h2', text: 'Cost vs. Value: Looking Beyond the Upfront Price' },
  { style: 'normal', text: 'At first glance, vinyl gloves appear more cost-effective, as they have a lower upfront price per pair. This makes them appealing for businesses with high glove turnover and low-risk needs—such as a café that changes gloves every 30 minutes, or a retail store using gloves for basic surface cleaning. However, their lack of durability means more frequent replacements: a task that could be completed with one pair of nitrile gloves might require three or four pairs of vinyl, driving up long-term costs.' },
  { style: 'normal', text: 'Nitrile gloves have a higher initial price, but they deliver greater value over time. Their puncture and tear resistance means fewer replacements per shift, reducing overall consumption. For industries where glove failure could lead to injury, contamination, or costly downtime—such as healthcare (where a torn glove could expose workers to pathogens) or manufacturing (where a punctured glove could lead to chemical burns)—nitrile\u2019s reliability offsets its higher cost. Additionally, nitrile\u2019s longer lifespan reduces waste, making it a more sustainable choice for businesses focused on environmental responsibility.' },
  { style: 'h2', text: 'Conclusion' },
  { style: 'normal', text: 'While vinyl gloves have a role in low-risk, short-term tasks, they cannot match the durability, safety, and comfort of nitrile gloves for most professional and high-demand applications. Nitrile\u2019s latex-free, hypoallergenic composition, superior puncture and chemical resistance, form-fitting comfort, and long-term value make it the preferred choice for healthcare, industrial manufacturing, food processing, and personal protection.' },
  { style: 'normal', text: 'For those seeking high-quality nitrile gloves that meet these standards, BASIC Medical—an international enterprise specialising in disposable protective products—delivers. BASIC\u2019s nitrile gloves are engineered with state-of-the-art production technologies and a rigorous quality management system, ensuring every pair is safe, reliable, and responsibly made. Whether for professional use or personal safety, BASIC\u2019s nitrile gloves offer the durability and peace of mind you need.' },
]

// ============================================================
// ARTICLE 3: Sterility of Nitrile (19 blocks)
// ============================================================
const STERILITY = [
  { style: 'normal', text: 'In the world of healthcare and laboratory safety, one question often arises: Are nitrile gloves sterile? This is a critical concern for professionals who rely on protective equipment to prevent cross-contamination and ensure patient safety. As the demand for high-quality sterile gloves continues to grow, understanding the nuances of nitrile glove sterility becomes essential—especially with the recent launch of INTCO Medical\u2019s new Sterile Nitrile Exam Gloves, designed to meet the highest standards of hygiene and performance.' },
  { style: 'h2', text: 'What Does \u201cSterile\u201d Really Mean for Nitrile Gloves?' },
  { style: 'normal', text: 'Sterility refers to the complete absence of viable microorganisms. When it comes to nitrile gloves, sterility is not a default feature. Most exam gloves are non-sterile unless specifically processed to eliminate microbial life. So, are nitrile gloves sterile by default? The answer is no. Sterile nitrile gloves undergo rigorous sterilisation methods—such as irradiation or ethylene oxide treatment—to meet medical-grade standards.' },
  { style: 'h2', text: 'Why Choose Sterile Nitrile Gloves Over Other Options?' },
  { style: 'normal', text: 'Sterile nitrile gloves offer several advantages over latex or vinyl alternatives. First and foremost, they are latex-free, making them ideal for individuals with Type I latex allergies. INTCO Medical\u2019s new Sterile Nitrile Exam Gloves are crafted from 100% synthetic nitrile, ensuring hypoallergenic protection without compromising tactile sensitivity or durability.' },
  { style: 'normal', text: 'These gloves are also powder-free, eliminating the risk of airborne particles that can cause respiratory irritation or contaminate sterile environments. The FDA banned powdered gloves for medical use in 2016 due to these risks.' },
  { style: 'h2', text: 'INTCO Medical\u2019s Sterile Nitrile Exam Gloves: A New Standard' },
  { style: 'normal', text: 'INTCO Medical has introduced a new benchmark in sterile protection with its Sterile Nitrile Exam Gloves. These gloves are sterilised via irradiation for North American markets and ethylene oxide for European regions, ensuring compliance with international standards such as ASTM D6319, ASTM F1671, and ASTM D6978.' },
  { style: 'normal', text: 'Designed for single-use, these medical exam gloves are ideal for non-surgical procedures, laboratory work, and any application requiring a sterile barrier. The textured finger surface enhances grip, while the beaded cuff prevents rolling and improves comfort. The powder-free interior polymer coating allows for easy donning and doffing, even in high-pressure environments.' },
  { style: 'h2', text: 'The Importance of Certification and Compliance' },
  { style: 'normal', text: 'When selecting the best nitrile gloves, certification matters. INTCO Medical\u2019s sterile nitrile gloves meet rigorous testing protocols, including resistance to blood-borne pathogens and chemotherapy drugs. These certifications are not just labels—they\u2019re assurances of safety and reliability. For example, ASTM F1671 tests for penetration by viral agents, while ASTM D6978 evaluates resistance to chemotherapy drug permeation.' },
  { style: 'h2', text: 'Application in Clinical and Laboratory Settings' },
  { style: 'normal', text: 'Sterile nitrile gloves are indispensable in settings where contamination control is paramount. Whether handling specimens, performing wound care, or conducting sensitive lab procedures, these gloves provide a reliable barrier. Unlike general-purpose exam gloves, sterile nitrile gloves are packaged in pairs with an opening flap, minimising the risk of external contamination during use.' },
  { style: 'normal', text: 'Their superior stretchability and tear resistance make them a preferred choice among professionals who demand both comfort and performance. The textured fingertips allow for precise handling of instruments, which is crucial in medical examinations and laboratory operations.' },
  { style: 'h2', text: 'Why INTCO Medical Leads the Industry' },
  { style: 'normal', text: 'As the largest latex-free gloves manufacturer, INTCO Medical has earned its reputation through consistent quality, innovation, and global reach. With manufacturing facilities and distribution networks spanning multiple continents, INTCO Medical is a trusted name in protective equipment. Their dedication to producing the best nitrile gloves is evident in every product they release.' },
  { style: 'normal', text: 'The launch of the Sterile Nitrile Exam Gloves reinforces INTCO Medical\u2019s leadership in the field. These gloves are not only compliant with international standards but also tailored to meet the evolving needs of healthcare professionals.' },
  { style: 'h2', text: 'Final Thoughts: Are Nitrile Gloves Sterile?' },
  { style: 'normal', text: 'To revisit the core question—are nitrile gloves sterile? The answer depends on the manufacturing and packaging process. While most nitrile gloves are non-sterile by default, products like INTCO Medical\u2019s Sterile Nitrile Exam Gloves undergo specialised sterilisation to meet stringent medical requirements. These gloves are a testament to how innovation and compliance can converge to deliver superior protection.' },
]

const ARTICLES = {
  'article-black-nitrile-gloves-key-features-uses': BLACK_NITRILE,
  'article-nitrile-gloves-vs-vinyl-gloves-which-is-right-for-you': NITRILE_VS_VINYL,
  'article-understanding-medical-gloves-key-differences-between-exam-and-surgical-varieties': STERILITY,
}

async function run() {
  let updated = 0,
    cleared = 0,
    failed = 0

  for (const [docId, blocks] of Object.entries(ARTICLES)) {
    try {
      const pt = toPortableText(blocks)
      const patch = { 'body.en': pt }
      // Optionally clear zh + vi so the loader's pick() helper falls back to
      // the new long-form English. Without this flag, existing short
      // translations stay visible until manually rewritten.
      if (FORCE_CLEAR_TRANSLATIONS) {
        patch['body.zh'] = []
        patch['body.vi'] = []
      }
      await client.patch(docId).set(patch).commit()
      console.log(`✓ ${docId} body.en (${blocks.length} blocks)${FORCE_CLEAR_TRANSLATIONS ? ' + cleared zh/vi' : ''}`)
      updated++
      if (FORCE_CLEAR_TRANSLATIONS) cleared++
    } catch (e) {
      console.error(`✗ ${docId} failed:`, e.message)
      failed++
    }
  }

  console.log(`\nDone. Updated: ${updated}${FORCE_CLEAR_TRANSLATIONS ? `, Cleared zh/vi: ${cleared}` : ''}, Failed: ${failed}`)
}

run().catch((err) => {
  console.error(err)
  process.exit(1)
})
