l.d(i, { default: () => $ });
var n = l(477900),
    t = l(582128),
    s = l(613412),
    a = l(164636),
    r = l(189213),
    o = l(224640),
    c = l(289873),
    d = l(331322),
    u = l(821609),
    m = l(778712),
    _ = l(825484),
    I = l(123292),
    A = l(700156),
    E = l(966327),
    g = l(964486),
    x = l(793574),
    p = l(688810),
    h = l(915089),
    N = l(960736),
    v = l(999527),
    f = l(963055),
    j = l(398884),
    L = l(327891),
    C = l(71393),
    y = l(287809),
    P = l(129230),
    b = l(486020),
    k = l(723702),
    D = l(253400),
    M = l(972387),
    R = l(539895),
    T = l(503698),
    O = l.n(T),
    U = l(315629),
    S = l(939249),
    V = l(403581),
    z = l(834730),
    q = l(404374),
    W = l(739053),
    G = l(82498),
    w = l(968969),
    F = l(772366),
    X = l(652215),
    K = l(682901),
    Z = l(792996),
    B = l(396554),
    H = l(182039);
function Q(e) {
    let { className: i } = e,
        l = w.oj.useConfig({ location: "invite_server_cap_inline" }),
        { analyticsLocations: s, sourceAnalyticsLocations: a } = (0, p.Ay)(x.A.PREMIUM_UPSELL_TOOLTIP);
    function r() {
        (0, F.A)({
            analyticsSource: { page: X.ThZ.EXTERNAL_INVITE_LINK_MODAL },
            analyticsLocation: { page: X.ThZ.EXTERNAL_INVITE_LINK_MODAL, section: X.JJy.GUILD_CAP_UPSELL_MODAL },
            analyticsLocations: s,
        });
    }
    return (t.useEffect(() => {
        (P.default.track(X.HAw.PREMIUM_UPSELL_VIEWED, {
            type: K.e.GUILD_CAP_INLINE_INVITE_MODAL,
            location: { page: X.liQ.NATIVE_INVITE_MODAL },
            location_stack: a,
        }),
            (0, W.sq)(X.U7l.PREMIUM_UPSELL_VIEWED, a, () => (0, G.uq)(K.e.GUILD_CAP_INLINE_INVITE_MODAL)));
    }, [a]),
    l)
        ? (0, n.jsx)(U.h, {
              color: "nitro-pink",
              className: O()(H.v, i),
              children: (0, n.jsxs)(d.B, {
                  as: S.D,
                  direction: "horizontal",
                  align: "center",
                  wrap: !0,
                  gap: 8,
                  padding: 16,
                  fullWidth: !1,
                  onClick: r,
                  className: H.Q,
                  children: [
                      (0, n.jsx)(V.NitroWheelIcon, { size: "md", color: "currentColor" }),
                      (0, n.jsx)(z.E, { variant: "body-sm/medium", children: Z.intl.string(Z.t["4/W4Pz"]) }),
                      (0, n.jsx)(z.E, {
                          variant: "body-sm/semibold",
                          color: "text-link",
                          children: Z.intl.string(Z.t.b6KOkI),
                      }),
                  ],
              }),
          })
        : (0, n.jsxs)(S.D, {
              onClick: r,
              className: O()(B.fA, i),
              children: [
                  (0, n.jsx)(V.NitroWheelIcon, { size: "md", className: B.Y2, color: q.k0.PREMIUM_TIER_2 }),
                  (0, n.jsx)("span", { className: B.Cq, children: Z.intl.string(Z.t["4/W4Pz"]) }),
                  (0, n.jsx)("span", { className: B.MY, children: Z.intl.string(Z.t.b6KOkI) }),
              ],
          });
}
function Y(e) {
    let { transitionState: i, inviteCode: l } = e,
        { analyticsLocations: t } = (0, p.Ay)(x.A.INVITE_MODAL);
    return (0, n.jsx)(p.f5, {
        value: t,
        children: (0, n.jsx)(r.a, {
            "aria-label": Z.intl.string(Z.t.u9zxnX),
            title: Z.intl.string(Z.t.u9zxnX),
            subtitle: Z.intl.string(Z.t.FWkU6P),
            transitionState: i,
            onClose: () => (M.A.close(l), Promise.resolve()),
            size: "sm",
            actions: [{ text: Z.intl.string(Z.t.wcqOoF), onClick: () => M.A.close(l) }],
        }),
    });
}
function $(e) {
    let i,
        l,
        r,
        { transitionState: T } = e;
    (0, a.bG)([y.default], () => y.default.getCurrentUser()?.premiumType);
    let O = (0, a.bG)([y.default], () => y.default.getCurrentUser()),
        { invite: U, error: S, submitting: V, invite_instance_id: z } = (0, a.cf)([R.A], () => R.A.getProps());
    t.useEffect(() => {
        null != U && null != U.guild && (0, N.dR)(U.approximate_member_count ?? 0, U.code, U.guild.id);
    }, [U, U?.approximate_member_count, U?.code, U?.guild?.id]);
    let q = (0, N.uE)();
    (t.useEffect(() => {
        !__OVERLAY__ &&
            k.isPlatformEmbedded &&
            (document.hasFocus() || ((0, k.uF)() ? D.Ay.minimize() : D.Ay.restore(), D.Ay.focus()));
    }, []),
        (0, g.Ay)(() => {
            let e = U?.state === X.elq.EXPIRED || U?.state === X.elq.BANNED || U?.state === X.elq.ERROR;
            P.default.track(X.HAw.OPEN_MODAL, {
                type: e ? "Invalid Invite" : "Accept Invite",
                invite_code: U?.code,
                guild_id: U?.guild?.id,
            });
        }));
    let W = (0, h.GV)(),
        { analyticsLocations: G } = (0, p.Ay)(x.A.INVITE_MODAL);
    if (null == U || null == O)
        return (0, n.jsx)(o.d, {
            size: "md",
            "aria-labelledby": W,
            transitionState: T,
            onClose: () => (M.A.close(U?.code), Promise.resolve()),
            children: (0, n.jsx)("div", { className: B.g4, children: (0, n.jsx)(c.y, {}) }),
        });
    if (U.state === X.elq.EXPIRED || U.state === X.elq.BANNED || U.state === X.elq.ERROR)
        return (0, n.jsx)(Y, { transitionState: T, inviteCode: U.code });
    if (null == U.channel)
        return (0, n.jsx)(o.d, {
            size: "md",
            "aria-labelledby": W,
            transitionState: T,
            onClose: () => (M.A.close(U.code), Promise.resolve()),
            children: (0, n.jsx)("div", { className: B.g4, children: (0, n.jsx)(c.y, {}) }),
        });
    function w() {
        if (null == U) return;
        let { guild: e } = U;
        (0, f.qC)({
            guild: e,
            isMember: null != e && null != C.A.getGuild(e.id),
            onConfirm: () => M.A.acceptInvite(U, z),
        }) || M.A.acceptInvite(U, z);
    }
    function F() {
        (P.default.track(X.HAw.INVITE_ACCEPT_DISMISSED, { invite_code: U?.code, guild_id: U?.guild?.id }),
            M.A.close(U?.code));
    }
    let { guild: K, channel: H, inviter: $, target_application: J } = U,
        ee = null == U.guild && null == U.channel && null != $,
        ei = null != K;
    if (null != J) ((i = K?.name), (l = L.Ay.createFromServer(J).getCoverImageURL(1024)));
    else if (null != K) ((i = K.name), (l = b.Ay.getGuildSplashURL({ id: K.id, splash: K.splash })));
    else if (((null == (i = H.name) || "" === i) && null != $ && (i = $.username), null == i))
        throw Error("no name for group DM invite");
    let el = null != K && (0, j.Sn)();
    return (
        (r = ee
            ? Z.intl.string(Z.t["e/6Ogt"])
            : Z.intl.format(Z.t["9sWQNT"], {
                  usernameHook: () => (0, n.jsx)("span", { className: B.Pb, children: q }),
              })),
        (0, n.jsx)(p.f5, {
            value: G,
            children: (0, n.jsx)(o.d, {
                size: null != l ? "xl" : "sm",
                "aria-labelledby": W,
                "aria-label": K?.name ?? H?.name ?? "",
                transitionState: T,
                onClose: () => (F(), Promise.resolve()),
                trackingProps: {
                    impression: {
                        impressionName: s.ImpressionNames.INVITE_ACCEPT,
                        impressionProperties: { guild_id: K?.id, invite_code: U.code },
                    },
                },
                children: (0, n.jsxs)("div", {
                    className: B.jT,
                    children: [
                        (0, n.jsx)("div", {
                            className: B.FG,
                            children: (0, n.jsxs)("div", {
                                className: B.Ro,
                                children: [
                                    (0, n.jsx)("div", {
                                        id: W,
                                        children: (0, n.jsx)(A.A, { invite: U, disableUser: ei, error: S }),
                                    }),
                                    (0, n.jsxs)("div", {
                                        children: [
                                            el ? (0, n.jsx)(Q, {}) : null,
                                            (0, n.jsxs)(d.B, {
                                                gap: 8,
                                                align: "center",
                                                children: [
                                                    (0, n.jsx)(v.A, { invite: U, location: "AcceptInviteModal" }),
                                                    null == J
                                                        ? (0, n.jsx)(u.$, {
                                                              onClick: w,
                                                              loading: V,
                                                              disabled: el,
                                                              variant: "primary",
                                                              fullWidth: !0,
                                                              text: el ? Z.intl.string(Z.t.ZNCziL) : r,
                                                              icon:
                                                                  el || null == O
                                                                      ? void 0
                                                                      : () =>
                                                                            (0, n.jsx)(E.A, {
                                                                                "aria-hidden": !0,
                                                                                size: m._3.SIZE_16,
                                                                                user: O,
                                                                                className: B.Mp,
                                                                            }),
                                                          })
                                                        : (0, n.jsxs)(_.e, {
                                                              fullWidth: !0,
                                                              children: [
                                                                  (0, n.jsx)(u.$, {
                                                                      variant: "secondary",
                                                                      text: Z.intl.string(Z.t.eylRaY),
                                                                      onClick: w,
                                                                      loading: V,
                                                                  }),
                                                                  (0, n.jsx)(u.$, {
                                                                      variant: "primary",
                                                                      text: Z.intl.string(Z.t.RscU7I),
                                                                      onClick: w,
                                                                      loading: V,
                                                                  }),
                                                              ],
                                                          }),
                                                    (0, n.jsx)(I.Q, {
                                                        onClick: F,
                                                        variant: "secondary",
                                                        text: Z.intl.string(Z.t.ndsK4Z),
                                                        textVariant: "body-sm/medium",
                                                    }),
                                                ],
                                            }),
                                        ],
                                    }),
                                ],
                            }),
                        }),
                        null != l && (0, n.jsx)("div", { className: B.ll, style: { backgroundImage: `url(${l})` } }),
                    ],
                }),
            }),
        })
    );
}
