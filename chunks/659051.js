var i = n(208284),
    l = n(734057),
    a = n(927813),
    r = n(661191);
let o = 2 * a.A.Millis.HOUR;
n.d(
    t,
    {},
    {
        A: function (e, t, n) {
            if (r.default.extractTimestamp(t.id) + o < Date.now()) return !1;
            if (null == n) {
                let e = l.A.getBasicChannel(t.channel_id)?.guild_id,
                    { enabled: n } = i.A.getConfig({ guildId: e ?? "", location: "canFulfillStreamRequest" });
                if (n) return !0;
            }
            if (null == e) return !1;
            let a = null != t.activity ? t.activity.party_id : null,
                s = null != a && e.party?.id !== a,
                c = null != e.application_id && e.application_id !== n;
            return !s && !c;
        },
    },
);
