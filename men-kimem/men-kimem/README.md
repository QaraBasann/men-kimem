# Mən Kiməm? — IT sahə seçimi platforması

PRD-yə əsasən hazırlanmış MVP: AI (Google Gemini) ilə söhbət, IT sahə tövsiyəsi,
yol xəritəsi, resurslar və qeydiyyatlı istifadəçilər üçün nəticə saxlama.

**Stack:** Next.js (frontend + backend eyni yerdə) + Google Gemini API + Supabase
(qeydiyyat/giriş + verilənlər bazası) — hamısı tam pulsuz təbəqədə (free tier) işləyir.

---

## 1. Supabase quraşdırılması (qeydiyyat + verilənlər bazası üçün)

1. https://supabase.com ünvanında pulsuz hesab aç, **New Project** yarat.
2. Layihə yaranandan sonra sol menyudan **SQL Editor**-a keç, bu repodakı
   `supabase-quraşdırma.sql` faylının içindəkiləri kopyala-yapışdır və **Run** et.
   (Bu, `neticeler` cədvəlini və təhlükəsizlik qaydalarını yaradır ki, hər istifadəçi
   yalnız öz nəticələrini görə bilsin.)
3. **Project Settings → API** bölməsinə keç, bu 2 dəyəri kopyala:
   - `Project URL`
   - `anon public` açarı

   Bunlar `.env.local` faylında lazım olacaq (aşağıda göstərilib).
4. **Authentication → Email** bölməsində "Confirm email" aktivdirsə, istifadəçilər
   qeydiyyatdan sonra e-poçtlarını təsdiqləməli olacaqlar (default davranış, saxlaya bilərsən).

## 2. Gemini API açarı

Artıq API açarın var. Onu heç vaxt koda birbaşa yazma — yalnız `.env.local` (yerli test
üçün) və Vercel-in "Environment Variables" bölməsinə (canlıya çıxanda) əlavə et.

## 3. Yerli test (öz kompüterində)

```bash
npm install
cp .env.example .env.local
# .env.local faylını aç və 3 dəyəri doldur:
#   GEMINI_API_KEY, NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_ANON_KEY
npm run dev
```

Brauzerdə `http://localhost:3000` aç.

## 4. GitHub-a yükləmə

```bash
git init
git add .
git commit -m "İlk versiya"
git branch -M main
git remote add origin https://github.com/İSTİFADƏÇİ_ADIN/men-kimem.git
git push -u origin main
```

(GitHub-da əvvəlcə boş bir repository yaratmalısan: github.com/new)

## 5. Vercel-də deploy (tam pulsuz, hər kəs baxa bilər)

1. https://vercel.com ünvanına GitHub hesabınla daxil ol.
2. **Add New → Project** → GitHub repository-ni (`men-kimem`) seç → **Import**.
3. **Environment Variables** bölməsində 3 dəyəri əlavə et:
   - `GEMINI_API_KEY`
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
4. **Deploy** düyməsinə bas. 1-2 dəqiqəyə sayt hazır olacaq və
   `https://men-kimem-xxxx.vercel.app` kimi bir link alacaqsan — bunu istənilən adam
   brauzerdə açıb istifadə edə bilər, tam pulsuz.
5. İstəsən sonra **Settings → Domains**-dan öz domenini (məs. `menkimem.az`) bağlaya
   bilərsən (domen özü adətən pullu olur, Vercel-in hostinqi pulsuz qalır).

## Layihə strukturu

```
app/
  page.js            → ana səhifə
  chat/page.js        → AI söhbət ekranı
  giris/page.js        → giriş
  qeydiyyat/page.js    → qeydiyyat
  profil/page.js       → saxlanılmış nəticələr (giriş tələb edir)
  api/chat/route.js    → Gemini API-ni çağıran backend
  api/save-result/route.js → nəticəni Supabase-ə yazan backend
lib/
  gemini.js            → Gemini üçün sistem prompt + JSON strukturu
  supabaseClient.js     → Supabase brauzer client-i
components/
  Header.js, ResultView.js
supabase-quraşdırma.sql → verilənlər bazası cədvəli üçün SQL
```

## Növbəti addımlar (PRD-dəki "Post-MVP" bölməsi)

- İngilis/rus dili dəstəyi
- Progress tracking dashboard
- CV analiz funksiyası
- Maaş/bazar statistikası

Bunları istədiyin vaxt əlavə etməyimi de, mövcud struktura uyğun quraram.
