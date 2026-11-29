(l.r(e), l.d(e, { default: () => sv }));
var n = l(477900),
    a = l(582128),
    t = l(806163),
    i = l(834730),
    r = l(289873),
    c = l(976860),
    o = l(200789),
    d = l(750736),
    m = l(404373),
    u = l(499466),
    x = l(503698),
    j = l.n(x),
    N = l(95362),
    h = l(805251),
    v = l(534514),
    f = l(65593),
    p = l(101766),
    E = l(855986),
    y = l(821609),
    g = l(646514),
    A = l(775602),
    b = l(486020),
    I = l(591138),
    C = l(917267),
    L = l(621466);
let O = "data-conjure-carousel-card";
var w = l(258576),
    _ = l(792996),
    F = l(19493);
function M(s) {
    s.preventDefault();
}
let z = a.memo(function (s) {
        let { inspiration: e, onCopyPrompt: l, repeat: a = !1 } = s,
            t = C.z[e.category];
        return (0, n.jsxs)("li", {
            className: F.AS,
            "aria-hidden": !!a || void 0,
            [O]: "",
            children: [
                (0, n.jsxs)("div", {
                    className: F.rl,
                    children: [
                        (0, n.jsx)("img", {
                            className: F.my,
                            src: (0, b.AE)(void 0, e.authorAvatarSeed),
                            alt: "",
                            "aria-hidden": !0,
                        }),
                        (0, n.jsx)(i.E, {
                            variant: "body-sm/medium",
                            color: "text-strong",
                            className: F.Tq,
                            children: e.shortPrompt,
                        }),
                    ],
                }),
                (0, n.jsxs)("div", {
                    className: F.Nr,
                    children: [
                        (0, n.jsxs)("div", {
                            className: F.xn,
                            children: [
                                (0, n.jsx)("img", { className: F.q_, src: e.image, alt: "" }),
                                (0, n.jsx)("div", {
                                    className: F.o1,
                                    children: (0, n.jsx)(y.$, {
                                        variant: "primary",
                                        size: "sm",
                                        text: _.intl.string(w.default["6CQjTy"]),
                                        tabIndex: a ? -1 : void 0,
                                        onMouseDown: a ? M : void 0,
                                        onClick: () => l(e.fullPrompt),
                                    }),
                                }),
                            ],
                        }),
                        (0, n.jsxs)("div", {
                            className: F.qr,
                            children: [
                                (0, n.jsx)("div", {
                                    className: F.Yl,
                                    "aria-hidden": !0,
                                    children: (0, n.jsx)(t, { size: "md", color: g.A.colors.ICON_STRONG }),
                                }),
                                (0, n.jsxs)("div", {
                                    className: F.PJ,
                                    children: [
                                        (0, n.jsx)(i.E, {
                                            variant: "body-md/semibold",
                                            color: "text-strong",
                                            lineClamp: 1,
                                            children: e.name,
                                        }),
                                        (0, n.jsx)(i.E, {
                                            variant: "body-sm/normal",
                                            color: "text-subtle",
                                            lineClamp: 1,
                                            children: (0, I.Y)(e.category),
                                        }),
                                    ],
                                }),
                            ],
                        }),
                    ],
                }),
            ],
        });
    }),
    G = a.memo(function (s) {
        var e;
        let { inspirations: l, onCopyPrompt: t } = s,
            i = (0, E.bG)([A.Ay], () => A.Ay.useReducedMotion),
            r = a.useRef(null),
            c = a.useRef(null),
            o = (function (s, e, l, n) {
                let [t, i] = a.useState(1);
                return (
                    a.useLayoutEffect(() => {
                        let a = s.current,
                            t = e.current;
                        if (!n || null == a || null == t || 0 === l) return;
                        function r() {
                            if (null == a || null == t) return;
                            let s = t.querySelector(`[${O}]`);
                            if (null == s) return;
                            let e = parseFloat(getComputedStyle(t).columnGap),
                                n = s.offsetWidth + (Number.isNaN(e) ? 0 : e);
                            n <= 0 || i(Math.max(1, Math.ceil((a.clientWidth + 2 * n) / (n * l))));
                        }
                        r();
                        let c = new ResizeObserver(r);
                        return (c.observe(a), () => c.disconnect());
                    }, [s, e, l, n]),
                    n ? t : 1
                );
            })(r, c, l.length, !i);
        return (
            (e = !i),
            a.useEffect(() => {
                let s = r.current,
                    l = c.current;
                if (null == s || null == l) return;
                let n = [],
                    a = [],
                    t = 1,
                    i = 0,
                    o = 1,
                    d = 0,
                    m = 0,
                    u = null,
                    x = !1,
                    j = !1,
                    N = document.hasFocus(),
                    h = !0;
                function v() {
                    if (null == s || null == l) return;
                    a = (n = Array.from(l.querySelectorAll(`[${O}]`))).map((s) => s.offsetLeft + s.offsetWidth / 2);
                    let r = (t = n.length > 1 ? Math.abs(n[1].offsetLeft - n[0].offsetLeft) : 1) * n.length;
                    ((i = e && r >= s.clientWidth + 2 * t ? r : 0),
                        (o = "rtl" === getComputedStyle(s).direction ? -1 : 1));
                }
                function f() {
                    if (null == s) return;
                    let e = s.scrollLeft + s.clientWidth / 2;
                    n.forEach((s, l) => {
                        var n, r;
                        let c,
                            m,
                            u = a[l] - e;
                        i > 0 && (u = ((((u - d * o + (n = i) / 2) % n) + n) % n) - n / 2);
                        let { angleDeg: x, dropPx: j } =
                            ((r = u / t),
                            (m =
                                (t / ((4 * Math.PI) / 180)) *
                                (1 - Math.cos(((c = Math.max(-12, Math.min(12, 4 * r))) * Math.PI) / 180))),
                            { angleDeg: c, dropPx: m });
                        (s.style.setProperty("--custom-conjure-home-carousel-shift", `${e + u - a[l]}px`),
                            s.style.setProperty("--custom-conjure-home-carousel-angle", `${x}deg`),
                            s.style.setProperty("--custom-conjure-home-carousel-drop", `${j}px`));
                    });
                }
                function p(s) {
                    (null != u && i > 0 && (d = (d + (30 * (s - u)) / 1e3) % i),
                        (u = s),
                        f(),
                        (m = requestAnimationFrame(p)));
                }
                function E() {
                    let s = e && !x && !j && N && h;
                    s && 0 === m
                        ? ((u = null), (m = requestAnimationFrame(p)))
                        : s || 0 === m || (cancelAnimationFrame(m), (m = 0));
                }
                function y() {
                    ((x = !0), E());
                }
                function g() {
                    ((x = !1), E());
                }
                function A() {
                    ((j = !0), E());
                }
                function b(e) {
                    ((j = (0, L.vq)(e.relatedTarget, Node) && s?.contains(e.relatedTarget) === !0), E());
                }
                function I() {
                    ((N = !0), E());
                }
                function C() {
                    ((N = !1), E());
                }
                (v(), f(), E());
                let w = new ResizeObserver(() => {
                    (v(), f());
                });
                (w.observe(s), w.observe(l));
                let _ = new IntersectionObserver((s) => {
                    let [e] = s;
                    ((h = e.isIntersecting), E());
                });
                return (
                    _.observe(s),
                    s.addEventListener("scroll", f, { passive: !0 }),
                    s.addEventListener("pointerenter", y),
                    s.addEventListener("pointerleave", g),
                    s.addEventListener("focusin", A),
                    s.addEventListener("focusout", b),
                    window.addEventListener("focus", I),
                    window.addEventListener("blur", C),
                    () => {
                        (cancelAnimationFrame(m),
                            w.disconnect(),
                            _.disconnect(),
                            s.removeEventListener("scroll", f),
                            s.removeEventListener("pointerenter", y),
                            s.removeEventListener("pointerleave", g),
                            s.removeEventListener("focusin", A),
                            s.removeEventListener("focusout", b),
                            window.removeEventListener("focus", I),
                            window.removeEventListener("blur", C));
                    }
                );
            }, [r, c, e]),
            (0, n.jsx)("section", {
                ref: r,
                className: i ? F.vV : F.Dk,
                "aria-label": _.intl.string(w.default.Qc4S39),
                children: (0, n.jsx)("ul", {
                    ref: c,
                    className: F.u4,
                    children: Array.from({ length: o }, (s, e) =>
                        l.map((s) => (0, n.jsx)(z, { inspiration: s, onCopyPrompt: t, repeat: e > 0 }, `${s.id}-${e}`)),
                    ),
                }),
            })
        );
    });
var T = l(164845),
    k = l(628284),
    R = l(369606),
    D = l(926268),
    P = l(430392),
    W = l(406810),
    q = l(231483),
    K = l(707554);
let B = [
    { id: "apps", title: w.default["bvcT/Q"], description: w.default.ArcJqa },
    { id: "bots", title: w.default.KBHZfO, description: w.default.qNmKhG },
    { id: "games", title: w.default["JU01/4"], description: w.default.FXwLsv },
    { id: "automod", title: w.default["+EKk4D"], description: w.default.fpXK3z },
    { id: "overlay-widgets", title: w.default.uVOH1p, description: w.default.zm7y9u },
    { id: "profile-widgets", title: w.default.GUb2zA, description: w.default["v+F6qW"] },
];
var H = l(651346);
function S(s) {
    let { className: e } = s;
    return (0, n.jsx)("span", { className: j()(H.n8, e) });
}
let $ = {
    apps: function () {
        return (0, n.jsxs)("div", {
            className: H.x,
            children: [
                (0, n.jsxs)("div", {
                    className: H.My,
                    children: [
                        (0, n.jsx)("span", { className: H._w }),
                        (0, n.jsx)("span", { className: H._w }),
                        (0, n.jsx)("span", { className: H._w }),
                    ],
                }),
                (0, n.jsx)(S, { className: H.Lm }),
                (0, n.jsx)("div", {
                    className: H.Oh,
                    children: [0, 1, 2].map((s) =>
                        (0, n.jsxs)(
                            "div",
                            {
                                className: H.ZW,
                                children: [
                                    (0, n.jsx)("span", { className: H.NU }),
                                    0 === s
                                        ? (0, n.jsx)(k.CircleCheckIcon, {
                                              size: "xs",
                                              color: g.A.colors.ICON_BRAND,
                                              className: H._6,
                                          })
                                        : null,
                                    (0, n.jsx)(S, { className: H.Eg }),
                                ],
                            },
                            s,
                        ),
                    ),
                }),
            ],
        });
    },
    games: function () {
        return (0, n.jsxs)("div", {
            className: j()(H.x, H.jG),
            children: [
                (0, n.jsx)("span", { className: j()(H.gg, H.K1) }),
                (0, n.jsx)("span", { className: j()(H.gg, H.W2) }),
                (0, n.jsx)("span", { className: j()(H.Fs, H.A$) }),
                (0, n.jsx)("span", { className: j()(H.Fs, H.eP) }),
                (0, n.jsx)("span", { className: j()(H.Fs, H.kc) }),
                (0, n.jsx)("span", { className: j()(H.Fs, H.OE) }),
                (0, n.jsx)("span", { className: H.OC }),
                (0, n.jsxs)("div", {
                    className: H.si,
                    children: [
                        (0, n.jsx)(R.TrophyIcon, { size: "xxs", color: g.A.colors.ICON_FEEDBACK_WARNING }),
                        (0, n.jsx)(i.E, { variant: "body-xs/semibold", color: "none", className: H.o9, children: 128 }),
                    ],
                }),
                (0, n.jsxs)("div", {
                    className: H.KQ,
                    children: [
                        (0, n.jsx)(D.HeartIcon, { size: "xxs", color: g.A.colors.ICON_FEEDBACK_CRITICAL }),
                        (0, n.jsx)(D.HeartIcon, { size: "xxs", color: g.A.colors.ICON_FEEDBACK_CRITICAL }),
                        (0, n.jsx)(D.HeartIcon, { size: "xxs", color: g.A.colors.ICON_OVERLAY_LIGHT }),
                    ],
                }),
            ],
        });
    },
    bots: function () {
        return (0, n.jsxs)("div", {
            className: H.x,
            children: [
                (0, n.jsxs)("div", {
                    className: H.$y,
                    children: [(0, n.jsx)("span", { className: H.m$ }), (0, n.jsx)(S, { className: H.Md })],
                }),
                (0, n.jsxs)("div", {
                    className: H.iU,
                    children: [
                        (0, n.jsx)("span", {
                            className: j()(H.my, H.FY),
                            children: (0, n.jsx)(P.RobotIcon, { size: "xs", color: g.A.colors.ICON_OVERLAY_LIGHT }),
                        }),
                        (0, n.jsxs)("div", {
                            className: H.OS,
                            children: [
                                (0, n.jsxs)("div", {
                                    className: H.f9,
                                    children: [
                                        (0, n.jsx)(S, { className: H.iE }),
                                        (0, n.jsx)(i.E, {
                                            variant: "body-xs/semibold",
                                            color: "none",
                                            className: H.AO,
                                            children: _.intl.string(w.default.VlgiLf),
                                        }),
                                    ],
                                }),
                                (0, n.jsx)(S, { className: H.xs }),
                                (0, n.jsx)(S, { className: H.Md }),
                            ],
                        }),
                    ],
                }),
            ],
        });
    },
    "profile-widgets": function () {
        return (0, n.jsxs)("div", {
            className: j()(H.x, H.ME),
            children: [
                (0, n.jsx)("span", { className: H.CK }),
                (0, n.jsxs)("div", {
                    className: H.kI,
                    children: [
                        (0, n.jsx)("span", { className: j()(H.my, H.jU) }),
                        (0, n.jsx)(S, { className: H.iE }),
                        (0, n.jsxs)("div", {
                            className: H.Wy,
                            children: [
                                (0, n.jsx)("div", {
                                    className: H.M1,
                                    children: [0, 1].map((s) =>
                                        (0, n.jsxs)(
                                            "div",
                                            {
                                                className: H.dJ,
                                                children: [
                                                    (0, n.jsx)(S, { className: H.cR }),
                                                    (0, n.jsx)(S, { className: H.Zh }),
                                                ],
                                            },
                                            s,
                                        ),
                                    ),
                                }),
                                (0, n.jsx)("div", {
                                    className: H.bW,
                                    children: [0, 1, 2, 3, 4, 5].map((s) => (0, n.jsx)("span", { className: H.QR }, s)),
                                }),
                            ],
                        }),
                    ],
                }),
            ],
        });
    },
    "overlay-widgets": function () {
        return (0, n.jsxs)("div", {
            className: H.JH,
            children: [
                (0, n.jsx)("span", { className: H.rx }),
                (0, n.jsx)("span", { className: H.ny }),
                (0, n.jsx)("span", { className: H.ZH }),
                (0, n.jsx)("div", {
                    className: H.$Y,
                    children: [0, 1, 2].map((s) =>
                        (0, n.jsxs)(
                            "div",
                            {
                                className: H.fn,
                                children: [
                                    (0, n.jsx)("span", { className: j()(H._h, { [H.zY]: 0 === s }) }),
                                    (0, n.jsx)(S, { className: H.Av }),
                                ],
                            },
                            s,
                        ),
                    ),
                }),
                (0, n.jsxs)("div", {
                    className: H.Y5,
                    children: [
                        (0, n.jsx)(W.ClockIcon, { size: "xxs", color: g.A.colors.ICON_OVERLAY_LIGHT }),
                        (0, n.jsx)(S, { className: H.jB }),
                    ],
                }),
            ],
        });
    },
    automod: function () {
        return (0, n.jsxs)("div", {
            className: H.x,
            children: [
                (0, n.jsxs)("div", {
                    className: H.iU,
                    children: [
                        (0, n.jsx)("span", { className: H.my }),
                        (0, n.jsxs)("div", {
                            className: H.OS,
                            children: [
                                (0, n.jsx)(S, { className: H.iE }),
                                (0, n.jsx)(S, { className: j()(H.xs, H.pc) }),
                                (0, n.jsx)(S, { className: j()(H.Md, H.pc) }),
                            ],
                        }),
                    ],
                }),
                (0, n.jsxs)("div", {
                    className: H.jC,
                    children: [
                        (0, n.jsx)(q.ShieldIcon, { size: "sm", color: g.A.colors.ICON_FEEDBACK_CRITICAL }),
                        (0, n.jsxs)("div", {
                            className: H.qQ,
                            children: [
                                (0, n.jsx)(S, { className: j()(H.Md, H.k8) }),
                                (0, n.jsx)(S, { className: j()(H.nq, H.k8) }),
                            ],
                        }),
                    ],
                }),
            ],
        });
    },
};
function Y(s) {
    let { id: e } = s,
        l = $[e];
    return (0, n.jsx)(l, {});
}
let Q = a.memo(function () {
    let s = a.useId();
    return (0, n.jsx)("section", {
        className: H.GG,
        "aria-labelledby": s,
        children: (0, n.jsx)(K.F, {
            component: (0, n.jsx)(v.D, {
                id: s,
                variant: "heading-lg/medium",
                children: _.intl.string(w.default.IiQEVd),
            }),
            children: (0, n.jsx)("ul", {
                className: H.Vg,
                children: B.map((s) => {
                    let { id: e, title: l, description: a } = s;
                    return (0, n.jsxs)(
                        "li",
                        {
                            className: H.Vs,
                            children: [
                                (0, n.jsx)("div", {
                                    className: H.Tn,
                                    "aria-hidden": !0,
                                    children: (0, n.jsx)(Y, { id: e }),
                                }),
                                (0, n.jsxs)("div", {
                                    className: H.pG,
                                    children: [
                                        (0, n.jsx)(v.D, {
                                            variant: "body-md/semibold",
                                            color: "text-strong",
                                            children: _.intl.string(l),
                                        }),
                                        (0, n.jsx)(i.E, {
                                            variant: "body-sm/normal",
                                            color: "text-subtle",
                                            children: _.intl.string(a),
                                        }),
                                    ],
                                }),
                            ],
                        },
                        e,
                    );
                }),
            }),
        }),
    });
});
var V = l(452334),
    U = l(698638),
    Z = l(606128),
    J = l(260024);
function X() {
    let s = (0, p.A)("home"),
        e = a.useMemo(() => (0, C.H)(), []),
        { busy: l, promptBoxProps: t, importInput: r, addDroppedFiles: c, copyPrompt: o } = (0, V.A)(null);
    return (0, n.jsx)("div", {
        className: j()(J.MY, Z.T),
        children: (0, n.jsxs)("main", {
            className: J.iW,
            children: [
                l
                    ? null
                    : (0, n.jsx)(f.A, {
                          title: _.intl.string(w.default.gy7byi),
                          description: _.intl.string(w.default["dkv/WO"]),
                          icons: U.ir,
                          onDrop: c,
                      }),
                (0, n.jsx)(N.Ip, {
                    ref: s,
                    className: J.XG,
                    children: (0, n.jsxs)("div", {
                        className: J.Qs,
                        children: [
                            (0, n.jsxs)("div", {
                                className: J.Lv,
                                children: [
                                    (0, n.jsxs)("div", {
                                        className: J.ZK,
                                        children: [
                                            (0, n.jsx)("div", {
                                                children: (0, n.jsx)(h.E, {
                                                    type: { text: _.intl.string(w.default.y6T1Nu) },
                                                    variant: "primary",
                                                }),
                                            }),
                                            (0, n.jsx)(v.D, {
                                                variant: "display-lg",
                                                color: "text-strong",
                                                className: J.DD,
                                                children: _.intl.string(w.default.doYpEy),
                                            }),
                                            (0, n.jsx)(i.E, {
                                                variant: "body-md/normal",
                                                color: "text-strong",
                                                className: J.VA,
                                                children: _.intl.string(w.default.BH58fD),
                                            }),
                                        ],
                                    }),
                                    (0, n.jsxs)("div", {
                                        className: J.ZK,
                                        children: [
                                            (0, n.jsx)(T.A, { ...t }),
                                            r,
                                            (0, n.jsx)(i.E, {
                                                variant: "footnote/normal",
                                                color: "text-muted",
                                                children: _.intl.string(w.default.hebdhA),
                                            }),
                                        ],
                                    }),
                                ],
                            }),
                            (0, n.jsx)(G, { inspirations: e, onCopyPrompt: o }),
                            (0, n.jsx)(Q, {}),
                        ],
                    }),
                }),
            ],
        }),
    });
}
var ss = l(233470),
    se = l(434279),
    sl = l(260498),
    sn = l(16619),
    sa = l(313537),
    st = l(390924),
    si = l(425853),
    sr = l(227007),
    sc = l(398773),
    so = l(751841),
    sd = l(374523),
    sm = l(159308);
let su = "ConjurePage";
function sx() {
    return (0, n.jsx)("div", {
        className: sm.l,
        children: (0, n.jsx)(i.E, {
            variant: "body-md/normal",
            color: "text-muted",
            children: _.intl.string(w.default.BGh3xB),
        }),
    });
}
function sj() {
    (0, c.bG)((0, so.hU)(null));
}
function sN(s) {
    let { projectId: e, workspaceGuildId: l } = s,
        { project: i, settled: u } = (0, sd.A)(e);
    (0, m.wB)(e);
    let x = (null != i ? (0, se.wu)(i) : null) ?? l,
        j = (0, t.zy)().state,
        N = (0, sa.fL)(i),
        h = (0, st.A)(N, su),
        v = (0, o.r)(null == N ? e : null, j?.conjureEntryPoint),
        f = null != N || (null == i && !u);
    return (a.useEffect(() => {
        (0, sc.jQ)(e, { inServer: f });
    }, [e, f]),
    a.useEffect(() => {
        null != N && h && (0, c.bG)({ pathname: (0, so.Oj)(N, e), state: { ...j, conjureOpenTracked: v(e) } });
    }, [N, h, e, j, v]),
    null == N || h)
        ? null == N && (null != i || u)
            ? null == x
                ? (0, n.jsx)(sx, {})
                : (0, n.jsx)(sr.A.Provider, {
                      value: e,
                      children: (0, n.jsx)(d.A, { project: i, projectsLoaded: u, onBack: sj, guildId: x }),
                  })
            : (0, n.jsx)("div", { className: sm.l, children: (0, n.jsx)(r.y, {}) })
        : (0, n.jsx)(si.A, {});
}
function sh(s) {
    let { projectId: e } = s,
        l = (0, sn.rX)(su);
    return (a.useEffect(() => {
        sl.Ay.hasFetchedOwnedProjects() || (0, ss.listProjects)();
    }, []),
    a.useEffect(() => {
        null == e && (0, sc.jQ)(null);
    }, [e]),
    a.useEffect(() => sc.mE, []),
    null == e)
        ? (0, n.jsx)("div", { className: sm.i, children: null == l ? (0, n.jsx)(sx, {}) : (0, n.jsx)(X, {}) })
        : (0, n.jsx)(sN, { projectId: e, workspaceGuildId: l }, e);
}
function sv(s) {
    let { projectId: e } = s;
    return (0, u.TW)(su) ? (0, n.jsx)(sh, { projectId: e }) : null;
}
