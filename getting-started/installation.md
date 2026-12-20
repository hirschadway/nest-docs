---
outline: false
---

# راه‌اندازی پروژه

<DocTabs :tabs="[{ id: 'install', label: 'نصب و ایجاد پروژه' }, { id: 'observe', label: 'NestJS Observe' }, { id: 'agents', label: 'Coding Agents' }, { id: 'structure', label: 'ساختار اولیه پروژه' }, { id: 'errors', label: 'خطاهای راه‌اندازی' }]">

<template #install>

## پیش‌نیازها (Prerequisites)

قبل از نصب NestJS، مطمئن شوید [Node.js](https://nodejs.org/) نصب شده است.

- اجرای برنامه: نسخه 20.19 یا بالاتر (در شاخه 22، حداقل 22.12).
- دستورات تولید پروژه و کد در Nest CLI: نسخه 22.22.3+، 24.15+ یا 26+ طبق مستندات رسمی.
- پیشنهاد: آخرین نسخه Active LTS که هر دو شرط را برآورده کند.

بررسی نسخه‌های نصب‌شده:

```bash
node -v
npm -v
```

[منبع رسمی پیش‌نیازها](https://docs.nestjs.com/first-steps#prerequisites)

## نصب و ایجاد پروژه

ابتدا Nest CLI را نصب کنید:

```bash
npm install -g @nestjs/cli
```

در این مستندات و پروژه‌ها از **ESM (ECMAScript Modules)** به‌عنوان سیستم ماژول استفاده می‌کنیم، نه CommonJS. برای ایجاد پروژه با ESM:

```bash
nest new project-name --type esm
```

## انتخاب Fastify

در این مستندات از Fastify به‌جای Express استفاده می‌کنیم. پس از ایجاد پروژه، Adapter را نصب کنید:

```bash
npm install @nestjs/platform-fastify
```

فایل `main.ts` را مطابق تب ساختار اولیه پروژه تنظیم کنید. پس از جایگزینی Adapter می‌توانید وابستگی Express را حذف کنید:

```bash
npm uninstall @nestjs/platform-express
```

[مستندات رسمی Fastify](https://docs.nestjs.com/techniques/performance)

[مستندات رسمی NestJS](https://docs.nestjs.com/first-steps)

</template>

<template #observe>

## نظارت بر برنامه (NestJS Observe)

سرویس رسمی NestJS برای مشاهده درخواست‌ها، خطاها، Background Jobs و Distributed Tracing است.

هنگام ایجاد پروژه، CLI امکان نصب SDK را فراهم می‌کند. در حالت پیش‌فرض فعال است، اما تا اتصال پروژه به سرویس، داده‌ای ارسال نمی‌کند.

```bash
nest new project-name --type esm --observe
nest new project-name --type esm --no-observe
```

برای اتصال پروژه در آینده:

```bash
npx @nestjs/observe link
```

پس از تأیید اتصال در مرورگر، اطلاعات اتصال در فایل `.env` ذخیره می‌شوند. این فایل نباید در Git ثبت شود.

[مستندات رسمی Observe](https://docs.nestjs.com/first-steps#setup)

</template>

<template #agents>

## دستیارهای برنامه‌نویسی (Coding Agents)

Nest CLI دستورالعمل‌های `AGENTS.md` و مهارت‌های رسمی NestJS را برای Codex، Cursor و Claude Code فراهم می‌کند تا دستیارها از الگوهای مناسب فریم‌ورک استفاده کنند.

برای ایجاد پروژه بدون مهارت‌ها:

```bash
nest new project-name --type esm --skip-skills
```

برای افزودن یا به‌روزرسانی مهارت‌ها در پروژه موجود:

```bash
npx @nestjs/skills@latest add
```

[مستندات رسمی Coding Agents](https://docs.nestjs.com/first-steps#coding-agents)

</template>

<template #structure>

## ساختار اولیه پروژه

```text
src/
├── app.controller.spec.ts
├── app.controller.ts
├── app.module.ts
├── app.service.ts
└── main.ts
```

| فایل | وظیفه |
| --- | --- |
| `app.controller.ts` | دریافت درخواست‌ها |
| `app.controller.spec.ts` | تست واحد Controller |
| `app.module.ts` | ماژول ریشه |
| `app.service.ts` | منطق سرویس |
| `main.ts` | نقطه ورود برنامه |

## نقطه ورود برنامه

```typescript
import { NestFactory } from '@nestjs/core';
import { FastifyAdapter, type NestFastifyApplication } from '@nestjs/platform-fastify';
import { AppModule } from './app.module.js';

async function bootstrap() {
  const app = await NestFactory.create<NestFastifyApplication>(AppModule, new FastifyAdapter());
  await app.listen(process.env.PORT ?? 3000);
}

await bootstrap();
```

در ESM از import/export استفاده می‌کنیم و در importهای نسبی این مثال، پسوند فایل خروجی `.js` را می‌نویسیم، حتی اگر فایل منبع TypeScript باشد. متد `create()` نمونه برنامه را ایجاد می‌کند و `listen()` سرور HTTP را راه‌اندازی می‌کند.

[منبع رسمی](https://docs.nestjs.com/first-steps#setup)

</template>

<template #errors>

## مدیریت خطای راه‌اندازی

اگر ایجاد برنامه ناموفق باشد، NestJS به‌صورت پیش‌فرض پردازش را با کد خروج ۱ خاتمه می‌دهد.

با تنظیم `abortOnError: false` می‌توان خطا را دریافت و مدیریت کرد:

```typescript
import { NestFactory } from '@nestjs/core';
import { FastifyAdapter, type NestFastifyApplication } from '@nestjs/platform-fastify';
import { AppModule } from './app.module.js';

async function bootstrap() {
  try {
    const app = await NestFactory.create<NestFastifyApplication>(AppModule, new FastifyAdapter(), {
      abortOnError: false,
    });
    await app.listen(process.env.PORT ?? 3000);
  } catch (error) {
    console.error('Application startup failed:', error);
    process.exitCode = 1;
  }
}

await bootstrap();
```

این تنظیم برای مدیریت خطای ایجاد برنامه است و جایگزین Exception Filters برای خطاهای درخواست‌های HTTP نیست.

[منبع رسمی](https://docs.nestjs.com/first-steps#setup)

</template>

</DocTabs>
