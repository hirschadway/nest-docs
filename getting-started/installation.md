---
outline: false
---

# راه‌اندازی پروژه

<DocTabs :tabs="[{ id: 'install', label: 'نصب و ایجاد پروژه' }]">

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

سپس پروژه جدید بسازید:

```bash
nest new project-name
```

[مستندات رسمی NestJS](https://docs.nestjs.com/first-steps)

</template>

</DocTabs>
