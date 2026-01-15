// File generated from Firebase Console configuration
// Project: stockmate-dc136

import 'package:firebase_core/firebase_core.dart' show FirebaseOptions;
import 'package:flutter/foundation.dart'
    show defaultTargetPlatform, kIsWeb, TargetPlatform;

class DefaultFirebaseOptions {
  static FirebaseOptions get currentPlatform {
    if (kIsWeb) {
      return web;
    }
    switch (defaultTargetPlatform) {
      case TargetPlatform.android:
        return android;
      case TargetPlatform.iOS:
        return ios;
      case TargetPlatform.macOS:
        throw UnsupportedError(
          'DefaultFirebaseOptions have not been configured for macos - '
          'you can reconfigure this by running the FlutterFire CLI again.',
        );
      case TargetPlatform.windows:
        throw UnsupportedError(
          'DefaultFirebaseOptions have not been configured for windows - '
          'you can reconfigure this by running the FlutterFire CLI again.',
        );
      case TargetPlatform.linux:
        throw UnsupportedError(
          'DefaultFirebaseOptions have not been configured for linux - '
          'you can reconfigure this by running the FlutterFire CLI again.',
        );
      default:
        throw UnsupportedError(
          'DefaultFirebaseOptions are not supported for this platform.',
        );
    }
  }

  // Web configuration
  static const FirebaseOptions web = FirebaseOptions(
    apiKey: 'AIzaSyDFrCxL53f5HeTy5nDY1j99QlEuR4P-1M0',
    appId: '1:728508198891:web:03384acacdbdd3485af3ae',
    messagingSenderId: '728508198891',
    projectId: 'stockmate-dc136',
    authDomain: 'stockmate-dc136.firebaseapp.com',
    storageBucket: 'stockmate-dc136.firebasestorage.app',
    measurementId: 'G-BMMNSPD3MC',
  );

  // Android configuration - from google-services.json
  static const FirebaseOptions android = FirebaseOptions(
    apiKey: 'AIzaSyCNChjpAqjhRRal47aQ0zrie5HGvUWtC5U',
    appId: '1:728508198891:android:848d7c4571b6097a5af3ae',
    messagingSenderId: '728508198891',
    projectId: 'stockmate-dc136',
    storageBucket: 'stockmate-dc136.firebasestorage.app',
  );

  // iOS configuration
  // NOTE: You need to add iOS app in Firebase Console and download GoogleService-Info.plist
  static const FirebaseOptions ios = FirebaseOptions(
    apiKey: 'AIzaSyDFrCxL53f5HeTy5nDY1j99QlEuR4P-1M0',
    appId: '1:728508198891:ios:YOUR_IOS_APP_ID', // Update this after adding iOS app
    messagingSenderId: '728508198891',
    projectId: 'stockmate-dc136',
    storageBucket: 'stockmate-dc136.firebasestorage.app',
    iosBundleId: 'com.stockmate.stockmateMobile',
  );
}
