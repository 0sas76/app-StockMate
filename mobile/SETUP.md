# StockMate Mobile Setup

## Prerequisites

1. Install Flutter SDK: https://docs.flutter.dev/get-started/install
2. Add Flutter to your PATH
3. Run `flutter doctor` to verify installation

## Setup Steps

### 1. Create Flutter Project (if not already created)

```bash
cd c:\Games\New folder\app-StockMate\mobile
flutter create --org com.stockmate --project-name stockmate_mobile .
```

### 2. Install Dependencies

```bash
flutter pub get
```

### 3. Configure Firebase

#### Option A: Using FlutterFire CLI (Recommended)

```bash
# Install FlutterFire CLI
dart pub global activate flutterfire_cli

# Configure Firebase
flutterfire configure
```

#### Option B: Manual Setup

1. Go to [Firebase Console](https://console.firebase.google.com)
2. Add Android app with package name: `com.stockmate.stockmate_mobile`
3. Download `google-services.json` to `android/app/`
4. Add iOS app (if needed)
5. Download `GoogleService-Info.plist` to `ios/Runner/`
6. Update `lib/firebase_options.dart` with your config

### 4. Android Permissions

Add to `android/app/src/main/AndroidManifest.xml`:

```xml
<uses-permission android:name="android.permission.CAMERA"/>
<uses-permission android:name="android.permission.INTERNET"/>
```

### 5. Run the App

```bash
# Run on connected device/emulator
flutter run

# Run in debug mode with hot reload
flutter run --debug
```

## Project Structure

```
lib/
├── main.dart                       # App entry point
├── firebase_options.dart           # Firebase configuration
├── core/
│   ├── router/app_router.dart     # Navigation routes
│   └── theme/app_theme.dart       # App theming
├── data/
│   └── models/
│       ├── product_model.dart     # Product model
│       └── transaction_model.dart # Transaction model
└── presentation/
    └── screens/
        ├── splash_screen.dart     # Splash screen
        ├── auth/
        │   ├── login_screen.dart  # Login
        │   └── register_screen.dart
        ├── home/
        │   └── home_screen.dart   # Main dashboard
        ├── scan/
        │   └── scan_screen.dart   # Barcode scanner
        ├── pos/
        │   └── pos_screen.dart    # Point of Sale
        ├── stock/
        │   └── stock_check_screen.dart
        └── profile/
            └── profile_screen.dart
```

## Screens Overview

| Screen | Description |
|--------|-------------|
| Splash | Animated splash with logo |
| Login | Email/password + Google Sign-In |
| Register | Staff registration form |
| Home | Dashboard with quick actions & stats |
| Scan | Camera barcode scanner |
| POS | Shopping cart & payment |
| Stock Check | Inventory status with tabs |
| Profile | User info & settings |

## Troubleshooting

### Camera not working
- Ensure camera permissions are added to AndroidManifest.xml
- For iOS, add Camera usage description to Info.plist

### Firebase errors
- Verify google-services.json is in correct location
- Run `flutter clean && flutter pub get`

### Build errors
- Run `flutter doctor` to check for issues
- Update Flutter: `flutter upgrade`
