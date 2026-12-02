var i = t(855986),
    l = t(627363),
    r = t(587895),
    a = t(499466);
t.d(
    n,
    {},
    {
        A: function (e, n) {
            let t = (0, a.TW)(n, { autoTrackExposure: e.bot }),
                o = (0, i.bG)([r.A], () => (t && e.bot ? (r.A.getAppIdForBotUserId(e.id) ?? e.id) : null), [
                    t,
                    e.bot,
                    e.id,
                ]),
                d = (0, l.YY)(o).data;
            return d?.conjureProjectId != null ? d : null;
        },
    },
);
