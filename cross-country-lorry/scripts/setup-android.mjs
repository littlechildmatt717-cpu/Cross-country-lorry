// Turns the standard Capacitor Android project into this game:
// sideways screen, full screen, screen stays on, icons, version number.
import { readFileSync, writeFileSync, cpSync, rmSync, existsSync } from 'node:fs';
const cfg = JSON.parse(readFileSync('capacitor.config.json', 'utf8'));
const pkg = JSON.parse(readFileSync('package.json', 'utf8'));
const change = (file, edits) => {
  let s = readFileSync(file, 'utf8');
  for (const [find, put] of edits) {
    if (!find.test(s)) throw new Error(`Could not find ${find} in ${file}`);
    s = s.replace(find, put);
  }
  writeFileSync(file, s);
};
const app = 'android/app/src/main/';

change(app + 'AndroidManifest.xml', [
  [/<activity\b/, '<activity\n            android:screenOrientation="sensorLandscape"'],
  [/<\/manifest>/, '    <uses-permission android:name="android.permission.VIBRATE" />\n    <uses-feature android:glEsVersion="0x00030000" android:required="true" />\n</manifest>'],
]);
change('android/app/build.gradle', [
  [/versionCode\s+\d+/, `versionCode ${Number(process.env.VERSION_CODE) || 1}`],
  [/versionName\s+"[^"]*"/, `versionName "${pkg.version}"`],
]);

writeFileSync(app + `java/${cfg.appId.replaceAll('.', '/')}/MainActivity.java`, `package ${cfg.appId};

import android.os.Build;
import android.os.Bundle;
import android.view.WindowManager;
import androidx.core.view.WindowCompat;
import androidx.core.view.WindowInsetsCompat;
import androidx.core.view.WindowInsetsControllerCompat;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {
    @Override
    public void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
        if (Build.VERSION.SDK_INT >= 28) {
            WindowManager.LayoutParams p = getWindow().getAttributes();
            p.layoutInDisplayCutoutMode = WindowManager.LayoutParams.LAYOUT_IN_DISPLAY_CUTOUT_MODE_SHORT_EDGES;
            getWindow().setAttributes(p);
        }
        fullScreen();
    }

    @Override
    public void onWindowFocusChanged(boolean hasFocus) {
        super.onWindowFocusChanged(hasFocus);
        if (hasFocus) fullScreen();
    }

    private void fullScreen() {
        WindowCompat.setDecorFitsSystemWindows(getWindow(), false);
        WindowInsetsControllerCompat c = WindowCompat.getInsetsController(getWindow(), getWindow().getDecorView());
        c.setSystemBarsBehavior(WindowInsetsControllerCompat.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE);
        c.hide(WindowInsetsCompat.Type.systemBars());
    }
}
`);

for (const d of ['mdpi', 'hdpi', 'xhdpi', 'xxhdpi', 'xxxhdpi']) {
  const old = `${app}res/mipmap-${d}/ic_launcher_foreground.png`;
  if (existsSync(old)) rmSync(old);
}
cpSync('android-res', app + 'res', { recursive: true });
console.log(`Android project ready: ${cfg.appId}, version ${pkg.version}`);
