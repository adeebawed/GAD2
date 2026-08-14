// ==========================================
// 1. تهيئة Firebase بالمفاتيح الخاصة بمشروعك
// ==========================================
const firebaseConfig = {
  apiKey: "AIzaSyC9yb3-O9CNZRvRbd35-wDURSzSkWcQelE",
  authDomain: "mustashar-center.firebaseapp.com",
  projectId: "mustashar-center",
  storageBucket: "mustashar-center.firebasestorage.app",
  messagingSenderId: "277776392822",
  appId: "1:277776392822:web:32aa8f0c418bb1be61b557",
  measurementId: "G-XB54KETXVX"
};

// تهيئة التطبيق
if (typeof firebase !== 'undefined' && !firebase.apps.length) {
    firebase.initializeApp(firebaseConfig);
}

// ربط كائن قاعدة البيانات Firestore بالنافذة العامة
window.db = (typeof firebase !== 'undefined' && firebase.apps.length) ? firebase.firestore() : null;
var db = window.db;

function getDbInstance() {
    if (!window.db && typeof firebase !== 'undefined' && firebase.apps.length > 0) {
        window.db = firebase.firestore();
    }
    return window.db;
}

// ==========================================
// 2. الدوال العامة للتعامل مع قاعدة البيانات
// ==========================================

// دالة حذف عامة ومضمونة للهيكل والطلاب
async function deleteStructureItem(collectionName, docId) {
    if (confirm("هل أنت متأكد من الحذف النهائي؟")) {
        try {
            const dbRef = getDbInstance();
            if (!dbRef) throw new Error("قاعدة البيانات غير متصلة.");
            
            await dbRef.collection(collectionName).doc(docId).delete();
            alert("✅ تم الحذف بنجاح!");
            
            if (typeof initDashboard === 'function') await initDashboard();
            if (typeof loadAllStructure === 'function') await loadAllStructure();
            if (typeof loadStudentsList === 'function') await loadStudentsList();
            if (typeof loadFinancialSummary === 'function') await loadFinancialSummary();
        } catch (error) {
            console.error("خطأ أثناء الحذف:", error);
            alert("تعذر الحذف: " + error.message);
        }
    }
}

// دالة تحديث حالة السداد المالي للطلاب
async function updateStudentPaymentStatus(studentId, isPaid) {
    try {
        const dbRef = getDbInstance();
        if (!dbRef) return;
        
        await dbRef.collection("Students").doc(studentId).update({
            isPaidThisMonth: isPaid,
            lastPaymentUpdated: new Date().toISOString()
        });
        
        if (typeof loadStudentsList === 'function') await loadStudentsList();
        if (typeof loadFinancialSummary === 'function') await loadFinancialSummary();
    } catch (err) {
        console.error("خطأ في تحديث حالة السداد:", err);
    }
}