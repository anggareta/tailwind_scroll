This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/pages/api-reference/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

---

Syarat agar bisa scroll dengan **TailwindCSS:**

1. _Container_ utama harus `flex flex-col`
2. Elemen dengan tinggi tetap harus memiliki _height_ yang jelas dan `flex-none`
3. Area yang mengisi sisa tinggi gunakan `flex-1 min-h-0`
4. Tambahkan `overflow-y-auto` pada area yang ingin di-_scroll_

**Contoh:**

```html
<div class="h-screen flex flex-col">
    <div class="h-[30px] flex-none">
        Header
    </div>

    <div class="flex-1 min-h-0 overflow-y-auto">
        <div class="h-[700px]">
            Content yang tinggi
        </div>
    </div>
</div>
```

Intinya: **header fixed, konten pakai `flex-1 min-h-0`, lalu aktifkan `overflow-y-auto` supaya bisa scroll.**
