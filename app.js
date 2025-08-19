// Importa Firebase
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { getFirestore, collection, addDoc, getDocs } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

// Configura Firebase (debes poner tus datos reales aquí)
const firebaseConfig = {
  apiKey: "TU_API_KEY",
  authDomain: "TU_PROYECTO.firebaseapp.com",
  projectId: "TU_PROYECTO",
  storageBucket: "TU_PROYECTO.appspot.com",
  messagingSenderId: "123456",
  appId: "1:123456:web:abcdef"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

// Elementos HTML
const loginBtn = document.getElementById("login");
const registerBtn = document.getElementById("register");
const logoutBtn = document.getElementById("logout");
const addExpenseBtn = document.getElementById("add-expense");
const saveExpenseBtn = document.getElementById("save-expense");
const viewSummaryBtn = document.getElementById("view-summary");

const authSection = document.getElementById("auth-section");
const mainApp = document.getElementById("main-app");
const formExpense = document.getElementById("form-expense");
const summary = document.getElementById("summary");
const expenseList = document.getElementById("expense-list");
const userName = document.getElementById("user-name");

registerBtn.addEventListener("click", async () => {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;
  await createUserWithEmailAndPassword(auth, email, password);
  alert("Usuario registrado");
});

loginBtn.addEventListener("click", async () => {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;
  await signInWithEmailAndPassword(auth, email, password);
  authSection.style.display = "none";
  mainApp.style.display = "block";
  userName.innerText = email;
});

logoutBtn.addEventListener("click", async () => {
  await signOut(auth);
  mainApp.style.display = "none";
  authSection.style.display = "block";
});

addExpenseBtn.addEventListener("click", () => {
  formExpense.style.display = "block";
});

saveExpenseBtn.addEventListener("click", async () => {
  const category = document.getElementById("category").value;
  const detail = document.getElementById("detail").value;
  const amount = document.getElementById("amount").value;
  await addDoc(collection(db, "expenses"), { category, detail, amount, user: userName.innerText, date: new Date() });
  alert("Gasto guardado");
  formExpense.style.display = "none";
});

viewSummaryBtn.addEventListener("click", async () => {
  summary.style.display = "block";
  expenseList.innerHTML = "";
  const querySnapshot = await getDocs(collection(db, "expenses"));
  querySnapshot.forEach((doc) => {
    const data = doc.data();
    let li = document.createElement("li");
    li.textContent = `${data.category}: ${data.detail} - $${data.amount} (${data.user})`;
    expenseList.appendChild(li);
  });
});
