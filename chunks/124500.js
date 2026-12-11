var i = n(991690),
    r = n(439372);
class a extends r.A {
    actions = { FRAME_LAUNCH_START: s };
}
async function s(e) {
    let { applicationId: t, frameId: r, surface: a } = e;
    if (a.type !== i.U.MAIN) return;
    let { closeBackgroundedConjureAppFrames: s } = await Promise.all([
        n.e(891559),
        n.e(116694),
        n.e(966021),
        n.e(109475),
    ]).then(n.bind(n, 240666));
    s(t, r);
}
let l = new a();
n.d(t, {}, { A: l });
