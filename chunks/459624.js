a.d(s, { default: () => W });
var t = a(477900),
    n = a(582128),
    l = a(503698),
    o = a.n(l),
    c = a(855986),
    r = a(366010),
    d = a(192308),
    i = a(534514),
    u = a(834730),
    b = a(43990),
    m = a(736653),
    h = a(775602),
    p = a(793574),
    x = a(969935),
    j = a(607470),
    f = a(318346),
    y = a(672619),
    S = a(219980),
    C = a(106799),
    g = a(287809),
    A = a(153229),
    R = a(506988),
    E = a(859799),
    w = a(417404),
    _ = a(280249),
    v = a(670092),
    L = a(221596),
    O = a(652215),
    T = a(758836),
    k = a(792996),
    N = a(426963),
    P = a(484252);
function D(e) {
    let { onVideoLoaded: s } = e;
    return (0, t.jsx)(j.A, {
        className: N.d0,
        playsInline: !0,
        controls: !1,
        autoPlay: !0,
        loop: !0,
        onCanPlayThrough: s,
        children: (0, t.jsx)("source", {
            src: "https://cdn.discordapp.com/assets/content/61aaaee4a0366652022b510d9aaa8a26d552ce8457679b0c28c5e2002484a5a6.webm",
            type: "video/webm",
        }),
    });
}
function B(e) {
    let { onVideoLoaded: s, isLoading: a } = e,
        l = (0, c.bG)([h.Ay], () => h.Ay.useReducedMotion),
        [d, i] = n.useState(!l),
        u = (0, m.Ay)(),
        b = (0, r.q)(u),
        p = b
            ? "https://cdn.discordapp.com/assets/content/4c65c8edcb240ab88372cd7e405619919a35d2d6e2255bb24d335e1829ce4089.webm"
            : P.A,
        x = n.useRef(null),
        f = n.useRef(null),
        [y, S] = n.useState(!1),
        [C, g] = n.useState(!1),
        [A, R] = n.useState(!1);
    (n.useEffect(() => {
        y && C && A && s();
    }, [y, C, A, s]),
        n.useEffect(() => {
            a ||
                l ||
                setTimeout(() => {
                    x.current?.play();
                }, 200);
        }, [a, l]));
    let E = n.useCallback(() => {
        l || (i(!1), f.current?.play());
    }, [l]);
    return (0, t.jsxs)("div", {
        className: N.GF,
        children: [
            (0, t.jsx)(j.A, {
                ref: f,
                autoPlay: !1,
                loop: !0,
                muted: !0,
                playsInline: !0,
                className: o()(N.nH, N.EZ, { [N.R]: d }),
                controls: !1,
                onCanPlayThrough: n.useCallback(() => g(!0), []),
                children: (0, t.jsx)("source", { src: p, type: "video/webm" }),
            }),
            (0, t.jsx)(j.A, {
                ref: x,
                autoPlay: !1,
                muted: !0,
                playsInline: !0,
                className: N.nH,
                controls: !1,
                onCanPlayThrough: n.useCallback(() => S(!0), []),
                onEnded: E,
                children: (0, t.jsx)("source", {
                    src: b
                        ? "https://cdn.discordapp.com/assets/content/e6b9db9480bfd82c547ee83086a8efc485af6ee22bcc4b418e0ee366785d5b91.webm"
                        : "https://cdn.discordapp.com/assets/content/88a67852778d47306c14ce2403d7b072aba847a61640b029915adc6448d386ba.webm",
                    type: "video/webm",
                }),
            }),
            (0, t.jsxs)("div", {
                className: N.Se,
                children: [
                    (0, t.jsx)(D, { onVideoLoaded: n.useCallback(() => R(!0), []) }),
                    (0, t.jsx)(D, {}),
                    (0, t.jsx)(D, {}),
                    (0, t.jsx)(D, {}),
                ],
            }),
        ],
    });
}
function U(e) {
    let { isLoading: s, orbsEarned: a, orbsBalance: n, onVideoLoaded: l } = e;
    return (0, t.jsxs)("div", {
        className: N.hQ,
        children: [
            (0, t.jsx)(B, { isLoading: s, onVideoLoaded: l }),
            (0, t.jsxs)("div", {
                className: N.dD,
                children: [
                    (0, t.jsxs)("div", {
                        className: N.R_,
                        children: [
                            (0, t.jsx)(C.B, { shouldUseThemeColor: !0, className: N.Uu }),
                            (0, t.jsx)(i.D, {
                                variant: "heading-xl/semibold",
                                color: "text-strong",
                                "aria-label": k.intl.formatToPlainString(k.t.WPNjGe, { count: a }),
                                children: k.intl.formatToPlainString(k.t.YMor7k, { count: a }),
                            }),
                        ],
                    }),
                    null != n
                        ? (0, t.jsx)(u.E, {
                              variant: "body-sm/medium",
                              color: "text-subtle",
                              children: k.intl.format(k.t.g4t9aw, {
                                  orbsBalance: n,
                                  orbsBalanceHook: (e, s) =>
                                      (0, t.jsx)(
                                          u.E,
                                          { variant: "body-sm/medium", color: "text-strong", tag: "span", children: e },
                                          s,
                                      ),
                              }),
                          })
                        : null,
                ],
            }),
            (0, t.jsx)(b.$, {
                variant: "secondary",
                size: "sm",
                text: k.intl.string(k.t.WYchde),
                onClick: function () {
                    ((0, f.Y)({
                        pageType: O.liQ.GLOBAL_DISCOVERY_QUESTS,
                        sectionType: O.JJy.ORBS_REWARD_MODAL,
                        ctaObject: O.ZSU.CTA_TO_ORBS_SHOP,
                    }),
                        (0, d.s7)(),
                        (0, x.Cz)({ tab: T.G2.ORBS, analyticsLocations: [], analyticsSource: p.A.QUEST_REWARD_MODAL }));
                },
                fullWidth: !0,
            }),
        ],
    });
}
function W(e) {
    let { initialQuest: s, questSeriesHero: a, onClose: l, transitionState: o, sourceQuestContent: r, location: d } = e,
        i = (0, E.Kf)(s, a),
        u = i.userStatus?.claimedAt != null,
        { balance: b, error: m } = (0, y.W0)(),
        h = (0, c.bG)([g.default], () => g.default.getCurrentUser()),
        p = i.userStatus?.orbQuantityClaimed ?? (0, w.wo)(i.config, h),
        [x, j] = n.useState(u ? "success" : "loading"),
        [f, C] = n.useState(!1),
        O = n.useCallback(() => {
            C(!0);
        }, []);
    n.useEffect(() => {
        u ||
            "loading" !== x ||
            (0, A.UA)(i.id, R.pY.CROSS_PLATFORM, d, a)
                .then(() => j("success"))
                .catch(() => j("error"));
    }, [i.id, u, x, d, a]);
    let T = !f || "loading" === x || (null == b && null == m),
        N = "error" === x || null == p || (null == b && null != m);
    return (0, t.jsxs)(t.Fragment, {
        children: [
            (0, t.jsx)(S.Y, {}),
            (0, t.jsx)(v.A, {
                questSeriesHero: a,
                onClose: l,
                transitionState: o,
                quest: i,
                sourceQuestContent: r,
                location: L.rE.ORBS_REWARD_MODAL,
                isRewardContentLoading: T,
                rewardContentHasError: N,
                rewardContent: N
                    ? null
                    : (0, t.jsx)(_.A, {
                          rewardName: k.intl.string(k.t.Lmysvd),
                          children: (0, t.jsx)(U, { orbsEarned: p, orbsBalance: b, isLoading: T, onVideoLoaded: O }),
                      }),
            }),
        ],
    });
}
