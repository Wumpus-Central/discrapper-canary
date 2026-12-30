a.d(t, { default: () => _ });
var l = a(477900),
    r = a(582128),
    i = a(192308),
    s = a(234103),
    n = a(315629),
    d = a(20742),
    o = a(95362),
    u = a(707554),
    f = a(534514),
    g = a(834730),
    c = a(770178),
    m = a(526767),
    p = a(186209),
    h = a(331322),
    P = a(43990),
    b = a(215380),
    v = a(146587);
function x(e) {
    let { onMakePersonalApp: t } = e;
    return (0, l.jsxs)(h.B, {
        gap: 12,
        align: "start",
        children: [
            (0, l.jsx)(g.E, {
                variant: "body-md/normal",
                color: "text-default",
                children: v.intl.string(b.default["+aodaP"]),
            }),
            (0, l.jsx)(P.$, { variant: "primary", text: v.intl.string(b.default.q5uYqG), onClick: t }),
        ],
    });
}
var y = a(230580),
    j = a(655819),
    w = a(11260),
    k = a(942393),
    C = a(381991);
let N = {
    "raid-calendar": "/assets/0da80174cfb077d1.svg",
    "living-room": "/assets/223526fa2aba438e.svg",
    "trade-board": "/assets/5376689c2c66db14.svg",
    whiteboard: "/assets/0bdd7f26e3f4aaee.svg",
    "trivia-night": "/assets/1d5ba0c176f722a6.svg",
    "welcome-bot": "/assets/d0fbea9967acbe81.svg",
    "aram-stats": "/assets/117acaa3d70dbb9b.svg",
    "now-playing": "/assets/646ee385ee6f2531.svg",
    "game-shelf": "/assets/2e342380accdf348.svg",
    "pixel-pet": "/assets/c992f9ed52d6632b.svg",
    countdown: "/assets/d2e8eff3436bb13f.svg",
    "about-me": "/assets/21730c60a9ff2770.svg",
};
var A = a(430775);
let I = {
    server: {
        title: b.default.G0N35R,
        body: b.default.JMKCxT,
        placeholder: b.default["8NeF2H"],
        featured: b.default.vmpPbl,
    },
    profile: {
        title: b.default.KSdl8e,
        body: b.default["16yJd1"],
        placeholder: b.default.EHIeGB,
        featured: b.default.ITrkmL,
    },
};
function _(e) {
    let { transitionState: t, onClose: a, target: h } = e,
        P = I[h.type],
        _ = v.intl.string(P.title),
        E = r.useMemo(
            () =>
                ("server" === h.type
                    ? [
                          {
                              id: "raid-calendar",
                              category: "apps",
                              name: v.intl.string(b.default.mOE912),
                              shortPrompt: v.intl.string(b.default.OfEy3v),
                              fullPrompt: v.intl.string(b.default.xsTuCw),
                          },
                          {
                              id: "living-room",
                              category: "games",
                              name: v.intl.string(b.default.UfzXr8),
                              shortPrompt: v.intl.string(b.default.EZpPEJ),
                              fullPrompt: v.intl.string(b.default.f0YB6D),
                          },
                          {
                              id: "trade-board",
                              category: "apps",
                              name: v.intl.string(b.default.SxwHc1),
                              shortPrompt: v.intl.string(b.default.qlejzt),
                              fullPrompt: v.intl.string(b.default["BpkAF+"]),
                          },
                          {
                              id: "whiteboard",
                              category: "apps",
                              name: v.intl.string(b.default.GFRkzJ),
                              shortPrompt: v.intl.string(b.default["58LkUN"]),
                              fullPrompt: v.intl.string(b.default["uck/aT"]),
                          },
                          {
                              id: "trivia-night",
                              category: "games",
                              name: v.intl.string(b.default["ByPV+N"]),
                              shortPrompt: v.intl.string(b.default["3UWUhJ"]),
                              fullPrompt: v.intl.string(b.default.rrVzne),
                          },
                          {
                              id: "welcome-bot",
                              category: "chat_bot",
                              name: v.intl.string(b.default.v4tL2t),
                              shortPrompt: v.intl.string(b.default.jECaHi),
                              fullPrompt: v.intl.string(b.default.wceBjN),
                          },
                      ]
                    : [
                          {
                              id: "aram-stats",
                              category: "profile_widget",
                              name: v.intl.string(b.default.XGQDYL),
                              shortPrompt: v.intl.string(b.default.OBVYt5),
                              fullPrompt: v.intl.string(b.default.ulVD6M),
                          },
                          {
                              id: "now-playing",
                              category: "profile_widget",
                              name: v.intl.string(b.default.RYM9QN),
                              shortPrompt: v.intl.string(b.default.noKieE),
                              fullPrompt: v.intl.string(b.default.gWrGNN),
                          },
                          {
                              id: "game-shelf",
                              category: "profile_widget",
                              name: v.intl.string(b.default.Iuyc6n),
                              shortPrompt: v.intl.string(b.default.f37V39),
                              fullPrompt: v.intl.string(b.default["04ZHMv"]),
                          },
                          {
                              id: "pixel-pet",
                              category: "profile_widget",
                              name: v.intl.string(b.default["uz+ATH"]),
                              shortPrompt: v.intl.string(b.default.kIXS3t),
                              fullPrompt: v.intl.string(b.default.w8rxXq),
                          },
                          {
                              id: "countdown",
                              category: "profile_widget",
                              name: v.intl.string(b.default["W+Cygn"]),
                              shortPrompt: v.intl.string(b.default.N3kq6h),
                              fullPrompt: v.intl.string(b.default.YGLACB),
                          },
                          {
                              id: "about-me",
                              category: "profile_widget",
                              name: v.intl.string(b.default.Pn5qu8),
                              shortPrompt: v.intl.string(b.default.oaXmIL),
                              fullPrompt: v.intl.string(b.default["s00jt/"]),
                          },
                      ]
                ).map((e) => ({ ...e, image: N[e.id] })),
            [h.type],
        ),
        {
            canCreate: q,
            promptBoxProps: B,
            importInput: D,
            copyPrompt: F,
        } = (0, w.A)("server" === h.type ? h.guildId : null, i.s7, "profile" === h.type ? m.aq : void 0),
        G = r.useRef(null),
        M = (0, k.A)(F, G),
        [S, H] = r.useState(3),
        V = r.useCallback((e) => {
            var t;
            return H((t = e.contentRect.width) >= 692 ? 3 : t >= 456 ? 2 : 1);
        }, []),
        X = (0, c.w)(V),
        z = r.useCallback(async () => {
            (await a(), (0, C.o)());
        }, [a]);
    return (0, l.jsx)(s.d, {
        transitionState: t,
        onClose: a,
        "aria-label": _.replace("\n", " "),
        size: "xl",
        children: (0, l.jsxs)("div", {
            className: A.DA,
            children: [
                (0, l.jsx)(n.h, { color: "blue", className: A.D7, "aria-hidden": !0 }),
                (0, l.jsx)("div", { className: A.XV, children: (0, l.jsx)(d.s_, { shouldColorMix: !0 }) }),
                (0, l.jsx)(o.Ip, {
                    ref: G,
                    className: A.XG,
                    children: (0, l.jsx)("div", {
                        ref: X,
                        className: A.Qs,
                        children: (0, l.jsxs)(u.F, {
                            component: (0, l.jsxs)("div", {
                                className: A.wx,
                                children: [
                                    (0, l.jsx)(f.D, {
                                        variant: "nitro-md",
                                        color: "text-default",
                                        className: A.DD,
                                        children: _,
                                    }),
                                    (0, l.jsx)(g.E, {
                                        variant: "body-md/normal",
                                        color: "text-strong",
                                        className: A.h_,
                                        children: v.intl.string(P.body),
                                    }),
                                ],
                            }),
                            children: [
                                q
                                    ? (0, l.jsxs)("div", {
                                          children: [
                                              (0, l.jsx)(y.A, {
                                                  ...B,
                                                  variant: "serverHome",
                                                  placeholder: v.intl.string(P.placeholder),
                                                  autoFocus: !0,
                                              }),
                                              D,
                                          ],
                                      })
                                    : (0, l.jsx)(x, { onMakePersonalApp: z }),
                                (0, l.jsx)(j.A, {
                                    title: v.intl.string(P.featured),
                                    children: (0, l.jsx)(p.A, {
                                        inspirations: E,
                                        onCopyPrompt: q ? M : void 0,
                                        columns: S,
                                    }),
                                }),
                            ],
                        }),
                    }),
                }),
            ],
        }),
    });
}
