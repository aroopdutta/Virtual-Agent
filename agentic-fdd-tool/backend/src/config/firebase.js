const admin = require('firebase-admin');
const path = require('path');
const logger = require('../utils/logger');

let db = null;
let auth = null;

/**
 * Initialize Firebase Admin SDK
 */
function initializeFirebase() {
  try {
    // Check if already initialized
    if (admin.apps.length > 0) {
      logger.info('Firebase already initialized');
      db = admin.firestore();
      auth = admin.auth();
      return { db, auth };
    }

    // Initialize with service account or environment variables
    if (process.env.FIREBASE_SERVICE_ACCOUNT_PATH) {
      // Use service account file
      const serviceAccount = require(path.resolve(
        process.env.FIREBASE_SERVICE_ACCOUNT_PATH
      ));
      
      admin.initializeApp({
        credential: admin.credential.cert(serviceAccount),
        projectId: serviceAccount.project_id,
      });
    } else {
      // Use environment variables
      const privateKey = process.env.FIREBASE_PRIVATE_KEY
        ? process.env.FIREBASE_PRIVATE_KEY.replace(/\\n/g, '\n')
        : undefined;

      admin.initializeApp({
        credential: admin.credential.cert({
          projectId: process.env.FIREBASE_PROJECT_ID,
          privateKey,
          clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
        }),
        projectId: process.env.FIREBASE_PROJECT_ID,
      });
    }

    db = admin.firestore();
    auth = admin.auth();

    // Configure Firestore settings
    db.settings({
      ignoreUndefinedProperties: true,
    });

    logger.info('Firebase initialized successfully');
    return { db, auth };
  } catch (error) {
    logger.error('Failed to initialize Firebase:', error);
    throw error;
  }
}

/**
 * Get Firestore database instance
 */
function getFirestore() {
  if (!db) {
    const { db: database } = initializeFirebase();
    return database;
  }
  return db;
}

/**
 * Get Firebase Auth instance
 */
function getAuth() {
  if (!auth) {
    const { auth: authentication } = initializeFirebase();
    return authentication;
  }
  return auth;
}

module.exports = {
  initializeFirebase,
  getFirestore,
  getAuth,
  admin
};
