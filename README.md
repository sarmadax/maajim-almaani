# معجم المعاني والإعجاز البياني

<p align="center">
  <img src="public/og-image.jpg" alt="معجم المعاني والإعجاز البياني" width="600"/>
</p>

<p align="center">
  <strong>منصة معرفية وتعليمية متخصصة في اللغة العربية، مع التركيز على معاني الكلمات، الدلالات اللغوية، البلاغة، والإعجاز البياني في القرآن الكريم.</strong>
</p>

<p align="center">
  <a href="#-المميزات">المميزات</a> •
  <a href="#-التقنيات">التقنيات</a> •
  <a href="#-التركيب-والتشغيل">التركيب</a> •
  <a href="#-هيكل-المشروع">الهيكل</a> •
  <a href="#-المساهمة">المساهمة</a> •
  <a href="#-الرخصة">الرخصة</a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-16-black?logo=next.js" alt="Next.js 16"/>
  <img src="https://img.shields.io/badge/React-19-blue?logo=react" alt="React 19"/>
  <img src="https://img.shields.io/badge/TypeScript-5-blue?logo=typescript" alt="TypeScript 5"/>
  <img src="https://img.shields.io/badge/Tailwind_CSS-4-38B2AC?logo=tailwind-css" alt="Tailwind CSS 4"/>
  <img src="https://img.shields.io/badge/RTL-Supported-green" alt="RTL Supported"/>
  <img src="https://img.shields.io/badge/License-MIT-yellow" alt="MIT License"/>
</p>

---

## 🌟 المميزات

### 🎨 تصميم عصري وهوية بصرية فريدة
- **Ivory Luxury** — نظام ألوان مختار بعناية (60% خلفية، 25% أسطح، 10% أساسي، 5% تمييز)
- **Glassmorphism** — واجهات زجاجية مع `backdrop-filter`، ضبابية، وظلال ناعمة
- **خطوط عربية احترافية** — Noto Naskh Arabic للعناوين، Noto Sans Arabic للنصوص
- **دعم RTL كامل** — خصائص منطقية، اتجاه صحيح، تحسينات للتشكيل
- **وضع داكن/فاتح** — تبديل سلس مع حفظ التفضيل في `localStorage`

### 📚 محتوى تعليمي غني
- **المعجم اللغوي** — معاني الكلمات، المشتقات، المترادفات، الأضداد، الفروق اللغوية
- **الإعجاز البياني** — التشبيه، الاستعارة، الكناية، الطباق، المقابلة، الالتفات، التوكيد...
- **القرآن الكريم** — 8 سور مقررة مع الآيات، التفسير، الإعراب، ربط الكلمات بالمعجم
- **مكتبة صوتية** — 22 درساً تفسيرياً منظماً حسب السور مع مشغل صوتي متطور

### 🔍 بحث متقدم
- بحث بالكلمة، الجذر، رقم الآية، أو الموضوع
- فلاتر ديناميكية (النوع، السورة، القسم)
- اقتراحات فورية، سجل البحث الأخير
- تنقل بلوحة المفاتيح كامل

### ♿ إمكانية الوصول (Accessibility)
- تباين ألوان 4.5:1 كحد أدنى (WCAG 2.1 AA)
- تركيز مرئي واضح (`focus-visible`)
- دعم `prefers-reduced-motion`
- ترميز ARIA صحيح، تنقل بلوحة المفاتيح

---

## 🛠 التقنيات

| الطبقة | التقنية | الإصدار |
|---------|---------|---------|
| **Framework** | Next.js (App Router) | 16.5.3 |
| **Language** | TypeScript | 5.x |
| **Styling** | Tailwind CSS | 4.3.3 |
| **UI Primitives** | Radix UI | Latest |
| **Icons** | Lucide React | Latest |
| **State** | Zustand | 5.x |
| **Data Fetching** | TanStack Query | 5.x |
| **Audio** | YouTube IFrame API | Latest |
| **Deployment** | Vercel | - |

---

## 🚀 التركيب والتشغيل

### المتطلبات
- Node.js 18+
- npm / pnpm / yarn

### خطوات التركيب

```bash
# استنساخ المستودع
git clone https://github.com/USERNAME/maajim-almaani.git
cd maajim-almaani

# تركيب التبعيات
npm install

# تشغيل خادم التطوير
npm run dev
```

يفتح التطبيق على: **http://localhost:3000**

### أوامر مفيدة

```bash
npm run dev        # خادم التطوير مع Turbopack
npm run build      # بناء الإنتاج
npm run start      # تشغيل البناء الإنتاجي
npm run lint       # فحص الكود
```

---

## 📁 هيكل المشروع

```
maajim-almaani/
├── public/                 # أصول ثابتة (خطوط، أيقونات)
├── src/
│   ├── app/               # Next.js App Router
│   │   ├── (main)/        # مجموعة المسارات الرئيسية
│   │   ├── api/           # مسارات API
│   │   ├── search/        # صفحة البحث
│   │   ├── quran/         # صفحات القرآن (قيد التطوير)
│   │   ├── audio-library/ # المكتبة الصوتية (قيد التطوير)
│   │   ├── rhetoric/      # البلاغة والإعجاز (قيد التطوير)
│   │   ├── favorites/     # المفضلة (قيد التطوير)
│   │   ├── about/         # عن المشروع
│   │   ├── layout.tsx     # التخطيط الجذري
│   │   ├── page.tsx       # الصفحة الرئيسية
│   │   └── globals.css    # الأنماط العامة + Design Tokens
│   ├── components/
│   │   ├── ui/            # مكونات UI الأساسية (15+)
│   │   ├── layout/        # Header, Footer, Providers
│   │   └── features/      # مكونات مخصصة للميزات
│   ├── stores/            # Zustand stores (theme, audio, favorites)
│   ├── hooks/             # Custom React hooks
│   ├── lib/               # مكتبات مساعدة (API, storage, search)
│   ├── types/             # تعريفات TypeScript
│   └── data/              # بيانات JSON (قرآن، كلمات، دروس، فريق)
├── .github/workflows/     # CI/CD
├── tailwind.config.ts     # تكوين Tailwind
├── tsconfig.json          # تكوين TypeScript
└── next.config.ts         # تكوين Next.js
```

---

## 🧩 المكونات الأساسية (UI Components)

| المكون | الوصف |
|----------|---------|
| `GlassCard` | بطاقة زجاجية مع متغيرات (default, strong, hover) |
| `GlassButton` | أزرار: primary, secondary, ghost, destructive, glass |
| `GlassInput` / `GlassTextarea` | حقول إدخال زجاجية مع validation |
| `GlassTabs` | تبويبات قابلة للوصول |
| `SearchBox` | بحث متقدم مع اقتراحات، سجل، تنقل بلوحة المفاتيح |
| `AudioPlayer` | مشغل YouTube مخصص (سرعة، تقديم، صوت، PiP) |
| `WordCard` | عرض كلمة مع معاني، مشتقات، مترادفات، آيات |
| `VerseCard` | آية قرآنية مع ترجمة، تفسير، إجراءات |
| `LessonCard` | بطاقة درس صوتي مع مشغل مدمج |
| `DerivationTree` | شجرة مشتقات تفاعلية مع فلاتر |
| `RhetoricCard` | بطاقة فن بلاغي قابلة للطي مع أمثلة |

---

## 🎯 الصفحات المنجزة

| الصفحة | المسار | الحالة |
|---------|--------|--------|
| الرئيسية | `/` | ✅ مكتملة |
| البحث | `/search` | ✅ مكتملة |
| القرآن الكريم | `/quran` | 🚧 قيد التطوير |
| المكتبة الصوتية | `/audio-library` | 🚧 قيد التطوير |
| البلاغة والإعجاز | `/rhetoric` | 🚧 قيد التطوير |
| تفاصيل الكلمة | `/word/[id]` | 🚧 قيد التطوير |
| المفضلة | `/favorites` | 🚧 قيد التطوير |
| عن المشروع | `/about` | 🚧 قيد التطوير |

---

## 📖 المحتوى والمصادر

### الفريق (مبادرة "آية وحياة")
**المعلمات:**
- أ. منى الزلفي
- أ. عزيزة السفيني
- أ. فاطمة الطلحي
- أ. ريم القرشي
- أ. عبير الشمري

**الطالبات (18 طالبة):**
سدرة طارق القرشي، سما طلال القرشي، ميار منصور عمار، أحلام وضاح مرشد، فجر فايز السفيني، رفاء القرشي، ريماس أحمد خان، ديمة الحارثي، غادة عبدالله القرشي، غادة عبد الرحمن العتيبي، هديل محسن الرحماني، عفاف الصوفي، سامية الواصل، ماري القرشي، رنيم أحمد خان، دعاء الحارثي، غادة عبدالله القرشي، هالة العتيبي

**إشراف:** أ. آمال العربود (مديرة المدرسة)

### المصادر المعتمدة
- القرآن الكريم
- الدراسات الإسلامية – القرآن الكريم وتفسيره – التعليم الثانوي، نظام المسارات، السنة الأولى المشتركة
- التفسير الميسر، مجمع الملك فهد لطباعة المصحف الشريف، 1432هـ/2011م
- جامع البيان عن تأويل آي القرآن (تفسير الطبري)، تحقيق د. عبد الله بن عبد المحسن التركي، دار هجر
- تفسير السعدي
- تفسير ابن عثيمين
- منصة عين الإثرائية
- مصحف مدرستي
- برنامج آيات

### الدروس الصوتية (22 درساً)
من يوتيوب، تغطي السور: الفاتحة، يونس (3 مقاطع)، هود (2)، يوسف (2)، الرعد (2)، إبراهيم (2)، الحجر (2)، النحل (3)، الإسراء (4)

---

## 🤝 المساهمة

نرحب بمساهماتكم! يرجى اتباع الخطوات:

1. **Fork** المستودع
2. أنشئ فرع للميزة: `git checkout -b feature/amazing-feature`
3. Commit التغييرات: `git commit -m 'feat: add amazing feature'`
4. Push للفرع: `git push origin feature/amazing-feature`
5. افتح **Pull Request**

### معايير الكود
- TypeScript strict mode
- ESLint + Prettier
- اختبارات للوظائف الجديدة
- توثيق المكونات الجديدة

---

## 📄 الرخصة

هذا المشروع مرخص تحت **رخصة MIT** - راجع ملف [LICENSE](LICENSE) للتفاصيل.

---

## 🙏 شكر وتقدير

- **فريق مبادرة "آية وحياة"** على المحتوى العلمي القيم
- **Vercel** للاستضافة الممتازة
- **مجتمع Next.js و Tailwind CSS** للأدوات الرائعة
- **جميع المكتبات مفتوحة المصدر** المستخدمة في المشروع

---

<p align="center">
  <strong>صنع بـ ❤️ للغة العربية والقرآن الكريم</strong>
</p>

<p align="center">
  <a href="https://github.com/USERNAME/maajim-almaani/issues">الإبلاغ عن خطأ</a> •
  <a href="https://github.com/USERNAME/maajim-almaani/issues">طلب ميزة</a> •
  <a href="mailto:info@maajim-almaani.com">تواصل معنا</a>
</p>