a.d(e, { default: () => N });
var r = a(477900),
    l = a(582128),
    s = a(234103),
    i = a(315629),
    n = a(20742),
    d = a(95362),
    o = a(707554),
    u = a(534514),
    g = a(834730),
    f = a(770178),
    p = a(186209),
    m = a(331322),
    c = a(43990),
    h = a(215380),
    v = a(146587);
function y(t) {
    let { onMakePersonalApp: e } = t;
    return (0, r.jsxs)(m.B, {
        gap: 12,
        align: "start",
        children: [
            (0, r.jsx)(g.E, {
                variant: "body-md/normal",
                color: "text-default",
                children: v.intl.string(h.default["+aodaP"]),
            }),
            (0, r.jsx)(c.$, { variant: "primary", text: v.intl.string(h.default.q5uYqG), onClick: e }),
        ],
    });
}
var P = a(230580),
    b = a(655819),
    x = a(11260),
    w = a(942393),
    j = a(381991);
let A = {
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
var k = a(430775);
let S = {
    server: {
        title: h.default.G0N35R,
        body: h.default.JMKCxT,
        placeholder: h.default["8NeF2H"],
        featured: h.default.vmpPbl,
    },
    profile: {
        title: h.default.KSdl8e,
        body: h.default["16yJd1"],
        placeholder: h.default.EHIeGB,
        featured: h.default.ITrkmL,
    },
};
function N(t) {
    let { transitionState: e, onClose: a, target: m } = t,
        c = S[m.type],
        N = v.intl.string(c.title),
        _ = l.useMemo(
            () =>
                ("server" === m.type
                    ? [
                          {
                              id: "raid-calendar",
                              category: "apps",
                              name: v.intl.string(h.default.mOE912),
                              shortPrompt: v.intl.string(h.default.OfEy3v),
                              fullPrompt: v.intl.string(h.default.xsTuCw),
                          },
                          {
                              id: "living-room",
                              category: "games",
                              name: v.intl.string(h.default.UfzXr8),
                              shortPrompt: v.intl.string(h.default.EZpPEJ),
                              fullPrompt: v.intl.string(h.default.f0YB6D),
                          },
                          {
                              id: "trade-board",
                              category: "apps",
                              name: v.intl.string(h.default.SxwHc1),
                              shortPrompt: v.intl.string(h.default.qlejzt),
                              fullPrompt: v.intl.string(h.default["BpkAF+"]),
                          },
                          {
                              id: "whiteboard",
                              category: "apps",
                              name: v.intl.string(h.default.GFRkzJ),
                              shortPrompt: v.intl.string(h.default["58LkUN"]),
                              fullPrompt: v.intl.string(h.default["uck/aT"]),
                          },
                          {
                              id: "trivia-night",
                              category: "games",
                              name: v.intl.string(h.default["ByPV+N"]),
                              shortPrompt: v.intl.string(h.default["3UWUhJ"]),
                              fullPrompt: v.intl.string(h.default.rrVzne),
                          },
                          {
                              id: "welcome-bot",
                              category: "chat_bot",
                              name: v.intl.string(h.default.v4tL2t),
                              shortPrompt: v.intl.string(h.default.jECaHi),
                              fullPrompt: v.intl.string(h.default.wceBjN),
                          },
                      ]
                    : [
                          {
                              id: "aram-stats",
                              category: "profile_widget",
                              name: v.intl.string(h.default.XGQDYL),
                              shortPrompt: v.intl.string(h.default.OBVYt5),
                              fullPrompt: v.intl.string(h.default.ulVD6M),
                          },
                          {
                              id: "now-playing",
                              category: "profile_widget",
                              name: v.intl.string(h.default.RYM9QN),
                              shortPrompt: v.intl.string(h.default.noKieE),
                              fullPrompt: v.intl.string(h.default.gWrGNN),
                          },
                          {
                              id: "game-shelf",
                              category: "profile_widget",
                              name: v.intl.string(h.default.Iuyc6n),
                              shortPrompt: v.intl.string(h.default.f37V39),
                              fullPrompt: v.intl.string(h.default["04ZHMv"]),
                          },
                          {
                              id: "pixel-pet",
                              category: "profile_widget",
                              name: v.intl.string(h.default["uz+ATH"]),
                              shortPrompt: v.intl.string(h.default.kIXS3t),
                              fullPrompt: v.intl.string(h.default.w8rxXq),
                          },
                          {
                              id: "countdown",
                              category: "profile_widget",
                              name: v.intl.string(h.default["W+Cygn"]),
                              shortPrompt: v.intl.string(h.default.N3kq6h),
                              fullPrompt: v.intl.string(h.default.YGLACB),
                          },
                          {
                              id: "about-me",
                              category: "profile_widget",
                              name: v.intl.string(h.default.Pn5qu8),
                              shortPrompt: v.intl.string(h.default.oaXmIL),
                              fullPrompt: v.intl.string(h.default["s00jt/"]),
                          },
                      ]
                ).map((t) => ({ ...t, image: A[t.id] })),
            [m.type],
        ),
        {
            canCreate: B,
            promptBoxProps: C,
            importInput: E,
            copyPrompt: H,
        } = (0, x.A)("server" === m.type ? m.guildId : null, a),
        X = l.useRef(null),
        q = (0, w.A)(H, X),
        [I, G] = l.useState(3),
        M = l.useCallback((t) => {
            var e;
            return G((e = t.contentRect.width) >= 692 ? 3 : e >= 456 ? 2 : 1);
        }, []),
        L = (0, f.w)(M),
        Y = l.useCallback(async () => {
            (await a(), (0, j.o)());
        }, [a]);
    return (0, r.jsx)(s.d, {
        transitionState: e,
        onClose: a,
        "aria-label": N.replace("\n", " "),
        size: "xl",
        children: (0, r.jsxs)("div", {
            className: k.DA,
            children: [
                (0, r.jsx)(i.h, { color: "blue", className: k.D7, "aria-hidden": !0 }),
                (0, r.jsx)("div", { className: k.XV, children: (0, r.jsx)(n.s_, { shouldColorMix: !0 }) }),
                (0, r.jsx)(d.Ip, {
                    ref: X,
                    className: k.XG,
                    children: (0, r.jsx)("div", {
                        ref: L,
                        className: k.Qs,
                        children: (0, r.jsxs)(o.F, {
                            component: (0, r.jsxs)("div", {
                                className: k.wx,
                                children: [
                                    (0, r.jsx)(u.D, {
                                        variant: "nitro-md",
                                        color: "text-default",
                                        className: k.DD,
                                        children: N,
                                    }),
                                    (0, r.jsx)(g.E, {
                                        variant: "body-md/normal",
                                        color: "text-strong",
                                        className: k.h_,
                                        children: v.intl.string(c.body),
                                    }),
                                ],
                            }),
                            children: [
                                B
                                    ? (0, r.jsxs)("div", {
                                          children: [
                                              (0, r.jsx)(P.A, {
                                                  ...C,
                                                  variant: "serverHome",
                                                  placeholder: v.intl.string(c.placeholder),
                                                  autoFocus: !0,
                                              }),
                                              E,
                                          ],
                                      })
                                    : (0, r.jsx)(y, { onMakePersonalApp: Y }),
                                (0, r.jsx)(b.A, {
                                    title: v.intl.string(c.featured),
                                    children: (0, r.jsx)(p.A, {
                                        inspirations: _,
                                        onCopyPrompt: B ? q : void 0,
                                        columns: I,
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
