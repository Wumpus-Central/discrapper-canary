l.d(i, { default: () => ee });
var t = l(477900),
    n = l(582128),
    s = l(613412),
    a = l(164636),
    r = l(404938),
    o = l(234103),
    c = l(289873),
    d = l(331322),
    u = l(43990),
    m = l(778712),
    _ = l(825484),
    I = l(123292),
    A = l(700156),
    E = l(966327),
    x = l(964486),
    g = l(793574),
    p = l(688810),
    h = l(915089),
    v = l(960736),
    N = l(999527),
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
    U = l(834730),
    S = l(315629),
    V = l(939249),
    z = l(403581),
    q = l(404374),
    W = l(694080),
    G = l(82498),
    w = l(968969),
    F = l(772366),
    X = l(326616),
    K = l(652215),
    Z = l(682901),
    B = l(792996),
    H = l(396554),
    Q = l(182039);
function Y() {
    let e = (0, X.A)({ location: "invite_server_cap_cta", fallback: B.intl.string(B.t.b6KOkI) });
    return (0, t.jsx)(U.E, { variant: "body-sm/semibold", color: "text-link", children: e });
}
function $(e) {
    let { className: i } = e,
        l = w.oj.useConfig({ location: "invite_server_cap_inline" }),
        { analyticsLocations: s, sourceAnalyticsLocations: a } = (0, p.Ay)(g.A.PREMIUM_UPSELL_TOOLTIP);
    function r() {
        (0, F.A)({
            analyticsSource: { page: K.ThZ.EXTERNAL_INVITE_LINK_MODAL },
            analyticsLocation: { page: K.ThZ.EXTERNAL_INVITE_LINK_MODAL, section: K.JJy.GUILD_CAP_UPSELL_MODAL },
            analyticsLocations: s,
        });
    }
    return (n.useEffect(() => {
        (P.default.track(K.HAw.PREMIUM_UPSELL_VIEWED, {
            type: Z.e.GUILD_CAP_INLINE_INVITE_MODAL,
            location: { page: K.liQ.NATIVE_INVITE_MODAL },
            location_stack: a,
        }),
            (0, W.sq)(K.U7l.PREMIUM_UPSELL_VIEWED, a, () => (0, G.uq)(Z.e.GUILD_CAP_INLINE_INVITE_MODAL)));
    }, [a]),
    l)
        ? (0, t.jsx)(S.h, {
              color: "nitro-pink",
              className: O()(Q.v, i),
              children: (0, t.jsxs)(d.B, {
                  as: V.D,
                  direction: "horizontal",
                  align: "center",
                  wrap: !0,
                  gap: 8,
                  padding: 16,
                  fullWidth: !1,
                  onClick: r,
                  className: Q.Q,
                  children: [
                      (0, t.jsx)(z.NitroWheelIcon, { size: "md", color: "currentColor" }),
                      (0, t.jsx)(U.E, { variant: "body-sm/medium", children: B.intl.string(B.t["4/W4Pz"]) }),
                      (0, t.jsx)(Y, {}),
                  ],
              }),
          })
        : (0, t.jsxs)(V.D, {
              onClick: r,
              className: O()(H.fA, i),
              children: [
                  (0, t.jsx)(z.NitroWheelIcon, { size: "md", className: H.Y2, color: q.k0.PREMIUM_TIER_2 }),
                  (0, t.jsx)("span", { className: H.Cq, children: B.intl.string(B.t["4/W4Pz"]) }),
                  (0, t.jsx)("span", { className: H.MY, children: B.intl.string(B.t.b6KOkI) }),
              ],
          });
}
function J(e) {
    let { transitionState: i, inviteCode: l } = e,
        { analyticsLocations: n } = (0, p.Ay)(g.A.INVITE_MODAL);
    return (0, t.jsx)(p.f5, {
        value: n,
        children: (0, t.jsx)(r.a, {
            "aria-label": B.intl.string(B.t.u9zxnX),
            title: B.intl.string(B.t.u9zxnX),
            subtitle: B.intl.string(B.t.FWkU6P),
            transitionState: i,
            onClose: () => (M.A.close(l), Promise.resolve()),
            size: "sm",
            actions: [{ text: B.intl.string(B.t.wcqOoF), onClick: () => M.A.close(l) }],
        }),
    });
}
function ee(e) {
    let i,
        l,
        r,
        { transitionState: T } = e;
    (0, a.bG)([y.default], () => y.default.getCurrentUser()?.premiumType);
    let O = (0, a.bG)([y.default], () => y.default.getCurrentUser()),
        { invite: U, error: S, submitting: V, invite_instance_id: z } = (0, a.cf)([R.A], () => R.A.getProps());
    n.useEffect(() => {
        null != U && null != U.guild && (0, v.dR)(U.approximate_member_count ?? 0, U.code, U.guild.id);
    }, [U, U?.approximate_member_count, U?.code, U?.guild?.id]);
    let q = (0, v.uE)();
    (n.useEffect(() => {
        !__OVERLAY__ &&
            k.isPlatformEmbedded &&
            (document.hasFocus() || ((0, k.uF)() ? D.Ay.minimize() : D.Ay.restore(), D.Ay.focus()));
    }, []),
        (0, x.Ay)(() => {
            let e = U?.state === K.elq.EXPIRED || U?.state === K.elq.BANNED || U?.state === K.elq.ERROR;
            P.default.track(K.HAw.OPEN_MODAL, {
                type: e ? "Invalid Invite" : "Accept Invite",
                invite_code: U?.code,
                guild_id: U?.guild?.id,
            });
        }));
    let W = (0, h.GV)(),
        { analyticsLocations: G } = (0, p.Ay)(g.A.INVITE_MODAL);
    if (null == U || null == O)
        return (0, t.jsx)(o.d, {
            size: "md",
            "aria-labelledby": W,
            transitionState: T,
            onClose: () => (M.A.close(U?.code), Promise.resolve()),
            children: (0, t.jsx)("div", { className: H.g4, children: (0, t.jsx)(c.y, {}) }),
        });
    if (U.state === K.elq.EXPIRED || U.state === K.elq.BANNED || U.state === K.elq.ERROR)
        return (0, t.jsx)(J, { transitionState: T, inviteCode: U.code });
    if (null == U.channel)
        return (0, t.jsx)(o.d, {
            size: "md",
            "aria-labelledby": W,
            transitionState: T,
            onClose: () => (M.A.close(U.code), Promise.resolve()),
            children: (0, t.jsx)("div", { className: H.g4, children: (0, t.jsx)(c.y, {}) }),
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
        (P.default.track(K.HAw.INVITE_ACCEPT_DISMISSED, { invite_code: U?.code, guild_id: U?.guild?.id }),
            M.A.close(U?.code));
    }
    let { guild: X, channel: Z, inviter: Q, target_application: Y } = U,
        ee = null == U.guild && null == U.channel && null != Q,
        ei = null != X;
    if (null != Y) ((i = X?.name), (l = L.Ay.createFromServer(Y).getCoverImageURL(1024)));
    else if (null != X) ((i = X.name), (l = b.Ay.getGuildSplashURL({ id: X.id, splash: X.splash })));
    else if (((null == (i = Z.name) || "" === i) && null != Q && (i = Q.username), null == i))
        throw Error("no name for group DM invite");
    let el = null != X && (0, j.Sn)();
    return (
        (r = ee
            ? B.intl.string(B.t["e/6Ogt"])
            : B.intl.format(B.t["9sWQNT"], {
                  usernameHook: () => (0, t.jsx)("span", { className: H.Pb, children: q }),
              })),
        (0, t.jsx)(p.f5, {
            value: G,
            children: (0, t.jsx)(o.d, {
                size: null != l ? "xl" : "sm",
                "aria-labelledby": W,
                "aria-label": X?.name ?? Z?.name ?? "",
                transitionState: T,
                onClose: () => (F(), Promise.resolve()),
                trackingProps: {
                    impression: {
                        impressionName: s.ImpressionNames.INVITE_ACCEPT,
                        impressionProperties: { guild_id: X?.id, invite_code: U.code },
                    },
                },
                children: (0, t.jsxs)("div", {
                    className: H.jT,
                    children: [
                        (0, t.jsx)("div", {
                            className: H.FG,
                            children: (0, t.jsxs)("div", {
                                className: H.Ro,
                                children: [
                                    (0, t.jsx)("div", {
                                        id: W,
                                        children: (0, t.jsx)(A.A, { invite: U, disableUser: ei, error: S }),
                                    }),
                                    (0, t.jsxs)("div", {
                                        children: [
                                            el ? (0, t.jsx)($, {}) : null,
                                            (0, t.jsxs)(d.B, {
                                                gap: 8,
                                                align: "center",
                                                children: [
                                                    (0, t.jsx)(N.A, { invite: U, location: "AcceptInviteModal" }),
                                                    null == Y
                                                        ? (0, t.jsx)(u.$, {
                                                              onClick: w,
                                                              loading: V,
                                                              disabled: el,
                                                              variant: "primary",
                                                              fullWidth: !0,
                                                              text: el ? B.intl.string(B.t.ZNCziL) : r,
                                                              icon:
                                                                  el || null == O
                                                                      ? void 0
                                                                      : () =>
                                                                            (0, t.jsx)(E.A, {
                                                                                "aria-hidden": !0,
                                                                                size: m._3.SIZE_16,
                                                                                user: O,
                                                                                className: H.Mp,
                                                                            }),
                                                          })
                                                        : (0, t.jsxs)(_.e, {
                                                              fullWidth: !0,
                                                              children: [
                                                                  (0, t.jsx)(u.$, {
                                                                      variant: "secondary",
                                                                      text: B.intl.string(B.t.eylRaY),
                                                                      onClick: w,
                                                                      loading: V,
                                                                  }),
                                                                  (0, t.jsx)(u.$, {
                                                                      variant: "primary",
                                                                      text: B.intl.string(B.t.RscU7I),
                                                                      onClick: w,
                                                                      loading: V,
                                                                  }),
                                                              ],
                                                          }),
                                                    (0, t.jsx)(I.Q, {
                                                        onClick: F,
                                                        variant: "secondary",
                                                        text: B.intl.string(B.t.ndsK4Z),
                                                        textVariant: "body-sm/medium",
                                                    }),
                                                ],
                                            }),
                                        ],
                                    }),
                                ],
                            }),
                        }),
                        null != l && (0, t.jsx)("div", { className: H.ll, style: { backgroundImage: `url(${l})` } }),
                    ],
                }),
            }),
        })
    );
}
