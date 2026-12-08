l.d(i, { default: () => ei });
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
    p = l(964486),
    x = l(793574),
    g = l(688810),
    h = l(915089),
    v = l(960736),
    N = l(999527),
    f = l(963055),
    j = l(398884),
    L = l(327891),
    C = l(71393),
    y = l(287809),
    b = l(129230),
    P = l(486020),
    k = l(4274),
    D = l(723702),
    M = l(253400),
    R = l(972387),
    T = l(539895),
    O = l(503698),
    U = l.n(O),
    S = l(834730),
    V = l(315629),
    z = l(939249),
    q = l(403581),
    W = l(404374),
    G = l(694080),
    w = l(82498),
    F = l(968969),
    K = l(772366),
    Z = l(326616),
    B = l(652215),
    H = l(682901),
    Q = l(792996),
    X = l(396554),
    Y = l(182039);
function $() {
    let e = (0, Z.A)({ location: "invite_server_cap_cta", fallback: Q.intl.string(Q.t.b6KOkI) });
    return (0, t.jsx)(S.E, { variant: "body-sm/semibold", color: "text-link", children: e });
}
function J(e) {
    let { className: i } = e,
        l = F.oj.useConfig({ location: "invite_server_cap_inline" }),
        { analyticsLocations: s, sourceAnalyticsLocations: a } = (0, g.Ay)(x.A.PREMIUM_UPSELL_TOOLTIP);
    function r() {
        (0, K.A)({
            analyticsSource: { page: B.ThZ.EXTERNAL_INVITE_LINK_MODAL },
            analyticsLocation: { page: B.ThZ.EXTERNAL_INVITE_LINK_MODAL, section: B.JJy.GUILD_CAP_UPSELL_MODAL },
            analyticsLocations: s,
        });
    }
    return (n.useEffect(() => {
        (b.default.track(B.HAw.PREMIUM_UPSELL_VIEWED, {
            type: H.e.GUILD_CAP_INLINE_INVITE_MODAL,
            location: { page: B.liQ.NATIVE_INVITE_MODAL },
            location_stack: a,
        }),
            (0, G.sq)(B.U7l.PREMIUM_UPSELL_VIEWED, a, () => (0, w.uq)(H.e.GUILD_CAP_INLINE_INVITE_MODAL)));
    }, [a]),
    l)
        ? (0, t.jsx)(V.h, {
              color: "nitro-pink",
              className: U()(Y.v, i),
              children: (0, t.jsxs)(d.B, {
                  as: z.D,
                  direction: "horizontal",
                  align: "center",
                  wrap: !0,
                  gap: 8,
                  padding: 16,
                  fullWidth: !1,
                  onClick: r,
                  className: Y.Q,
                  children: [
                      (0, t.jsx)(q.NitroWheelIcon, { size: "md", color: "currentColor" }),
                      (0, t.jsx)(S.E, { variant: "body-sm/medium", children: Q.intl.string(Q.t["4/W4Pz"]) }),
                      (0, t.jsx)($, {}),
                  ],
              }),
          })
        : (0, t.jsxs)(z.D, {
              onClick: r,
              className: U()(X.fA, i),
              children: [
                  (0, t.jsx)(q.NitroWheelIcon, { size: "md", className: X.Y2, color: W.k0.PREMIUM_TIER_2 }),
                  (0, t.jsx)("span", { className: X.Cq, children: Q.intl.string(Q.t["4/W4Pz"]) }),
                  (0, t.jsx)("span", { className: X.MY, children: Q.intl.string(Q.t.b6KOkI) }),
              ],
          });
}
function ee(e) {
    let { transitionState: i, inviteCode: l, transientResolveFailure: n } = e,
        { analyticsLocations: s } = (0, g.Ay)(x.A.INVITE_MODAL),
        a = (0, k.Vh)(n);
    return (0, t.jsx)(g.f5, {
        value: s,
        children: (0, t.jsx)(r.a, {
            "aria-label": a.title,
            title: a.title,
            subtitle: a.description,
            transitionState: i,
            onClose: () => (R.A.close(l), Promise.resolve()),
            size: "sm",
            actions: [{ text: Q.intl.string(Q.t.wcqOoF), onClick: () => R.A.close(l) }],
        }),
    });
}
function ei(e) {
    let i,
        l,
        r,
        { transitionState: k } = e;
    (0, a.bG)([y.default], () => y.default.getCurrentUser()?.premiumType);
    let O = (0, a.bG)([y.default], () => y.default.getCurrentUser()),
        {
            invite: U,
            transientResolveFailure: S,
            error: V,
            submitting: z,
            invite_instance_id: q,
        } = (0, a.cf)([T.A], () => T.A.getProps());
    n.useEffect(() => {
        null != U && null != U.guild && (0, v.dR)(U.approximate_member_count ?? 0, U.code, U.guild.id);
    }, [U, U?.approximate_member_count, U?.code, U?.guild?.id]);
    let W = (0, v.uE)();
    (n.useEffect(() => {
        !__OVERLAY__ &&
            D.isPlatformEmbedded &&
            (document.hasFocus() || ((0, D.uF)() ? M.Ay.minimize() : M.Ay.restore(), M.Ay.focus()));
    }, []),
        (0, p.Ay)(() => {
            let e = U?.state === B.elq.EXPIRED || U?.state === B.elq.BANNED || U?.state === B.elq.ERROR;
            b.default.track(B.HAw.OPEN_MODAL, {
                type: e ? "Invalid Invite" : "Accept Invite",
                invite_code: U?.code,
                guild_id: U?.guild?.id,
            });
        }));
    let G = (0, h.GV)(),
        { analyticsLocations: w } = (0, g.Ay)(x.A.INVITE_MODAL);
    if (null == U || null == O)
        return (0, t.jsx)(o.d, {
            size: "md",
            "aria-labelledby": G,
            transitionState: k,
            onClose: () => (R.A.close(U?.code), Promise.resolve()),
            children: (0, t.jsx)("div", { className: X.g4, children: (0, t.jsx)(c.y, {}) }),
        });
    if (U.state === B.elq.EXPIRED || U.state === B.elq.BANNED || U.state === B.elq.ERROR)
        return (0, t.jsx)(ee, { transitionState: k, inviteCode: U.code, transientResolveFailure: S });
    if (null == U.channel)
        return (0, t.jsx)(o.d, {
            size: "md",
            "aria-labelledby": G,
            transitionState: k,
            onClose: () => (R.A.close(U.code), Promise.resolve()),
            children: (0, t.jsx)("div", { className: X.g4, children: (0, t.jsx)(c.y, {}) }),
        });
    function F() {
        if (null == U) return;
        let { guild: e } = U;
        (0, f.qC)({
            guild: e,
            isMember: null != e && null != C.A.getGuild(e.id),
            onConfirm: () => R.A.acceptInvite(U, q),
        }) || R.A.acceptInvite(U, q);
    }
    function K() {
        (b.default.track(B.HAw.INVITE_ACCEPT_DISMISSED, { invite_code: U?.code, guild_id: U?.guild?.id }),
            R.A.close(U?.code));
    }
    let { guild: Z, channel: H, inviter: Y, target_application: $ } = U,
        ei = null == U.guild && null == U.channel && null != Y,
        el = null != Z;
    if (null != $) ((i = Z?.name), (l = L.Ay.createFromServer($).getCoverImageURL(1024)));
    else if (null != Z) ((i = Z.name), (l = P.Ay.getGuildSplashURL({ id: Z.id, splash: Z.splash })));
    else if (((null == (i = H.name) || "" === i) && null != Y && (i = Y.username), null == i))
        throw Error("no name for group DM invite");
    let et = null != Z && (0, j.Sn)();
    return (
        (r = ei
            ? Q.intl.string(Q.t["e/6Ogt"])
            : Q.intl.format(Q.t["9sWQNT"], {
                  usernameHook: () => (0, t.jsx)("span", { className: X.Pb, children: W }),
              })),
        (0, t.jsx)(g.f5, {
            value: w,
            children: (0, t.jsx)(o.d, {
                size: null != l ? "xl" : "sm",
                "aria-labelledby": G,
                "aria-label": Z?.name ?? H?.name ?? "",
                transitionState: k,
                onClose: () => (K(), Promise.resolve()),
                trackingProps: {
                    impression: {
                        impressionName: s.ImpressionNames.INVITE_ACCEPT,
                        impressionProperties: { guild_id: Z?.id, invite_code: U.code },
                    },
                },
                children: (0, t.jsxs)("div", {
                    className: X.jT,
                    children: [
                        (0, t.jsx)("div", {
                            className: X.FG,
                            children: (0, t.jsxs)("div", {
                                className: X.Ro,
                                children: [
                                    (0, t.jsx)("div", {
                                        id: G,
                                        children: (0, t.jsx)(A.A, { invite: U, disableUser: el, error: V }),
                                    }),
                                    (0, t.jsxs)("div", {
                                        children: [
                                            et ? (0, t.jsx)(J, {}) : null,
                                            (0, t.jsxs)(d.B, {
                                                gap: 8,
                                                align: "center",
                                                children: [
                                                    (0, t.jsx)(N.A, { invite: U, location: "AcceptInviteModal" }),
                                                    null == $
                                                        ? (0, t.jsx)(u.$, {
                                                              onClick: F,
                                                              loading: z,
                                                              disabled: et,
                                                              variant: "primary",
                                                              fullWidth: !0,
                                                              text: et ? Q.intl.string(Q.t.ZNCziL) : r,
                                                              icon:
                                                                  et || null == O
                                                                      ? void 0
                                                                      : () =>
                                                                            (0, t.jsx)(E.A, {
                                                                                "aria-hidden": !0,
                                                                                size: m._3.SIZE_16,
                                                                                user: O,
                                                                                className: X.Mp,
                                                                            }),
                                                          })
                                                        : (0, t.jsxs)(_.e, {
                                                              fullWidth: !0,
                                                              children: [
                                                                  (0, t.jsx)(u.$, {
                                                                      variant: "secondary",
                                                                      text: Q.intl.string(Q.t.eylRaY),
                                                                      onClick: F,
                                                                      loading: z,
                                                                  }),
                                                                  (0, t.jsx)(u.$, {
                                                                      variant: "primary",
                                                                      text: Q.intl.string(Q.t.RscU7I),
                                                                      onClick: F,
                                                                      loading: z,
                                                                  }),
                                                              ],
                                                          }),
                                                    (0, t.jsx)(I.Q, {
                                                        onClick: K,
                                                        variant: "secondary",
                                                        text: Q.intl.string(Q.t.ndsK4Z),
                                                        textVariant: "body-sm/medium",
                                                    }),
                                                ],
                                            }),
                                        ],
                                    }),
                                ],
                            }),
                        }),
                        null != l && (0, t.jsx)("div", { className: X.ll, style: { backgroundImage: `url(${l})` } }),
                    ],
                }),
            }),
        })
    );
}
