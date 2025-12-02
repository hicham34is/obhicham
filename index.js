/*

    <script type="module">
  // Import the functions you need from the SDKs you need
  import { initializeApp } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-app.js";
  import { getAnalytics } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-analytics.js";
  // TODO: Add SDKs for Firebase products that you want to use
  // https://firebase.google.com/docs/web/setup#available-libraries

  // Your web app's Firebase configuration
  // For Firebase JS SDK v7.20.0 and later, measurementId is optional
  const firebaseConfig = {
    apiKey: "AIzaSyBYudcof9fTipubM2Wco8XXOchCjUyZGtg",
    authDomain: "hichamob-dd3eb.firebaseapp.com",
    databaseURL: "https://hichamob-dd3eb-default-rtdb.firebaseio.com/",
    projectId: "hichamob-dd3eb",
    storageBucket: "hichamob-dd3eb.firebasestorage.app",
    messagingSenderId: "323258909412",
    appId: "1:323258909412:web:6a9f4dfeef68109c3ce2f1",
    measurementId: "G-RTQ9H2RRY8"
  };

  // Initialize Firebase
  const app = initializeApp(firebaseConfig);
  const analytics = getAnalytics(app);

    

    
    */
console.log("index.js loaded");
// إعداد Firebase
const firebaseConfig = {
  apiKey: "AIzaSyBYudcof9fTipubM2Wco8XXOchCjUyZGtg",
  authDomain: "hichamob-dd3eb.firebaseapp.com",
  databaseURL: "https://hichamob-dd3eb-default-rtdb.firebaseio.com/",
  projectId: "hichamob-dd3eb",
  storageBucket: "hichamob-dd3eb.firebasestorage.app",
  messagingSenderId: "323258909412",
  appId: "1:323258909412:web:6a9f4dfeef68109c3ce2f1",
  measurementId: "G-RTQ9H2RRY8",
};

try {
  firebase.initializeApp(firebaseConfig);
  console.log("Firebase initialized (compat)");
} catch (err) {
  console.error("Firebase initialization failed:", err);
}
const db = firebase.database();

function openCheckout() {
  console.log('openCheckout called');
  document.getElementById("checkoutModal").style.display = "flex";
}

function submitOrder() {
  console.log('submitOrder called');
  const name = document.getElementById("name").value;
  const phone = document.getElementById("phone").value;
  const address = document.getElementById("address").value;

  if (name && phone && address) {
    const order = {
      name,
      phone,
      address,
      product: "اسم المنتج",
      status: "قيد الانتظار",
      timestamp: Date.now(),
    };
    db.ref("orders/")
      .push(order)
      .then(() => {
        //   alert("تم استلام طلبك! سنوافيك بالتفاصيل عند التسليم.");
        document.getElementById("checkoutModal").style.display = "none";
        document.getElementById("name").value = "";
        document.getElementById("phone").value = "";
        document.getElementById("address").value = "";
        const bom = document.getElementsByClassName("bom")[0];
        bom.classList.add("active");
        document
          .getElementsByClassName("oki")[0]
          .addEventListener("click", (eo) => {
            bom.classList.remove("active");
          });
        setTimeout(() => {
          bom.classList.remove("active");
        }, 4000);
      })

      .catch((err) => {
        console.error(err);
        alert("حدث خطأ، حاول مرة أخرى.");
      });
  } else {
    alert("يرجى تعبئة جميع الحقول.");
  }
}
const params = new URLSearchParams(window.location.search);
const queryName = params.get("name");
const queryProduct = params.get("product");
console.log('Query params:', { queryName, queryProduct });