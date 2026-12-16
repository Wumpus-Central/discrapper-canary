a.d(e, { default: () => k });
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
    m = a(565039),
    c = a(230580),
    h = a(655819),
    v = a(11260),
    P = a(942393),
    y = a(381991),
    b = a(258576),
    x = a(146587);
let w = {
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
let j = {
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
function k(t) {
    let { transitionState: e, onClose: a, target: k } = t,
        S = j[k.type],
        N = x.intl.string(S.title),
        _ = l.useMemo(
            () =>
                ("server" === k.type
                    ? [
                          {
                              id: "raid-calendar",
                              category: "apps",
                              name: x.intl.string(b.default.mOE912),
                              shortPrompt: x.intl.string(b.default.OfEy3v),
                              fullPrompt: x.intl.string(b.default.xsTuCw),
                          },
                          {
                              id: "living-room",
                              category: "games",
                              name: x.intl.string(b.default.UfzXr8),
                              shortPrompt: x.intl.string(b.default.EZpPEJ),
                              fullPrompt: x.intl.string(b.default.f0YB6D),
                          },
                          {
                              id: "trade-board",
                              category: "apps",
                              name: x.intl.string(b.default.SxwHc1),
                              shortPrompt: x.intl.string(b.default.qlejzt),
                              fullPrompt: x.intl.string(b.default["BpkAF+"]),
                          },
                          {
                              id: "whiteboard",
                              category: "apps",
                              name: x.intl.string(b.default.GFRkzJ),
                              shortPrompt: x.intl.string(b.default["58LkUN"]),
                              fullPrompt: x.intl.string(b.default["uck/aT"]),
                          },
                          {
                              id: "trivia-night",
                              category: "games",
                              name: x.intl.string(b.default["ByPV+N"]),
                              shortPrompt: x.intl.string(b.default["3UWUhJ"]),
                              fullPrompt: x.intl.string(b.default.rrVzne),
                          },
                          {
                              id: "welcome-bot",
                              category: "chat_bot",
                              name: x.intl.string(b.default.v4tL2t),
                              shortPrompt: x.intl.string(b.default.jECaHi),
                              fullPrompt: x.intl.string(b.default.wceBjN),
                          },
                      ]
                    : [
                          {
                              id: "aram-stats",
                              category: "profile_widget",
                              name: x.intl.string(b.default.XGQDYL),
                              shortPrompt: x.intl.string(b.default.OBVYt5),
                              fullPrompt: x.intl.string(b.default.ulVD6M),
                          },
                          {
                              id: "now-playing",
                              category: "profile_widget",
                              name: x.intl.string(b.default.RYM9QN),
                              shortPrompt: x.intl.string(b.default.noKieE),
                              fullPrompt: x.intl.string(b.default.gWrGNN),
                          },
                          {
                              id: "game-shelf",
                              category: "profile_widget",
                              name: x.intl.string(b.default.Iuyc6n),
                              shortPrompt: x.intl.string(b.default.f37V39),
                              fullPrompt: x.intl.string(b.default["04ZHMv"]),
                          },
                          {
                              id: "pixel-pet",
                              category: "profile_widget",
                              name: x.intl.string(b.default["uz+ATH"]),
                              shortPrompt: x.intl.string(b.default.kIXS3t),
                              fullPrompt: x.intl.string(b.default.w8rxXq),
                          },
                          {
                              id: "countdown",
                              category: "profile_widget",
                              name: x.intl.string(b.default["W+Cygn"]),
                              shortPrompt: x.intl.string(b.default.N3kq6h),
                              fullPrompt: x.intl.string(b.default.YGLACB),
                          },
                          {
                              id: "about-me",
                              category: "profile_widget",
                              name: x.intl.string(b.default.Pn5qu8),
                              shortPrompt: x.intl.string(b.default.oaXmIL),
                              fullPrompt: x.intl.string(b.default["s00jt/"]),
                          },
                      ]
                ).map((t) => ({ ...t, image: w[t.id] })),
            [k.type],
        ),
        {
            canCreate: B,
            promptBoxProps: C,
            importInput: E,
            copyPrompt: H,
        } = (0, v.A)("server" === k.type ? k.guildId : null, a),
        X = l.useRef(null),
        I = (0, P.A)(H, X),
        [M, q] = l.useState(3),
        G = l.useCallback((t) => {
            var e;
            return q((e = t.contentRect.width) >= 692 ? 3 : e >= 456 ? 2 : 1);
        }, []),
        L = (0, f.w)(G),
        z = l.useCallback(async () => {
            (await a(), (0, y.o)());
        }, [a]);
    return (0, r.jsx)(s.d, {
        transitionState: e,
        onClose: a,
        "aria-label": N.replace("\n", " "),
        size: "xl",
        children: (0, r.jsxs)("div", {
            className: A.DA,
            children: [
                (0, r.jsx)(i.h, { color: "blue", className: A.D7, "aria-hidden": !0 }),
                (0, r.jsx)("div", { className: A.XV, children: (0, r.jsx)(n.s_, { shouldColorMix: !0 }) }),
                (0, r.jsx)(d.Ip, {
                    ref: X,
                    className: A.XG,
                    children: (0, r.jsx)("div", {
                        ref: L,
                        className: A.Qs,
                        children: (0, r.jsxs)(o.F, {
                            component: (0, r.jsxs)("div", {
                                className: A.wx,
                                children: [
                                    (0, r.jsx)(u.D, {
                                        variant: "nitro-md",
                                        color: "text-default",
                                        className: A.DD,
                                        children: N,
                                    }),
                                    (0, r.jsx)(g.E, {
                                        variant: "body-md/normal",
                                        color: "text-strong",
                                        className: A.h_,
                                        children: x.intl.string(S.body),
                                    }),
                                ],
                            }),
                            children: [
                                B
                                    ? (0, r.jsxs)("div", {
                                          children: [
                                              (0, r.jsx)(c.A, {
                                                  ...C,
                                                  variant: "serverHome",
                                                  placeholder: x.intl.string(S.placeholder),
                                                  autoFocus: !0,
                                              }),
                                              E,
                                          ],
                                      })
                                    : (0, r.jsx)(m.A, { onMakePersonalApp: z }),
                                (0, r.jsx)(h.A, {
                                    title: x.intl.string(S.featured),
                                    children: (0, r.jsx)(p.A, {
                                        inspirations: _,
                                        onCopyPrompt: B ? I : void 0,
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
