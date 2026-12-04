# HairLab for Android

HairLab uses Capacitor 9 to package the local website assets as an Android application. The app ID is `com.itkamianets.hairlab`; the minimum Android version is 8.0 (API 26).

## Install the test APK

Transfer `HairLab-1.0.1-debug.apk` to your Android phone, open it, and allow installation from the app used to open the file if Android asks. This is a debug build for testing, not a production release for Google Play.

The application keeps its own local collection, preferences, and journal. Browser data is not automatically imported. Uninstalling the app or clearing its storage removes that local data. Android cloud backup is disabled. Comparison links use the public website; internet access is needed to open those links outside the app.

## Rebuild

Use Node.js 24 or newer, JDK 25 (used for this build), and Android SDK Platform 37.0 with Build Tools 36.0.0 (selected by Gradle). Configure `JAVA_HOME` and `ANDROID_HOME` for your installation, then run:

```sh
npm ci
npm run android:apk
```

The APK is generated at `android/app/build/outputs/apk/debug/app-debug.apk`. The command copies only `index.html`, `404.html`, and `assets/` into the generated `www/` directory, synchronizes Capacitor, and builds Android. Do not edit generated web asset copies directly.

A production build requires your own release signing key and a separate release process. Keep signing credentials out of version control.

## Build verification

The debug build completed successfully. JavaScript syntax checks, the two existing test files, comparison-link checks, APK signature verification, and source-to-APK asset comparison passed. Debug 1.0.1 was subsequently tested in an Android 15 emulator: menu navigation, language, theme, favorites after WebView reload, and comparison links passed. Physical-device testing remains outstanding.

The SDK and Gradle cache used for this build were downloaded into `/tmp/hairlab-android-sdk` and `/tmp/hairlab-gradle`. These are temporary locations; install/configure a persistent Android SDK for future builds. Java was provided by `/opt/android-studio/jbr`.

## Version 1.0.1

Phone and tablet navigation (up to 1200 px) now uses a collapsible header menu. The APK uses version code 2 and the same debug signing certificate as the previous build, allowing installation as an update. Browser checks passed at 320, 390, 768, 1024, 1200, and 1440 px, including keyboard navigation, dismissal, Ukrainian labels, and resizing. All 12 existing tests passed. The APK signature and packaged assets were verified; physical-device testing remains to be done.

## Generated files

Local dependencies, Gradle caches, build outputs, and copied web assets can be removed safely. Restore dependencies with `npm ci`, then run `npm run android:apk` to regenerate the mobile assets and APK. Keep `package-lock.json`, the Android source project, and the Gradle wrapper. The retained test download is `HairLab-1.0.1-debug.apk`.

## Release 1.0.2

`HairLab-1.0.2-release.apk` is signed with the permanent HairLab release certificate (version code 3). Release minification is enabled and debugging is disabled. Installation, cold launch, opening the burger menu, and navigation to the catalog passed on an Android 15 emulator. APK signature and bundled website assets were verified.

The release certificate differs from the earlier debug certificate. Android cannot install this release as an update over the debug build. Removing the debug app deletes its local collection, journal, and settings; preserve important original photos and notes before switching. Future releases must use the same release key and increasing version codes.

### Signing material and future builds

The private key and credentials are outside this repository:

- `~/.local/share/hairlab/signing/hairlab-release.p12`
- `~/.local/share/hairlab/signing/release.properties`

The directory has owner-only permissions, and both files are readable only by the owner. Back up both files securely; never commit or share them with the APK. Losing them can prevent future updates signed with this certificate.

After configuring Java and Android SDK paths, run:

```sh
npm ci
npm run android:release
```

The signing configuration defaults to the private properties file above. Set `HAIRLAB_SIGNING_PROPERTIES` to use another private location. The properties contain `storeFile`, `storePassword`, `keyAlias`, and `keyPassword`. The release task fails when the signing file is missing, rather than silently creating an unsigned APK.

Output: `android/app/build/outputs/apk/release/app-release.apk`. This build has not been published to Google Play or reviewed by Play Protect.

### Build-tool audit

The npm audit performed during this release reports a high-severity advisory for `tar@7.5.24`, a transitive development dependency of Capacitor CLI 9.0.0. A compatible `npm update tar` did not resolve it. This Node package is not included in the APK; updating the build tooling remains follow-up work.

## GitHub release publication (pending)

Repository: `IT-Kamianets/hairlab.itkamianets.com`.

The signed APK is ready locally, but it has not been uploaded to GitHub. Publishing requires an account with write access to the repository. Before creating tag `v1.0.2`, commit and push the matching website and Android source changes so the tag identifies the source used for the APK. Do not upload signing keys or credentials.

Create a release titled **HairLab 1.0.2 — Android**, using tag **v1.0.2**, and attach these two local files:

- `HairLab-1.0.2-release.apk`
- `HairLab-1.0.2-release.apk.sha256`

Suggested release description:

> Signed Android release of HairLab 1.0.2 (version code 3), for Android 8.0 and newer. Includes a compact burger menu for phones and tablets, local favorites, lessons, and the hair journal. Debugging is disabled. Installation, startup, menu opening, and navigation to the catalog were tested on an Android 15 emulator. AI photo transformations and friend voting are not implemented.
>
> Download the release APK under Assets and open it on your Android device. This release cannot update the earlier debug build because the signing key differs. Removing that debug app deletes its local data; preserve important photos and notes before switching. GitHub distribution does not imply Google Play or Play Protect approval.

After publication, update the pending-upload wording in README.md and link it to the published release. The expected tag page is `https://github.com/IT-Kamianets/hairlab.itkamianets.com/releases/tag/v1.0.2`; it is not a confirmed live release yet.
