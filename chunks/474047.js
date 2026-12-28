var t = n(855986),
    i = n(627363),
    r = n(587895),
    o = n(499466);
n.d(
    l,
    {},
    {
        A: function (e, l) {
            let n = (0, o.TW)(l, { autoTrackExposure: e.bot }),
                a = (0, t.bG)([r.A], () => (n && e.bot ? (r.A.getAppIdForBotUserId(e.id) ?? e.id) : null), [
                    n,
                    e.bot,
                    e.id,
                ]),
                u = (0, i.YY)(a).data;
            return u?.conjureProjectId != null ? u : null;
        },
    },
);
