/**
 * Vidai Firebase Integration Layer
 * Project: vidai-agaram-app-2026
 *
 * This module initializes Firebase and exposes async helpers
 * for reading Firestore collections used across the dashboard.
 *
 * Expected Firestore collections (flexible — falls back to mock data if empty):
 *   - students      : { name, school, schoolName, district, gender, currentClass,
 *                       baseAttendance, riskLevel, riskReasons[], guardian, phone,
 *                       wealthStatus, talents[] }
 *   - schools       : { name, district, block, totalStudents }
 *   - fellows       : { name, district, phone, status, rating, schoolId }
 *   - attendance    : { date (YYYY-MM-DD), totalPresent, percentage,
 *                       chronicAbsentees, activeStreaks }
 *   - skills        : { studentId, subject, startScore, endScore, date }
 */

// === Firebase Config ===
const firebaseConfig = {
    apiKey: "AIzaSyAvaXXJ5mSUvFwdbDB9O9qBVXkHOJzlHPY",
    authDomain: "vidai-agaram-app-2026.firebaseapp.com",
    projectId: "vidai-agaram-app-2026",
    storageBucket: "vidai-agaram-app-2026.firebasestorage.app",
    messagingSenderId: "474966872120",
    appId: "1:474966872120:web:2baacd4f2412e8c25956cd"
};

// === Init Firebase App (CDN compat mode) ===
const _fbApp   = firebase.initializeApp(firebaseConfig);
const _db      = firebase.firestore();
const _auth    = firebase.auth();

// ================================================
// FIRESTORE HELPERS
// ================================================

/**
 * Fetch all documents from a Firestore collection.
 * Returns an array of objects with their Firestore doc ID injected as `id`.
 */
async function fsGetCollection(collectionName) {
    try {
        const snap = await _db.collection(collectionName).get();
        return snap.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    } catch (err) {
        console.warn(`[Firebase] Could not read "${collectionName}":`, err.message);
        return [];
    }
}

/**
 * Query a collection with simple equality filters.
 * filters: [{ field, op, value }, ...]
 */
async function fsQuery(collectionName, filters = []) {
    try {
        let ref = _db.collection(collectionName);
        filters.forEach(f => { ref = ref.where(f.field, f.op, f.value); });
        const snap = await ref.get();
        return snap.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    } catch (err) {
        console.warn(`[Firebase] Query on "${collectionName}" failed:`, err.message);
        return [];
    }
}

/**
 * Fetch a single document by ID.
 */
async function fsGetDoc(collectionName, docId) {
    try {
        const doc = await _db.collection(collectionName).doc(docId).get();
        return doc.exists ? { id: doc.id, ...doc.data() } : null;
    } catch (err) {
        console.warn(`[Firebase] getDoc "${collectionName}/${docId}" failed:`, err.message);
        return null;
    }
}

/**
 * Subscribe to real-time updates for a collection.
 * Returns unsubscribe function.
 */
function fsSubscribe(collectionName, callback) {
    return _db.collection(collectionName).onSnapshot(snap => {
        const docs = snap.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        callback(docs);
    }, err => {
        console.warn(`[Firebase] Snapshot error on "${collectionName}":`, err.message);
    });
}

// ================================================
// AUTH HELPERS
// ================================================

/**
 * Sign in with email and password using Firebase Auth.
 * Returns { success: true, user } or { success: false, error }
 */
async function fbSignIn(email, password) {
    try {
        const cred = await _auth.signInWithEmailAndPassword(email, password);
        return { success: true, user: cred.user };
    } catch (err) {
        return { success: false, error: err.message };
    }
}

/**
 * Sign out the current user.
 */
async function fbSignOut() {
    try {
        await _auth.signOut();
        return { success: true };
    } catch (err) {
        return { success: false, error: err.message };
    }
}

/**
 * Get the currently logged-in Firebase user (or null).
 */
function fbCurrentUser() {
    return _auth.currentUser;
}

/**
 * Listen for auth state changes.
 */
function fbOnAuthStateChanged(callback) {
    return _auth.onAuthStateChanged(callback);
}

// ================================================
// GLOBAL EXPORT
// ================================================
window.VidaiFirebase = {
    db:              _db,
    auth:            _auth,
    getCollection:   fsGetCollection,
    query:           fsQuery,
    getDoc:          fsGetDoc,
    subscribe:       fsSubscribe,
    signIn:          fbSignIn,
    signOut:         fbSignOut,
    currentUser:     fbCurrentUser,
    onAuthStateChanged: fbOnAuthStateChanged
};

console.log('[Firebase] Vidai Firebase layer initialized. Project:', firebaseConfig.projectId);
