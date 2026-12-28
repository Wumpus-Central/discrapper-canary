var i = n(991690),
    r = n(439372),
    a = n(91242),
    s = n(326843),
    l = n(957959),
    o = n(964404),
    d = n(165610);
let u = null;
class c extends r.A {
    actions = { FRAME_LAUNCH_START: E };
    stores = new Map().set(a.A, _).set(o.Ay, _);
    _initialize() {
        _();
    }
    _terminate() {
        u = null;
    }
}
function _() {
    let e = a.A.getMainFrame();
    if (null == e || e.intent !== d.sV.INLINE) {
        u = null;
        return;
    }
    if ((0, s.A)(e, o.Ay)) {
        u = e.id;
        return;
    }
    u === e.id &&
        (async function (e) {
            let { demoteStoppedMainSlotConjureFrame: t } = await Promise.all([
                n.e(562112),
                n.e(966021),
                n.e(891559),
                n.e(116694),
                n.e(714133),
            ]).then(n.bind(n, 240666));
            t(e);
        })(e.id);
}
async function E(e) {
    let { applicationId: t, frameId: r, surface: a } = e;
    if (a.type !== i.U.MAIN || (0, l.A)(a)) return;
    let { closeBackgroundedConjureAppFrames: s } = await Promise.all([
        n.e(562112),
        n.e(966021),
        n.e(891559),
        n.e(116694),
        n.e(714133),
    ]).then(n.bind(n, 240666));
    s(t, r);
}
let f = new c();
n.d(t, {}, { A: f });
