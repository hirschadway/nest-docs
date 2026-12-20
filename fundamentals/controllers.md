---
outline: false
---

# کنترلرها (Controllers)

<DocTabs :tabs="[{ id: 'routing', label: 'معرفی و Routing' }, { id: 'request', label: 'Request و Response' }, { id: 'params', label: 'پارامترها و Query' }, { id: 'body', label: 'Body و DTO' }, { id: 'status', label: 'وضعیت و Headers' }, { id: 'module', label: 'ثبت در Module' }]">

<template #routing>

Controller درخواست HTTP را دریافت می‌کند، در صورت نیاز کار را به Service می‌سپارد و پاسخ را برمی‌گرداند. برخلاف تعریف معمول Route در Laravel، در NestJS مسیر و متد HTTP را با Decorator روی کلاس و متد مشخص می‌کنیم.

```typescript
import { Controller, Get } from '@nestjs/common';

@Controller('products')
export class ProductsController {
  @Get()
  findAll() {
    return [];
  }

  @Get('featured')
  findFeatured() {
    return [];
  }
}
```

| Decorator | مسیر نهایی |
| --- | --- |
| `@Controller('products')` + `@Get()` | GET /products |
| `@Controller('products')` + `@Get('featured')` | GET /products/featured |

نام متدهای `findAll` و `findFeatured` اختیاری است؛ Decorator تعیین می‌کند کدام درخواست به آن‌ها برسد.

| Decorator | کاربرد رایج |
| --- | --- |
| `@Get()` | خواندن |
| `@Post()` | ایجاد |
| `@Put()` | جایگزینی |
| `@Patch()` | تغییر جزئی |
| `@Delete()` | حذف |
| `@Head()` / `@Options()` | اطلاعات پاسخ / گزینه‌های ارتباطی |
| `@All()` | تمام متدهای HTTP پشتیبانی‌شده |

ساخت Controller با CLI:

```bash
nest g controller products
```

برای تولید ساختار کامل CRUD نیز می‌توان از `nest g resource products` استفاده کرد.

**نکته Fastify:** مسیر ثابت نسبت به پارامتری و wildcard اولویت دارد. wildcard در انتهای مسیر مانند `@Get('files/*')` مجاز است؛ wildcard وسط مسیر در Fastify پشتیبانی نمی‌شود. به قابلیت routing مبتنی بر `host` در Nest برای Fastify تکیه نکنید.

</template>

<template #request>

## روش استاندارد و پیشنهادی

مقدار را از متد return کنید؛ Nest پاسخ را ارسال می‌کند. اشیا و آرایه‌ها به JSON تبدیل می‌شوند و مقدارهای ساده مستقیماً به پاسخ می‌روند. متدهای `async` نیز پشتیبانی می‌شوند و Nest نتیجه Promise را دریافت می‌کند. برای Observable معمولی، پاسخ پس از تکمیل stream از آخرین مقدار آن ساخته می‌شود.

| Decorator | اطلاعات قابل دریافت |
| --- | --- |
| `@Param('id')` | پارامتر مسیر |
| `@Query('search')` | Query string |
| `@Body()` | بدنه درخواست |
| `@Headers('accept-language')` | Header درخواست |
| `@Ip()` | IP درخواست |
| `@Req()` | شیء FastifyRequest |
| `@Res()` | شیء FastifyReply |

## دسترسی مستقیم به Fastify

اگر قابلیت خاصی از Fastify لازم باشد:

```typescript
import { Controller, Get, Req, Res } from '@nestjs/common';
import type { FastifyRequest, FastifyReply } from 'fastify';

@Controller('products')
export class ProductsController {
  @Get('request-info')
  info(@Req() request: FastifyRequest) {
    return { method: request.method };
  }

  @Get('export')
  export(@Res() reply: FastifyReply) {
    return reply.code(200).send({ items: [] });
  }
}
```

در حالت `@Res()` مسئول ارسال پاسخ هستیم؛ فقط return کردن یک داده برای ارسال استاندارد کافی نیست. اگر فقط برای تغییر Header یا Cookie به شیء پاسخ نیاز داریم، از `@Res({ passthrough: true })` استفاده می‌کنیم تا Nest همچنان ارسال نتیجه را مدیریت کند.

کنترلرها به‌صورت پیش‌فرض Singleton هستند؛ اطلاعات مختص کاربر یا درخواست را در property مشترک کلاس نگه ندارید.

</template>

<template #params>

## پارامتر مسیر

برای دریافت شناسه از مسیر، مانند GET /products/12:

```typescript
import { Controller, Get, Param, ParseIntPipe, Query } from '@nestjs/common';

@Controller('products')
export class ProductsController {
  @Get()
  findAll(@Query('search') search?: string) {
    return { search: search ?? '' };
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return { id };
  }
}
```

- `@Param('id')` مقدار بخش پویا را می‌گیرد.
- `ParseIntPipe` ورودی را به عدد صحیح تبدیل می‌کند و ورودی نامعتبر را با خطای 400 رد می‌کند.
- `@Query('search')` مقدار search را از درخواست /products?search=battery می‌گیرد.
- نوشتن نوع TypeScript به‌تنهایی داده ورودی HTTP را اعتبارسنجی یا تبدیل نمی‌کند.

</template>

<template #body>

## دریافت داده و اعتبارسنجی

DTO (Data Transfer Object) شکل داده ورودی را مشخص می‌کند. برای اعتبارسنجی مبتنی بر کلاس، از کلاس واقعی استفاده می‌کنیم، زیرا Interface در زمان اجرا وجود ندارد.

```bash
npm install class-validator class-transformer
```

`create-product.dto.ts`:

```typescript
import { IsInt, IsNotEmpty, IsString, Min } from 'class-validator';

export class CreateProductDto {
  @IsString()
  @IsNotEmpty()
  name!: string;

  @IsInt()
  @Min(0)
  price!: number;
}
```

`products.controller.ts`:

```typescript
import { Body, Controller, Post, ValidationPipe } from '@nestjs/common';
import { CreateProductDto } from './create-product.dto.js';

@Controller('products')
export class ProductsController {
  @Post()
  create(
    @Body(new ValidationPipe({ whitelist: true }))
    dto: CreateProductDto,
  ) {
    return { name: dto.name, price: dto.price };
  }
}
```

درخواست POST /products با بدنه JSON دارای name و price ارسال می‌شود. `ValidationPipe` داده نامعتبر را رد می‌کند و `whitelist` فیلدهای بدون Decorator اعتبارسنجی را حذف می‌کند. DTO را با import معمولی وارد کنید تا نوع آن هنگام اجرا در دسترس باشد.

این مثال پاسخ آزمایشی است و داده را در دیتابیس ذخیره نمی‌کند. در برنامه واقعی، ذخیره‌سازی در Service انجام می‌شود.

[مستندات اعتبارسنجی](https://docs.nestjs.com/techniques/validation)

</template>

<template #status>

## وضعیت و Header پاسخ

وضعیت پیش‌فرض در Nest معمولاً 200 است؛ POST به‌صورت پیش‌فرض 201 برمی‌گرداند.

```typescript
import {
  Controller, Get, Header, HttpCode, HttpStatus, Redirect,
} from '@nestjs/common';

@Controller('products')
export class ProductsController {
  @Get('health')
  @HttpCode(HttpStatus.OK)
  @Header('Cache-Control', 'no-store')
  health() {
    return { ok: true };
  }

  @Get('docs')
  @Redirect('https://docs.nestjs.com/controllers', 302)
  docs() {}
}
```

- `@HttpCode()` وضعیت پاسخ را تعیین می‌کند.
- `@Header()` یک Header ثابت به پاسخ اضافه می‌کند.
- `@Redirect()` پاسخ تغییر مسیر HTTP ایجاد می‌کند.
- برای خطاهایی مانند پیدا نشدن محصول، از Exception مناسب مانند `NotFoundException` استفاده کنید؛ Nest وضعیت 404 را تولید می‌کند. برای پاسخ بدون محتوا (204) بدنه ارسال نکنید.

</template>

<template #module>

## ثبت Controller در Module

Nest باید Controller را از طریق یک Module بشناسد.

`products.module.ts`:

```typescript
import { Module } from '@nestjs/common';
import { ProductsController } from './products.controller.js';

@Module({
  controllers: [ProductsController],
})
export class ProductsModule {}
```

`app.module.ts`:

```typescript
import { Module } from '@nestjs/common';
import { ProductsModule } from './products/products.module.js';

@Module({
  imports: [ProductsModule],
})
export class AppModule {}
```

ساختار پیشنهادی:

```text
src/
├── app.module.ts
├── main.ts
└── products/
    ├── products.controller.ts
    └── products.module.ts
```

با ثبت ProductsModule در ماژول ریشه، مسیرهای ProductsController در برنامه قابل دسترسی می‌شوند. در ESM، import نسبی فایل خروجی `.js` را مشخص می‌کند، حتی اگر فایل منبع `.ts` باشد.

</template>

</DocTabs>

## منابع

- [کنترلرها در مستندات رسمی NestJS](https://docs.nestjs.com/controllers)
- [استفاده از Fastify](https://docs.nestjs.com/techniques/performance)
