# رحلة البيانات عبر الإنترنت — تطبيق تفاعلي لطلاب CS50x

تطبيق ويب تفاعلي باللغة العربية مصمم للعرض المباشر عبر **Zoom** وللمراجعة الذاتية لطلاب **CS50x**، يشرح رحلة البيانات خطوةً بخطوة بدءاً من كتابة عنوان URL في المتصفح وحتى رسم الصفحة على الشاشة، مع **أسئلة اختيار من متعدد تفاعلية عقب كل فقرة**.

## المراحل التفاعلية المشمولة
1. **تحليل الرابط (`URL Parsing`)** — تفكيك `Protocol`, `Domain`, `Port`, `Path`, `Query`.
2. **استعلام `DNS`** — مقارنة تفاعلية بين الزيارة الأولى (`Root → TLD → Authoritative`) والزيارة المخزنة (`Cache Hit`).
3. **المصافحة الثلاثية (`TCP 3-Way Handshake`)** — محاكاة `SYN` ← `SYN-ACK` ← `ACK` وحالة القناة.
4. **تغليف البيانات (`Encapsulation & Headers`)** — عارض الأشعة السينية لطبقات `HTTP`, `TCP Segment`, `IP Packet`, `Ethernet Frame`.
5. **عبور الموجّهات (`Router Hops`)** — مراقبة ثبات `Src/Dst IP` وتغيّر `Src/Dst MAC` ونقصان `TTL` في كل قفزة.
6. **الخادم الخلفي (`Backend & HTTP`)** — مسار الطلب عبر `Web Server` ← `Flask (Python)` ← `SQL Database` ورموز الحالة (`200`, `404`, `500`).
7. **بناء الصفحة في المتصفح (`Frontend & Rendering`)** — مراحل `DOM`, `CSSOM`, `Render Tree`, `Paint`, وتنفيذ `JavaScript`.
8. **الملخص والتحدي الشامل (`Recap & Finale Quiz`)** — لوحة النقاط الإجمالية للفصل وأسئلة السيناريو الختامية.

## التشغيل المحلي (أثناء محاضرة Zoom)

```bash
npm install
npm run dev
```

## البناء للنشر العام (GitHub Pages / Vercel / Netlify / Cloudflare Pages)

```bash
npm run build
```

ينتج مجلد `dist/` جاهز للرفع المباشر على أي خدمة استضافة مواقع ساكنة (Static Hosting) بدون الحاجة لأي خادم خلفي.
