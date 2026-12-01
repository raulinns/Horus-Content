# Demo Client-Side dan Server-Side PHP

## Cara menjalankan

Dari folder `php-client-server`, jalankan web server bawaan PHP:

```bash
php -S localhost:8000
```

Kemudian buka:

```text
http://localhost:8000/index.html
```

## Alur komunikasi

1. Browser menjalankan `index.html`.
2. JavaScript menangkap submit form dengan `event.preventDefault()`.
3. `fetch("greet.php")` mengirim request POST ke server.
4. PHP membaca data melalui `$_POST["name"]`.
5. PHP mengembalikan response JSON.
6. JavaScript membaca `response.json()` dan memperbarui elemen `#result`.
