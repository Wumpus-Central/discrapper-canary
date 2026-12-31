var i = n(196765),
    l = n(855986),
    a = n(73153),
    u = n(967198),
    c = n(735769),
    d = n(260498),
    o = n(47046),
    r = n(215380),
    s = n(146587);
let f = (0, i.v)(() => ({ notice: null })),
    g = 1,
    A = 0;
function p(t) {
    "failed" === t.kind
        ? (0, o.A)({ text: s.intl.formatToPlainString(r.default.ZM4ELp, { projectName: t.name }), variant: "critical" })
        : (0, o.A)({ text: s.intl.formatToPlainString(r.default.CC0xVC, { projectName: t.name }), variant: "success" });
}
(a.h.subscribe("LOGOUT", () => {
    f.setState({ notice: null });
}),
    n.d(
        e,
        {},
        {
            Be: function () {
                return (
                    (A += 1),
                    () => {
                        A = Math.max(0, A - 1);
                    }
                );
            },
            KY: function (t) {
                let e = f.getState().notice;
                null != e && (null == t || e.id === t) && f.setState({ notice: null });
            },
            a_: function (t) {
                return (0, l.bG)(
                    [u.A, c.A, d.Ay],
                    () =>
                        null != t &&
                        (null != t.guildId
                            ? u.A.getGuildId() === t.guildId && !c.A.isOnPage()
                            : c.A.isOnPage() || null != d.Ay.getGlobalSelectedProjectId()),
                    [t],
                );
            },
            hu: function () {
                return f((t) => t.notice);
            },
            kf: p,
            ul: function (t) {
                var e;
                "failed" === t.kind ||
                (null != (e = t.guildId)
                    ? u.A.getGuildId() === e && !c.A.isOnPage()
                    : c.A.isOnPage() || null != d.Ay.getGlobalSelectedProjectId()) ||
                0 === A
                    ? p(t)
                    : f.setState({ notice: { ...t, id: g++ } });
            },
        },
    ));
