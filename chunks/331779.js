var u = n(73153),
    r = n(976860),
    l = n(751841);
function i() {
    let e = new Set(),
        t = null;
    return {
        emit(n) {
            for (let u of ((t = n), e)) u(n);
        },
        clear(e) {
            (null == e || t === e) && (t = null);
        },
        subscribe(n, u) {
            if (null == n) return () => {};
            t === n && ((t = null), u());
            let r = (e) => {
                e === n && ((t = null), u());
            };
            return (
                e.add(r),
                () => {
                    e.delete(r);
                }
            );
        },
    };
}
let c = i(),
    s = i();
n.d(
    t,
    {},
    {
        Y4: function (e) {
            u.h.dispatch({ type: "CONJURE_RAIL_APP_UNPIN", projectId: e });
        },
        _9: function (e, t) {
            return c.subscribe(e, t);
        },
        aJ: function (e) {
            u.h.dispatch({ type: "CONJURE_RAIL_APP_PIN", projectId: e });
        },
        gD: function (e, t) {
            (t?.edit === !0 ? (s.clear(), c.emit(e)) : (c.clear(e), t?.openBotChat === !0 ? s.emit(e) : s.clear(e)),
                (0, r.pX)((0, l.Vl)(e)));
        },
        rz: function (e, t) {
            return s.subscribe(e, t);
        },
    },
);
