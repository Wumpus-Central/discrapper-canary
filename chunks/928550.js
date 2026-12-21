var i = n(855986),
    r = n(627363),
    a = n(651743),
    s = n(134861),
    l = n(760751),
    o = n(189081),
    d = n(659096),
    c = n(144914);
function u(e) {
    return (0, i.yK)(
        [o.A, a.A, d.A, s.A],
        () => [
            null != e &&
                (0, c.A)({
                    LibraryApplicationStore: o.A,
                    LaunchableGameStore: a.A,
                    DispatchApplicationStore: d.A,
                    ConnectedAppsStore: s.A,
                    applicationId: e,
                }),
            null != e && a.A.isLaunchableLoading(e),
        ],
        [e],
    );
}
function _(e, t) {
    let [n] = u(e),
        [i] = u(t?.id);
    return null != e && n ? e : null != t && i ? t.id : null;
}
n.d(
    t,
    {},
    {
        L_: u,
        au: function (e) {
            let { data: t } = (0, r.YY)(e);
            return _(
                e,
                (0, i.bG)([l.A], () => (null != t ? l.A.getOfficialGame(t) : null), [t]),
            );
        },
        dB: function (e) {
            let { data: t } = (0, r.YY)(e);
            return _(
                e,
                (0, i.bG)([l.A], () => (null != t ? (l.A.getOfficialGame(t) ?? l.A.getGameByApplication(t)) : null), [
                    t,
                ]),
            );
        },
    },
);
