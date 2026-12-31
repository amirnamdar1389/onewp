/* تنظیمات فروشگاه 78485136
   برای فعال‌سازی خرید از طریق ربات، فقط نام کاربری ربات خود را در botUsername وارد کنید
   (بدون @ مانند: MyShopBot) و قیمت‌ها را مطابق نرخ خود ویرایش کنید. */
window.STORE_CONFIG = {
  botUsername: "",              // مثال: "MyShopBot"
  botStartPrefix: "78485136",   // پیشوند کد سفارش ارسالی به ربات
  currency: "تومان",
  supportUsername: "",          // مثال: "MySupport" (اختیاری)

  products: {
    premium: [
      { id: "premium-1m",  title: "پرمیوم ۱ ماهه",  subtitle: "۳۰ روز اشتراک",  price: 89000,  badge: "" },
      { id: "premium-3m",  title: "پرمیوم ۳ ماهه",  subtitle: "۹۰ روز اشتراک",  price: 235000, badge: "محبوب" },
      { id: "premium-6m",  title: "پرمیوم ۶ ماهه",  subtitle: "۱۸۰ روز اشتراک", price: 429000, badge: "" },
      { id: "premium-12m", title: "پرمیوم ۱۲ ماهه", subtitle: "۳۶۵ روز اشتراک", price: 749000, badge: "به‌صرفه" }
    ],
    stars: [
      { id: "stars-50",    title: "۵۰ استارز",    subtitle: "بسته هدیه",      price: 79000,   badge: "" },
      { id: "stars-100",   title: "۱۰۰ استارز",   subtitle: "بسته دوم",       price: 145000,  badge: "" },
      { id: "stars-250",   title: "۲۵۰ استارز",   subtitle: "بسته محبوب",      price: 339000,  badge: "محبوب" },
      { id: "stars-500",   title: "۵۰۰ استارز",   subtitle: "بسته ویژه",       price: 649000,  badge: "" },
      { id: "stars-1000",  title: "۱۰۰۰ استارز",  subtitle: "بسته کامل",       price: 1249000, badge: "به‌صرفه" },
      { id: "stars-2500",  title: "۲۵۰۰ استارز",  subtitle: "بسته پریمیوم",    price: 2990000, badge: "" },
      { id: "stars-5000",  title: "۵۰۰۰ استارز",  subtitle: "بسته سازمانی",    price: 5790000, badge: "" },
      { id: "stars-10000", title: "۱۰۰۰۰ استارز", subtitle: "بسته ویژه کلان",  price: 11290000,badge: "" }
    ]
  }
};
