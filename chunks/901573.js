r.d(t, { _: () => n, T: () => a });
let n =
    "https://cdn.discordapp.com/assets/content/17c54dd44a2b411820ed3f363af68060f2047f871370f1a2541d6fb047853d1f.mp3";
function a(e, t, r) {
    let n = e.createBufferSource();
    return ((n.buffer = t), (n.loop = !0), (n.loopStart = 0.5), (n.loopEnd = 15.5), n.connect(r), n.start(0, 0.5), n);
}
