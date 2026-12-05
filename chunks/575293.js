var l = n(477900),
    i = n(582128),
    r = n(503698),
    s = n.n(r),
    a = n(615300),
    o = n(164636),
    u = n(834730),
    c = n(276293),
    d = n(602853),
    h = n(646514),
    m = n(939249),
    f = n(935286),
    p = n(628284),
    g = n(775602),
    x = n(47167),
    S = n(713654),
    y = n(418842),
    E = n(734057),
    C = n(696451),
    A = n(71393),
    I = n(225142),
    b = n(374084),
    v = n(101611),
    N = n(473529),
    k = n(111487),
    T = n(652215),
    j = n(792996),
    _ = n(160639);
let R = { compact: 58, cozy: 74, default: 64 };
function O(e) {
    let { action: t } = e,
        n = (0, o.bG)([E.A], () => E.A.getChannel(t.channelId)),
        i = (0, x.Ay)(n, !0);
    return null == n
        ? (0, l.jsx)(u.E, {
              variant: "footnote/normal",
              color: "text-default",
              children: j.intl.format(j.t.MkzlDL, { channelName: j.intl.string(j.t.J90oLW) }),
          })
        : (0, l.jsx)(u.E, {
              variant: "footnote/normal",
              color: "text-default",
              children: j.intl.format(j.t.MkzlDL, { channelName: i }),
          });
}
function w(e) {
    let { channelId: t, emojiId: n, emojiName: i } = e,
        r = (0, o.bG)([E.A], () => E.A.getChannel(t));
    if (null == r) return null;
    let s = (0, S.gU)(r) ?? c.TextIcon;
    return (0, l.jsx)(k.A, {
        emojiId: n,
        emojiName: i,
        size: k.g.MEDIUM,
        defaultComponent: (0, l.jsx)(s, { className: _.p }),
    });
}
function P(e) {
    let { guildId: t, channel: n, className: r } = e,
        { channelAction: c, completed: x } = (0, v.j4)(t, n),
        S = (0, v.Lr)(t, c?.channelId),
        E = (0, o.bG)([g.Ay], () => g.Ay.useReducedMotion),
        C = c?.actionType === b.NewMemberActionTypes.VIEW,
        A = (0, d.r)(h.A.colors.WHITE),
        N = R[(0, y.C)()],
        [k, T] = i.useState(!1),
        [P] = i.useState(new a.A.Value(0)),
        [L] = i.useState(new a.A.Value(0));
    (i.useEffect(() => {
        x
            ? a.A.timing(P, { toValue: 0, duration: E ? 1 : 350, easing: a.A.Easing.quad, delay: 500 * !C }).start(() =>
                  T(!0),
              )
            : a.A.timing(P, { toValue: 1, duration: E ? 1 : 350, easing: a.A.Easing.quad, delay: 400 }).start();
    }, [x, P, C, E]),
        i.useEffect(() => {
            x && k && a.A.timing(L, { toValue: 1, duration: 350 * !E, easing: a.A.Easing.quad, delay: 400 }).start();
        }, [x, L, k, E]));
    let M = i.useCallback(() => {
        null != S && (0, I.qo)(t, S.channelId);
    }, [t, S]);
    return null == c || (C && !k)
        ? null
        : (0, l.jsx)("div", {
              className: s()(_.kL, r),
              children:
                  k && null != S
                      ? (0, l.jsx)(a.A.div, {
                            style: { marginBottom: L.interpolate({ inputRange: [0, 1], outputRange: [-N, 0] }) },
                            children: (0, l.jsxs)(m.D, {
                                className: s()(_.vK, _.vk, { [_.pJ]: n.isForumChannel() }),
                                onClick: M,
                                children: [
                                    (0, l.jsx)(w, {
                                        channelId: S.channelId,
                                        emojiId: S.emoji?.id,
                                        emojiName: S?.emoji?.name,
                                    }),
                                    (0, l.jsxs)("div", {
                                        className: _.Qq,
                                        children: [
                                            (0, l.jsx)(u.E, {
                                                variant: "body-md/semibold",
                                                color: "text-strong",
                                                children: j.intl.format(j.t["/beONw"], { step: S.title }),
                                            }),
                                            (0, l.jsx)(O, { action: S }),
                                        ],
                                    }),
                                    (0, l.jsx)("div", {
                                        className: _.kJ,
                                        children: (0, l.jsx)(f.ArrowSmallRightIcon, {
                                            size: "xs",
                                            color: A.hex(),
                                            className: _.fz,
                                        }),
                                    }),
                                ],
                            }),
                        })
                      : (0, l.jsxs)(a.A.div, {
                            className: s()(_.vK, { [_.pJ]: n.isForumChannel() }),
                            style: { marginBottom: P.interpolate({ inputRange: [0, 1], outputRange: [-N, 0] }) },
                            children: [
                                (0, l.jsx)(w, {
                                    channelId: c.channelId,
                                    emojiId: c.emoji?.id,
                                    emojiName: c?.emoji?.name,
                                }),
                                (0, l.jsxs)("div", {
                                    className: _.Qq,
                                    children: [
                                        (0, l.jsx)(u.E, {
                                            variant: "body-md/semibold",
                                            color: "text-strong",
                                            children: c.title,
                                        }),
                                        (0, l.jsx)(u.E, {
                                            variant: "footnote/normal",
                                            color: "text-muted",
                                            children: j.intl.string(j.t["ElGg8+"]),
                                        }),
                                    ],
                                }),
                                x
                                    ? (0, l.jsx)(p.CircleCheckIcon, {
                                          size: "custom",
                                          color: "currentColor",
                                          className: _.so,
                                          secondaryColor: A.hex(),
                                          width: 20,
                                          height: 20,
                                      })
                                    : null,
                            ],
                        }),
          });
}
n.d(
    t,
    {},
    {
        A: function (e) {
            let { guildId: t, channel: n, className: i } = e,
                r = (0, N.d)(t),
                s = (0, o.bG)([C.Ay], () => C.Ay.getSelfMember(t)?.isPending === !0),
                a = (0, v.jY)(t),
                u = (0, o.bG)([A.A], () => A.A.getGuild(t)?.features.has(T.GuildFeatures.GUILD_SERVER_GUIDE));
            return a || s || !r || !u ? null : (0, l.jsx)(P, { guildId: t, channel: n, className: i });
        },
    },
);
