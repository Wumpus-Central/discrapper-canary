var t = l(855986),
    i = l(627363),
    r = l(587895),
    o = l(499466);
l.d(
    n,
    {},
    {
        A: function (e, n) {
            let l = (0, o.TW)(n, { autoTrackExposure: e.bot }),
                a = (0, t.bG)([r.A], () => (l && e.bot ? (r.A.getAppIdForBotUserId(e.id) ?? e.id) : null), [
                    l,
                    e.bot,
                    e.id,
                ]),
                u = (0, i.YY)(a).data;
            return u?.conjureProjectId != null ? u : null;
        },
    },
);
