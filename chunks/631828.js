var i = n(582128),
    r = n(855986),
    a = n(627363),
    s = n(587895),
    l = n(20015),
    o = n(71393),
    d = n(287809),
    u = n(499466),
    c = n(652215);
let _ = "DMAppChannel",
    E = new Map(),
    f = new Set();
function A() {
    for (let e of f) e();
}
function h(e) {
    return (
        f.add(e),
        () => {
            f.delete(e);
        }
    );
}
function I(e) {
    return null != e && E.has(e);
}
n.d(
    t,
    {},
    {
        JG: function (e) {
            let t = (0, r.bG)(
                    [d.default],
                    () => {
                        if (e?.type !== c.rbe.DM || e.isSystemDM()) return null;
                        let t = d.default.getUser(e.getRecipientId());
                        return t?.bot === !0 ? t.id : null;
                    },
                    [e],
                ),
                n = (0, u.TW)(_, { autoTrackExposure: null != t }),
                { data: i } = (0, a.YY)(n ? t : null);
            return null != i && (0, l.n)(i, c.gfo.DM_OPENS_ACTIVITY) ? i.id : null;
        },
        MM: function (e, t) {
            let n = E.get(e);
            null != n &&
                n.viewId !== t &&
                (E.set(e, { ...n, ...(null != t ? { viewId: t } : { viewId: void 0 }) }), A());
        },
        Mh: function (e) {
            return (
                I(e.id) &&
                (function (e) {
                    if (e.type !== c.rbe.DM || e.isSystemDM()) return !1;
                    let t = d.default.getUser(e.getRecipientId());
                    if (t?.bot !== !0 || !(0, u.OC)(Object.values(o.A.getGuilds()), _)) return !1;
                    let n = s.A.getApplication(s.A.getAppIdForBotUserId(t.id) ?? t.id);
                    return (0, l.n)(n, c.gfo.DM_OPENS_ACTIVITY);
                })(e)
            );
        },
        NA: function (e) {
            return i.useSyncExternalStore(
                h,
                () => I(e),
                () => !1,
            );
        },
        NS: function (e) {
            return i.useSyncExternalStore(
                h,
                () => (null != e ? E.get(e)?.viewId : void 0),
                () => void 0,
            );
        },
        YF: function (e, t) {
            let n = t?.fromPinned === !0,
                i = t?.viewId,
                r = E.get(e);
            (null == r || r.fromPinned !== n || r.viewId !== i) &&
                (E.set(e, { fromPinned: n, ...(null != i ? { viewId: i } : null) }), A());
        },
        gu: function (e) {
            E.has(e) && (E.delete(e), A());
        },
        wZ: I,
    },
);
