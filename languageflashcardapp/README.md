🇪🇸 ¡Hola! İspanyolca Kelime Öğrenme Uygulaması
Bu proje, temel ve orta seviye İspanyolca kelimeleri öğrenmek, test etmek ve takip etmek için geliştirilmiş modern bir React + TypeScript uygulamasıdır. Kullanıcı dostu arayüzü ve İspanya temalı tasarımıyla dil öğrenme sürecini keyifli hale getirmeyi amaçlar.

![Uygulama Ana Menü](./assets/main.png)

🚀 Öne Çıkan Özellikler
Dinamik Quiz Modu: Rastgele getirilen kelimelerle kendinizi test edin.

İlerleme Takibi: Her kelime için doğru ve yanlış sayılarını anlık olarak görün.

Kalıcı Veri (LocalStorage): Sayfayı yenileseniz bile ilerlemeniz ve eklediğiniz kelimeler kaybolmaz.

Modern UI/UX:

İspanya bayrağı renklerinden esinlenen (Sarı-Kırmızı) premium tasarım.

Mobil uygulama standartlarında "Card-based" liste görünümü.

Dinamik İlerleme Çubuğu (Progress Bar) ve akıcı animasyonlar.

"Lift-up" (yukarı kalkma) efektli interaktif butonlar.

Kelime Yönetimi: Kendi kelimelerinizi ekleyebilir veya veri setini tek tıkla fabrika ayarlarına sıfırlayabilirsiniz.

🛠️ Kullanılan Teknolojiler
React: Kullanıcı arayüzü kütüphanesi.

TypeScript: Güvenli kod yapısı ve tip tanımlamaları.

CSS3: Özel animasyonlar, Flexbox/Grid düzenleri ve Glassmorphism dokunuşları.

LocalStorage API: Tarayıcı tabanlı veri saklama.

📦 Kurulum ve Çalıştırma
Projeyi yerel makinenizde çalıştırmak için aşağıdaki adımları izleyebilirsiniz:

Projeyi Klonlayın:

Bash
git clone https://github.com/kullaniciadi/ispanyolca-ogrenme-app.git
Bağımlılıkları Yükleyin:

Bash
cd ispanyolca-ogrenme-app
npm install
Uygulamayı Başlatın:

Bash
npm start
Uygulama tarayıcınızda http://localhost:3000 adresinde açılacaktır.

📁 Proje Yapısı
Plaintext
src/
├── components/       # Quiz, WordList ve AddWord bileşenleri
├── data/             # Başlangıç kelime seti (vocab.json)
├── utils/            # TypeScript interface tanımları (types.ts)
├── App.tsx           # Ana uygulama mantığı ve navigasyon
└── App.css           # Tüm özel tasarım ve animasyonlar
📸 Ekran Görüntüleri
Ana Menü: Şık gradyan başlık ve etkileşimli kontrol paneli.

Quiz Ekranı: İlerleme çubuğu ve minimalist soru kartı tasarımı.

Kelime Koleksiyonu: Skorların ve kelimelerin kart yapısında listelendiği modern görünüm.

![Uygulama Quiz Ekranı](./assets/quiz.png)
![Uygulama Kelime Listesi Ekranı](./assets/wordlist-top.png)
![Uygulama Kelime Listesi Reset](./assets/reset.png)
![Uygulama Yeni Kelime Ekleme](./assets/add.png)

📝 Not

Bu uygulama sürekli geliştirilmeye açıktır. Yeni özellikler (sesli telaffuz, kategori seçimi vb.) eklenmesi planlanmaktadır.

¡Buena suerte con tu español! (İspanyolca öğreniminde başarılar!)