var N = A(855986),
    n = A(73153),
    P = A(652215);
let E = null,
    _ = {};
class a extends N.Ay.Store {
    static displayName = "CodedLinkNativeAppStateStore";
    getState(t) {
        return _[t];
    }
    getHighestState() {
        return E;
    }
}
let i = new a(n.h, {
    NATIVE_APP_MODAL_OPENING: function (t) {
        let { code: e } = t;
        ((_[e] = P.fAW.OPENING), null === E && (E = P.fAW.OPENING));
    },
    NATIVE_APP_MODAL_OPENED: function (t) {
        let { code: e } = t;
        ((_[e] = P.fAW.OPEN), (E = P.fAW.OPEN));
    },
    NATIVE_APP_MODAL_OPEN_FAILED: function (t) {
        let { code: e } = t;
        ((_[e] = P.fAW.OPEN_FAIL), (null === E || E === P.fAW.OPENING) && (E = P.fAW.OPEN_FAIL));
    },
});
A.d(e, {}, { A: i });
