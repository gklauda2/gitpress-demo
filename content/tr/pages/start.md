---
title: "İlk adımlar"
description: "Hiçbir şey kurmadan, üç adımda kendi blogunuz."
---

Kendi blogunuz için iki ücretsiz hesap ve bir düğmeye basmak yeterli. Kurulacak bir şey yok, programlama bilmeniz de gerekmiyor.

## Üç adımda

::steps

### GitHub’da bir hesap

Metinleriniz ve görselleriniz GitHub’da saklanır. Henüz hesabınız yoksa [bir tane açın](https://github.com/signup) ve e-posta adresinizi doğrulayın.

### Vercel’de bir hesap

Blogunuzu internette yayına alan Vercel’dir. [Hesabı açın](https://vercel.com/signup): kişisel bloglar için ücretsiz olan “Hobby” planını ve “Continue with GitHub” seçeneğini seçin. Orada GitLab ve Bitbucket de görürsünüz, ama blogun yönetim paneli yalnızca GitHub ile çalışır.

### Blogunuz

Düğmeye ancak iki hesabınız da hazır olunca basın. Blog, o anda oturum açtığınız hesaplarda oluşturulur.

:create-blog{label="Blog oluştur"}

- `my-blog` yerine kendi seçtiğiniz bir ad yazın. Bu ad adresin bir parçası olur.
- Depoyu özel bırakın.
- Blog hazır olana kadar bekleyin. Bu birkaç dakika sürer; sarı uyarıları önemsemeyin.

::

Vercel hangi depoyu içe aktarmak istediğinizi sorarsa, hesabınız oluşturulurken düğmeyi gözden kaybetmiş demektir. Buraya dönüp düğmeye bir kez daha basın.

## Sonra: yazmak

Blogunuzun adresini sonuna `/admin/` ekleyerek açın. Burası yönetim panelidir. İlk seferinde GitHub’a erişimini oluştururken size yol gösterir; sonrasında yalnızca giriş yaparsınız.

![Yönetim panelinin kurulumu başlatan ilk ekranı](/uploads/2026/12/setup-tr.avif)

Artık bir görünüm seçebilir, bloga adını verebilir ve ilk yazınızı yazabilirsiniz. Bunların hepsini önceden, hesap açmadan [deneyebilirsiniz](https://nuxt-gitpress.vercel.app/admin/). Orada hiçbir şey kaydedilmez.

## Bilmeniz iyi olur

- **Adres:** seçtiğiniz ad doluysa Vercel ona bir sözcük ekler. Adresi Vercel’deki projede “Settings” → “Domains” altında değiştirebilirsiniz; bunu yönetim panelini ilk kez açmadan önce yapmanız en iyisidir.
- **Gizlilik:** depo özel kalmalıdır, çünkü taslaklarınızı ve erişiminizin anahtarını barındırır. Blogun kendisi yine de herkese görünür.
- **Güncellemeler:** blogunuz yazılımın yeni sürümlerini kendiliğinden alır.
- **Yedek:** tüm metinleri ve görselleri yönetim panelinde “Araçlar” altından indirebilirsiniz.

[Ayrıntılı kılavuz](https://github.com/gklauda2/nuxt-gitpress/blob/main/docs/setup.tr.md) kendi alan adınızı kullanmayı, bir WordPress blogunu devralmayı ve birkaç kişiyle birlikte yazmayı da anlatır.

## Geliştiriciler için

`npx nuxt-gitpress new my-blog` kendi bilgisayarınızda bir blog oluşturur, `npm run dev` de onu çalıştırır. Herkese açık site statik dosyalardan oluşur ve her barındırma sağlayıcısında çalışır; yönetim paneli ise Node.js çalıştıran bir sağlayıcı ister. Ayrıntılar [README](https://github.com/gklauda2/nuxt-gitpress#readme) dosyasında.

## Açık konuşmak gerekirse

Yazılım henüz genç ve beta aşamasında. Bazı şeyler değişebilir, zaman zaman bir şeyler çalışmayabilir. Kendi bloglarımız da bununla çalışıyor.
