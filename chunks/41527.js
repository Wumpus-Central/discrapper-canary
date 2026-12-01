n.d(e, { default: () => $ });
var i = n(477900),
    a = n(582128),
    s = n(164636),
    r = n(224640),
    l = n(430993),
    o = n(189213),
    c = n(772707),
    u = n(815021),
    d = n(696208),
    f = n(821609),
    E = n(331322),
    C = n(289873),
    m = n(97808),
    R = n(778712),
    I = n(534514),
    x = n(834730),
    N = n(155718),
    g = n(475743),
    j = n(765548),
    S = n(871309),
    _ = n(171576),
    p = n(36149),
    b = n(287809),
    A = n(486020),
    y = n(899847),
    v = n(627784),
    h = n(923531),
    k = n(191627);
let T = Object.freeze({
        PREREQ_LOADING: "PREREQ_LOADING",
        CONFIRM_AGE: "CONFIRM_AGE",
        VERIFYING: "VERIFYING",
        REQUEST: "REQUEST",
        SENT: "SENT",
        ERROR: "ERROR",
        INVALID_CODE: "INVALID_CODE",
        MUST_BE_ADULT: "MUST_BE_ADULT",
    }),
    O = { section: T.ERROR, params: { failureCode: k.vW.GENERIC_ERROR } };
function U(t) {
    return 290007 === t.code
        ? { section: T.INVALID_CODE }
        : { section: T.ERROR, params: { failureCode: (0, h.Nv)(t) } };
}
var D = n(10005),
    G = n(438732),
    F = n(299628),
    L = n(564382),
    V = n(792996),
    P = n(936223),
    M = n(31008);
function w(t) {
    let e = (0, s.bG)([b.default], () => b.default.getCurrentUser()?.ageVerificationStatus),
        n = (0, g.Ay)(e);
    a.useEffect(() => {
        null == n || n === e || (null != e && e !== N.Tk.UNVERIFIED && t());
    }, [e, n, t]);
}
function Q(t) {
    let { transitionState: e, onClose: n } = t;
    return (0, i.jsx)(r.d, {
        transitionState: e,
        onClose: n,
        size: "sm",
        "aria-label": V.intl.string(L.default.GH11eI),
        children: (0, i.jsx)(l.c, {
            children: (0, i.jsx)(E.B, {
                justify: "center",
                align: "center",
                className: P.g4,
                children: (0, i.jsx)(C.y, {}),
            }),
        }),
    });
}
function W(t) {
    let { transitionState: e, onClose: n, title: a, description: s, primaryText: r, onPrimary: l } = t;
    return (0, i.jsx)(o.a, {
        transitionState: e,
        onClose: n,
        size: "sm",
        title: a,
        subtitle: s,
        actions: [{ variant: "primary", text: r, onClick: l }],
    });
}
function z(t) {
    let { userId: e, linkCode: n, onResolved: s, transitionState: r, onClose: l } = t;
    return (
        a.useEffect(() => {
            let t = !1;
            return (
                !(async function () {
                    let i = await (async function (t, e) {
                        try {
                            var n;
                            return (
                                (n = await y.Ay.getConnectionPrerequisites(t, e)),
                                "ready" in n
                                    ? { section: T.REQUEST, params: { teenIdentity: n.teen_identity } }
                                    : "invalid_link_code" in n
                                      ? { section: T.INVALID_CODE }
                                      : "verified_teen_blocked" in n
                                        ? { section: T.MUST_BE_ADULT }
                                        : "requires_adult_verification" in n
                                          ? { section: T.CONFIRM_AGE, params: { teenIdentity: n.teen_identity } }
                                          : O
                            );
                        } catch (t) {
                            return U(new v.LG(t));
                        }
                    })(e, n);
                    t || s(i);
                })(),
                () => {
                    t = !0;
                }
            );
        }, []),
        (0, i.jsx)(Q, { transitionState: r, onClose: l })
    );
}
function Y(t) {
    let { transitionState: e, onPending: n, onClose: s, teenIdentity: r } = t;
    w(n);
    let l = a.useCallback(() => {
        S.A.showAgeVerificationGetStartedModal({ entryPoint: _.q1.FAMILY_CENTER_CONNECTION });
    }, []);
    return (0, i.jsx)(c.k, {
        transitionState: e,
        onClose: s,
        size: "md",
        graphic: {
            type: "image",
            src: "https://cdn.discordapp.com/assets/content/44bd4374a38e08c34fd75fe1140d58962ea08af99b619592b7f259cad5944d4a.svg",
            aspectRatio: "16/9",
        },
        title: V.intl.formatToPlainString(L.default.pQQMJ7, { username: r?.global_name ?? r?.username ?? "" }),
        subtitle: V.intl.format(L.default["0o3yg8"], {
            link: "https://support.discord.com/hc/articles/14155060633623",
        }),
        actions: [
            { variant: "secondary", text: V.intl.string(V.t.oEAioF), onClick: s },
            { variant: "primary", text: V.intl.string(L.default["3oUE4o"]), onClick: l },
        ],
    });
}
function q(t) {
    let { transitionState: e, onPending: n, onClose: s } = t;
    w(n);
    let r = a.useCallback(() => {
        S.A.showAgeVerificationGetStartedModal({ entryPoint: _.q1.FAMILY_CENTER_CONNECTION });
    }, []);
    return (0, i.jsx)(W, {
        transitionState: e,
        onClose: s,
        title: V.intl.string(L.default.BQFHXW),
        description: V.intl.format(L.default.WDjaKn, { link: { onClick: r } }),
        primaryText: V.intl.string(V.t["NX+WJN"]),
        onPrimary: s,
    });
}
function B(t) {
    let { transitionState: e, onClose: n } = t;
    return (0, i.jsx)(W, {
        transitionState: e,
        onClose: n,
        title: V.intl.string(L.default.ewSb6o),
        description: V.intl.string(L.default.jcUN2F),
        primaryText: V.intl.string(V.t.WAI6xu),
        onPrimary: n,
    });
}
function H(t) {
    let { transitionState: e, failureCode: n, onClose: a } = t,
        r = (0, s.bG)([b.default], () => b.default.getCurrentUser()),
        l = (0, G.A)(),
        o = k.H1[n],
        c = { isAdult: l, email: r?.email ?? void 0 };
    return (0, i.jsx)(W, {
        transitionState: e,
        onClose: a,
        title: o.header(c),
        description: o.description(c),
        primaryText: V.intl.string(V.t.cpT0Cq),
        onPrimary: a,
    });
}
function J(t) {
    let { teenIdentity: e } = t,
        n = (0, s.bG)([b.default], () => b.default.getCurrentUser()),
        a = e.global_name ?? e.username;
    return (0, i.jsxs)("div", {
        className: P.Il,
        children: [
            (0, i.jsxs)("div", {
                className: P.Y,
                children: [
                    (0, i.jsx)(m.eu, {
                        src: null != n ? A.Ay.getUserAvatarURL(n) : void 0,
                        size: R._3.SIZE_48,
                        "aria-label": V.intl.formatToPlainString(L.default.kFj4h1, {
                            name: n?.globalName ?? n?.username ?? "",
                        }),
                    }),
                    (0, i.jsxs)("div", {
                        className: P.I5,
                        children: [
                            (0, i.jsx)("span", { className: P.pw }),
                            (0, i.jsx)("span", { className: P.pw }),
                            (0, i.jsx)("span", { className: P.pw }),
                        ],
                    }),
                    (0, i.jsx)(m.eu, {
                        src: A.Ay.getUserAvatarURL({ id: e.id, avatar: e.avatar, discriminator: "0" }),
                        size: R._3.SIZE_48,
                        "aria-label": V.intl.formatToPlainString(L.default.kFj4h1, { name: a }),
                    }),
                ],
            }),
            (0, i.jsx)(I.D, {
                variant: "heading-xl/semibold",
                className: P.DD,
                children: V.intl.string(L.default.sMmIbm),
            }),
            (0, i.jsx)(I.D, { variant: "heading-xl/semibold", className: P._V, children: a }),
            (0, i.jsx)(x.E, {
                variant: "body-sm/normal",
                color: "text-muted",
                className: P.vJ,
                children: V.intl.format(L.default.yiUJNU, { username: a }),
            }),
        ],
    });
}
function X(t) {
    let { transitionState: e, onClose: n, userId: s, linkCode: o, teenIdentity: c, onSent: E, onError: C } = t,
        m = (0, j.A)(() => {
            (y.Ay.clearPendingConnection(), E());
        }),
        R = (0, j.A)((t) => {
            C(U(t));
        }),
        { requestLink: x, isRequestingLink: N } = (0, D.A)({ onSuccess: m, onError: R }),
        g = a.useCallback(() => {
            x(s, o);
        }, [x, s, o]),
        S = a.useCallback(async () => {
            N || (await n());
        }, [N, n]);
    return (0, i.jsxs)(r.d, {
        transitionState: e,
        onClose: S,
        "aria-label": V.intl.string(L.default.sMmIbm),
        size: "md",
        children: [
            (0, i.jsxs)("div", {
                className: P.wx,
                children: [
                    (0, i.jsx)("div", { className: P.b, children: (0, i.jsx)(u.J, { onClick: S, disabled: N }) }),
                    null != c
                        ? (0, i.jsx)(J, { teenIdentity: c })
                        : (0, i.jsx)(I.D, {
                              variant: "heading-xl/semibold",
                              className: P.XW,
                              children: V.intl.string(L.default.GH11eI),
                          }),
                ],
            }),
            (0, i.jsx)(l.c, { controls: (0, i.jsx)("div", {}), children: (0, i.jsx)(F.A, {}) }),
            (0, i.jsx)(d.H, {
                leading: (0, i.jsx)(f.$, {
                    variant: "secondary",
                    text: V.intl.string(V.t["ETE/oC"]),
                    onClick: S,
                    disabled: N,
                }),
                actions: [
                    { variant: "primary", text: V.intl.string(L.default.ISg34l), onClick: g, disabled: N, loading: N },
                ],
            }),
        ],
    });
}
function Z(t) {
    let { transitionState: e, onClose: n } = t,
        a = (0, s.bG)([b.default], () => b.default.getCurrentUser());
    return (0, i.jsx)(c.k, {
        transitionState: e,
        onClose: n,
        size: "sm",
        graphic: { type: "image", src: M.A },
        title: V.intl.string(L.default.EpwfZl),
        subtitle: V.intl.format(L.default.dVtWId, { email: a?.email }),
        actions: [{ variant: "primary", text: V.intl.string(V.t.cpT0Cq), onClick: n }],
    });
}
function K(t) {
    let { transitionState: e, onVerified: n, onFailed: r, onClose: l } = t,
        o = (0, p.b8)(),
        c = (0, s.bG)([b.default], () => b.default.getCurrentUser()?.ageVerificationStatus),
        u = a.useRef(!1),
        d = (0, j.A)(n),
        f = (0, j.A)(r);
    return (
        a.useEffect(() => {
            if (!u.current) {
                if (o) {
                    ((u.current = !0), d());
                    return;
                }
                c === N.Tk.UNVERIFIED && ((u.current = !0), f());
            }
        }, [o, c, d, f]),
        a.useEffect(() => {
            let t = setTimeout(() => {
                u.current || ((u.current = !0), f());
            }, k.tN);
            return () => clearTimeout(t);
        }, [f]),
        (0, i.jsx)(Q, { transitionState: e, onClose: l })
    );
}
function $(t) {
    let { userId: e, linkCode: n, transitionState: s, onClose: r } = t,
        [l, o] = a.useState(T.PREREQ_LOADING),
        [c, u] = a.useState(k.vW.GENERIC_ERROR),
        [d, f] = a.useState(void 0),
        E = a.useCallback(function () {
            let t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : k.vW.GENERIC_ERROR;
            (u(t), o(T.ERROR));
        }, []),
        C = a.useCallback(
            (t) => {
                t.section === T.ERROR
                    ? E(t.params.failureCode)
                    : ((t.section === T.REQUEST || t.section === T.CONFIRM_AGE) && f(t.params.teenIdentity),
                      o(t.section));
            },
            [E],
        ),
        m = a.useCallback(() => {
            o(T.VERIFYING);
        }, []),
        R = a.useCallback(() => {
            o(T.PREREQ_LOADING);
        }, []),
        I = a.useCallback(() => {
            E();
        }, [E]),
        x = a.useCallback(() => {
            o(T.SENT);
        }, []);
    switch (l) {
        case T.CONFIRM_AGE:
            return (0, i.jsx)(Y, { transitionState: s, onPending: m, onClose: r, teenIdentity: d });
        case T.VERIFYING:
            return (0, i.jsx)(K, { transitionState: s, onVerified: R, onFailed: I, onClose: r });
        case T.MUST_BE_ADULT:
            return (0, i.jsx)(q, { transitionState: s, onPending: m, onClose: r });
        case T.INVALID_CODE:
            return (0, i.jsx)(B, { transitionState: s, onClose: r });
        case T.REQUEST:
            return (0, i.jsx)(X, {
                transitionState: s,
                userId: e,
                linkCode: n,
                teenIdentity: d,
                onSent: x,
                onError: C,
                onClose: r,
            });
        case T.SENT:
            return (0, i.jsx)(Z, { transitionState: s, onClose: r });
        case T.ERROR:
            return (0, i.jsx)(H, { transitionState: s, failureCode: c, onClose: r });
        case T.PREREQ_LOADING:
        default:
            return (0, i.jsx)(z, { userId: e, linkCode: n, onResolved: C, transitionState: s, onClose: r });
    }
}
