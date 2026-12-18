var i = n(477900),
    r = n(582128),
    a = n(621466),
    s = n(531685),
    l = n(203982),
    o = n(365971),
    d = n(158368),
    u = n(652215);
let c = new l.H(),
    _ = r.createContext({ appContext: u.BRT.APP, renderWindow: window, windowDispatch: c, windowId: (0, o.Xg)() }),
    E = new Map();
function f(e) {
    let t = e.ownerDocument.defaultView;
    if (null == t) return;
    let n = (0, o.Q2)(t);
    return E.get(n)?.windowDispatch;
}
function A() {
    let e = (0, d.Sf)();
    return null == e ? null : (E.get(e) ?? null);
}
n.d(
    t,
    {},
    {
        Ay: _,
        Iy: function (e) {
            return E.get(e);
        },
        Us: function () {
            return r.useContext(_).appContext;
        },
        Uw: c,
        Wr: function (e) {
            let { appContext: t, renderWindow: n, children: a } = e,
                s = (function (e, t) {
                    let [n, i] = r.useState((0, o.Q2)(t)),
                        a = r.useMemo(() => new l.H(), []),
                        s = r.useMemo(
                            () => ({ appContext: e, renderWindow: t, windowDispatch: a, windowId: n }),
                            [e, t, a, n],
                        );
                    return (
                        r.useEffect(() => {
                            if (null != n) return;
                            let e = setInterval(() => {
                                let n = (0, o.Q2)(t);
                                null != n && (i(n), clearInterval(e));
                            }, 10);
                            return () => clearInterval(e);
                        }, [t, n]),
                        r.useEffect(() => {
                            function e() {
                                E.delete(n);
                            }
                            return (
                                E.set(n, s), t.addEventListener("unload", e), () => t.removeEventListener("unload", e)
                            );
                        }, [s, t, n]),
                        s
                    );
                })(t, n);
            return (0, i.jsx)(_.Provider, { value: s, children: a });
        },
        _o: function () {
            return r.useContext(_).renderWindow;
        },
        aL: function () {
            return r.useContext(_).windowDispatch;
        },
        g5: function () {
            let e = s.A.getFocusedWindowId() ?? s.A.getLastFocusedWindowId();
            return null == e ? null : (E.get(e) ?? null);
        },
        mU: f,
        rH: A,
        wp: function (e) {
            return (0, a.vq)(e?.target) ? (f(e.target) ?? null) : null;
        },
        zd: function () {
            let e = A();
            return null != e ? e.appContext : null;
        },
    },
);
