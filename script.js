const cards = document.querySelectorAll(".card");

cards.forEach(card => {

  card.addEventListener("click", () => {

    cards.forEach(c => c.classList.remove("active"));

    card.classList.add("active");

  });

});
const items = document.querySelectorAll(".nav-item");

const indicator = document.querySelector(".nav-indicator");

// تحريك المؤشر

function moveIndicator(element) {

  const indicator = document.querySelector(".nav-indicator");

  const nav = document.querySelector(".bottom-nav");

  const itemRect = element.getBoundingClientRect();

  const navRect = nav.getBoundingClientRect();

  const left = itemRect.left - navRect.left + (itemRect.width - indicator.offsetWidth) / 2;

  const top = itemRect.top - navRect.top + (itemRect.height - indicator.offsetHeight) / 2;

  indicator.style.left = left + "px";

  indicator.style.top = top + "px";

}



// أول تحميل

window.onload = () => {

  const active = document.querySelector(".nav-item.active");

  moveIndicator(active);

};

// عند الضغط

items.forEach(item => {

  item.addEventListener("click", () => {

    items.forEach(i => i.classList.remove("active"));

    item.classList.add("active");

    moveIndicator(item);

  });

});

function login() {
  const email = document.querySelector('input[type="email"]').value;
  const password = document.querySelector('input[type="password"]').value;
  const loading = document.getElementById("loading");

  if (email === "" || password === "") {
    alert("من فضلك اكتب الإيميل والباسورد");
    return;
  }

  // إظهار شاشة التحميل
  loading.classList.add("active");

  // انتظار 4 ثواني ثم الانتقال
  setTimeout(() => {
    window.location.href = "index.html";
  }, 2000);
}

function signup() {
  const inputs = document.querySelectorAll("input");
  const loading = document.getElementById("loading");
  let empty = false;

  inputs.forEach(input => {
    if (input.value === "") empty = true;
  });

  if (empty) {
    alert("من فضلك املأ كل البيانات");
    return;
  }

  // إظهار شاشة التحميل
  loading.classList.add("active");

  // انتظار ثانيتين ثم الانتقال
  setTimeout(() => {
    window.location.href = "index.html";
  }, 2000);
}

function openSupport() {
  document.getElementById("supportOverlay").classList.add("active");
}

function closeSupport() {
  document.getElementById("supportOverlay").classList.remove("active");
}

document.addEventListener("click", function (e) {
  const item = e.target.closest(".ff-item");
  if (!item) return;

  // شيل أي تفعيل قديم
  document.querySelectorAll(".ff-item").forEach(i => {
    const r = i.querySelector(".ff-radio");
    if (r) {
      r.style.background = "transparent";
      r.style.boxShadow = "none";
      r.style.borderColor = "#00cfff";
    }
  });

  // نور الدائرة الحالية INLINE
  const radio = item.querySelector(".ff-radio");
  if (radio) {
    radio.style.background = "#00cfff";
    radio.style.boxShadow = "0 0 10px #00cfff, 0 0 20px rgba(0,207,255,0.9)";
    radio.style.borderColor = "#00cfff";
  }
});
document.addEventListener("DOMContentLoaded", function () {

  const btn = document.querySelector(".ff-btn");
  if (!btn) return;

  const loading = document.getElementById("loading");
  const resultBox = document.getElementById("resultBox");
  const resultContent = document.getElementById("resultContent");
  const resultIcon = document.getElementById("resultIcon");
  const resultMessage = document.getElementById("resultMessage");
  const userPointsElement = document.getElementById("userPoints");

  btn.addEventListener("click", function () {

    const selected = document.querySelector("input[name='pack']:checked");

    if (!selected) {
      alert("اختار باقة الأول");
      return;
    }

    const item = selected.closest(".ff-item");
    const text = item.querySelector("p").innerText;

    // استخراج الرقم من النص
    const requiredPoints = parseInt(text.replace(/[^\d]/g, ""));
    const userPoints = parseInt(userPointsElement.innerText);

    // إظهار اللودينج
    loading.classList.add("active");

    setTimeout(() => {

      loading.classList.remove("active");
      resultBox.classList.add("active");

      if (userPoints >= requiredPoints) {

        // نجاح
        resultContent.className = "result-content result-success";
        resultIcon.innerText = "✔";
        resultMessage.innerText = "تم التحويل بنجاح";

      } else {

        // فشل
        resultContent.className = "result-content result-error";
        resultIcon.innerText = "✖";
        resultMessage.innerText = "رصيد غير كافي";

      }

      // يقفل الرسالة بعد 2 ثانية
      setTimeout(() => {
        resultBox.classList.remove("active");
      }, 2000);

    }, 2000);

  });

});

