import type {
  ArticleData,
  BusinessAdvantageData,
  CertificationData,
  CompanyEntityData,
  FactoryData,
  FAQItemData,
  GloveProductData,
  LeadershipData,
  ValueData,
} from './types'

// ============================================================
// Bilingual content (EN + ZH). Loader resolves at runtime via getLocale().
// ============================================================

export const FACTORIES_DATA: FactoryData[] = [
  {
    slug: 'vietnam',
    name: { en: 'Vietnam Factory', zh: '越南工厂' },
    country: { en: 'Vietnam', zh: '越南' },
    city: { en: 'Thanh Hoa Province', zh: '清化省' },
    address: {
      en: 'Bianshan Industrial Zone, Thanh Hoa Province, Vietnam',
      zh: '越南清化省 Bianshan 工业园区',
    },
    sizeM2: 120_000,
    description: {
      en: 'Covering an area of approximately 120,000 square meters, the facility combines modern production with integrated spaces for research, offices, and employee services.',
      zh: '占地约 12 万平方米，将现代化生产与研发、办公及员工服务空间集为一体。',
    },
    images: [{ src: '/images/factory/vietnam.webp', alt: 'Vietnam factory' }],
    departments: {
      en: ['Production', 'Quality Control', 'Logistics', 'Technical Support', 'Export Operations'],
      zh: ['生产', '质量控制', '物流', '技术支持', '出口运营'],
    },
    contactEmail: 'info@basicmedical.com',
    displayOrder: 1,
  },
  {
    slug: 'indonesia',
    name: { en: 'Indonesia Factory', zh: '印尼工厂' },
    country: { en: 'Indonesia', zh: '印度尼西亚' },
    city: { en: 'North Sumatra', zh: '北苏门答腊' },
    address: {
      en: '49W2+RJR, Sei Mangkei, Bosar Maligas, Simalungun Regency, North Sumatra 21184, Indonesia',
      zh: '印度尼西亚北苏门答腊省 Simalungun 县 Bosar Maligas 镇 Sei Mangkei (邮编 21184)',
    },
    sizeM2: 1_000_000,
    description: {
      en: "Spanning one million square meters in a prime industrial park, the facility drives BASIC's global expansion by leveraging strategic location, robust infrastructure, and regional resources.",
      zh: '占地一百万平方米，坐落于优质工业园区，凭借战略区位、完善基础设施和区域资源，驱动 BASIC 的全球化布局。',
    },
    images: [{ src: '/images/factory/indonesia.jpg', alt: 'Indonesia factory' }],
    departments: {
      en: ['Production', 'R&D', 'Quality Assurance', 'Technical Support', 'Export Operations'],
      zh: ['生产', '研发', '质量保证', '技术支持', '出口运营'],
    },
    contactEmail: 'info@basicmedical.com',
    displayOrder: 2,
  },
]

export const LEADERSHIP_DATA: LeadershipData[] = [
  {
    name: 'Andy Birken',
    title: {
      en: 'Chairman & Chief Executive Officer',
      zh: '董事长兼首席执行官',
    },
    bio: {
      en: 'With almost 40 years of executive experience in the healthcare sector, Andy Birken is dedicated to advancing innovation in medical products to meet the evolving needs of healthcare workers and patients. He leads the company with a focus on high-performance disposable gloves that deliver superior protection and cost-effective solutions in a rapidly expanding global market. Andy previously held key leadership roles at industry-leading organizations including McKesson, Johnson & Johnson, New Medical Technology, and Kendall Healthcare.',
      zh: '拥有近 40 年医疗健康行业高管经验，Andy Birken 致力于推动医用产品创新，以满足医护人员和患者不断演进的需求。他领导公司专注于高性能一次性手套业务，在快速增长的全球市场中提供卓越的防护与具竞争力的成本方案。Andy 曾在 McKesson、Johnson & Johnson、New Medical Technology 和 Kendall Healthcare 等行业领先企业担任关键领导职务。',
    },
    headshot: { src: '/images/about/founder.jpg', alt: 'Andy Birken' },
    education: [
      { degree: { en: 'MBA', zh: '工商管理硕士 (MBA)' }, institution: 'Northeastern University' },
      { degree: { en: 'B.S.', zh: '理学学士 (B.S.)' }, institution: 'SUNY Old Westbury' },
    ],
    pastRoles: ['McKesson', 'Johnson & Johnson', 'New Medical Technology', 'Kendall Healthcare'],
  },
]

export const COMPANY_VALUES_DATA: ValueData[] = [
  {
    title: { en: 'Quality Excellence', zh: '卓越品质', vi: 'Chất lượng vượt trội' },
    description: {
      en: 'Uncompromising commitment to the highest quality standards in every product we manufacture.',
      zh: '对每一件产品都坚守最高质量标准，绝不妥协。',
      vi: 'Cam kết không thỏa hiệp với tiêu chuẩn chất lượng cao nhất cho mọi sản phẩm chúng tôi sản xuất.',
    },
    icon: 'quality',
  },
  {
    title: { en: 'Global Reach', zh: '全球辐射', vi: 'Phạm vi toàn cầu' },
    description: {
      en: 'Serving healthcare providers worldwide with reliable supply chain and distribution network.',
      zh: '凭借可靠的供应链和分销网络，服务全球医疗机构。',
      vi: 'Phục vụ các nhà cung cấp dịch vụ y tế trên toàn thế giới với chuỗi cung ứng và mạng lưới phân phối đáng tin cậy.',
    },
    icon: 'globe',
  },
  {
    title: { en: 'People First', zh: '以人为本', vi: 'Con người là ưu tiên' },
    description: {
      en: 'Investing in our employees and communities to create sustainable value for all stakeholders.',
      zh: '投资于员工与社区，为所有利益相关方创造可持续价值。',
      vi: 'Đầu tư vào nhân viên và cộng đồng để tạo giá trị bền vững cho mọi bên liên quan.',
    },
    icon: 'people',
  },
  {
    title: { en: 'Innovation', zh: '创新驱动', vi: 'Đổi mới sáng tạo' },
    description: {
      en: 'Continuous improvement and innovation in manufacturing processes and product development.',
      zh: '在制造工艺与产品开发上持续改进与创新。',
      vi: 'Liên tục cải tiến và đổi mới trong quy trình sản xuất và phát triển sản phẩm.',
    },
    icon: 'innovation',
  },
]

export const BUSINESS_ADVANTAGES_DATA: BusinessAdvantageData[] = [
  {
    step: 1,
    label: { en: 'Manufacture', zh: '制造', vi: 'Sản xuất' },
    heading: { en: 'Automated production', zh: '自动化生产', vi: 'Sản xuất tự động hóa' },
    body: {
      en: 'Our production lines are fully automated, with every process precisely controlled by a real-time monitoring system. Automation not only improves efficiency and production capacity, but also significantly reduces contamination risks, and enables full process traceability.',
      zh: '我们的生产线实现全自动化，每道工序由实时监控系统精准控制。自动化不仅提升效率和产能，还大幅降低污染风险，实现全流程可追溯。',
      vi: 'Dây chuyền sản xuất của chúng tôi hoàn toàn tự động hóa, mỗi công đoạn được kiểm soát chính xác bởi hệ thống giám sát thời gian thực. Tự động hóa không chỉ nâng cao hiệu quả và năng lực sản xuất mà còn giảm đáng kể nguy cơ nhiễm bẩn, đồng thời cho phép truy xuất nguồn gốc toàn quy trình.',
    },
    image: { src: '/images/about/e-manufacture.webp', alt: 'Automated production' },
  },
  {
    step: 2,
    label: { en: 'Logistics', zh: '物流', vi: 'Logistics' },
    heading: { en: 'Wisdom logistics', zh: '智慧物流', vi: 'Logistics thông minh' },
    body: {
      en: 'Our logistics operations are equipped with automated inventory management. From order placement to final delivery, every step is optimized to minimize lead times and maximize customer satisfaction. We guarantee timely and safe delivery of gloves.',
      zh: '我们的物流体系配备自动化库存管理系统。从下单到最终交付，每个环节都经过优化，以缩短交付周期、提升客户满意度。我们承诺手套的及时与安全送达。',
      vi: 'Hoạt động logistics của chúng tôi được trang bị hệ thống quản lý kho tự động hóa. Từ khi đặt hàng đến giao hàng cuối cùng, mỗi bước đều được tối ưu hóa để rút ngắn thời gian giao hàng và tối đa hóa sự hài lòng của khách hàng. Chúng tôi đảm bảo giao găng tay đúng thời hạn và an toàn.',
    },
    image: { src: '/images/about/e-logistics.webp', alt: 'Wisdom logistics' },
  },
  {
    step: 3,
    label: { en: 'R&D', zh: '研发', vi: 'R&D' },
    heading: { en: 'Emphasis on R&D', zh: '重视研发投入', vi: 'Chú trọng R&D' },
    body: {
      en: 'At BASIC, we prioritize investment in research and development. Our R&D team continuously strives for breakthroughs in new material formulations, enhanced protective performance, and the development of environmentally friendly and biodegradable materials, ensuring our products consistently meet and exceed international standards.',
      zh: 'BASIC 高度重视研发投入。研发团队持续在新材料配方、强化防护性能以及环保和可生物降解材料开发方面寻求突破，确保产品始终达到甚至超越国际标准。',
      vi: 'Tại BASIC, chúng tôi ưu tiên đầu tư vào nghiên cứu và phát triển. Đội ngũ R&D liên tục theo đuổi những đột phá trong công thức vật liệu mới, nâng cao hiệu suất bảo vệ và phát triển vật liệu thân thiện với môi trường và phân hủy sinh học, đảm bảo sản phẩm của chúng tôi luôn đáp ứng và vượt qua các tiêu chuẩn quốc tế.',
    },
    image: { src: '/images/about/e-rd.webp', alt: 'Emphasis on R&D' },
  },
]

export const FAQS_DATA: FAQItemData[] = [
  {
    question: { en: 'What are the weights of nitrile gloves?', zh: '丁腈手套的克重是多少？' },
    answer: {
      en: 'Nitrile glove weights typically range from 3.0g to 5.5g depending on thickness and size. Standard medical-exam nitrile gloves are around 3.5g–4.5g per glove (size M).',
      zh: '丁腈手套的克重通常在 3.0g 至 5.5g 之间，因厚度和尺码而异。标准医用检查丁腈手套（M 码）约为 3.5g–4.5g/只。',
    },
    group: 'product',
    displayOrder: 1,
  },
  {
    question: { en: 'What colors are available for nitrile gloves?', zh: '丁腈手套有哪些可选颜色？' },
    answer: {
      en: 'Our standard colors include blue, black, white, violet-blue, and pink. Custom colors are available for OEM orders with minimum quantity requirements.',
      zh: '标准颜色包括蓝色、黑色、白色、紫蓝色和粉色。OEM 订单在满足最低起订量的前提下可定制颜色。',
    },
    group: 'product',
    displayOrder: 2,
  },
  {
    question: { en: 'Are nitrile gloves powdered or powder-free?', zh: '丁腈手套是有粉还是无粉？' },
    answer: {
      en: 'All BASIC Medical nitrile gloves are powder-free. Powder-free gloves reduce the risk of contamination and are preferred in medical, food, and laboratory settings.',
      zh: 'BASIC Medical 全系列丁腈手套均为无粉设计。无粉手套可降低污染风险，在医疗、食品和实验室场景中更为常用。',
    },
    group: 'product',
    displayOrder: 3,
  },
  {
    question: { en: 'What are nitrile gloves resistant to?', zh: '丁腈手套具备哪些抗性？' },
    answer: {
      en: 'Nitrile gloves provide excellent resistance against punctures, abrasion, oils, greases, and many chemicals. Chemo-grade nitrile gloves offer additional resistance to cytotoxic drugs.',
      zh: '丁腈手套具备出色的抗穿刺、耐磨、抗油脂以及多种化学品的性能。化疗级（Chemo-grade）丁腈手套对细胞毒药物提供额外防护。',
    },
    group: 'product',
    displayOrder: 4,
  },
  {
    question: { en: 'Can nitrile gloves cause allergic reactions?', zh: '丁腈手套会引起过敏反应吗？' },
    answer: {
      en: 'Nitrile is synthetic and latex-free, making it a preferred alternative for users with latex allergies. Our accelerator-free nitrile line further reduces the risk of Type IV chemical allergies.',
      zh: '丁腈为合成材料且不含天然乳胶，适合乳胶过敏人群。无促进剂（accelerator-free）丁腈系列进一步降低 IV 型化学过敏风险。',
    },
    group: 'product',
    displayOrder: 5,
  },
  {
    question: { en: 'What is the shelf life of nitrile gloves?', zh: '丁腈手套的保质期是多久？' },
    answer: {
      en: 'The typical shelf life of our nitrile gloves is 3 to 5 years when stored in original packaging at controlled room temperature, away from direct sunlight and heat sources.',
      zh: '在原始包装、室温受控、避免阳光直射和热源的存储条件下，我们丁腈手套的保质期通常为 3 至 5 年。',
    },
    group: 'product',
    displayOrder: 6,
  },
  {
    question: { en: 'What is the MOQ?', zh: '起订量（MOQ）是多少？' },
    answer: {
      en: 'Minimum order quantity depends on the product and configuration. For standard stock products, MOQ typically starts at 1 container (approximately 1,000 cases). Contact our sales team for OEM and custom orders.',
      zh: '起订量取决于产品类型和规格。常规库存品的 MOQ 通常为 1 个集装箱（约 1000 箱起）。OEM 和定制订单请联系销售团队。',
    },
    group: 'oem',
    displayOrder: 7,
  },
]

export const CERTIFICATIONS_DATA: CertificationData[] = [
  {
    code: 'ASTM D6319',
    name: {
      en: 'Standard Specification for Nitrile Examination Gloves',
      zh: '丁腈检查手套标准规范',
    },
    category: 'ASTM',
  },
  {
    code: 'ASTM F1671',
    name: {
      en: 'Resistance to Penetration by Blood-Borne Pathogens',
      zh: '抗血源性病原体穿透',
    },
    category: 'ASTM',
  },
  {
    code: 'ASTM D6978',
    name: {
      en: 'Assessment of Resistance to Chemotherapy Drugs',
      zh: '化疗药物渗透抗性评估',
    },
    category: 'ASTM',
  },
  {
    code: 'ASTM D5511-18',
    name: {
      en: 'Anaerobic Biodegradation Standard',
      zh: '厌氧生物降解标准',
    },
    category: 'ASTM',
  },
  {
    code: 'ASTM F671',
    name: {
      en: 'Glove Standard (Legacy)',
      zh: '手套标准（旧版）',
    },
    category: 'ASTM',
  },
  {
    code: 'CFR 177.2600',
    name: {
      en: 'FDA Food Contact Compliance',
      zh: 'FDA 食品接触合规',
    },
    category: 'FDA',
  },
  {
    code: 'EN455',
    name: {
      en: 'Medical Gloves for Single Use',
      zh: '一次性医用手套（欧标）',
    },
    category: 'EN',
  },
  {
    code: 'EN ISO 21420',
    name: {
      en: 'Protective Gloves — General Requirements',
      zh: '防护手套 —— 通用要求',
    },
    category: 'EN ISO',
  },
  {
    code: 'EN ISO 374',
    name: {
      en: 'Protection against Chemicals & Microorganisms',
      zh: '化学品与微生物防护',
    },
    category: 'EN ISO',
  },
  {
    code: 'EN374',
    name: {
      en: 'Chemical Protection (Legacy)',
      zh: '化学防护（旧版）',
    },
    category: 'EN',
  },
  {
    code: 'EU No 10/2011',
    name: {
      en: 'EU Food Contact Plastic Materials',
      zh: '欧盟食品接触塑料材料法规',
    },
    category: 'EU',
  },
]

export const GLOVE_PRODUCTS_DATA: GloveProductData[] = [
  {
    slug: 'disposable-nitrile-exam-gloves',
    title: {
      en: 'Disposable Nitrile Exam Gloves',
      zh: '一次性丁腈检查手套',
    },
    category: 'medical',
    shortDescription: {
      en: 'Latex-free, powder-free and odour-free, with excellent softness and comfort',
      zh: '无乳胶、无粉、无异味，柔软舒适',
    },
    description: {
      en: 'Medical-grade nitrile examination gloves designed for healthcare and laboratory use. Latex-free and powder-free construction reduces allergic reactions and contamination risks.',
      zh: '医用级丁腈检查手套，专为医疗和实验室场景设计。无乳胶、无粉工艺有效降低过敏反应与污染风险。',
    },
    keyFeatures: {
      en: ['Medical grade', 'Latex-free', 'Anti-slip', 'Easy to don'],
      zh: ['医用级', '无乳胶', '防滑', '易戴'],
    },
    certificationCodes: ['ASTM D6319', 'ASTM F1671', 'ASTM D6978', 'EN455', 'EN ISO 21420', 'EN ISO 374'],
    images: [{ src: '/images/products/disposable-nitrile.jpg', alt: 'Disposable Nitrile Exam Gloves' }],
    ctaType: 'request-quote',
    featured: true,
    displayOrder: 1,
  },
  {
    slug: 'synguard-ultra-nitrile-exam',
    title: {
      en: 'SYNGUARD Ultra Nitrile Exam Gloves',
      zh: 'SYNGUARD Ultra 超薄丁腈检查手套',
    },
    category: 'medical',
    shortDescription: {
      en: 'Ultra-thin nitrile gloves provide more dexterity and tactile sensitivity',
      zh: '超薄设计，提供更强灵活性与触觉敏感度',
    },
    keyFeatures: {
      en: ['Ultra-thin', 'Tactile-sensitive', 'Snug-fit', 'Easy-operation'],
      zh: ['超薄', '触觉灵敏', '贴合', '易操作'],
    },
    certificationCodes: ['EN455', 'EN ISO 21420', 'EN ISO 374', 'EU No 10/2011'],
    images: [{ src: '/images/products/synguard-ultra.jpg', alt: 'SYNGUARD Ultra' }],
    ctaType: 'request-quote',
    displayOrder: 2,
  },
  {
    slug: 'synguard-pro-nitrile-exam',
    title: {
      en: 'SYNGUARD Pro Nitrile Exam Gloves',
      zh: 'SYNGUARD Pro 高性能丁腈检查手套',
    },
    category: 'medical',
    shortDescription: {
      en: 'Better performance, premium stretch, blocks micro-organisms and viruses',
      zh: '更优性能，高级弹力，有效阻隔微生物与病毒',
    },
    keyFeatures: {
      en: ['Protective', 'Anti-microbial', 'Latex-free', 'Low-zinc'],
      zh: ['防护性强', '抗菌', '无乳胶', '低锌'],
    },
    certificationCodes: ['ASTM D6319', 'ASTM F1671', 'EN455', 'EN ISO 21420', 'EN ISO 374'],
    images: [{ src: '/images/products/synguard-pro.jpg', alt: 'SYNGUARD Pro' }],
    ctaType: 'request-quote',
    displayOrder: 3,
  },
  {
    slug: 'biodegradable-nitrile',
    title: {
      en: 'Biodegradable Nitrile Gloves',
      zh: '可生物降解丁腈手套',
    },
    category: 'medical',
    shortDescription: {
      en: 'Independently tested per ASTM; 6.16% biodegradation in 45 days',
      zh: '通过 ASTM 独立测试，45 天内生物降解率达 6.16%',
    },
    keyFeatures: {
      en: ['Biodegradable', 'Latex-free', 'Barrier-effective', 'Puncture-resistant'],
      zh: ['可生物降解', '无乳胶', '屏障防护', '抗穿刺'],
    },
    certificationCodes: [
      'ASTM D6319',
      'ASTM F1671',
      'ASTM D6978',
      'ASTM D5511-18',
      'EN455',
      'EN ISO 21420',
      'EN ISO 374',
    ],
    images: [{ src: '/images/products/biodegradable.jpg', alt: 'Biodegradable nitrile gloves' }],
    ctaType: 'request-quote',
    featured: true,
    displayOrder: 4,
  },
  {
    slug: 'accelerator-free-nitrile',
    title: {
      en: 'Nitrile Gloves, Accelerator-Free',
      zh: '无促进剂丁腈手套',
    },
    category: 'medical',
    shortDescription: {
      en: 'Sulphur-free, chemical accelerator-free, latex-free and powder-free',
      zh: '无硫、无化学促进剂、无乳胶、无粉',
    },
    keyFeatures: {
      en: ['Skin-friendly', 'Anti-allergy', 'Comfortable', 'Easy-donning'],
      zh: ['亲肤', '抗过敏', '舒适', '易戴'],
    },
    certificationCodes: ['ASTM D6319', 'ASTM F1671', 'ASTM D6978', 'EN455', 'EN ISO 21420', 'EN ISO 374'],
    images: [{ src: '/images/products/accelerator-free.jpg', alt: 'Accelerator-free nitrile' }],
    ctaType: 'request-quote',
    displayOrder: 5,
  },
  {
    slug: 'sterile-nitrile-exam',
    title: {
      en: 'Sterile Nitrile Exam Gloves',
      zh: '灭菌丁腈检查手套',
    },
    category: 'medical',
    shortDescription: {
      en: 'Irradiation-sterilized, ideal for sterile medical and lab use',
      zh: '辐照灭菌，适用于无菌医疗与实验室场景',
    },
    keyFeatures: {
      en: ['Irradiation-sterilized', 'Medical/lab-suitable', 'Easy-access'],
      zh: ['辐照灭菌', '医疗/实验室适用', '易取用'],
    },
    certificationCodes: ['ASTM D6319', 'ASTM F1671', 'ASTM D6978'],
    images: [{ src: '/images/products/sterile-nitrile.jpg', alt: 'Sterile nitrile exam gloves' }],
    ctaType: 'request-quote',
    displayOrder: 6,
  },
  {
    slug: 'synguard-nitrile-exam',
    title: {
      en: 'Synguard Nitrile Exam Gloves',
      zh: 'Synguard 丁腈检查手套',
    },
    category: 'medical',
    shortDescription: {
      en: 'High tactile sensitivity, 400% elongation, low-zinc nitrile gloves.',
      zh: '高触觉敏感度，400% 延展性，低锌丁腈手套',
    },
    keyFeatures: {
      en: ['Tactile Sensitivity', 'Low-Zinc', 'Dental', 'Food Industry'],
      zh: ['触觉灵敏', '低锌', '牙科适用', '食品行业'],
    },
    certificationCodes: ['ASTM D6319', 'ASTM F671', 'CFR 177.2600', 'EN455', 'EN ISO 21420', 'EN374'],
    images: [{ src: '/images/products/synguard-nitrile.jpg', alt: 'Synguard nitrile' }],
    ctaType: 'request-quote',
    displayOrder: 7,
  },
  {
    slug: 'synguard-nitrile-chemo-grade',
    title: {
      en: 'Synguard Nitrile Exam Gloves (Chemo-Grade)',
      zh: 'Synguard 化疗级丁腈检查手套',
    },
    category: 'medical',
    shortDescription: {
      en: 'Gloves manufactured with a new formulation to provide a thinner thickness and tactile sensitivity.',
      zh: '采用全新配方，提供更薄的厚度与更敏锐的触觉。',
    },
    keyFeatures: {
      en: ['Dentistry', 'Cosmetic', 'Medical insurance', 'Examine'],
      zh: ['牙科', '美容', '医疗保险适用', '检查'],
    },
    certificationCodes: ['ASTM D6319', 'ASTM F1671', 'ASTM D6978', 'EN455', 'EN ISO 21420', 'EN ISO 374'],
    images: [{ src: '/images/products/synguard-chemo.jpg', alt: 'Synguard Chemo-Grade' }],
    ctaType: 'request-quote',
    displayOrder: 8,
  },
]

export const COMPANY_ENTITIES_DATA: CompanyEntityData[] = [
  { region: 'SINGAPORE', name: 'BASIC INVESTMENT PET LTD', email: 'info@basicmedical.com', displayOrder: 1 },
  { region: 'AMERICAN', name: 'BASIC MEDICAL TECHONOLOGY', displayOrder: 2 },
  { region: 'VIETNAM', name: 'BASIC INTERNATIONAL VIETNAM CO.,LTD', displayOrder: 3 },
  { region: 'INDONESIA', name: 'PT BASIC INTERNATIONAL SUMATERA', displayOrder: 4 },
]

export const ARTICLES_DATA: ArticleData[] = [
  {
    slug: 'black-nitrile-gloves-key-features-uses',
    title: {
      en: 'Black Nitrile Gloves: Key Features & Uses',
      zh: '黑色丁腈手套：核心特性与应用场景',
    },
    excerpt: {
      en: "BASIC Medical's black nitrile gloves offer durability, functionality and aesthetics. Ideal for sectors like tattooing, mechanics and food handling.",
      zh: 'BASIC Medical 的黑色丁腈手套兼具耐用性、功能性与美观度。适用于纹身、机械维修和食品处理等场景。',
    },
    category: 'business-development',
    author: { en: 'Business Development', zh: '商务拓展' },
    publishedAt: '2026-03-24T00:00:00Z',
    coverImage: { src: '/images/news/black-nitrile.webp', alt: 'Black nitrile gloves' },
    body: {
      en: [
        {
          type: 'p',
          text: "BASIC Medical's black nitrile gloves combine durability, functionality, and aesthetic appeal. Unlike traditional blue or white medical gloves, black nitrile is chosen for industries where appearance and stain concealment matter as much as protection.",
        },
        { type: 'h2', text: 'Primary Use Cases' },
        {
          type: 'ul',
          items: [
            'Tattoo studios — dark pigments show less, professional appearance',
            'Automotive and mechanical repair — oil and grease hide better on black',
            'Food handling and service — premium presentation',
            'Law enforcement and security — identifiable, professional look',
          ],
        },
        { type: 'h2', text: 'Key Features' },
        {
          type: 'p',
          text: 'Our black nitrile gloves are manufactured to the same ASTM D6319 medical-grade standard as our standard nitrile line, with added pigmentation that does not compromise barrier integrity. Powder-free and latex-free for sensitive users.',
        },
      ],
      zh: [
        {
          type: 'p',
          text: 'BASIC Medical 的黑色丁腈手套兼具耐用性、功能性与美感。与传统蓝色或白色医用手套不同，黑色丁腈手套适合那些既看重外观又需遮污的行业。',
        },
        { type: 'h2', text: '主要应用场景' },
        {
          type: 'ul',
          items: [
            '纹身工作室 —— 黑色掩盖深色色料，呈现专业感',
            '汽修与机械维护 —— 油污在黑色手套上更不显眼',
            '食品处理与餐饮服务 —— 高端呈现',
            '执法与安保 —— 易识别且专业',
          ],
        },
        { type: 'h2', text: '核心特性' },
        {
          type: 'p',
          text: '我们的黑色丁腈手套采用与标准丁腈系列相同的 ASTM D6319 医用级标准制造，添加色素后不影响屏障性能。无粉、无乳胶，敏感肤质同样适用。',
        },
      ],
    },
  },
  {
    slug: 'nitrile-gloves-vs-vinyl-gloves-which-is-right-for-you',
    title: {
      en: 'Nitrile Gloves vs Vinyl Gloves: Which is Right for You?',
      zh: '丁腈手套 vs PVC 手套：如何选择？',
    },
    excerpt: {
      en: 'Understand the practical differences between vinyl and nitrile disposable gloves by durability, comfort, and cost.',
      zh: '从耐用性、舒适度和成本角度，了解 PVC 与丁腈一次性手套的实际差异。',
    },
    category: 'business-development',
    author: { en: 'Business Development', zh: '商务拓展' },
    publishedAt: '2025-07-29T00:00:00Z',
    coverImage: { src: '/images/news/nitrile-vs-vinyl.webp', alt: 'Nitrile vs vinyl' },
    body: {
      en: [
        {
          type: 'p',
          text: 'Nitrile and vinyl are the two most common latex-free glove materials. Each has distinct advantages depending on application, budget, and user sensitivity.',
        },
        { type: 'h2', text: 'Nitrile advantages' },
        {
          type: 'ul',
          items: [
            'Superior puncture resistance',
            'Better chemical resistance',
            'Better fit and tactile sensitivity',
            'Latex-allergy safe',
          ],
        },
        { type: 'h2', text: 'Vinyl advantages' },
        {
          type: 'ul',
          items: [
            'Lower cost per glove',
            'Suitable for short-duration, low-risk tasks',
            'Food handling compliance',
          ],
        },
      ],
      zh: [
        {
          type: 'p',
          text: '丁腈与 PVC 是两种最常见的无乳胶手套材质。两者根据应用、预算和用户敏感度各有优势。',
        },
        { type: 'h2', text: '丁腈手套优势' },
        {
          type: 'ul',
          items: [
            '更佳的抗穿刺性',
            '更强的耐化学性',
            '更贴合且触觉灵敏',
            '适合乳胶过敏人群',
          ],
        },
        { type: 'h2', text: 'PVC 手套优势' },
        {
          type: 'ul',
          items: [
            '单只成本更低',
            '适合短时、低风险作业',
            '符合食品接触合规要求',
          ],
        },
      ],
    },
  },
  {
    slug: 'understanding-medical-gloves-key-differences-between-exam-and-surgical-varieties',
    title: {
      en: 'Understanding the Sterility of Nitrile Gloves: What You Need to Know',
      zh: '丁腈手套的灭菌等级：您需要了解的关键信息',
    },
    excerpt: {
      en: "Are nitrile gloves sterile? A crucial query in healthcare. INTCO's new sterile nitrile gloves set high standards.",
      zh: '丁腈手套灭菌了吗？这在医疗场景中至关重要。INTCO 新款无菌丁腈手套确立了高标准。',
    },
    category: 'quality',
    author: { en: 'Quality Team', zh: '质量团队' },
    publishedAt: '2025-07-28T00:00:00Z',
    coverImage: { src: '/images/news/sterile-nitrile.webp', alt: 'Sterile nitrile gloves' },
    body: {
      en: [
        {
          type: 'p',
          text: 'Sterility is a critical distinction in medical glove selection. Non-sterile examination gloves suit most clinical examinations, while sterile gloves are required for surgical and invasive procedures.',
        },
        { type: 'h2', text: 'Sterilization method' },
        {
          type: 'p',
          text: 'BASIC Medical sterile nitrile gloves are sterilized via gamma irradiation, achieving a sterility assurance level of 10⁻⁶. Packaging is validated for sterile barrier maintenance up to the expiration date.',
        },
      ],
      zh: [
        {
          type: 'p',
          text: '灭菌等级是医用手套选购的关键区分点。非无菌检查手套适合多数临床检查，而手术与有创操作必须使用无菌手套。',
        },
        { type: 'h2', text: '灭菌方式' },
        {
          type: 'p',
          text: 'BASIC Medical 无菌丁腈手套采用伽马射线灭菌，达到 10⁻⁶ 的无菌保证水平。包装通过验证，确保至失效日期前维持无菌屏障。',
        },
      ],
    },
  },
]
