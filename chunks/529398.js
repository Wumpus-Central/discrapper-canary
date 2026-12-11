var n = s(477900),
    a = s(582128),
    r = s(534514),
    i = s(834730),
    l = s(43990),
    o = s(449010),
    d = s(859799),
    c = s(417404),
    u = s(646764),
    m = s(280249),
    h = s(670092),
    x = s(577090),
    g = s(146587),
    f = s(40170);
function A(e) {
    let { quest: t, rewardName: s, location: a, sourceQuestContent: o } = e;
    return (0, n.jsxs)("div", {
        className: f.hQ,
        children: [
            (0, n.jsx)("div", {
                className: f.tE,
                children: (0, n.jsx)(u.A, {
                    autoplay: !0,
                    size: "large",
                    learnMoreStyle: null,
                    quest: t,
                    location: x.rE.INGAME_REWARD_MODAL,
                    questContent: a,
                    sourceQuestContent: o,
                }),
            }),
            (0, n.jsxs)("div", {
                className: f.dD,
                children: [
                    (0, n.jsx)(r.D, {
                        variant: "heading-xl/semibold",
                        color: "text-strong",
                        className: f.R_,
                        children: g.intl.string(g.t["0/Yz+Y"]),
                    }),
                    (0, n.jsx)(i.E, {
                        variant: "body-sm/medium",
                        color: "text-subtle",
                        children: g.intl.format(g.t["v1u/zq"], { rewardName: s }),
                    }),
                ],
            }),
            (0, n.jsx)(l.$, {
                variant: "secondary",
                size: "sm",
                text: g.intl.string(g.t.OD6Tvf),
                disabled: !0,
                fullWidth: !0,
            }),
        ],
    });
}
s.d(
    t,
    {},
    {
        default: function (e) {
            let {
                    initialQuest: t,
                    questSeriesHero: s,
                    onClose: r,
                    transitionState: i,
                    location: l,
                    sourceQuestContent: u,
                } = e,
                g = (0, d.Kf)(t, s),
                f = a.useMemo(() => (0, c.f)(g.config), [g]),
                j = g.userStatus?.claimedAt != null,
                v = !g.preview && !j,
                [C, E] = a.useState(v ? "loading" : "claimed"),
                p = (0, c.$s)(g.config);
            a.useEffect(() => {
                v &&
                    "loading" === C &&
                    (0, o.UA)(g.id, p, l, s)
                        .then(() => E("claimed"))
                        .catch(() => E("error"));
            }, [g.id, p, l, v, C, s]);
            let w = "error" === C || null == f;
            return (0, n.jsx)(h.A, {
                questSeriesHero: s,
                onClose: r,
                transitionState: i,
                quest: g,
                sourceQuestContent: u,
                location: x.rE.INGAME_REWARD_MODAL,
                isRewardContentLoading: "loading" === C,
                rewardContentHasError: w,
                rewardContent: w
                    ? null
                    : (0, n.jsx)(m.A, {
                          rewardName: f.messages.name,
                          children: (0, n.jsx)(A, {
                              quest: g,
                              rewardName: f.messages.name,
                              location: l,
                              sourceQuestContent: u,
                          }),
                      }),
            });
        },
    },
);
