n.d(e, { default: () => tt });
var a = n(477900),
    i = n(582128),
    s = n(164636),
    r = n(234103),
    l = n(430993),
    o = n(404938),
    c = n(617020),
    d = n(815021),
    u = n(696208),
    E = n(43990),
    f = n(331322),
    C = n(289873),
    m = n(97808),
    R = n(778712),
    I = n(534514),
    N = n(834730),
    x = n(155718),
    g = n(475743),
    _ = n(765548),
    j = n(871309),
    S = n(171576),
    p = n(36149),
    b = n(287809),
    A = n(486020),
    y = n(899847),
    v = n(627784),
    h = n(923531),
    T = n(191627);
let k = Object.freeze({
        PREREQ_LOADING: "PREREQ_LOADING",
        CONFIRM_AGE: "CONFIRM_AGE",
        VERIFYING: "VERIFYING",
        REQUEST: "REQUEST",
        SENT: "SENT",
        ERROR: "ERROR",
        INVALID_CODE: "INVALID_CODE",
        MUST_BE_ADULT: "MUST_BE_ADULT",
    }),
    O = { section: k.ERROR, params: { failureCode: T.vW.GENERIC_ERROR } };
function D(t) {
    return 290007 === t.code
        ? { section: k.INVALID_CODE }
        : { section: k.ERROR, params: { failureCode: (0, h.Nv)(t) } };
}
var G = n(10005),
    U = n(200197),
    L = n(299628),
    F = n(564382),
    V = n(792996),
    M = n(581694),
    P = n(936223),
    w = n(31008);
function Q(t) {
    let e = (0, s.bG)([b.default], () => b.default.getCurrentUser()?.ageVerificationStatus),
        n = (0, g.Ay)(e);
    i.useEffect(() => {
        null == n || n === e || (null != e && e !== x.Tk.UNVERIFIED && t());
    }, [e, n, t]);
}
function W(t) {
    let { transitionState: e, onClose: n } = t;
    return (0, a.jsx)(r.d, {
        transitionState: e,
        onClose: n,
        size: "sm",
        "aria-label": V.intl.string(F.default.GH11eI),
        children: (0, a.jsx)(l.c, {
            children: (0, a.jsx)(f.B, {
                justify: "center",
                align: "center",
                className: P.g4,
                children: (0, a.jsx)(C.y, {}),
            }),
        }),
    });
}
function z(t) {
    let { transitionState: e, onClose: n, title: i, description: s, primaryText: r, onPrimary: l } = t;
    return (0, a.jsx)(o.a, {
        transitionState: e,
        onClose: n,
        size: "sm",
        title: i,
        subtitle: s,
        actions: [{ variant: "primary", text: r, onClick: l }],
    });
}
function Y(t) {
    let { userId: e, linkCode: n, onResolved: s, transitionState: r, onClose: l } = t;
    return (
        i.useEffect(() => {
            let t = !1;
            return (
                !(async function () {
                    let a = await (async function (t, e) {
                        try {
                            var n;
                            return (
                                (n = await y.Ay.getConnectionPrerequisites(t, e)),
                                "ready" in n
                                    ? { section: k.REQUEST, params: { teenIdentity: n.teen_identity } }
                                    : "invalid_link_code" in n
                                      ? { section: k.INVALID_CODE }
                                      : "already_connected" in n
                                        ? { section: k.ERROR, params: { failureCode: T.vW.ALREADY_CONNECTED } }
                                        : "verified_teen_blocked" in n
                                          ? { section: k.MUST_BE_ADULT }
                                          : "requires_adult_verification" in n
                                            ? { section: k.CONFIRM_AGE, params: { teenIdentity: n.teen_identity } }
                                            : O
                            );
                        } catch (t) {
                            return D(new v.LG(t));
                        }
                    })(e, n);
                    t || s(a);
                })(),
                () => {
                    t = !0;
                }
            );
        }, []),
        (0, a.jsx)(W, { transitionState: r, onClose: l })
    );
}
function q(t) {
    let { transitionState: e, onPending: n, onClose: s, teenIdentity: r } = t;
    (Q(n), (0, V.useSyncMessages)(M.messagesLoader));
    let l = i.useCallback(() => {
        j.A.showAgeVerificationGetStartedModal({ entryPoint: S.q1.FAMILY_CENTER_CONNECTION });
    }, []);
    return (0, a.jsx)(c.k, {
        transitionState: e,
        onClose: s,
        size: "md",
        graphic: {
            type: "image",
            src: "https://cdn.discordapp.com/assets/content/44bd4374a38e08c34fd75fe1140d58962ea08af99b619592b7f259cad5944d4a.svg",
            aspectRatio: "16/9",
        },
        title: V.intl.formatToPlainString(F.default.pQQMJ7, { username: r?.global_name ?? r?.username ?? "" }),
        subtitle: V.intl.format(F.default["0o3yg8"], {
            link: "https://support.discord.com/hc/articles/14155060633623",
        }),
        actions: [
            { variant: "secondary", text: V.intl.string(V.t.oEAioF), onClick: s },
            { variant: "primary", text: V.intl.string(M.default["cI+bc/"]), onClick: l },
        ],
    });
}
function B(t) {
    let { transitionState: e, onPending: n, onClose: s } = t;
    Q(n);
    let r = i.useCallback(() => {
        j.A.showAgeVerificationGetStartedModal({ entryPoint: S.q1.FAMILY_CENTER_CONNECTION });
    }, []);
    return (0, a.jsx)(z, {
        transitionState: e,
        onClose: s,
        title: V.intl.string(F.default.BQFHXW),
        description: V.intl.format(F.default.WDjaKn, { link: { onClick: r } }),
        primaryText: V.intl.string(V.t["NX+WJN"]),
        onPrimary: s,
    });
}
function H(t) {
    let { transitionState: e, onClose: n } = t;
    return (0, a.jsx)(z, {
        transitionState: e,
        onClose: n,
        title: V.intl.string(F.default.ewSb6o),
        description: V.intl.string(F.default.jcUN2F),
        primaryText: V.intl.string(V.t.WAI6xu),
        onPrimary: n,
    });
}
function J(t) {
    let { transitionState: e, failureCode: n, onClose: i } = t,
        r = (0, s.bG)([b.default], () => b.default.getCurrentUser()),
        l = (0, U.A)(),
        o = T.H1[n],
        c = { isAdult: l, email: r?.email ?? void 0 };
    return (0, a.jsx)(z, {
        transitionState: e,
        onClose: i,
        title: o.header(c),
        description: o.description(c),
        primaryText: V.intl.string(V.t.cpT0Cq),
        onPrimary: i,
    });
}
function X(t) {
    let { teenIdentity: e } = t,
        n = (0, s.bG)([b.default], () => b.default.getCurrentUser()),
        i = e.global_name ?? e.username;
    return (0, a.jsxs)("div", {
        className: P.Il,
        children: [
            (0, a.jsxs)("div", {
                className: P.Y,
                children: [
                    (0, a.jsx)(m.eu, {
                        src: null != n ? A.Ay.getUserAvatarURL(n) : void 0,
                        size: R._3.SIZE_48,
                        "aria-label": V.intl.formatToPlainString(F.default.kFj4h1, {
                            name: n?.globalName ?? n?.username ?? "",
                        }),
                    }),
                    (0, a.jsxs)("div", {
                        className: P.I5,
                        children: [
                            (0, a.jsx)("span", { className: P.pw }),
                            (0, a.jsx)("span", { className: P.pw }),
                            (0, a.jsx)("span", { className: P.pw }),
                        ],
                    }),
                    (0, a.jsx)(m.eu, {
                        src: A.Ay.getUserAvatarURL({ id: e.id, avatar: e.avatar, discriminator: "0" }),
                        size: R._3.SIZE_48,
                        "aria-label": V.intl.formatToPlainString(F.default.kFj4h1, { name: i }),
                    }),
                ],
            }),
            (0, a.jsx)(I.D, {
                variant: "heading-xl/semibold",
                className: P.DD,
                children: V.intl.string(F.default.sMmIbm),
            }),
            (0, a.jsx)(I.D, { variant: "heading-xl/semibold", className: P._V, children: i }),
            (0, a.jsx)(N.E, {
                variant: "body-sm/normal",
                color: "text-muted",
                className: P.vJ,
                children: V.intl.format(F.default.yiUJNU, { username: i }),
            }),
        ],
    });
}
function Z(t) {
    let { transitionState: e, onClose: n, userId: s, linkCode: o, teenIdentity: c, onSent: f, onError: C } = t,
        m = (0, _.A)(() => {
            (y.Ay.clearPendingConnection(), f());
        }),
        R = (0, _.A)((t) => {
            C(D(t));
        }),
        { requestLink: N, isRequestingLink: x } = (0, G.A)({ onSuccess: m, onError: R }),
        g = i.useCallback(() => {
            N(s, o);
        }, [N, s, o]),
        j = i.useCallback(async () => {
            x || (await n());
        }, [x, n]);
    return (0, a.jsxs)(r.d, {
        transitionState: e,
        onClose: j,
        "aria-label": V.intl.string(F.default.sMmIbm),
        size: "md",
        children: [
            (0, a.jsxs)("div", {
                className: P.wx,
                children: [
                    (0, a.jsx)("div", { className: P.b, children: (0, a.jsx)(d.J, { onClick: j, disabled: x }) }),
                    null != c
                        ? (0, a.jsx)(X, { teenIdentity: c })
                        : (0, a.jsx)(I.D, {
                              variant: "heading-xl/semibold",
                              className: P.XW,
                              children: V.intl.string(F.default.GH11eI),
                          }),
                ],
            }),
            (0, a.jsx)(l.c, { controls: (0, a.jsx)("div", {}), children: (0, a.jsx)(L.A, {}) }),
            (0, a.jsx)(u.H, {
                leading: (0, a.jsx)(E.$, {
                    variant: "secondary",
                    text: V.intl.string(V.t["ETE/oC"]),
                    onClick: j,
                    disabled: x,
                }),
                actions: [
                    { variant: "primary", text: V.intl.string(F.default.ISg34l), onClick: g, disabled: x, loading: x },
                ],
            }),
        ],
    });
}
function K(t) {
    let { transitionState: e, onClose: n } = t,
        i = (0, s.bG)([b.default], () => b.default.getCurrentUser());
    return (0, a.jsx)(c.k, {
        transitionState: e,
        onClose: n,
        size: "sm",
        graphic: { type: "image", src: w.A },
        title: V.intl.string(F.default.EpwfZl),
        subtitle: V.intl.format(F.default.dVtWId, { email: i?.email }),
        actions: [{ variant: "primary", text: V.intl.string(V.t.cpT0Cq), onClick: n }],
    });
}
function $(t) {
    let { transitionState: e, onVerified: n, onFailed: r, onClose: l } = t,
        o = (0, p.b8)(),
        c = (0, s.bG)([b.default], () => b.default.getCurrentUser()?.ageVerificationStatus),
        d = i.useRef(!1),
        u = (0, _.A)(n),
        E = (0, _.A)(r);
    return (
        i.useEffect(() => {
            if (!d.current) {
                if (o) {
                    ((d.current = !0), u());
                    return;
                }
                c === x.Tk.UNVERIFIED && ((d.current = !0), E());
            }
        }, [o, c, u, E]),
        i.useEffect(() => {
            let t = setTimeout(() => {
                d.current || ((d.current = !0), E());
            }, T.tN);
            return () => clearTimeout(t);
        }, [E]),
        (0, a.jsx)(W, { transitionState: e, onClose: l })
    );
}
function tt(t) {
    let { userId: e, linkCode: n, transitionState: s, onClose: r } = t,
        [l, o] = i.useState(k.PREREQ_LOADING),
        [c, d] = i.useState(T.vW.GENERIC_ERROR),
        [u, E] = i.useState(void 0),
        f = i.useCallback(function () {
            let t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : T.vW.GENERIC_ERROR;
            (d(t), o(k.ERROR));
        }, []),
        C = i.useCallback(
            (t) => {
                t.section === k.ERROR
                    ? f(t.params.failureCode)
                    : ((t.section === k.REQUEST || t.section === k.CONFIRM_AGE) && E(t.params.teenIdentity),
                      o(t.section));
            },
            [f],
        ),
        m = i.useCallback(() => {
            o(k.VERIFYING);
        }, []),
        R = i.useCallback(() => {
            o(k.PREREQ_LOADING);
        }, []),
        I = i.useCallback(() => {
            f();
        }, [f]),
        N = i.useCallback(() => {
            o(k.SENT);
        }, []);
    switch (l) {
        case k.CONFIRM_AGE:
            return (0, a.jsx)(q, { transitionState: s, onPending: m, onClose: r, teenIdentity: u });
        case k.VERIFYING:
            return (0, a.jsx)($, { transitionState: s, onVerified: R, onFailed: I, onClose: r });
        case k.MUST_BE_ADULT:
            return (0, a.jsx)(B, { transitionState: s, onPending: m, onClose: r });
        case k.INVALID_CODE:
            return (0, a.jsx)(H, { transitionState: s, onClose: r });
        case k.REQUEST:
            return (0, a.jsx)(Z, {
                transitionState: s,
                userId: e,
                linkCode: n,
                teenIdentity: u,
                onSent: N,
                onError: C,
                onClose: r,
            });
        case k.SENT:
            return (0, a.jsx)(K, { transitionState: s, onClose: r });
        case k.ERROR:
            return (0, a.jsx)(J, { transitionState: s, failureCode: c, onClose: r });
        case k.PREREQ_LOADING:
        default:
            return (0, a.jsx)(Y, { userId: e, linkCode: n, onResolved: C, transitionState: s, onClose: r });
    }
}
