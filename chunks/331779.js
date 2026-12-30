var i = n(73153),
    r = n(976860),
    a = n(594061),
    s = n(617617),
    l = n(46653),
    o = n(751841),
    d = n(827813),
    u = n(476169),
    c = n(355097);
function _() {
    let e = new Set(),
        t = null;
    return {
        emit(n) {
            for (let i of ((t = n), e)) i(n);
        },
        clear(e) {
            (null == e || t === e) && (t = null);
        },
        subscribe(n, i) {
            if (null == n) return () => {};
            t === n && ((t = null), i());
            let r = (e) => {
                e === n && ((t = null), i());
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
let E = _(),
    f = _();
n.d(
    t,
    {},
    {
        Y4: function (e) {
            let t = l.default.getId();
            (null != t && (0, u.Je)(t, new Set([e])) && i.h.dispatch({ type: "CONJURE_RAIL_LEGACY_PINS_UPDATED" }),
                (0, u.sk)(e) &&
                    s.A.hasLoaded(c.oD.PRELOADED_USER_SETTINGS) &&
                    a.wc.updateAsync(
                        "conjure",
                        (t) => {
                            if (!t.pinnedProjectIds.includes(e)) return !1;
                            t.pinnedProjectIds = t.pinnedProjectIds.filter((t) => t !== e);
                        },
                        a.Sb.INFREQUENT_USER_ACTION,
                    ));
        },
        _9: function (e, t) {
            return E.subscribe(e, t);
        },
        aJ: function (e) {
            if (!(0, u.sk)(e) || !s.A.hasLoaded(c.oD.PRELOADED_USER_SETTINGS)) return "unavailable";
            let t = d.A.getPinnedProjectIds();
            return t.includes(e)
                ? "already_pinned"
                : t.length >= 50
                  ? "limit_reached"
                  : (a.wc.updateAsync(
                        "conjure",
                        (t) => {
                            if (t.pinnedProjectIds.includes(e) || t.pinnedProjectIds.length >= 50) return !1;
                            t.pinnedProjectIds = [...t.pinnedProjectIds, e];
                        },
                        a.Sb.INFREQUENT_USER_ACTION,
                    ),
                    "pinned");
        },
        gD: function (e, t) {
            (t?.edit === !0 ? (f.clear(), E.emit(e)) : (E.clear(e), t?.openBotChat === !0 ? f.emit(e) : f.clear(e)),
                (0, r.pX)((0, o.Vl)(e)));
        },
        rz: function (e, t) {
            return f.subscribe(e, t);
        },
    },
);
