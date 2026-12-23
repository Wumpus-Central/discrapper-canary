a.d(e, { default: () => B });
var r = a(477900),
    l = a(582128),
    s = a(192308),
    i = a(234103),
    n = a(315629),
    d = a(20742),
    o = a(95362),
    u = a(707554),
    f = a(534514),
    g = a(834730),
    p = a(770178),
    m = a(526767),
    c = a(186209),
    h = a(331322),
    v = a(43990),
    y = a(215380),
    P = a(146587);
function b(t) {
    let { onMakePersonalApp: e } = t;
    return (0, r.jsxs)(h.B, {
        gap: 12,
        align: "start",
        children: [
            (0, r.jsx)(g.E, {
                variant: "body-md/normal",
                color: "text-default",
                children: P.intl.string(y.default["+aodaP"]),
            }),
            (0, r.jsx)(v.$, { variant: "primary", text: P.intl.string(y.default.q5uYqG), onClick: e }),
        ],
    });
}
var x = a(230580),
    w = a(655819),
    j = a(11260),
    A = a(942393),
    k = a(381991);
let S = {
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
var N = a(430775);
let _ = {
    server: {
        title: y.default.G0N35R,
        body: y.default.JMKCxT,
        placeholder: y.default["8NeF2H"],
        featured: y.default.vmpPbl,
    },
    profile: {
        title: y.default.KSdl8e,
        body: y.default["16yJd1"],
        placeholder: y.default.EHIeGB,
        featured: y.default.ITrkmL,
    },
};
function B(t) {
    let { transitionState: e, onClose: a, target: h } = t,
        v = _[h.type],
        B = P.intl.string(v.title),
        C = l.useMemo(
            () =>
                ("server" === h.type
                    ? [
                          {
                              id: "raid-calendar",
                              category: "apps",
                              name: P.intl.string(y.default.mOE912),
                              shortPrompt: P.intl.string(y.default.OfEy3v),
                              fullPrompt: P.intl.string(y.default.xsTuCw),
                          },
                          {
                              id: "living-room",
                              category: "games",
                              name: P.intl.string(y.default.UfzXr8),
                              shortPrompt: P.intl.string(y.default.EZpPEJ),
                              fullPrompt: P.intl.string(y.default.f0YB6D),
                          },
                          {
                              id: "trade-board",
                              category: "apps",
                              name: P.intl.string(y.default.SxwHc1),
                              shortPrompt: P.intl.string(y.default.qlejzt),
                              fullPrompt: P.intl.string(y.default["BpkAF+"]),
                          },
                          {
                              id: "whiteboard",
                              category: "apps",
                              name: P.intl.string(y.default.GFRkzJ),
                              shortPrompt: P.intl.string(y.default["58LkUN"]),
                              fullPrompt: P.intl.string(y.default["uck/aT"]),
                          },
                          {
                              id: "trivia-night",
                              category: "games",
                              name: P.intl.string(y.default["ByPV+N"]),
                              shortPrompt: P.intl.string(y.default["3UWUhJ"]),
                              fullPrompt: P.intl.string(y.default.rrVzne),
                          },
                          {
                              id: "welcome-bot",
                              category: "chat_bot",
                              name: P.intl.string(y.default.v4tL2t),
                              shortPrompt: P.intl.string(y.default.jECaHi),
                              fullPrompt: P.intl.string(y.default.wceBjN),
                          },
                      ]
                    : [
                          {
                              id: "aram-stats",
                              category: "profile_widget",
                              name: P.intl.string(y.default.XGQDYL),
                              shortPrompt: P.intl.string(y.default.OBVYt5),
                              fullPrompt: P.intl.string(y.default.ulVD6M),
                          },
                          {
                              id: "now-playing",
                              category: "profile_widget",
                              name: P.intl.string(y.default.RYM9QN),
                              shortPrompt: P.intl.string(y.default.noKieE),
                              fullPrompt: P.intl.string(y.default.gWrGNN),
                          },
                          {
                              id: "game-shelf",
                              category: "profile_widget",
                              name: P.intl.string(y.default.Iuyc6n),
                              shortPrompt: P.intl.string(y.default.f37V39),
                              fullPrompt: P.intl.string(y.default["04ZHMv"]),
                          },
                          {
                              id: "pixel-pet",
                              category: "profile_widget",
                              name: P.intl.string(y.default["uz+ATH"]),
                              shortPrompt: P.intl.string(y.default.kIXS3t),
                              fullPrompt: P.intl.string(y.default.w8rxXq),
                          },
                          {
                              id: "countdown",
                              category: "profile_widget",
                              name: P.intl.string(y.default["W+Cygn"]),
                              shortPrompt: P.intl.string(y.default.N3kq6h),
                              fullPrompt: P.intl.string(y.default.YGLACB),
                          },
                          {
                              id: "about-me",
                              category: "profile_widget",
                              name: P.intl.string(y.default.Pn5qu8),
                              shortPrompt: P.intl.string(y.default.oaXmIL),
                              fullPrompt: P.intl.string(y.default["s00jt/"]),
                          },
                      ]
                ).map((t) => ({ ...t, image: S[t.id] })),
            [h.type],
        ),
        {
            canCreate: E,
            promptBoxProps: q,
            importInput: H,
            copyPrompt: X,
        } = (0, j.A)("server" === h.type ? h.guildId : null, s.s7, "profile" === h.type ? m.aq : void 0),
        I = l.useRef(null),
        G = (0, A.A)(X, I),
        [M, L] = l.useState(3),
        Y = l.useCallback((t) => {
            var e;
            return L((e = t.contentRect.width) >= 692 ? 3 : e >= 456 ? 2 : 1);
        }, []),
        z = (0, p.w)(Y),
        D = l.useCallback(async () => {
            (await a(), (0, k.o)());
        }, [a]);
    return (0, r.jsx)(i.d, {
        transitionState: e,
        onClose: a,
        "aria-label": B.replace("\n", " "),
        size: "xl",
        children: (0, r.jsxs)("div", {
            className: N.DA,
            children: [
                (0, r.jsx)(n.h, { color: "blue", className: N.D7, "aria-hidden": !0 }),
                (0, r.jsx)("div", { className: N.XV, children: (0, r.jsx)(d.s_, { shouldColorMix: !0 }) }),
                (0, r.jsx)(o.Ip, {
                    ref: I,
                    className: N.XG,
                    children: (0, r.jsx)("div", {
                        ref: z,
                        className: N.Qs,
                        children: (0, r.jsxs)(u.F, {
                            component: (0, r.jsxs)("div", {
                                className: N.wx,
                                children: [
                                    (0, r.jsx)(f.D, {
                                        variant: "nitro-md",
                                        color: "text-default",
                                        className: N.DD,
                                        children: B,
                                    }),
                                    (0, r.jsx)(g.E, {
                                        variant: "body-md/normal",
                                        color: "text-strong",
                                        className: N.h_,
                                        children: P.intl.string(v.body),
                                    }),
                                ],
                            }),
                            children: [
                                E
                                    ? (0, r.jsxs)("div", {
                                          children: [
                                              (0, r.jsx)(x.A, {
                                                  ...q,
                                                  variant: "serverHome",
                                                  placeholder: P.intl.string(v.placeholder),
                                                  autoFocus: !0,
                                              }),
                                              H,
                                          ],
                                      })
                                    : (0, r.jsx)(b, { onMakePersonalApp: D }),
                                (0, r.jsx)(w.A, {
                                    title: P.intl.string(v.featured),
                                    children: (0, r.jsx)(c.A, {
                                        inspirations: C,
                                        onCopyPrompt: E ? G : void 0,
                                        columns: M,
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
