var r = n(855986),
    i = n(652896),
    l = n(287809),
    a = n(562153),
    o = n(775456),
    s = n(771011);
(n(652215),
    n.d(
        t,
        {},
        {
            A: function (e) {
                let { enabled: t } = o.A.useConfig({
                        guildId: e?.guildId ?? "",
                        location: "usePassTheControllerHolderName",
                    }),
                    n = (0, r.bG)(
                        [s.A, l.default],
                        () => {
                            if (null == e) return null;
                            let t = s.A.getControllerHolderId((0, i._z)(e));
                            return null != t ? l.default.getUser(t) : null;
                        },
                        [e],
                    ),
                    u = a.Ay.useName(e?.guildId, e?.channelId, n);
                return t && null != n ? u : null;
            },
        },
    ));
