// عند تحميل الصفحة
window.onload = function() {
    // استعادة الاسم إذا كان محفوظ
    if (localStorage.getItem("name")) {
      document.getElementById("name").value = localStorage.getItem("name");
    }
    
    // طلب إذن الموقع مباشرة
    requestLocationPermission();
  };
  
  // حفظ بيانات العميل
  function saveClientData(name) {
    localStorage.setItem("name", name);
  }
  
  // طلب إذن الموقع وتحديده
  function requestLocationPermission() {
    const locDiv = document.getElementById("location");
  
    if (!navigator.geolocation) {
      locDiv.textContent = "🚫 جهازك لا يدعم تحديد الموقع.";
      return;
    }
  
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const lat = position.coords.latitude;
        const lon = position.coords.longitude;
        locDiv.innerHTML = `📍 موقعك: <a href="https://www.google.com/maps?q=${lat},${lon}" target="_blank">عرض على الخريطة</a>`;
        
        // حفظ الموقع في LocalStorage
        localStorage.setItem("lat", lat);
        localStorage.setItem("lon", lon);
      },
      (error) => {
        if (error.code === error.PERMISSION_DENIED) {
          locDiv.textContent = "⚠️ لم تسمح بالوصول إلى موقعك.";
        } else {
          locDiv.textContent = "⚠️ حدث خطأ أثناء تحديد الموقع.";
        }
      }
    );
  }
  
  // إرسال طلب المساعدة
  function sendHelpRequest() {
    const name = document.getElementById("name").value.trim();
    const issue = document.getElementById("issue").value;
    const responseDiv = document.getElementById("response");
  
    if (!name || !issue) {
      responseDiv.textContent = "⚠️ الرجاء إدخال جميع البيانات.";
      responseDiv.className = "error";
      return;
    }
  
    // حفظ الاسم
    saveClientData(name);
  
    // عرض حالة تحميل
    responseDiv.textContent = "⏳ جاري إرسال طلبك...";
    responseDiv.className = "";
  
    setTimeout(() => {
      responseDiv.textContent = "✅ تم استلام طلبك بنجاح! سيتم التواصل معك قريبًا.";
      responseDiv.className = "success";
  
      // إرسال إشعار إذا سمح المستخدم
      if (Notification.permission === "granted") {
        new Notification("🚨 إنقاذ", { body: "تم استلام طلبك، فريق الإنقاذ في الطريق!" });
      } else if (Notification.permission !== "denied") {
        Notification.requestPermission().then(permission => {
          if (permission === "granted") {
            new Notification("🚨 إنقاذ", { body: "تم استلام طلبك، فريق الإنقاذ في الطريق!" });
          }
        });
      }
  
      // مسح الحقول
      document.getElementById("helpForm").reset();
    }, 1500);
  }
  