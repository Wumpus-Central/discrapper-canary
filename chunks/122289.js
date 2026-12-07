var i = n(582128),
    a = n(620632),
    r = n(73153),
    o = n(46742),
    l = n(792996);
let u = 0,
    c = null,
    s = new Set(),
    d = ["WINDOW_FOCUS", "WINDOW_VISIBILITY_CHANGE", "APP_STATE_UPDATE"];
function f() {
    s.forEach((e) => e());
}
function A() {
    return (
        !(0 === u || u > Date.now()) &&
        ((u = 0), null != c && (clearTimeout(c), (c = null)), d.forEach((e) => r.h.unsubscribe(e, I)), !0)
    );
}
function I() {
    A() && f();
}
function _() {
    return (A() && queueMicrotask(f), u > Date.now());
}
function E(e) {
    return (
        s.add(e),
        () => {
            s.delete(e);
        }
    );
}
n.d(
    t,
    {},
    {
        F3: function (e) {
            let t = Date.now() + 1e3 * e;
            if (t <= u) return;
            let n = 0 !== u;
            ((u = t),
                (function e() {
                    (null != c && clearTimeout(c),
                        (c = setTimeout(
                            () => {
                                ((c = null), A() ? f() : 0 !== u && e());
                            },
                            Math.max(0, u - Date.now()),
                        )));
                })(),
                n || d.forEach((e) => r.h.subscribe(e, I)),
                f());
        },
        Nc: function (e) {
            let { status: t, headers: n, body: i } = e ?? {};
            return 429 === t ? ((0, a.mu)(n, i) ?? null) : null;
        },
        OS: function () {
            return i.useSyncExternalStore(E, _);
        },
        Sx: function () {
            return l.intl.formatToPlainString(o.default.XtOb8Q, {});
        },
        lc: _,
    },
);
