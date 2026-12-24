mkdir -p smoke; P=iq.eohua.quranbook
adb shell wm size 800x1280; adb shell wm density 160; time timeout 240 adb install -r native/android/app/build/outputs/apk/debug/app-debug.apk
JS=$(printf '%s' "(async()=>{const w=t=>new Promise(r=>setTimeout(r,t));try{\$('skip').click();await w(4000);console.log('QB1 '+navigator.userAgent);openScene(100,0);await w(9000);console.log('QB2 '+JSON.stringify(LV.st));await w(6000);const M=await import(new URL('lib/film-lib.js',document.baseURI).href);console.log('QB3 avc '+await M.canEncodeVideo('avc',{width:1080,height:1920,bitrate:7e6})+' aac '+await M.canEncodeAudio('aac',{numberOfChannels:2,sampleRate:48000,bitrate:192e3}));LV.hold(true);const r=await FILM.make({key:'Husary_128kbps',sid:108,from:2,to:2,rate:1,bism:false},(a,k)=>{});console.log('QB4 '+[r.w,r.h,r.len,r.blob.size]);LV.hold(false);const N=NativeApp;N.begin('test.mp4','video/mp4');const u=new Uint8Array(await r.blob.arrayBuffer());for(let i=0;i<u.length;i+=600000){let s='';u.subarray(i,i+600000).forEach(x=>s+=String.fromCharCode(x));N.chunk(btoa(s));}console.log('QB5 saved '+N.end(false));}catch(e){try{const N=NativeApp;console.log('QB6 bridge '+[N.begin('test.png','image/png'),N.chunk(\$('front')?document.createElement('canvas').toDataURL('image/png').split(',')[1]:''),N.end(false)]);}catch(z){console.log('QB6 '+z)}console.log('QBERR '+(e.stack||e));}console.log('QBEND');})()" | base64 -w0)
set -x; adb logcat -c; timeout 60 adb shell am start -n $P/.MainActivity --es js "$JS"
sleep 9; timeout 40 adb exec-out screencap -p > smoke/and1.png
sleep 20; pgrep -f qemu >/dev/null || { echo EMU-DIED; exit 1; }; timeout 40 adb exec-out screencap -p > smoke/and2.png
for i in $(seq 1 60);do timeout 20 adb logcat -d -s QBWEB:I | grep -q QBEND && break; sleep 5;done
timeout 20 adb logcat -d -s QBWEB:I AndroidRuntime:E > smoke/and.log
adb shell find /sdcard/Movies /sdcard/Pictures -type f >> smoke/and.log 2>&1
adb pull "$(adb shell find /sdcard/Movies -name 'test*.mp4' | tr -d '\r' | head -1)" smoke/and.mp4 || true
adb shell input keyevent 4; sleep 2; timeout 40 adb exec-out screencap -p > smoke/and3.png
cat smoke/and.log
