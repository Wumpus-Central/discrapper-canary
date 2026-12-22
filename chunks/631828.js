var i = n(855986),
    r = n(627363),
    a = n(587895),
    s = n(20015),
    l = n(71393),
    o = n(287809),
    d = n(499466),
    u = n(652215);
let c = "DMAppChannel";
n.d(
    t,
    {},
    {
        M: function (e) {
            if (e.type !== u.rbe.DM || e.isSystemDM()) return !1;
            let t = o.default.getUser(e.getRecipientId());
            if (t?.bot !== !0 || !(0, d.OC)(Object.values(l.A.getGuilds()), c)) return !1;
            let n = a.A.getApplication(a.A.getAppIdForBotUserId(t.id) ?? t.id);
            return (0, s.n)(n, u.gfo.DM_OPENS_ACTIVITY);
        },
        a: function (e) {
            let t = (0, i.bG)(
                    [o.default],
                    () => {
                        if (e?.type !== u.rbe.DM || e.isSystemDM()) return null;
                        let t = o.default.getUser(e.getRecipientId());
                        return t?.bot === !0 ? t.id : null;
                    },
                    [e],
                ),
                n = (0, d.TW)(c, { autoTrackExposure: null != t }),
                { data: a } = (0, r.YY)(n ? t : null);
            return null != a && (0, s.n)(a, u.gfo.DM_OPENS_ACTIVITY) ? a.id : null;
        },
    },
);
