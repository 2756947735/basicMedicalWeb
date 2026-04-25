/**
 * One-shot: backfill Vietnamese translations onto every Sanity localized
 * field across all content types.
 *
 * Usage: cd web && pnpm exec node scripts/translate-sanity-to-vi.mjs
 *
 * Idempotent: only sets vi if currently empty. Pass --force to overwrite.
 *
 * Style notes:
 * - Brand names kept English: BASIC Medical, SYNGUARD, ASTM, EN, FDA, OEM, MOQ
 * - Technical product names: "Nitrile" kept (loanword in Vietnamese), but
 *   "Disposable Nitrile Exam Gloves" → "Găng tay khám Nitrile dùng một lần"
 * - First-pass machine quality — flag for native-speaker review before any
 *   serious campaign launch in Vietnam market.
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
  console.error('Missing SANITY_API_TOKEN in .env.local')
  process.exit(1)
}

const FORCE = process.argv.includes('--force')

const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || 'oe2ukiu0',
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || 'production',
  apiVersion: '2026-04-06',
  token: TOKEN,
  useCdn: false,
})

// ============================================================
// CERTIFICATIONS — name (some have description)
// ============================================================
const CERTS = {
  'cert-astm-d5511-18': { name: 'Tiêu chuẩn phân hủy sinh học kỵ khí' },
  'cert-astm-d6319': { name: 'Đặc tả tiêu chuẩn cho găng tay khám Nitrile' },
  'cert-astm-d6978': { name: 'Đánh giá khả năng kháng thuốc hóa trị' },
  'cert-astm-f1671': { name: 'Khả năng chống xuyên thấu của mầm bệnh qua máu' },
  'cert-astm-f671': { name: 'Tiêu chuẩn găng tay (cũ)' },
  'cert-cfr-177-2600': { name: 'Tuân thủ tiếp xúc thực phẩm FDA' },
  'cert-en-iso-21420': { name: 'Găng tay bảo hộ — Yêu cầu chung' },
  'cert-en-iso-374': { name: 'Bảo vệ chống hóa chất & vi sinh vật' },
  'cert-en374': { name: 'Bảo vệ hóa chất (cũ)' },
  'cert-en455': { name: 'Găng tay y tế dùng một lần' },
  'cert-eu-no-10-2011': { name: 'Vật liệu nhựa tiếp xúc thực phẩm EU' },
}

// ============================================================
// FACTORIES
// ============================================================
const FACTORIES = {
  'factory-vietnam': {
    name: 'Nhà máy Việt Nam',
    country: 'Việt Nam',
    city: 'Tỉnh Thanh Hóa',
    address: 'Khu công nghiệp Bianshan, Tỉnh Thanh Hóa, Việt Nam',
    description:
      'Trải rộng khoảng 120.000 mét vuông, cơ sở kết hợp sản xuất hiện đại với không gian tích hợp cho nghiên cứu, văn phòng và dịch vụ nhân viên.',
    departments: [
      'Sản xuất',
      'Kiểm soát chất lượng',
      'Logistics',
      'Hỗ trợ kỹ thuật',
      'Vận hành xuất khẩu',
    ],
  },
  'factory-indonesia': {
    name: 'Nhà máy Indonesia',
    country: 'Indonesia',
    city: 'Bắc Sumatra',
    address:
      '49W2+RJR, Sei Mangkei, Bosar Maligas, Huyện Simalungun, Bắc Sumatra 21184, Indonesia',
    description:
      'Trải rộng một triệu mét vuông tại khu công nghiệp trọng điểm, cơ sở thúc đẩy sự mở rộng toàn cầu của BASIC nhờ vị trí chiến lược, hạ tầng vững chắc và nguồn lực khu vực.',
    departments: [
      'Sản xuất',
      'R&D',
      'Đảm bảo chất lượng',
      'Hỗ trợ kỹ thuật',
      'Vận hành xuất khẩu',
    ],
  },
}

// ============================================================
// LEADERSHIP
// ============================================================
const LEADERS = {
  'leader-andy-birken': {
    title: 'Chủ tịch & Tổng Giám đốc Điều hành',
    bio: 'Với gần 40 năm kinh nghiệm điều hành trong lĩnh vực chăm sóc sức khỏe, Andy Birken cam kết thúc đẩy đổi mới trong các sản phẩm y tế để đáp ứng nhu cầu không ngừng phát triển của nhân viên y tế và bệnh nhân. Ông lãnh đạo công ty tập trung vào găng tay dùng một lần hiệu suất cao mang lại sự bảo vệ vượt trội và giải pháp chi phí cạnh tranh trong thị trường toàn cầu đang mở rộng nhanh chóng. Trước đây, Andy đảm nhận các vị trí lãnh đạo quan trọng tại các tổ chức hàng đầu ngành bao gồm McKesson, Johnson & Johnson, New Medical Technology và Kendall Healthcare.',
    educationDegrees: ['Thạc sĩ Quản trị Kinh doanh (MBA)', 'Cử nhân Khoa học (B.S.)'],
  },
}

// ============================================================
// FAQs
// ============================================================
const FAQS = {
  'faq-what-are-the-weights-of-nitrile-gloves': {
    question: 'Trọng lượng của găng tay Nitrile là bao nhiêu?',
    answer:
      'Trọng lượng găng tay Nitrile thường dao động từ 3,0g đến 5,5g tùy vào độ dày và kích cỡ. Găng tay khám Nitrile y tế tiêu chuẩn (cỡ M) khoảng 3,5g–4,5g/chiếc.',
  },
  'faq-what-colors-are-available-for-nitrile-gloves': {
    question: 'Găng tay Nitrile có những màu nào?',
    answer:
      'Màu tiêu chuẩn của chúng tôi bao gồm xanh dương, đen, trắng, xanh tím và hồng. Màu tùy chỉnh có sẵn cho đơn hàng OEM với yêu cầu số lượng tối thiểu.',
  },
  'faq-are-nitrile-gloves-powdered-or-powder-free': {
    question: 'Găng tay Nitrile có bột hay không bột?',
    answer:
      'Tất cả găng tay Nitrile của BASIC Medical đều không bột. Găng tay không bột giảm nguy cơ nhiễm bẩn và được ưa chuộng trong môi trường y tế, thực phẩm và phòng thí nghiệm.',
  },
  'faq-what-are-nitrile-gloves-resistant-to': {
    question: 'Găng tay Nitrile có khả năng chống lại những gì?',
    answer:
      'Găng tay Nitrile cung cấp khả năng kháng vượt trội đối với đâm thủng, mài mòn, dầu, mỡ và nhiều loại hóa chất. Găng tay Nitrile cấp hóa trị cung cấp khả năng kháng bổ sung đối với thuốc gây độc tế bào.',
  },
  'faq-can-nitrile-gloves-cause-allergic-reactions': {
    question: 'Găng tay Nitrile có gây phản ứng dị ứng không?',
    answer:
      'Nitrile là chất tổng hợp không chứa cao su tự nhiên, là lựa chọn thay thế ưu tiên cho người dị ứng latex. Dòng Nitrile không xúc tác của chúng tôi giảm thêm nguy cơ dị ứng hóa chất loại IV.',
  },
  'faq-what-is-the-shelf-life-of-nitrile-gloves': {
    question: 'Hạn sử dụng của găng tay Nitrile là bao lâu?',
    answer:
      'Hạn sử dụng điển hình của găng tay Nitrile là 3 đến 5 năm khi bảo quản trong bao bì gốc ở nhiệt độ phòng được kiểm soát, tránh ánh nắng trực tiếp và nguồn nhiệt.',
  },
  'faq-what-is-the-moq': {
    question: 'MOQ là bao nhiêu?',
    answer:
      'Số lượng đặt hàng tối thiểu phụ thuộc vào sản phẩm và cấu hình. Với hàng tồn kho tiêu chuẩn, MOQ thường bắt đầu từ 1 container (khoảng 1.000 thùng). Vui lòng liên hệ đội ngũ bán hàng cho đơn hàng OEM và tùy chỉnh.',
  },
}

// ============================================================
// GLOVE PRODUCTS
// ============================================================
const PRODUCTS = {
  'glove-disposable-nitrile-exam-gloves': {
    title: 'Găng tay khám Nitrile dùng một lần',
    shortDescription:
      'Không latex, không bột và không mùi, mềm mại và thoải mái',
    description:
      'Găng tay khám Nitrile cấp y tế được thiết kế cho mục đích sử dụng trong y tế và phòng thí nghiệm. Cấu trúc không latex và không bột giảm phản ứng dị ứng và nguy cơ nhiễm bẩn.',
    keyFeatures: ['Cấp y tế', 'Không latex', 'Chống trượt', 'Dễ đeo'],
  },
  'glove-synguard-ultra-nitrile-exam': {
    title: 'Găng tay khám Nitrile SYNGUARD Ultra',
    shortDescription:
      'Găng tay Nitrile siêu mỏng mang lại sự khéo léo và độ nhạy xúc giác cao hơn',
    keyFeatures: ['Siêu mỏng', 'Nhạy xúc giác', 'Vừa khít', 'Dễ thao tác'],
  },
  'glove-synguard-pro-nitrile-exam': {
    title: 'Găng tay khám Nitrile SYNGUARD Pro',
    shortDescription:
      'Hiệu suất tốt hơn, độ co giãn cao cấp, ngăn vi sinh vật và virus',
    keyFeatures: ['Bảo vệ', 'Kháng khuẩn', 'Không latex', 'Ít kẽm'],
  },
  'glove-biodegradable-nitrile': {
    title: 'Găng tay Nitrile phân hủy sinh học',
    shortDescription:
      'Được kiểm nghiệm độc lập theo ASTM; tỷ lệ phân hủy sinh học 6,16% trong 45 ngày',
    keyFeatures: ['Phân hủy sinh học', 'Không latex', 'Bảo vệ rào cản', 'Chống đâm thủng'],
  },
  'glove-accelerator-free-nitrile': {
    title: 'Găng tay Nitrile không xúc tác',
    shortDescription:
      'Không lưu huỳnh, không xúc tác hóa học, không latex và không bột',
    keyFeatures: ['Thân thiện với da', 'Chống dị ứng', 'Thoải mái', 'Dễ đeo'],
  },
  'glove-sterile-nitrile-exam': {
    title: 'Găng tay khám Nitrile vô trùng',
    shortDescription:
      'Tiệt trùng bằng chiếu xạ, lý tưởng cho sử dụng y tế và phòng thí nghiệm vô trùng',
    keyFeatures: ['Tiệt trùng bằng chiếu xạ', 'Phù hợp y tế/phòng thí nghiệm', 'Dễ tiếp cận'],
  },
  'glove-synguard-nitrile-exam': {
    title: 'Găng tay khám Nitrile SYNGUARD',
    shortDescription:
      'Độ nhạy xúc giác cao, độ giãn 400%, găng tay Nitrile ít kẽm.',
    keyFeatures: ['Nhạy xúc giác', 'Ít kẽm', 'Nha khoa', 'Ngành thực phẩm'],
  },
  'glove-synguard-nitrile-chemo-grade': {
    title: 'Găng tay khám Nitrile SYNGUARD (Cấp hóa trị)',
    shortDescription:
      'Găng tay được sản xuất với công thức mới mang lại độ mỏng và độ nhạy xúc giác hơn.',
    keyFeatures: ['Nha khoa', 'Mỹ phẩm', 'Bảo hiểm y tế', 'Kiểm tra'],
  },
}

// ============================================================
// ARTICLES
// ============================================================
const ARTICLES = {
  'article-black-nitrile-gloves-key-features-uses': {
    title: 'Găng tay Nitrile đen: Tính năng chính & Ứng dụng',
    excerpt:
      'Găng tay Nitrile đen của BASIC Medical mang lại độ bền, tính năng và thẩm mỹ. Lý tưởng cho các ngành như xăm hình, cơ khí và xử lý thực phẩm.',
    author: 'Phát triển kinh doanh',
    body: [
      {
        text: 'Găng tay Nitrile đen của BASIC Medical kết hợp độ bền, tính năng và sức hấp dẫn thẩm mỹ. Khác với găng tay y tế xanh hoặc trắng truyền thống, Nitrile đen được chọn cho các ngành coi trọng cả ngoại hình và khả năng che vết bẩn cũng như khả năng bảo vệ.',
        style: 'normal',
      },
      { text: 'Các trường hợp sử dụng chính', style: 'h2' },
      {
        text: 'Tiệm xăm — sắc tố tối hiện ít hơn, vẻ ngoài chuyên nghiệp',
        style: 'normal',
        listItem: 'bullet',
      },
      {
        text: 'Sửa chữa cơ khí và ô tô — dầu và mỡ ẩn tốt hơn trên màu đen',
        style: 'normal',
        listItem: 'bullet',
      },
      {
        text: 'Xử lý và phục vụ thực phẩm — trình bày cao cấp',
        style: 'normal',
        listItem: 'bullet',
      },
      {
        text: 'Thực thi pháp luật và an ninh — vẻ ngoài có thể nhận dạng, chuyên nghiệp',
        style: 'normal',
        listItem: 'bullet',
      },
      { text: 'Tính năng chính', style: 'h2' },
      {
        text: 'Găng tay Nitrile đen của chúng tôi được sản xuất theo cùng tiêu chuẩn cấp y tế ASTM D6319 như dòng Nitrile tiêu chuẩn, với sắc tố bổ sung không ảnh hưởng đến tính toàn vẹn của lớp rào cản. Không bột và không latex cho người dùng nhạy cảm.',
        style: 'normal',
      },
    ],
  },
  'article-nitrile-gloves-vs-vinyl-gloves-which-is-right-for-you': {
    title: 'Găng tay Nitrile vs Găng tay Vinyl: Loại nào phù hợp với bạn?',
    excerpt:
      'Hiểu sự khác biệt thực tế giữa găng tay dùng một lần Vinyl và Nitrile theo độ bền, sự thoải mái và chi phí.',
    author: 'Phát triển kinh doanh',
    body: [
      {
        text: 'Nitrile và Vinyl là hai vật liệu găng tay không latex phổ biến nhất. Mỗi loại có ưu điểm riêng tùy vào ứng dụng, ngân sách và độ nhạy của người dùng.',
        style: 'normal',
      },
      { text: 'Ưu điểm của Nitrile', style: 'h2' },
      { text: 'Khả năng chống đâm thủng vượt trội', style: 'normal', listItem: 'bullet' },
      { text: 'Khả năng kháng hóa chất tốt hơn', style: 'normal', listItem: 'bullet' },
      { text: 'Vừa vặn và độ nhạy xúc giác tốt hơn', style: 'normal', listItem: 'bullet' },
      { text: 'An toàn cho người dị ứng latex', style: 'normal', listItem: 'bullet' },
      { text: 'Ưu điểm của Vinyl', style: 'h2' },
      { text: 'Chi phí mỗi chiếc găng thấp hơn', style: 'normal', listItem: 'bullet' },
      {
        text: 'Phù hợp cho công việc ngắn hạn, rủi ro thấp',
        style: 'normal',
        listItem: 'bullet',
      },
      { text: 'Tuân thủ tiếp xúc thực phẩm', style: 'normal', listItem: 'bullet' },
    ],
  },
  'article-understanding-medical-gloves-key-differences-between-exam-and-surgical-varieties': {
    title:
      'Hiểu về tính vô trùng của găng tay Nitrile: Những điều bạn cần biết',
    excerpt:
      'Găng tay Nitrile có vô trùng không? Một câu hỏi quan trọng trong y tế. Găng tay Nitrile vô trùng mới của INTCO đặt ra tiêu chuẩn cao.',
    author: 'Đội ngũ chất lượng',
    body: [
      {
        text: 'Tính vô trùng là một sự phân biệt quan trọng trong việc chọn găng tay y tế. Găng tay khám không vô trùng phù hợp cho hầu hết các cuộc khám lâm sàng, trong khi găng tay vô trùng được yêu cầu cho các thủ thuật phẫu thuật và xâm lấn.',
        style: 'normal',
      },
      { text: 'Phương pháp tiệt trùng', style: 'h2' },
      {
        text: 'Găng tay Nitrile vô trùng của BASIC Medical được tiệt trùng bằng tia gamma, đạt mức đảm bảo vô trùng 10⁻⁶. Bao bì được xác thực để duy trì hàng rào vô trùng đến ngày hết hạn.',
        style: 'normal',
      },
    ],
  },
}

// ============================================================
// COMPANY ENTITIES (4) — only one has localized address (singapore)
// Others have only static name/region. Skip for now.
// ============================================================

// ============================================================
// Helpers
// ============================================================

function randomKey() {
  return Math.random().toString(36).slice(2, 10)
}

async function patchSetIfMissing(docId, fieldPath, viValue) {
  const doc = await client.getDocument(docId)
  if (!doc) {
    console.error(`✗ ${docId}: not found`)
    return 'missing'
  }
  // Walk fieldPath (e.g. "title" or "education[0].degree") to current value
  // For our shapes we only need top-level field reads.
  const current = doc[fieldPath]
  const existingVi = current?.vi
  if (!FORCE && existingVi) {
    return 'skipped'
  }
  await client.patch(docId).set({ [`${fieldPath}.vi`]: viValue }).commit()
  return 'updated'
}

function blocksToPortableText(blocks) {
  return blocks.map((b) => ({
    _key: randomKey(),
    _type: 'block',
    style: b.style ?? 'normal',
    ...(b.listItem && { listItem: b.listItem, level: 1 }),
    markDefs: [],
    children: [
      { _key: randomKey(), _type: 'span', marks: [], text: b.text },
    ],
  }))
}

// ============================================================
// Main
// ============================================================

async function run() {
  let updated = 0,
    skipped = 0,
    failed = 0

  // Certifications
  for (const [id, fields] of Object.entries(CERTS)) {
    try {
      const r = await patchSetIfMissing(id, 'name', fields.name)
      if (r === 'updated') updated++
      else if (r === 'skipped') skipped++
      else failed++
      console.log(`  ${id}.name → ${r}`)
    } catch (e) {
      console.error(`✗ ${id}.name failed:`, e.message)
      failed++
    }
  }

  // Factories — multiple fields each
  for (const [id, fields] of Object.entries(FACTORIES)) {
    for (const [field, value] of Object.entries(fields)) {
      try {
        let v = value
        // departments is a flat string array, not localized in same way
        const r = await patchSetIfMissing(id, field, v)
        if (r === 'updated') updated++
        else if (r === 'skipped') skipped++
        else failed++
        console.log(`  ${id}.${field} → ${r}`)
      } catch (e) {
        console.error(`✗ ${id}.${field} failed:`, e.message)
        failed++
      }
    }
  }

  // Leadership — special handling for education[]
  for (const [id, fields] of Object.entries(LEADERS)) {
    try {
      const r1 = await patchSetIfMissing(id, 'title', fields.title)
      const r2 = await patchSetIfMissing(id, 'bio', fields.bio)
      console.log(`  ${id}.title → ${r1}`)
      console.log(`  ${id}.bio → ${r2}`)
      ;[r1, r2].forEach((r) => {
        if (r === 'updated') updated++
        else if (r === 'skipped') skipped++
        else failed++
      })
      // Education entries — patch each by _key
      const doc = await client.getDocument(id)
      const eds = doc?.education ?? []
      for (let i = 0; i < eds.length; i++) {
        const target = eds[i]
        if (!target?._key) continue
        const newDegree = fields.educationDegrees[i]
        if (!newDegree) continue
        if (!FORCE && target.degree?.vi) {
          skipped++
          continue
        }
        await client
          .patch(id)
          .set({ [`education[_key=="${target._key}"].degree.vi`]: newDegree })
          .commit()
        updated++
        console.log(`  ${id}.education[${i}].degree → updated`)
      }
    } catch (e) {
      console.error(`✗ ${id} leadership failed:`, e.message)
      failed++
    }
  }

  // FAQs
  for (const [id, fields] of Object.entries(FAQS)) {
    try {
      const r1 = await patchSetIfMissing(id, 'question', fields.question)
      const r2 = await patchSetIfMissing(id, 'answer', fields.answer)
      ;[r1, r2].forEach((r) => {
        if (r === 'updated') updated++
        else if (r === 'skipped') skipped++
        else failed++
      })
      console.log(`  ${id}.q/a → ${r1}/${r2}`)
    } catch (e) {
      console.error(`✗ ${id} faq failed:`, e.message)
      failed++
    }
  }

  // Glove Products
  for (const [id, fields] of Object.entries(PRODUCTS)) {
    try {
      const tasks = []
      tasks.push(['title', fields.title])
      if (fields.shortDescription)
        tasks.push(['shortDescription', fields.shortDescription])
      if (fields.description) tasks.push(['description', fields.description])
      for (const [f, v] of tasks) {
        const r = await patchSetIfMissing(id, f, v)
        if (r === 'updated') updated++
        else if (r === 'skipped') skipped++
        else failed++
        console.log(`  ${id}.${f} → ${r}`)
      }
      // keyFeatures is a localizedStringArray — set whole array
      if (fields.keyFeatures) {
        const doc = await client.getDocument(id)
        if (FORCE || !doc.keyFeatures?.vi || doc.keyFeatures.vi.length === 0) {
          await client
            .patch(id)
            .set({ 'keyFeatures.vi': fields.keyFeatures })
            .commit()
          updated++
          console.log(`  ${id}.keyFeatures → updated`)
        } else {
          skipped++
          console.log(`  ${id}.keyFeatures → skipped`)
        }
      }
    } catch (e) {
      console.error(`✗ ${id} product failed:`, e.message)
      failed++
    }
  }

  // Articles
  for (const [id, fields] of Object.entries(ARTICLES)) {
    try {
      const r1 = await patchSetIfMissing(id, 'title', fields.title)
      const r2 = await patchSetIfMissing(id, 'excerpt', fields.excerpt)
      const r3 = await patchSetIfMissing(id, 'author', fields.author)
      ;[r1, r2, r3].forEach((r) => {
        if (r === 'updated') updated++
        else if (r === 'skipped') skipped++
        else failed++
      })
      console.log(`  ${id}.title/excerpt/author → ${r1}/${r2}/${r3}`)
      // Body is localizedBlocks — set whole array
      const doc = await client.getDocument(id)
      if (FORCE || !doc.body?.vi || doc.body.vi.length === 0) {
        const pt = blocksToPortableText(fields.body)
        await client.patch(id).set({ 'body.vi': pt }).commit()
        updated++
        console.log(`  ${id}.body → updated (${pt.length} blocks)`)
      } else {
        skipped++
        console.log(`  ${id}.body → skipped`)
      }
    } catch (e) {
      console.error(`✗ ${id} article failed:`, e.message)
      failed++
    }
  }

  console.log(`\nDone. Updated: ${updated}, Skipped: ${skipped}, Failed: ${failed}`)
}

run().catch((err) => {
  console.error(err)
  process.exit(1)
})
