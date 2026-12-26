/* =====================================================
   Data Reinvent — Article Data
   -----------------------------------------------------
   Single source of truth for the Insights cards on the
   homepage. script.js (see initArticles) renders the
   grid and pagination from this array.

   TO PUBLISH A NEW ARTICLE:
     1. Build the article's own HTML page as usual
        (copy an existing one, e.g. excel-lambda-functions.html).
     2. Add one object below with that page's metadata.
   No edits to index.html are needed — the grid and page
   count update automatically, 6 cards per page.

   thumbnail.type must match a key in THUMBNAIL_RENDERERS
   (script.js). thumbnail.colors is a [from, to] gradient
   pair. Reuse a type, or add a new one, as needed.
   type: 'image' renders a real photo/screenshot instead —
   set thumbnail.src (and optionally thumbnail.alt) rather
   than colors.
===================================================== */

const ARTICLES = [
  {
    id: 'org-chart-python-in-excel',
    href: 'สร้างผังองค์กรด้วย-python-in-excel.html',
    category: 'Excel',
    title: 'สร้างผังองค์กรด้วย Python in Excel',
    description: 'วันนี้เราจะมาสร้างผังองค์กรจากตารางพนักงานด้วย Python in Excel กันครับ',
    author: 'Reinvent Data',
    readTime: 'อ่าน 10 นาที',
    publishDate: '2026-12-26',
    thumbnail: { type: 'image', src: 'Org Chart with Python.png', alt: 'สร้างผังองค์กรด้วย Python in Excel' }
  },
  {
    id: 'records-power-query',
    href: 'ทำความรู้จัก-records-ใน-power-query.html',
    category: 'Excel',
    title: 'ทำความรู้จัก Records ใน Power Query',
    description: 'วันนี้เราจะมาคุยกันเรื่อง Record ใน Power Query กันครับ',
    author: 'Reinvent Data',
    readTime: 'อ่าน 8 นาที',
    publishDate: '2026-12-25',
    thumbnail: { type: 'image', src: 'Working with Records.png', alt: 'ทำความรู้จัก Records ใน Power Query' }
  },
  {
    id: 'create-skill-md',
    href: 'สร้าง-skill-md.html',
    category: 'AI',
    title: 'สร้าง SKILL.md',
    description: 'วันนี้เราจะมาคุยกันเรื่อง SKILL.md ของ Claude กันครับ',
    author: 'Reinvent Data',
    readTime: 'อ่าน 15 นาที',
    publishDate: '2026-11-15',
    thumbnail: { type: 'image', src: 'Skill for Claude.png', alt: 'สร้าง SKILL.md' }
  },
  {
    id: 'row-level-security-rls-ep-2',
    href: 'ทำความรู้จักกับ-row-level-security-rls-ep-2.html',
    category: 'Power BI',
    title: 'ทำความรู้จักกับ Row level security (RLS) EP.2',
    description: 'ในบทความที่แล้วเราพูดถึง Static RLS เราจะพูดถึงสิ่งที่เรียกว่า Dynamic RLS กันครับ',
    author: 'Reinvent Data',
    readTime: 'อ่าน 15 นาที',
    publishDate: '2026-10-22',
    thumbnail: { type: 'image', src: 'Dynamic RLS.png', alt: 'ทำความรู้จักกับ Row level security (RLS) EP.2' }
  },
  {
    id: 'excel-formula-all-sheets-at-once',
    href: 'ใส่สูตร-excel-ทีเดียวได้ทุกหน้าพร้อมกัน.html',
    category: 'Excel',
    title: 'ใส่สูตร Excel ทีเดียวได้ทุกหน้าพร้อมกัน',
    description: 'สมมุติเรามี Excel หลาย Sheet และเป็นข้อมูล Report ประเภทเดียวกัน และเป็นไปได้ไหมครับที่จะสามารถใส่สูตรทุกหน้าพร้อมกัน? เช่น สูตร SUM',
    author: 'Reinvent Data',
    readTime: 'อ่าน 2 นาที',
    publishDate: '2026-10-12',
    thumbnail: { type: 'image', src: 'SUM One Shot.png', alt: 'ใส่สูตร Excel ทีเดียวได้ทุกหน้าพร้อมกัน' }
  },
  {
    id: 'power-bi-export-pdf-email-power-automate',
    href: 'export-รายงาน-power-bi-เป็น-pdf-แล้วส่ง-email-อัตโนมัติด้วย-power-automate.html',
    category: 'Power BI',
    title: 'Export รายงาน Power BI เป็น PDF แล้วส่ง Email อัตโนมัติด้วย Power Automate',
    description: 'เทคนิคใช้ Power Automate สั่ง Export รายงาน Power BI เป็น PDF พร้อมกรองข้อมูล แล้วส่งเข้า Email',
    author: 'Reinvent Data',
    readTime: 'อ่าน 7 นาที',
    publishDate: '2026-10-11',
    thumbnail: { type: 'image', src: 'Export BI PDF.png', alt: 'Export รายงาน Power BI เป็น PDF แล้วส่ง Email อัตโนมัติด้วย Power Automate' }
  },
  {
    id: 'claude-in-excel-super-vlookup',
    href: 'ใช้-claude-in-excel-สร้างสูตร-super-vlookup-เหนือชั้น.html',
    category: 'Excel',
    title: 'ใช้ Claude in Excel สร้างสูตร Super Vlookup เหนือชั้น',
    description: 'ปกติ เราเคยใช้ Excel น่าจะคุ้นเคยกับสูตรที่ใช้ Match ข้อมูล ไม่ว่าจะเป็น VLOOKUP, INDEX+MATCH หรือ XLOOKUP  แต่ข้อเสียก็คือ....',
    author: 'Reinvent Data',
    readTime: 'อ่าน 8 นาที',
    publishDate: '2026-10-08',
    thumbnail: { type: 'image', src: 'JACCARD.png', alt: 'ใช้ Claude in Excel สร้างสูตร Super Vlookup เหนือชั้น' }
  },
  {
    id: 'excel-apostrophe-character',
    href: 'อักขระคล้าย-apostrophe-ที่กวนใจ.html',
    category: 'Excel',
    title: 'อักขระคล้าย apostrophe ที่กวนใจ',
    description: 'โพสต์นึงใน Excel Group ถามคำถามสั้นๆ แค่นี้เลย "จะลบ (\') ข้างหน้าอย่างไร?"',
    author: 'Reinvent Data',
    readTime: 'อ่าน 2 นาที',
    publishDate: '2026-10-05',
    thumbnail: { type: 'image', src: 'apostrophe.png', alt: 'อักขระคล้าย apostrophe ที่กวนใจ' }
  },
  {
    id: 'azure-maps-ep-1-flood-data-power-bi',
    href: 'azure-maps-ep-1-plot-ข้อมูลน้ำท่วมแสดงบน-power-bi.html',
    category: 'Power BI',
    title: 'Azure Maps EP.1 - Plot ข้อมูลน้ำท่วมแสดงบน Power BI',
    description: 'วันที่ 26-28 กันยายน 2569 ที่ผ่านมา ....... หลายคนคงได้เจอกับน้ำท่วมครั้งใหญ่อีกครั้ง โดยเฉพาะคนกรุงเทพฯ',
    author: 'Reinvent Data',
    readTime: 'อ่าน 8 นาที',
    publishDate: '2026-10-04',
    thumbnail: { type: 'image', src: 'Azure Maps.png', alt: 'Azure Maps EP.1 - Plot ข้อมูลน้ำท่วมแสดงบน Power BI' }
  },
  {
    id: 'trend-line',
    href: 'ว่ากันเรื่องของ-trend-line.html',
    category: 'DAX',
    title: 'ว่ากันเรื่องของ Trend line',
    description: 'โดยปกติ ในงาน Report ที่ทำกราฟเกี่ยวกับ Forecast ดูแนวโน้มอนาคตข้างหน้าว่าจะมีทิศทางอย่างไร',
    author: 'Reinvent Data',
    readTime: 'อ่าน 8 นาที',
    publishDate: '2026-09-30',
    thumbnail: { type: 'image', src: 'Trendline.png', alt: 'ว่ากันเรื่องของ Trend line' }
  },
  {
    id: 'excel-filter-function',
    href: 'สูตร-excel-ที่ผมอยากให้ทุกคนรู้จัก-filter.html',
    category: 'Excel',
    title: 'สูตร Excel ที่ผมอยากให้ทุกคนรู้จัก... FILTER',
    description: 'และเป็นหนึ่งในสูตร Excel ที่ผมชอบมากด้วยครับ',
    author: 'Reinvent Data',
    readTime: 'อ่าน 8 นาที',
    publishDate: '2026-09-25',
    thumbnail: { type: 'image', src: 'FILTER.png', alt: 'สูตร Excel ที่ผมอยากให้ทุกคนรู้จัก... FILTER' }
  },
  {
    id: 'ytd-yoy-cumulative-dax',
    href: 'ytd-และ-yoy-cumulative-จะต้องเขียน-dax-อย่างไรนะ.html',
    category: 'Power BI',
    title: 'YTD และ YoY Cumulative - จะต้องเขียน DAX อย่างไรนะ?',
    description: 'วันนี้ก็จะมาแชร์เทคนิคการคำนวณ DAX บน Power BI ที่เป็นที่นิยม นั่นก็คือ YTD และ YoY Cumulative',
    author: 'Reinvent Data',
    readTime: 'อ่าน 6 นาที',
    publishDate: '2026-09-20',
    thumbnail: { type: 'image', src: 'YTD and YoY.png', alt: 'YTD และ YoY Cumulative - จะต้องเขียน DAX อย่างไรนะ?' }
  },
  {
    id: 'microsoft-copilot-community-mvp',
    href: 'ความทรงจำประทับใจใน-microsoft-copilot-community-และเจตจำนงแห่ง-mvp.html',
    category: 'Excel',
    title: 'ความทรงจำประทับใจใน Microsoft Copilot Community และเจตจำนงแห่ง MVP',
    description: 'เมื่อตอนเย็น วันที่ 24 กรกฎาคม ผมได้เช็ค Email ส่วนตัว เพิ่งเห็นว่าตัวเองได้รับคัดเลือกเป็น Speaker',
    author: 'Reinvent Data',
    readTime: 'อ่าน 6 นาที',
    publishDate: '2026-09-13',
    thumbnail: { type: 'image', src: 'Will of MVP.png', alt: 'ความทรงจำประทับใจใน Microsoft Copilot Community และเจตจำนงแห่ง MVP' }
  },
  {
    id: 'excel-shortcut-keys-6',
    href: 'คีย์ลัด-excel-มีเป็นร้อย-แต่ผมใช้จริงแค่-6-ตัว.html',
    category: 'Excel',
    title: 'คีย์ลัด Excel มีเป็นร้อย… แต่ผมใช้จริงแค่ 6 ตัว!!',
    description: 'ตัวคีย์ลัด Excel มีจำนวนมากเป็นหลายร้อยๆ คำสั่ง แต่เชื่อไหมครับคีย์ที่ผมใช้เป็นประจำ มีเพียงแค่ 6 ตัวเท่านั้น',
    author: 'Reinvent Data',
    readTime: 'อ่าน 4 นาที',
    publishDate: '2026-09-09',
    thumbnail: { type: 'image', src: 'Shortcut Key Excel.png', alt: 'คีย์ลัด Excel มีเป็นร้อย… แต่ผมใช้จริงแค่ 6 ตัว!!' }
  },
  {
    id: 'inactive-relationship',
    href: 'เส้นประปริศนา-เรื่องราวของ-inactive-relationship.html',
    category: 'Power BI',
    title: '"เส้นประปริศนา" เรื่องราวของ Inactive Relationship',
    description: 'วันหนึ่งมีคนที่ใช้ Report แล้วเดินมาถามว่า...  "ขอดูทั้ง ยอดขาย และ ยอดคืนเงิน แยกตามเดือนและปีในตารางเดียวกันได้ไหม?"',
    author: 'Reinvent Data',
    readTime: 'อ่าน 6 นาที',
    publishDate: '2026-09-08',
    thumbnail: { type: 'image', src: 'Inactive Relationship.png', alt: '&quot;เส้นประปริศนา&quot; เรื่องราวของ Inactive Relationship' }
  },
  {
    id: 'row-level-security-rls',
    href: 'ทำความรู้จักกับ-row-level-security-rls.html',
    category: 'Power BI',
    title: 'ทำความรู้จักกับ Row level security (RLS)',
    description: 'การกำหนดสิทธิการเห็นข้อมูลของผู้ใช้งานแต่ละคนด้วย Static RLS',
    author: 'Reinvent Data',
    readTime: 'อ่าน 12 นาที',
    publishDate: '2026-09-07',
    thumbnail: { type: 'image', src: 'RLS.png', alt: 'ทำความรู้จักกับ Row level security (RLS)' }
  },
  {
    id: 'implicit-vs-explicit-measure-power-bi-ep-2',
    href: 'การคำนวณ-implicit-vs-explicit-measure-บน-power-bi-ep-2.html',
    category: 'Power BI',
    title: 'การคำนวณ Implicit VS Explicit Measure บน Power BI - EP.2',
    description: 'ต่อจาก EP แรกที่พูดถึงความแตกต่างของ Implicit Measure และ Explicit Measure',
    author: 'Reinvent Data',
    readTime: 'อ่าน 5 นาที',
    publishDate: '2026-09-04',
    thumbnail: { type: 'image', src: 'Implicit VS Explicit Measure.jpg', alt: 'การคำนวณ Implicit VS Explicit Measure บน Power BI - EP.2' }
  },
  {
    id: 'dynamic-list-power-query',
    href: 'จัดการข้อมูลแบบ-dynamic-ด้วย-list-บน-power-query.html',
    category: 'Excel',
    title: 'จัดการข้อมูลแบบ Dynamic ด้วย List บน Power Query',
    description: 'รู้จักเรื่อง "List" โครงสร้างข้อมูลเรามีความยืดหยุ่นและพร้อมรับมือกับการเปลี่ยนแปลงของข้อมูลได้ดียิ่งขึ้น',
    author: 'Reinvent Data',
    readTime: 'อ่าน 12 นาที',
    publishDate: '2026-09-03',
    thumbnail: { type: 'image', src: 'List Comprehension.jpg', alt: 'จัดการข้อมูลแบบ Dynamic ด้วย List บน Power Query' }
  },
  {
    id: 'dynamic-field-parameter-power-bi',
    href: 'ปรับเปลี่ยนมิติมุมมองข้อมูลแบบ-dynamic-ด้วย-field-parameter.html',
    category: 'Power BI',
    title: 'ปรับเปลี่ยนมิติมุมมองข้อมูลแบบ Dynamic ด้วย Field Parameter',
    description: 'เปลี่ยน Visual เดียวให้ตอบได้หลายคำถาม ด้วย Field Parameter',
    author: 'Reinvent Data',
    readTime: 'อ่าน 9 นาที',
    publishDate: '2026-10-22',
    thumbnail: { type: 'image', src: 'Field Parameter.jpg', alt: 'ปรับเปลี่ยนมิติมุมมองข้อมูลแบบ Dynamic ด้วย Field Parameter' }
  },
  {
    id: 'power-bi-pro-license-check',
    href: 'วิธีเช็คง่ายๆว่าเรามี-power-bi-pro-license-หรือเปล่า.html',
    category: 'Power BI',
    title: 'วิธีเช็คง่ายๆว่าเรามี Power BI Pro License หรือเปล่า?',
    description: 'หลายคนอาจจะสงสัยว่า  Power BI บนเครื่องเราเป็น  License แบบ Pro หรือเปล่า?',
    author: 'Reinvent Data',
    readTime: 'อ่าน 3 นาที',
    publishDate: '2026-08-28',
    thumbnail: { type: 'image', src: 'Check Power BI License.jpg', alt: 'วิธีเช็คง่ายๆว่าเรามี Power BI Pro License หรือเปล่า?' }
  },
  {
    id: 'beyond-pl-300-dax-for-humans',
    href: 'แชร์สไลด์-beyond-pl-300-the-definitive-guide-to-dax-for-humans.html',
    category: 'Power BI',
    title: 'แชร์สไลด์ "Beyond PL - 300: The Definitive Guide to DAX for Humans"',
    description: 'แชร์สไลด์ที่ไปพูดในงาน DATA DAY – STUDY GROUP 2026',
    author: 'Reinvent Data',
    readTime: 'อ่าน 5 นาที',
    publishDate: '2026-08-27',
    thumbnail: { type: 'image', src: 'Beyond PL-300 Slide Page.jpg', alt: 'แชร์สไลด์ "Beyond PL - 300: The Definitive Guide to DAX for Humans"' }
  },
  {
    id: 'esg-analytics-with-excel',
    href: 'esg-analytics-with-excel.html',
    category: 'Book Review',
    title: 'รีวิวหนังสือ DAX FOR HUMANS ที่ทำให้ DAX เข้าใจง่ายกว่าที่คิด',
    description: 'ไปสะดุดกับหนังสือ Power BI ปกจัดจ้านเหมือนโปสเตอร์หนัง Sci-Fi เข้าโดยบังเอิญ แล้วก็วางไม่ลงจนต้องซื้อมาเก็บไว้เอง',
    author: 'Reinvent Data',
    readTime: 'อ่าน 4 นาที',
    publishDate: '2026-10-22',
    thumbnail: { type: 'image', src: 'DAX For Human.png', alt: 'ปกหนังสือ DAX FOR HUMANS โดย Greg Deckler' }
  },
  {
    id: 'excel-variance-number-formatting',
    href: 'excel-variance-number-formatting.html',
    category: 'Excel',
    title: 'จัดรูปแบบตัวเลขผลต่างให้ "อ่านเข้าใจได้เอง" ภายในไม่กี่วินาที',
    description: 'เทคนิคผสาน TEXT กับ CONCATENATE ที่เปลี่ยนตัวเลขเทียบปีต่อปีดิบๆ ให้กลายเป็นป้ายตัวเลขพร้อมใช้งานในรายงาน โดยไม่ต้องมานั่งพิมพ์คอมม่าทีละแถว',
    author: 'Reinvent Data',
    readTime: 'อ่าน 5 นาที',
    publishDate: '2026-10-22',
    thumbnail: { type: 'image', src: 'Format Number.PNG', alt: 'ตัวอย่างการจัดรูปแบบตัวเลขความแปรปรวนใน Excel' }
  },
  {
    id: 'implicit-vs-explicit-measure-power-bi',
    href: 'การคำนวณ-implicit-vs-explicit-measure-บน-power-bi.html',
    category: 'Power BI',
    title: 'การคำนวณ Implicit VS Explicit Measure บน Power BI',
    description: 'การคำนวณทั้งสองแบบให้ "ตัวเลข" ออกมาเหมือนกัน แต่หลายคนงงกันว่า Implicit Measure และ Explicit Measure ก่อนจะอธิบายว่าจะใช้ยังไง ขออธิบายความหมายการคำนวณทั้งสองแบบก่อน',
    author: 'Reinvent Data',
    readTime: 'อ่าน 5 นาที',
    publishDate: '2026-08-27',
    thumbnail: { type: 'image', src: 'Implicit VS Explicit Measure.jpg', alt: 'การคำนวณ Implicit VS Explicit Measure บน Power BI' }
  }
];
