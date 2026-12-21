var i = n(136722),
    r = n(855986),
    a = n(73153),
    s = n(814662);
let l = { turnedOffByProjectId: {} },
    o = l;
class d extends r.Ay.PersistedStore {
    static displayName = "ConjureTurnedOffBotPermissionsStore";
    static persistKey = "ConjureTurnedOffBotPermissions";
    initialize(e) {
        o = e?.turnedOffByProjectId != null ? { turnedOffByProjectId: e.turnedOffByProjectId } : l;
    }
    getState() {
        return o;
    }
    getTurnedOffBotPermissions(e) {
        return o.turnedOffByProjectId[e] ?? null;
    }
}
function c(e, t) {
    if ((o.turnedOffByProjectId[e] ?? null) === t) return !1;
    let { [e]: n, ...i } = o.turnedOffByProjectId;
    return (
        null == t
            ? (o = { turnedOffByProjectId: i })
            : (o = { turnedOffByProjectId: Object.fromEntries([...Object.entries(i), [e, t]].slice(-20)) }),
        !0
    );
}
let u = new d(a.h, {
    CONJURE_BOT_PERMISSIONS_UPDATE: function (e) {
        let { projectId: t, allow: n, deny: r, clear: a } = e;
        if (a) return c(t, null);
        let s = i.iu(o.turnedOffByProjectId[t] ?? "0"),
            l = i.TF(i.WQ(s, i.iu(r ?? "0")), i.iu(n ?? "0"));
        return c(t, i.aI(l, i.BY) ? null : l.toString());
    },
    CONJURE_PROJECT_INTEGRATION_STATUS_UPDATE: function (e) {
        let { projectId: t, integrationStatus: n, staleBotPermissions: i } = e;
        if (i || null == n.pending_bot_permissions) return !1;
        let r = o.turnedOffByProjectId[t];
        if (null == r) return !1;
        let a = (0, s.Zu)(n);
        return c(t, null == a ? null : (0, s.JV)(a, r));
    },
    LOGOUT: function () {
        return 0 !== Object.keys(o.turnedOffByProjectId).length && ((o = l), !0);
    },
});
n.d(
    t,
    {},
    {
        Ay: u,
        i3: function (e) {
            a.h.dispatch({ type: "CONJURE_BOT_PERMISSIONS_UPDATE", projectId: e, clear: !0 });
        },
        z: function (e, t) {
            a.h.dispatch({ type: "CONJURE_BOT_PERMISSIONS_UPDATE", projectId: e, allow: t.allow, deny: t.deny });
        },
    },
);
