# أفق (Afaq): learn English from Arabic

**[العربية](#arabic)** | **English**

Afaq is a web app (PWA) that helps Arabic speakers learn English from level A1 to B2 through graded stories, vocabulary review and short grammar lessons. The interface is Arabic-first and designed for phones.

## Why

Many Arabic-speaking learners study on their own, on a phone, with an unreliable connection. Afaq puts reading, listening, vocabulary and grammar in one place, explained in Arabic.

## Content

| Level | Stories | Words | Grammar lessons |
|---|---|---|---|
| A1 | 100 | 600 | 12 |
| A2 | 100 | 900 | 12 |
| B1 | 100 | 1,200 | 12 |
| B2 | 100 | 1,300 | 12 |
| **Total** | **400** | **4,000** | **48** |

Each story has an Arabic translation of every paragraph and its own glossary with IPA pronunciation.

## Features

- Graded stories with tap-to-translate and text-to-speech
- Vocabulary lists with spaced repetition
- Grammar lessons with short exercises
- Reading your own material: pasted text, images and PDF files
- Offline support through a service worker
- Light and dark themes
- Optional account sync across devices (Firebase)

## Tech stack

HTML, CSS and JavaScript (single-page client), Node.js with Express, Google Gemini API, Firebase Authentication and Firestore, Vite.

## Run locally

Requires Node.js 22 or newer.

```bash
npm install
# create .env.local and add: GEMINI_API_KEY=your_key
npm run dev
```

## Project structure

| Path | Purpose |
|---|---|
| `index.html` | The application |
| `server.ts` | Server and Gemini API endpoints |
| `public/stories-*.js` | Stories for each level |
| `public/words-*.js` | Vocabulary for each level |
| `public/grammar.js` | Grammar lessons and exercises |
| `public/sw.js` | Offline caching (bump the version on every update) |

## Status and roadmap

The app is under active development. Current work:

- Reviewing Arabic translations and word meanings so they match the story context (A1 to B1 reviewed, B2 in progress)

## How it is built

Afaq is maintained by a first-year mechanical engineering student . It is developed with the help of AI tools, including Claude.

## Contributing

Bug reports and translation corrections are welcome. Please open an issue with the story title, the sentence and your suggested fix.

---

<a id="arabic"></a>

<div dir="rtl">

# أفق: تعلّم الإنجليزية بالعربية

**العربية** | **[English](#أفق-afaq-learn-english-from-arabic)**

«أفق» تطبيق ويب (PWA) يساعد الناطقين بالعربية على تعلّم الإنجليزية من A1 إلى B2، عبر قصص متدرجة ومراجعة للكلمات ودروس قواعد قصيرة. واجهته عربية ومصممة للجوال.

## لماذا؟

كثير من المتعلمين العرب يدرسون وحدهم، من الجوال، وبإنترنت ضعيف. يجمع «أفق» القراءة والاستماع والمفردات والقواعد في مكان واحد وبشرح عربي.

## المحتوى

| المستوى | القصص | الكلمات | دروس القواعد |
|---|---|---|---|
| A1 | 100 | 600 | 12 |
| A2 | 100 | 900 | 12 |
| B1 | 100 | 1200 | 12 |
| B2 | 100 | 1300 | 12 |
| **المجموع** | **400** | **4000** | **48** |

لكل قصة ترجمة عربية لكل فقرة، وقاموس خاص مع النطق بالرموز الصوتية.

## المميزات

- قصص متدرجة مع الترجمة بلمس الكلمة والاستماع للنص
- قوائم كلمات مع مراجعة متباعدة
- دروس قواعد مع تمارين قصيرة
- قراءة نصوصك الخاصة: نص ملصق أو صورة أو ملف PDF
- العمل دون اتصال
- وضع فاتح وداكن
- مزامنة اختيارية للحساب بين الأجهزة

## التقنيات

HTML وCSS وJavaScript، وخادم Node.js مع Express، وواجهة Google Gemini، وFirebase للحسابات والمزامنة، وVite.

## التشغيل محلياً

يحتاج Node.js 22 أو أحدث.

</div>

```bash
npm install
# أنشئ ملف .env.local وأضف: GEMINI_API_KEY=مفتاحك
npm run dev
```

<div dir="rtl">

## حالة المشروع

التطوير مستمر. العمل الحالي: مراجعة الترجمة العربية ومعاني الكلمات لتناسب سياق القصة (اكتملت من A1 إلى B1، وB2 قيد المراجعة).

## كيف يُبنى؟

يشرف على «أفق» طالب سنة أولى هندسة ميكانيكية ، ويطوّره بمساعدة أدوات الذكاء الاصطناعي، ومنها Claude.

## المساهمة

نرحب بالإبلاغ عن الأخطاء وتصحيحات الترجمة. افتح Issue واذكر عنوان القصة والجملة والتصحيح المقترح.

</div>
