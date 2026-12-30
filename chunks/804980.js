var i = n(477900),
    l = n(582128),
    r = n(503698),
    s = n.n(r),
    a = n(855986),
    u = n(778712),
    o = n(866665),
    d = n(834730),
    c = n(43990),
    h = n(212245),
    g = n(933958),
    f = n(211449),
    A = n(878549),
    I = n(969151),
    E = n(550151),
    m = n(902439),
    S = n(283488),
    _ = n(732637),
    p = n(315206),
    C = n(104171),
    N = n(594007),
    T = n(227042),
    v = n(793574),
    M = n(688810),
    y = n(698141),
    O = n(429913),
    D = n(625180),
    U = n(91242),
    R = n(898879),
    L = n(293495),
    x = n(267102),
    w = n(293432),
    b = n(46653),
    G = n(186111),
    P = n(287809),
    F = n(403362),
    V = n(562153),
    j = n(652215),
    k = n(165610),
    H = n(146587),
    B = n(782660);
let W = ["embedded_background"];
function Y(e) {
    let { avatarSize: t, guildId: n, channelId: l, users: r } = e,
        s = t ?? u._3.SIZE_32,
        a = (0, u.FT)(s);
    return (0, i.jsx)(C.Ay, {
        size: a,
        guildId: n,
        users: r,
        max: 4,
        renderUser: function (e) {
            if (null == e || e === C.mt) return null;
            let t = V.Ay.getName(n, l, e);
            return (0, i.jsx)(
                o.m,
                { text: t, children: (0, i.jsx)("img", { src: e.getAvatarURL(n, a), alt: t, className: B.my }, e.id) },
                e.id,
            );
        },
    });
}
function $(e) {
    let { participants: t, application: n, channel: r, width: o } = e,
        I = o > 400 ? 2 : +(o > 300),
        [m] = o > 400 ? [u._3.SIZE_56, 56] : o > 300 ? [u._3.SIZE_32, 32] : [u._3.SIZE_24, 24],
        S = (0, a.yK)([P.default, b.default], () =>
            Array.from(t)
                .map((e) => ((0, A.S)(e, b.default) ? null : P.default.getUser(e.userId)))
                .filter(F.Vq),
        ),
        _ = (0, a.bG)([g.Ay], () =>
            g.Ay.getEmbeddedActivitiesForChannelIncludingHidden(r.id).find((e) => e.applicationId === n.id),
        ),
        { analyticsLocations: p } = (0, M.Ay)(),
        C = (0, h.p)(),
        N = V.Ay.getName(r.getGuildId(), r.id, S?.[0]),
        T = (0, E.vG)({ userId: P.default.getCurrentUser()?.id, channelId: r.id, application: n }) === E.Gy.CAN_JOIN,
        v = r.getGuildId() ?? void 0,
        O = l.useId(),
        D = n.id,
        U = l.useMemo(() => ({ channel: r, type: "channel" }), [r]),
        { submitting: R } = (0, y.A)({ applicationId: D, context: U, launchingComponentId: O });
    return (0, i.jsxs)("div", {
        className: B.Yi,
        children: [
            (0, i.jsx)(Y, { avatarSize: m, guildId: v, channelId: r.id, users: S }),
            (0, i.jsx)(d.E, {
                className: s()(B.m_, { [B.EX]: 0 === I, [B.Y]: 1 === I }),
                variant: "body-sm/normal",
                children:
                    S.length > 1
                        ? H.intl.formatToPlainString(H.t.cpe6CK, { username: N, count: S.length - 1 })
                        : H.intl.formatToPlainString(H.t["7Uuia2"], { username: N }),
            }),
            (0, i.jsx)(d.E, {
                className: s()(B.wx, { [B.EX]: 0 === I, [B.Y]: 1 === I }),
                variant: "body-sm/normal",
                children: n.name,
            }),
            (0, i.jsx)("div", {
                className: B.Uo,
                children: T
                    ? (0, i.jsx)(c.$, {
                          text: H.intl.string(H.t["4i2vj+"]),
                          onClick: function (e) {
                              (e.stopPropagation(),
                                  null != _ &&
                                      (0, f.A)({
                                          applicationId: _.applicationId,
                                          activityChannelId: r.id,
                                          locationObject: C.location,
                                          analyticsLocations: p,
                                          componentId: O,
                                      }));
                          },
                          loading: R,
                          size: 2 === I ? "md" : "sm",
                          variant: "overlay-primary",
                      })
                    : null,
            }),
        ],
    });
}
n.d(
    t,
    {},
    {
        Ay: function (e) {
            let { participant: t, width: n, selected: r, interactible: s, channel: u } = e,
                { analyticsLocations: o } = (0, M.Ay)(v.A.ACTIVITY_TILE),
                { applicationId: d, frameId: c } = t,
                h = (0, m.A)(),
                g = (0, a.bG)([U.A], () => (0, k.ny)(U.A.getFrame(c)), [c]),
                f = (0, x.Us)() === j.BRT.APP,
                A = null != h && (0, I.H)(h.location) === u.id && h.applicationId === d,
                E = g?.id,
                C = g?.data.layoutMode,
                y = null != E || A,
                b = null != E ? f : A,
                [P] = (0, O.A)([d]),
                { url: F } = (0, S.A)({ applicationId: d, names: W, size: 1024 }),
                V = !r && b,
                H = !b,
                Y = (0, a.bG)([G.A, w.A], () => (0, T.A)({ LayerStore: G.A, PopoutWindowStore: w.A }));
            return (
                l.useEffect(() => {
                    if (V && null == E && null != h && !Y) {
                        let e = (0, N.A)(h.location.id, h.applicationId);
                        (0, p.cK)(e);
                    }
                }, [V, E, h, Y]),
                l.useEffect(() => {
                    V &&
                        null != E &&
                        C !== k.y0.FOCUSED &&
                        D.A.updateFrameLayoutMode({ frameId: E, layoutMode: k.y0.FOCUSED });
                }, [V, E, C]),
                (0, i.jsx)(M.f5, {
                    value: o,
                    children: (0, i.jsxs)("div", {
                        className: B.kL,
                        children: [
                            V && null != g && (0, i.jsx)(R.A, { className: B.pU, embedId: (0, L.YY)(g) }),
                            V &&
                                null == g &&
                                null != h &&
                                (0, i.jsx)(_.A, { className: B.pU, embedId: (0, N.A)(h.location.id, d) }),
                            H && null != P && null != F && "" !== F
                                ? (0, i.jsx)("img", { className: B.j0, alt: P.name, src: F })
                                : null,
                            !y &&
                                !r &&
                                null != P &&
                                (0, i.jsx)($, { width: n, channel: u, participants: t.participants, application: P }),
                            s || H ? null : (0, i.jsx)("div", { className: B.OB }),
                        ],
                    }),
                })
            );
        },
        LN: Y,
    },
);
