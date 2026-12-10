var i = n(136722),
    r = n(376092),
    a = n(652215);
n.d(
    t,
    {},
    {
        JV: function (e, t) {
            let n = i.pb(i.iu(e), i.iu(t));
            return i.aI(n, i.BY) ? null : n.toString();
        },
        PR: function (e) {
            let t = i.iu(e);
            return [
                ...new Set(
                    Object.values(a.xBc)
                        .filter((e) => i.zy(t, e))
                        .map(r.hx),
                ),
            ];
        },
        Qq: function (e) {
            return e?.pending_bot_permissions != null;
        },
        V6: function (e) {
            let t = i.iu(e),
                n = new Map();
            for (let e of Object.values(a.xBc)) i.zy(t, e) && n.set(e.toString(), (0, r.hx)(e));
            return [...n].map((e) => {
                let [t, n] = e;
                return { permission: t, name: n };
            });
        },
        Zu: function (e) {
            let t = e?.pending_bot_permissions;
            return null == t || "0" === t ? null : t;
        },
        sx: function (e, t) {
            let n = i.TF(i.iu(e), i.iu(t ?? "0"));
            return i.aI(n, i.BY) ? null : n.toString();
        },
    },
);
