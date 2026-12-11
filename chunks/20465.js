var l = n(477900),
    s = n(582128),
    r = n(503698),
    i = n.n(r),
    a = n(435558),
    o = n(156150),
    c = n(855986),
    u = n(939249),
    d = n(866323),
    A = n(821609),
    g = n(73153),
    f = n(386467),
    h = n(763754),
    p = n(448368),
    x = n(516287),
    m = n(538355),
    C = n(378058),
    E = n(148355),
    S = n(596344),
    y = n(994500),
    j = n(486020),
    b = n(927813),
    _ = n(403362),
    v = n(240248),
    I = n(652215);
n(838541);
var T = n(538347);
let N = 10 * b.A.Millis.SECOND,
    R = {};
function L(e) {
    let { message: t, onToastClick: n } = e,
        { isBlocked: r, isIgnored: a } = (0, c.cf)(
            [y.A],
            () => ({ isBlocked: y.A.isBlockedForMessage(t), isIgnored: y.A.isIgnoredForMessage(t) }),
            [t],
        ),
        o = (0, h.X4)(t),
        d = s.useContext(f.A),
        [A, g] = s.useState(!1),
        S = s.useCallback(
            (e) => {
                "A" !== e.target.nodeName && n(t);
            },
            [t, n],
        ),
        { content: b } = (0, m.A)(t, R),
        _ = (0, v.uJ)(t.content) ? null : b,
        {
            contentPlaceholder: I,
            renderedContent: N,
            trailingIcon: L,
            leadingIcon: P,
        } = (0, p.o)(t, _, r, a, T.BK, { trailingIconClass: T.sl, leadingIconClass: T.aG, iconSize: 20 }),
        k = (0, C.o6)(t),
        M =
            k.length > 0
                ? k.map((e) => (0, l.jsx)(E.A, { className: T.yI, size: 128, sticker: e, isInteracting: A }, e.id))
                : null;
    return (0, l.jsx)(x.x, {
        value: A,
        children: (0, l.jsxs)(u.D, {
            className: T.oR,
            onMouseEnter: () => {
                g(!0);
            },
            onMouseLeave: () => {
                g(!1);
            },
            onClick: S,
            children: [
                (0, l.jsxs)("div", {
                    className: i()(T.kn, { [T.mK]: t.mentioned }),
                    children: [
                        null != M ? null : P,
                        N ?? M ?? (0, l.jsx)("span", { children: I }),
                        null != M ? null : L,
                    ],
                }),
                (0, l.jsx)("img", {
                    alt: "",
                    src:
                        o?.guildMemberAvatar != null && null != d
                            ? (0, j.s7)({ guildId: d, userId: t.author.id, avatar: o.guildMemberAvatar })
                            : t.author.getAvatarURL(d, 32),
                    className: T.my,
                }),
            ],
        }),
    });
}
n.d(
    t,
    {},
    {
        A: function (e) {
            let { channelId: t, className: n, onToastClick: r } = e,
                [u, f] = s.useState(!1),
                { toastsHidden: h, toastMessages: p } = (function (e) {
                    let { channelId: t, isFrozen: n, count: l, lingerMs: r } = e,
                        [i, a] = s.useState([]),
                        [o, u] = s.useState(!1),
                        d = s.useRef(null),
                        A = s.useRef(void 0),
                        f = s.useCallback(() => {
                            (a([]), u(!0));
                        }, []);
                    (s.useEffect(() => {
                        function e(e) {
                            let { channelId: n, message: l, optimistic: s } = e;
                            n !== t ||
                                l.type === I.lAJ.STAGE_START ||
                                l.type === I.lAJ.STAGE_END ||
                                l.type === I.lAJ.STAGE_TOPIC ||
                                l.type === I.lAJ.STAGE_SPEAKER ||
                                l.type === I.lAJ.STAGE_RAISE_HAND ||
                                s ||
                                (clearTimeout(A.current), (A.current = setTimeout(f, r)), a((e) => [...e, l.id]));
                        }
                        return (
                            g.h.subscribe("MESSAGE_CREATE", e),
                            () => {
                                g.h.unsubscribe("MESSAGE_CREATE", e);
                            }
                        );
                    }, [t, f, l, r]),
                        s.useEffect(
                            () => () => {
                                clearTimeout(A.current);
                            },
                            [],
                        ),
                        s.useEffect(() => {
                            i.length > 3 &&
                                a((e) => {
                                    let t = e.length - 3;
                                    return [...e.slice(t)];
                                });
                        }, [i]),
                        n && null == d.current ? (d.current = i) : n || null == d.current || (d.current = null));
                    let h = d.current ?? i;
                    return {
                        toastsHidden: o,
                        toastMessages: (0, c.yK)([S.A], () => h.map((e) => S.A.getMessage(t, e)), [t, h]).filter(_.Vq),
                    };
                })({ channelId: t, isFrozen: u, count: 3, lingerMs: N }),
                x = s.useRef({}),
                [m, C] = s.useState({}),
                E = s.useCallback((e, t) => {
                    null == t ? delete x.current[e] : (x.current[e] = t);
                }, []),
                y = s.useRef(m);
            (s.useLayoutEffect(() => {
                y.current = m;
            }),
                s.useLayoutEffect(() => {
                    let e = {},
                        t = 0;
                    for (let n of p) {
                        let l = x.current[n.id] ?? 0;
                        ((e[n.id] = t), (t += l + 8));
                    }
                    (0, a.isEqual)(e, y.current) || C(e);
                }, [p]));
            let j = p.map((e) => ({ message: e, height: x.current[e.id], y: m[e.id] })),
                b = (0, d.p)(j, {
                    keys: (e) => e.message.id,
                    from: () => ({ opacity: 0 }),
                    enter: (e) => {
                        let { y: t } = e;
                        return { opacity: 1, translateY: t };
                    },
                    update: (e) => {
                        let { y: t } = e;
                        return { translateY: t };
                    },
                    leave: (e) => {
                        let { height: t, y: n } = e;
                        return { opacity: 0, translateY: h ? n : -(t ?? 0) - 8, pointerEvents: "none" };
                    },
                });
            return (0, l.jsx)(A.N, {
                theme: I.NJ8.DARK,
                children: (e) =>
                    (0, l.jsx)("div", {
                        className: i()(n, e),
                        onMouseEnter: () => {
                            f(!0);
                        },
                        onMouseLeave: () => {
                            f(!1);
                        },
                        children: b((e, t) =>
                            (0, l.jsx)(o.animated.div, {
                                ref: (e) => E(t.message.id, null != e ? e.offsetHeight : null),
                                className: T.T_,
                                style: e,
                                children: (0, l.jsx)(L, { message: t.message, onToastClick: r }),
                            }),
                        ),
                    }),
            });
        },
        R: N,
    },
);
