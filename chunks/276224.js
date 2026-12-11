(t.r(i), t.d(i, { default: () => Q }));
var d = t(477900),
    s = t(582128),
    n = t(234e3),
    a = t(561243),
    r = t(287809),
    l = t(207803),
    c = t(958805),
    o = t(215530),
    A = t(503698),
    u = t.n(A),
    h = t(855986),
    m = t(935462),
    x = t(628284),
    E = t(534514),
    j = t(834730),
    p = t(646514),
    f = t(331322),
    O = t(793574),
    I = t(688810),
    _ = t(397562),
    L = t(632738),
    g = t(994500),
    D = t(562153),
    v = t(183555),
    k = t(741534),
    C = t(527212),
    N = t(249790),
    R = t(946356),
    b = t(254828),
    P = t(783123),
    y = t(463156),
    F = t(518477),
    M = t(652215),
    S = t(996988),
    T = t(146587),
    W = t(446039),
    V = t(968475);
function B(e) {
    let {
            user: i,
            guildId: t,
            channelId: s,
            messageId: n,
            roleId: a,
            transitionState: r,
            openedAt: l,
            onClose: c,
            onHide: o,
            sourceAnalyticsLocations: A = [],
        } = e,
        B = t === M.ME ? void 0 : t,
        G = (0, h.bG)([g.A], () => g.A.isBlocked(i.id)),
        { analyticsLocations: Q } = (0, I.Ay)([...A, G ? O.A.BLOCKED_PROFILE_MODAL : O.A.IGNORED_PROFILE_MODAL]),
        w = (0, v.pb)({ layout: "MODAL_V2", userId: i.id, guildId: B, channelId: s, messageId: n, roleId: a }),
        K = [
            { icon: x.CircleCheckIcon, description: T.intl.string(T.t.kcuWva) },
            { icon: x.CircleCheckIcon, description: T.intl.string(G ? T.t.QxrDY1 : T.t.W6fjkS) },
        ],
        U = (0, C.Ay)(i.id, B);
    (0, _.A)(Q, U, F.R7.MODAL_V2);
    let z = D.Ay.getName(U?.guildId, s, i),
        H = T.intl.formatToPlainString(T.t.KRe1Fk, { name: z });
    return (0, d.jsx)(I.f5, {
        value: Q,
        children: (0, d.jsx)(v.of, {
            value: w,
            openedAt: l,
            fetchStartedAt: U?.fetchStartedAt,
            fetchEndedAt: U?.fetchEndedAt,
            isLoaded: U?.isLoaded,
            children: (0, d.jsx)(m.EO, {
                "data-migration-pending": !0,
                transitionState: r,
                className: V.zr,
                "aria-label": H,
                parentComponent: "RestrictedUserProfileModalV2",
                hideShadow: !0,
                children: (0, d.jsxs)(R.A, {
                    className: u()(V.A7, W.BK),
                    user: i,
                    displayProfile: U,
                    themeType: S.d.MODAL_V2,
                    children: [
                        (0, d.jsx)("div", { className: V.Oo, children: (0, d.jsx)(y.A, { onClose: c }) }),
                        (0, d.jsx)("div", { className: W.Tp }),
                        (0, d.jsxs)("div", {
                            className: W.Qs,
                            children: [
                                (0, d.jsx)(N.A, { user: i, guildId: B }),
                                (0, d.jsxs)("div", {
                                    className: W.FS,
                                    children: [
                                        (0, d.jsx)(E.D, {
                                            variant: "heading-xl/semibold",
                                            color: "text-default",
                                            children: T.intl.string(T.t.b33pLD),
                                        }),
                                        (0, d.jsx)(j.E, {
                                            variant: "body-md/medium",
                                            color: "text-default",
                                            children: T.intl.format(G ? T.t.T7QiLn : T.t.MnEowy, { username: z }),
                                        }),
                                    ],
                                }),
                                (0, d.jsx)("div", {
                                    className: W.vb,
                                    children: K.map((e, i) => {
                                        let { icon: t, description: s } = e;
                                        return (0, d.jsx)(
                                            L.PQ,
                                            {
                                                icon: t,
                                                title: s,
                                                titleVariant: "body-md/normal",
                                                color: p.A.colors.TEXT_DEFAULT.css,
                                            },
                                            i,
                                        );
                                    }),
                                }),
                                (0, d.jsxs)(f.B, {
                                    align: "center",
                                    children: [
                                        (0, d.jsx)(P.A, {
                                            size: "md",
                                            isBlocked: G,
                                            onClick: () => {
                                                (o(),
                                                    (0, k.Wn)({
                                                        action: G ? "VIEW_BLOCKED_PROFILE" : "VIEW_IGNORED_PROFILE",
                                                        analyticsLocations: Q,
                                                        ...w,
                                                    }));
                                            },
                                        }),
                                        (0, d.jsx)(b.A, {
                                            userId: i.id,
                                            onClick: () => {
                                                (o(),
                                                    (0, k.Wn)({
                                                        action: "DONT_SHOW_AGAIN_IGNORED_PROFILE",
                                                        analyticsLocations: Q,
                                                        ...w,
                                                    }));
                                            },
                                        }),
                                    ],
                                }),
                            ],
                        }),
                    ],
                }),
            }),
        }),
    });
}
var G = t(191899);
function Q(e) {
    let { hideRestrictedProfile: i, ...t } = e,
        { user: A } = t,
        [u, h] = (0, o.A)(A.id);
    return (s.useEffect(
        () => () => {
            A.id === r.default.getCurrentUser()?.id &&
                (c.A.clearPendingWidgets(), (0, n.Jp)(), (0, l.XQ)(), (0, l.sd)(), (0, a.J)());
        },
        [A.id],
    ),
    u && !i)
        ? (0, d.jsx)(B, { onHide: h, ...t })
        : (0, d.jsx)(G.A, { ...t });
}
