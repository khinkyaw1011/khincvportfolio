# ပြုပြင်ပြောင်းလဲမှုများ (Bug Fixes) — Friendly Dev

ဒီစာရွက်စာတမ်းမှာ `http://localhost:8000/projects/3` 404 (Not Found) အမှားကို ဘာကြောင့်ဖြစ်သလဲ၊ ဘယ်လိုဖြေရှင်းခဲ့လဲဆိုတာကို ရှင်းပြထားပါတယ်။

---

## 1. အဓိက အမှား — 404 Not Found (route မှားနေခြင်း)

### ဘာဖြစ်ခဲ့လဲ
- ပရောဂျက်စာရင်းကနေ project တစ်ခုကို နှိပ်လိုက်ရင် link က `/projects/3` ကို သွားပါတယ်။
- ဒါပေမဲ့ route ဖိုင်နာမည်က `app/routes/projects/details.tsx` ဖြစ်နေလို့ ဒီဖိုင်က `/projects/details` ဆိုတဲ့ URL ကိုသာ match လုပ်ပါတယ်။ `/projects/3` ကို match လုပ်ဖို့ route မရှိလို့ **404 Not Found** ဖြစ်သွားပါတယ်။

### ဘယ်လိုဖြေရှင်းခဲ့လဲ
- `app/routes/projects/details.tsx` ကို `app/routes/projects/$id.tsx` လို့ အမည်ပြောင်းလိုက်ပါတယ်။ (`$id` ဆိုတာ React Router ရဲ့ dynamic segment ပုံစံဖြစ်ပြီး `:id` ကို ကိုယ်စားပြုပါတယ်)
- `app/routes.ts` ထဲက route ကြေညာချက်ကို ပြင်ခဲ့ပါတယ်:
  ```ts
  // အရင်က (မှား)
  route('projects/:id','./routes/projects/details.tsx'),

  // အခု (မှန်)
  route('projects/:id','./routes/projects/$id.tsx'),
  ```
- အခုဆိုရင် `/projects/3` ကို ဝင်လို့ရပြီး project id 3 ရဲ့အသေးစိတ်ကို ပြပါတယ်။

---

## 2. Type error — `./+types/details` module မတွေ့ခြင်း

### ဘာဖြစ်ခဲ့လဲ
- ဖိုင်ကို `$id.tsx` လို့ ပြောင်းလိုက်တဲ့အခါ အထဲမှာ import လုပ်ထားတဲ့ `./+types/details` ဆိုတဲ့ လမ်းကြောင်းဟောင်းကို ညွှန်ပြနေပါတယ်။ ဒီဖိုင်ဟာ React Router typegen ကနေ အလိုအလျောက် generate လုပ်တဲ့ module ဖြစ်လို့ ဖိုင်အမည်ပြောင်းပြီးနောက် မရှိတော့ပါဘူး။

### ဘယ်လိုဖြေရှင်းခဲ့လဲ
```ts
// အရင်က (မှား)
import type { Route } from './+types/details'

// အခု (မှန်)
import type { Route } from './+types/$id'
```

---

## 3. Typecheck ENOENT error — cache အဟောင်း

### ဘာဖြစ်ခဲ့လဲ
- `.react-router/` ဖိုဒါထဲမှာ ဖိုင်အမည်ဟောင်း `details.tsx` ကို ရည်ညွှန်းထားတဲ့ cache ကျန်နေခဲ့လို့ `npm run typecheck` လုပ်တဲ့အခါ "ENOENT: no such file or directory" အမှားတက်ပါတယ်။

### ဘယ်လိုဖြေရှင်းခဲ့လဲ
- `npm run typecheck` ကို ပြန်လည်လုပ်ဆောင်လိုက်တာနဲ့ `react-router typegen` က cache အသစ် ပြန်ထုတ်ပေးပါတယ်။ အခုတော့ `npx tsc --noEmit` က error 0 နဲ့ အောင်မြင်ပါတယ်။

---

## 4. Loader မှားနေခြင်း — projects list မလာခြင်း

### ဘာဖြစ်ခဲ့လဲ
`app/routes/projects/index.tsx` မှာ loader က API ရဲ့ root URL ကိုသာ fetch လုပ်နေပြီး `/projects` ကို မထည့်ထားပါဘူး:

```ts
// အရင်က (မှား) — root ကို fetch လုပ်လို့ data က {projects:[...]} အဖြစ်ပြန်လာတယ်
const res=await fetch(`${import.meta.env.VITE_API_URL}`);
const data=await res.json();
return {projects:data};  // ဒီမှာ projects က object ဖြစ်နေလို့ .map() လုပ်လို့မရဘူး
```

ဒါကြောင့် `projects` ဆိုတဲ့ variable က `Project[]` array မဟုတ်ဘဲ object တစ်ခုဖြစ်နေပြီး `.map()` လုပ်တဲ့အခါ crash ဖြစ်နိုင်ပါတယ်။

### ဘယ်လိုဖြေရှင်းခဲ့လဲ
```ts
// အခု (မှန်)
const res=await fetch(`${import.meta.env.VITE_API_URL}/projects`);
const data=await res.json();
return {projects:data};
```

---

## 5. Hardcoded URL — env variable မသုံးခြင်း

### ဘာဖြစ်ခဲ့လဲ
`app/routes/home/index.tsx` မှာ API URL ကို `http://localhost:8000/projects` လို့ တိုက်ရိုက်ရေးထားပြီး `.env` ထဲက variable ကို မသုံးထားပါဘူး။

### ဘယ်လိုဖြေရှင်းခဲ့လဲ
```ts
// အရင်က (မှား)
const res=await fetch("http://localhost:8000/projects");

// အခု (မှန်)
const res=await fetch(`${import.meta.env.VITE_API_URL}/projects`);
```

---

## 6. စာလုံးပေါင်းအမှားများ (Typos)

`app/routes/projects/$id.tsx` မှာ:

| အရင်က (မှား) | အခု (မှန်) |
|---|---|
| `'Project not fonund'` | `'Project not found'` |
| `hover:bg-bue-700` | `hover:bg-blue-700` |

- `hover:bg-bue-700` က Tailwind class မမှန်လို့ hover လုပ်တဲ့အခါ နောက်ခံအရောင်မပြောင်းပါဘူး။

---

## Env variable အကြောင်း

`.env` ဖိုင်ထဲမှာ:

```
VITE_API_URL="http://localhost:8000"
```

ဒါက မှန်ပါတယ်။ Vite က dotenv ကနေ quote တွေကို ဖယ်ပြီး `import.meta.env.VITE_API_URL` ကနေ ရယူသုံးနိုင်ပါတယ်။

**အရေးကြီး:** `.env` ဖိုင်ကို ပြောင်းလိုက်တိုင်း dev server ကို restart လုပ်ရပါမယ်။

---

## ဘယ်လို run လဲ

Terminal ၂ ခု လိုပါတယ် (port တွေ မတိုက်မိဖို့ သတိထားပါ):

```bash
# Terminal 1 — JSON server (port 8000)
npm run json-server

# Terminal 2 — React Router dev server
npm run dev
```

အခုဆိုရင် `http://localhost:8000/projects/3` ကို ဝင်ကြည့်ရင် NoteNest project ရဲ့အသေးစိတ်ကို မြင်ရမှာပါ။
