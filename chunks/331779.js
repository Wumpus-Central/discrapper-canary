let i, r;
var a = n(73153),
    s = n(976860),
    l = n(594061),
    o = n(617617),
    d = n(46653),
    u = n(751841),
    c = n(827813),
    _ = n(476169),
    E = n(355097);
let f =
    ((i = new Set()),
    (r = null),
    {
        emit(e) {
            for (let t of ((r = e), i)) t(e);
        },
        clear(e) {
            (null == e || r === e) && (r = null);
        },
        subscribe(e, t) {
            if (null == e) return () => {};
            r === e && ((r = null), t());
            let n = (n) => {
                n === e && ((r = null), t());
            };
            return (
                i.add(n),
                () => {
                    i.delete(n);
                }
            );
        },
    });
n.d(
    t,
    {},
    {
        Y4: function (e) {
            let t = d.default.getId();
            (null != t && (0, _.Je)(t, new Set([e])) && a.h.dispatch({ type: "CONJURE_RAIL_LEGACY_PINS_UPDATED" }),
                (0, _.sk)(e) &&
                    o.A.hasLoaded(E.oD.PRELOADED_USER_SETTINGS) &&
                    l.wc.updateAsync(
                        "conjure",
                        (t) => {
                            if (!t.pinnedProjectIds.includes(e)) return !1;
                            t.pinnedProjectIds = t.pinnedProjectIds.filter((t) => t !== e);
                        },
                        l.Sb.INFREQUENT_USER_ACTION,
                    ));
        },
        aJ: function (e) {
            if (!(0, _.sk)(e) || !o.A.hasLoaded(E.oD.PRELOADED_USER_SETTINGS)) return "unavailable";
            let t = c.A.getPinnedProjectIds();
            return t.includes(e)
                ? "already_pinned"
                : t.length >= 50
                  ? "limit_reached"
                  : (l.wc.updateAsync(
                        "conjure",
                        (t) => {
                            if (t.pinnedProjectIds.includes(e) || t.pinnedProjectIds.length >= 50) return !1;
                            t.pinnedProjectIds = [...t.pinnedProjectIds, e];
                        },
                        l.Sb.INFREQUENT_USER_ACTION,
                    ),
                    "pinned");
        },
        gD: function (e, t) {
            (t?.openBotChat === !0 ? f.emit(e) : f.clear(e), (0, s.pX)((0, u.Vl)(e)));
        },
        rz: function (e, t) {
            return f.subscribe(e, t);
        },
    },
);
