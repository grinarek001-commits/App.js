// Firebase import
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-analytics.js";
import { 
  getAuth, 
  GoogleAuthProvider, 
  signInWithPopup 
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { 
  getFirestore, 
  collection, 
  addDoc, 
  getDocs 
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

// ✅ Քո Firebase project-ի տվյալները
const firebaseConfig = {
  apiKey: "AIzaSyBnuHoswMI3cdZYtQHgHXFrw702JrE7ELM",
  authDomain: "addingo.firebaseapp.com",
  projectId: "addingo",
  storageBucket: "addingo.firebasestorage.app",
  messagingSenderId: "261748762825",
  appId: "1:261748762825:web:edad4e9d5fc2afa269c518",
  measurementId: "G-8TPHVMR5HT"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const auth = getAuth(app);
const provider = new GoogleAuthProvider();
const db = getFirestore(app);

// --- HTML տարրեր ---
const loginBtn = document.getElementById("google-login");
const userInfo = document.getElementById("user-info");
const adsSection = document.getElementById("ads-section");
const userName = document.getElementById("user-name");
const userEmail = document.getElementById("user-email");
const userPhoto = document.getElementById("user-photo");
const addAdBtn = document.getElementById("add-ad");
const adsContainer = document.getElementById("ads-container");

// --- Google մուտք ---
loginBtn.addEventListener("click", async () => {
  try {
    const result = await signInWithPopup(auth, provider);
    const user = result.user;

    // Ցույց ենք տալիս օգտատիրոջ տվյալները
    userName.textContent = user.displayName;
    userEmail.textContent = user.email;
    userPhoto.src = user.photoURL;
    userInfo.classList.remove("hidden");
    loginBtn.style.display = "none";
    adsSection.classList.remove("hidden");

    // Բեռնում ենք հայտարարությունները
    loadAds();
  } catch (error) {
    alert("Սխալ մուտքի ժամանակ: " + error.message);
  }
});

// --- Հայտարարություն ավելացնել ---
addAdBtn.addEventListener("click", async () => {
  const title = prompt("Մուտքագրիր հայտարարության վերնագիրը:");
  const desc = prompt("Մուտքագրիր մանրամասները:");
  
  if (title && desc) {
    await addDoc(collection(db, "ads"), {
      title,
      desc,
      date: new Date().toLocaleString()
    });
    alert("✅ Հայտարարությունը հաջողությամբ ավելացվեց");
    loadAds();
  }
});

// --- Հայտարարությունների ցուցադրում ---
async function loadAds() {
  adsContainer.innerHTML = "";
  const snapshot = await getDocs(collection(db, "ads"));
  snapshot.forEach((doc) => {
    const ad = doc.data();
    const div = document.createElement("div");
    div.className = "ad-card";
    div.innerHTML = `
      <h3>${ad.title}</h3>
      <p>${ad.desc}</p>
      <small>${ad.date}</small>
    `;
    adsContainer.appendChild(div);
  });
}
