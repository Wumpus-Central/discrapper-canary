(l.r(s), l.d(s, { default: () => w }));
var i = l(477900),
    n = l(582128),
    r = l(503698),
    a = l.n(r),
    t = l(855986),
    d = l(289873),
    c = l(305866),
    o = l(793574),
    u = l(688810),
    m = l(250527),
    x = l(837011),
    h = l(90084),
    j = l(834730),
    g = l(123292),
    f = l(572034);
let v = (0, l(945810).mj)({
    name: "2026-10-server-tag-upsell-on-guild-profile",
    kind: "user",
    defaultConfig: { enabled: !1, ignoreSubscriptionPlatform: !1 },
    variations: {
        1: { enabled: !0, ignoreSubscriptionPlatform: !1 },
        2: { enabled: !0, ignoreSubscriptionPlatform: !0 },
    },
});
var N = l(2967),
    C = l(152313),
    b = l(792996),
    E = l(34236);
let A = "GuildProfileCreateTagUpsell";
function I(e) {
    let { onClose: s, onCreateTag: l, returnRef: r } = e,
        a = n.useId(),
        { creatableGuilds: t, isUpsellVisible: d } = (0, N.Z)(A, v);
    return d
        ? (0, i.jsxs)("div", {
              className: E.U,
              children: [
                  (0, i.jsx)(j.E, {
                      id: a,
                      variant: "body-sm/normal",
                      color: "text-muted",
                      children: b.intl.string(b.t.s76lNz),
                  }),
                  (0, i.jsx)(g.Q, {
                      text: b.intl.string(b.t.SI8PNw),
                      textVariant: "body-sm/medium",
                      "aria-describedby": a,
                      onClick: function () {
                          null != l
                              ? l(
                                    () => (0, C.A)(t, o.A.GUILD_PROFILE_GUILD_TAG_CREATE_UPSELL),
                                    (e) => (0, f.K)(A, e),
                                )
                              : ((0, f.K)(A, !1), s?.(), (0, C.A)(t, o.A.GUILD_PROFILE_GUILD_TAG_CREATE_UPSELL, r));
                      },
                  }),
              ],
          })
        : null;
}
var k = l(534514),
    L = l(939249),
    _ = l(695366),
    y = l(573435),
    p = l(145497),
    G = l(649640),
    R = l(377476);
function D(e) {
    let { name: s, onRetry: l } = e,
        n = (0, G.b2)(),
        r = (0, G.n6)(n.hex()),
        a = s ?? b.intl.string(b.t.DmIUGK);
    return (0, i.jsxs)("div", {
        className: R.kL,
        children: [
            (0, i.jsx)("div", { className: R.vK, style: { background: r } }),
            (0, i.jsx)("div", {
                className: R.H,
                children: (0, i.jsx)(y.Ay, {
                    mask: y.hW.CLAN_ICON,
                    width: 70,
                    height: 70,
                    children: (0, i.jsx)("div", {
                        className: R.R3,
                        children: (0, i.jsx)(p.B$, { guildName: a, iconSize: 64 }),
                    }),
                }),
            }),
            (0, i.jsxs)("div", {
                className: R.wx,
                children: [
                    (0, i.jsx)(k.D, { variant: "heading-lg/medium", color: "text-strong", children: a }),
                    (0, i.jsxs)(L.D, {
                        className: R.z3,
                        onClick: l,
                        children: [
                            (0, i.jsx)(_.CircleErrorIcon, { size: "sm", color: "currentColor" }),
                            (0, i.jsx)(j.E, {
                                variant: "body-sm/normal",
                                color: "text-feedback-warning",
                                children: b.intl.string(b.t.tmGHjc),
                            }),
                        ],
                    }),
                ],
            }),
        ],
    });
}
var P = l(42780),
    T = l(576055),
    U = l(715893);
function w(e) {
    let { guildId: s, name: l, setPopoutRef: r, onClose: j, onCreateTag: g, returnRef: f } = e,
        { analyticsLocations: v } = (0, u.Ay)(o.A.GUILD_PROFILE),
        { guildProfile: N, fetchGuildProfile: C, fetchStatus: b } = (0, h.u)(s),
        E = (0, t.bG)([x.A], () => x.A.getErrorCode(s)),
        A = n.useRef(null),
        k = n.useCallback(() => {
            C(!0);
        }, [C]);
    (n.useEffect(() => {
        C();
    }, [C]),
        n.useEffect(() => {
            (0, m.sf)(s, v);
        }, [s, v]),
        n.useEffect(() => {
            r?.(A?.current);
        }, [A, r]));
    let L = n.useMemo(
        () =>
            b === x.X.NOT_FETCHED || b === x.X.FETCHING
                ? (0, i.jsx)("div", { className: a()(U.k, U.d), children: (0, i.jsx)(d.y, {}) })
                : null == N && 50001 === E
                  ? (0, i.jsx)("div", {
                        className: U.k,
                        children: (0, i.jsx)(T.A, {
                            guildId: s,
                            name: l,
                            footer: (0, i.jsx)(I, { onClose: j, onCreateTag: g, returnRef: f }),
                        }),
                    })
                  : null == N
                    ? (0, i.jsx)("div", { className: U.k, children: (0, i.jsx)(D, { name: l, onRetry: k }) })
                    : (0, i.jsx)("div", {
                          className: U.k,
                          children: (0, i.jsx)(P.Ay, {
                              profile: N,
                              onClose: j,
                              footer:
                                  null != N.tag ? (0, i.jsx)(I, { onClose: j, onCreateTag: g, returnRef: f }) : null,
                          }),
                      }),
        [b, N, E, s, l, k, j, g, f],
    );
    return (0, i.jsx)(c.l, { ref: A, "aria-label": N?.name, children: L });
}
