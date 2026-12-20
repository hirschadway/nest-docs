---
outline: false
---

# معرفی و قابلیت‌ها

<DocTabs :tabs="[{ id: 'intro', label: 'معرفی' }, { id: 'features', label: 'قابلیت‌ها' }, { id: 'language', label: 'زبان برنامه‌نویسی' }, { id: 'comparison', label: 'مقایسه با Laravel' }]">

<template #intro>

NestJS یک فریم‌ورک سمت سرور مبتنی بر Node.js است که با معماری ماژولار و Dependency Injection، ساخت برنامه‌های قابل توسعه و نگهداری را ساده‌تر می‌کند.

هدف آن ساخت برنامه‌های قابل تست، مقیاس‌پذیر و دارای [وابستگی کم (Loosely Coupled)](/concepts/loosely-coupled) است. معماری آن از Angular الهام گرفته شده است.

</template>

<template #features>

- معماری ماژولار و Dependency Injection
- پشتیبانی از TypeScript و JavaScript
- ساخت REST API و GraphQL
- پشتیبانی از WebSocket و Microservices
- اعتبارسنجی، Guards، Interceptors و Exception Filters
- یکپارچه‌سازی با ORMها، صف‌ها و سیستم‌های Cache
- پشتیبانی از Express و Fastify؛ در پروژه‌های ما فقط از Fastify استفاده می‌شود.

برخلاف Laravel، بسیاری از امکانات زیرساختی با انتخاب و نصب ماژول‌های مناسب به پروژه اضافه می‌شوند.

</template>

<template #language>

NestJS با [TypeScript](https://www.typescriptlang.org/) نوشته شده و روی [Node.js](https://nodejs.org/en/) اجرا می‌شود. از هر دو زبان TypeScript و JavaScript پشتیبانی می‌کند.

طبق مستندات رسمی، برای استفاده از JavaScript ساده به دلیل استفاده NestJS از قابلیت‌های جدید زبان، به [Babel](https://babeljs.io/) نیاز است.

بیشتر مثال‌های مستندات رسمی با TypeScript نوشته شده‌اند و با گزینه تغییر زبان در بالای قطعه‌کدهای دارای این قابلیت، می‌توان نسخه JavaScript را مشاهده کرد.

در این مستندات، تمام مثال‌های برنامه‌نویسی فقط با TypeScript نوشته می‌شوند.

</template>

<template #comparison>

| موضوع | Laravel | NestJS |
| --- | --- | --- |
| زبان | PHP | TypeScript / JavaScript |
| ساختار | MVC و Service Providers | Modules، Controllers و Providers |
| تزریق وابستگی | Service Container | DI Container |
| مسیرها | فایل‌های Route و Controller | Decorators روی Controller |
| دیتابیس | Eloquent ORM | انتخاب ORM مانند TypeORM یا Prisma |
| اعتبارسنجی | Form Request و Validator | DTO و ValidationPipe |
| کنترل دسترسی | Middleware، Gates و Policies | Guards و Middleware |
| رویدادها و صف‌ها | امکانات یکپارچه فریم‌ورک | ماژول‌ها و کتابخانه‌های قابل انتخاب |
| محیط اجرا | معمولاً PHP-FPM یا Octane | پردازش ماندگار Node.js |

## تفاوت معماری

در Laravel امکانات متداول از پیش یکپارچه شده‌اند؛ در NestJS ساختار ماژولار و قراردادهای معماری مشخص هستند، اما انتخاب بسیاری از ابزارهای زیرساختی به توسعه‌دهنده واگذار می‌شود.

برای مهاجرت از Laravel، شناخت Modules، Providers، Dependency Injection و چرخه درخواست اهمیت بیشتری از یادگیری مجدد مفاهیم عمومی وب دارد.

</template>

</DocTabs>

## منابع

- [مستندات رسمی NestJS](https://docs.nestjs.com/)
- [مستندات رسمی Laravel](https://laravel.com/docs)
