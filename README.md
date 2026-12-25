# Cross Country Lorry

3D lorry driving game for Android. Drive on the left, pull into a factory every 2 minutes, carry a box to the door, and don't crash.

## Build the app on GitHub

1. Make a new **private** repository.
2. Upload everything in this folder, including the hidden `.github` folder. If your phone hides it, use **Add file > Create new file** on GitHub, type `.github/workflows/android.yml` as the name and paste that file in. Do the same for `make-key.yml`.
3. Open the **Actions** tab. "Build Android app" starts by itself.
4. When it has a green tick, open it and download **test-app-apk** to try the game on your phone.

## Get the file for Google Play

Google Play needs a signed file (AAB). In **Settings > Secrets and variables > Actions**, add these secrets:

| Secret | What to put |
| --- | --- |
| `KEYSTORE_PASSWORD` | the password of your key |
| `KEYSTORE_BASE64` | your key file as base64 text |
| `KEY_ALIAS` | the key's alias (leave out if it is `upload`) |
| `KEY_PASSWORD` | leave out if it is the same as `KEYSTORE_PASSWORD` |

You can use a key you already have from another game. No key yet?

1. Add only `KEYSTORE_PASSWORD`, with a password you choose.
2. In **Actions**, run **Make signing key (run once)**.
3. Download **signing-key-keep-safe** within a day. Keep `upload.jks` and the password somewhere safe.
4. Copy the text in `KEYSTORE_BASE64.txt` into a new secret called `KEYSTORE_BASE64`.

Then run **Build Android app** again and download **google-play-aab**. Each build gets a higher version number by itself.

## What is in here

- `www/` the game (`index.html` is the whole game)
- `android-res/` app icons
- `scripts/` sets up the Android app: sideways, full screen, icons
- `store/` Google Play icon, banner, screenshots and listing text
- `docs/privacy.html` privacy policy page
- `capacitor.config.json` app name and package name

The package name is `com.crosscountrylorry.game`. Change it in `capacitor.config.json` **before** the first Google Play upload; it can't be changed afterwards.

## Privacy policy link

Google Play needs a web link to the policy. GitHub Pages works from a public repository, so put `docs/privacy.html` in a small public repository of its own, or on any website you have.
