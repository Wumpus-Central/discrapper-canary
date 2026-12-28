var i = n(991690),
    r = n(439372),
    a = n(957959);
class s extends r.A {
    actions = { FRAME_LAUNCH_START: l };
}
async function l(e) {
    let { applicationId: t, frameId: r, surface: s } = e;
    if (s.type !== i.U.MAIN || (0, a.A)(s)) return;
    let { closeBackgroundedConjureAppFrames: l } = await Promise.all([
        n.e(562112),
        n.e(966021),
        n.e(891559),
        n.e(116694),
        n.e(108168),
        n.e(714133),
    ]).then(n.bind(n, 240666));
    l(t, r);
}
let o = new s();
n.d(t, {}, { A: o });
