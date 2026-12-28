var n = u(855986),
    r = u(91242),
    i = u(64656),
    d = u(652215),
    l = u(165610),
    a = u(146587);
u.d(
    t,
    {},
    {
        A: function (e) {
            let t = (0, n.bG)(
                    [r.A],
                    () => {
                        let t = e.type === d.rbe.GUILD_APP ? (0, l.HD)(e) : null;
                        return (null != t ? r.A.getFramesForSurface(t)[0]?.id : void 0) ?? null;
                    },
                    [e],
                ),
                u = (0, i.A)(t),
                { audible: s, userMuted: c } = (0, n.cf)(
                    [r.A],
                    () => {
                        let e = (0, l.ny)(r.A.getFrame(t))?.data;
                        return { audible: e?.audible === !0, userMuted: e?.userMuted === !0 };
                    },
                    [t],
                );
            return { frameId: t, runningLabel: u ? a.intl.string(a.t["1yCkJY"]) : null, audible: s, userMuted: c };
        },
    },
);
