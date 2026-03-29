import { auth, db } from "./firebase.js";
import {
  onAuthStateChanged,
  signOut,
} from "https://www.gstatic.com/firebasejs/9.23.0/firebase-auth.js";
import {
  collection,
  query,
  where,
  onSnapshot,
  doc,
  getDoc,
  Timestamp,
} from "https://www.gstatic.com/firebasejs/9.23.0/firebase-firestore.js";

// --- Navigation Functions ---
window.goToBorrowers = () => {
  window.location.href = "borrowers.html";
};
window.goToMoneyEntry = () => {
  window.location.href = "money-entry.html";
};
window.goToReports = () => {
  window.location.href = "reports.html";
};

window.handleLogout = () => {
  unsubscribeAll();
  signOut(auth)
    .then(() => {
      window.location.href = "../auth/login.html";
    })
    .catch((error) => console.error("Logout Error:", error));
};

// --- Global State ---
let _unsubscribers = [];
let _latestBorrowers = [];
let _latestRecords = [];
let _latestTxns = [];

// --- Data Loading Logic ---
onAuthStateChanged(auth, async (user) => {
  if (user) {
    try {
      const userDoc = await getDoc(doc(db, "users", user.uid));

      if (!userDoc.exists()) {
        console.warn("Lender profile missing in Firestore. Retrying...");
        setTimeout(() => location.reload(), 2000);
        return;
      }

      const userData = userDoc.data();

      // FIXED: Allow both "lender" (new signup) and "moneylender" (old records)
      const validRoles = ["lender", "moneylender"];
      if (!validRoles.includes(userData.role)) {
        alert("Access Denied: Only Lenders can access this dashboard.");
        signOut(auth).then(() => {
          window.location.href = "../auth/login.html";
        });
        return;
      }

      // Update UI Name - handles both naming conventions
      const nameEl = document.getElementById("userName");
      if (nameEl)
        nameEl.innerText = userData.fullName || userData.name || "Lender";

      // Initialize Realtime Listeners
      subscribeDashboard(user.uid);
    } catch (error) {
      console.error("Critical Auth Error:", error);
    }
  } else {
    window.location.href = "../auth/login.html";
  }
});

function unsubscribeAll() {
  _unsubscribers.forEach((unsub) => {
    try {
      unsub();
    } catch (e) {}
  });
  _unsubscribers = [];
}

function renderFromLatest() {
  try {
    const totalBorrowers = _latestBorrowers.length;

    let todaysTotal = 0;
    _latestTxns.forEach((d) => {
      todaysTotal += parseFloat(d.data().amount) || 0;
    });

    let totalOutstanding = 0;
    let activeCount = 0;
    let finishedCount = 0;
    let totalProfit = 0;

    _latestRecords.forEach((d) => {
      const data = d.data();
      // Forces string values into numbers for math accuracy
      const remaining = parseFloat(data.remainingAmount) || 0;
      const profit = parseFloat(data.profitAmount) || 0;

      totalOutstanding += remaining;
      totalProfit += profit;

      if (data.status === "active") activeCount++;
      else finishedCount++;
    });

    const updateText = (id, val) => {
      const el = document.getElementById(id);
      if (el) el.innerText = val;
    };

    updateText("totalBorrowers", totalBorrowers);
    updateText("todaysCollection", `₹${todaysTotal.toLocaleString("en-IN")}`);
    updateText(
      "totalReceivable",
      `₹${totalOutstanding.toLocaleString("en-IN")}`,
    );
    updateText("netReturn", `₹${totalProfit.toLocaleString("en-IN")}`);
    updateText("activeCount", activeCount);
    updateText("finishedCount", finishedCount);
  } catch (e) {
    console.error("UI Render Error:", e);
  }
}

function subscribeDashboard(lenderUid) {
  unsubscribeAll();

  const startOfToday = new Date();
  startOfToday.setHours(0, 0, 0, 0);
  const todayTimestamp = Timestamp.fromDate(startOfToday);

  // Real-time listener for Borrowers linked to this UID
  const qBorrowers = query(
    collection(db, "borrowers"),
    where("lenderId", "==", lenderUid),
  );
  _unsubscribers.push(
    onSnapshot(qBorrowers, (snap) => {
      _latestBorrowers = snap.docs;
      renderFromLatest();
    }),
  );

  // Real-time listener for Credit Records linked to this UID
  const qRecords = query(
    collection(db, "creditRecords"),
    where("lenderId", "==", lenderUid),
  );
  _unsubscribers.push(
    onSnapshot(qRecords, (snap) => {
      _latestRecords = snap.docs;
      renderFromLatest();
    }),
  );

  // Real-time listener for Today's Transactions
  const qTxns = query(
    collection(db, "transactions"),
    where("lenderId", "==", lenderUid),
    where("date", ">=", todayTimestamp),
  );
  _unsubscribers.push(
    onSnapshot(
      qTxns,
      (snap) => {
        _latestTxns = snap.docs;
        renderFromLatest();
      },
      (err) => {
        console.error(
          "Index needed for transactions? Click console link if error shows index required.",
        );
      },
    ),
  );

  window.addEventListener("beforeunload", unsubscribeAll);
}
