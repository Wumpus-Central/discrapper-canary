var i = n(477900);
n(582128);
var r = n(350835),
    a = n(339350),
    s = n(687966),
    l = n(323384),
    o = n(432017),
    d = n(748562),
    c = n(646514),
    u = n(177953),
    _ = n(306788),
    E = n(765379),
    A = n(189117),
    f = n(471107),
    h = n(506326),
    I = n(693879),
    p = n(583846),
    m = n(53257);
n.d(
    t,
    {},
    {
        QA: function (e) {
            let { activity: t } = e,
                n = t.timestamps?.start ?? t.created_at,
                { now: u } = (0, f.G)();
            if (null == n || (0, m.A)(t)) return null;
            let _ = t.timestamps?.end,
                p = t.timestamps?.isCountDown ?? !1,
                g = (function (e) {
                    let t = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
                        n = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
                    return t
                        ? a.HourglassIcon
                        : (0, E.A)(e) || (0, A.$_)(e)
                          ? n
                              ? s.GameControllerIcon
                              : l.AppsIcon
                          : e.type === r.$.LISTENING
                            ? o.MusicIcon
                            : e.type === r.$.WATCHING
                              ? d.TvIcon
                              : s.GameControllerIcon;
                })(t, p && null != _ && _ > u);
            return (0, i.jsxs)(h.er, {
                children: [
                    (0, i.jsx)(g, { size: "xxs", color: c.A.colors.TEXT_FEEDBACK_POSITIVE }),
                    (0, i.jsx)(I.z, {
                        entry: { start: n, end: _, isCountDown: p },
                        textColor: "text-feedback-positive",
                    }),
                ],
            });
        },
        Rq: function (e) {
            let { activity: t } = e,
                n = (0, p.kR)(t.assets?.large_text);
            return null == n ? null : (0, i.jsx)(h.fM, { Icon: _.TopicsIcon, text: n });
        },
        cy: function (e) {
            let { activity: t } = e;
            if ((0, E.A)(t) || null == t.party) return null;
            let n = (0, p.gF)(t.state, t.party);
            return null == n ? null : (0, i.jsx)(h.fM, { Icon: u.GroupIcon, text: n });
        },
    },
);
