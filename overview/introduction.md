---
outline: false
---

# معرفی

<DocTabs :tabs="[{ id: 'intro', label: 'معرفی' }, { id: 'install', label: 'نصب' }]">

<template #intro>

NestJS یک فریم‌ورک برای ساخت برنامه‌های سمت سرور با Node.js است که به ساختار منظم، توسعه‌پذیری و نگهداری آسان پروژه کمک می‌کند.

## ویژگی‌های اصلی

- پشتیبانی از TypeScript و JavaScript
- معماری ماژولار (Modular Architecture)
- تزریق وابستگی (Dependency Injection)
- استفاده از Express به‌صورت پیش‌فرض و پشتیبانی از Fastify
- ترکیب مفاهیم OOP، Functional Programming و Functional Reactive Programming

## فلسفه

هدف NestJS ارائه معماری مشخص برای ساخت برنامه‌هایی است که قابل تست (Testable)، مقیاس‌پذیر (Scalable)، دارای [وابستگی کم (Loosely Coupled)](/concepts/loosely-coupled) و قابل نگهداری (Maintainable) باشند.

معماری آن تا حد زیادی از Angular الهام گرفته شده است.

</template>

<template #install>

ابتدا Nest CLI را نصب کنید:

```bash
npm install -g @nestjs/cli
```

سپس پروژه جدید بسازید:

```bash
nest new project-name
```

</template>

</DocTabs>

## منبع

[مستندات رسمی NestJS](https://docs.nestjs.com/)
