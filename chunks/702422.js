n.d(t, { G: () => ec });
var i = n(477900),
    l = n(582128),
    s = n(612324),
    r = n(855986),
    a = n(778712),
    o = n(775602),
    d = n(793574),
    c = n(688810),
    u = n(971217),
    m = n(287727),
    h = n(744808),
    g = n(713517),
    p = n(253932),
    A = n(287809),
    f = n(562153),
    x = n(183555),
    I = n(527212),
    E = n(776879),
    v = n(391210),
    C = n(100663),
    _ = n(718019),
    j = n(522411),
    N = n(559506),
    y = n(791556),
    b = n(312381),
    T = n(501193),
    S = n(946356),
    R = n(465829),
    k = n(804329),
    L = n(317097),
    M = n(646514),
    P = n(602853),
    D = n(654107),
    O = n(450373),
    G = n(531685),
    U = n(486020),
    w = n(837529),
    B = n(686189),
    H = n(714719),
    F = n(859161);
function V(e) {
    let { user: t, displayProfile: n, guildId: s, bannerHeight: o, avatarSize: d, avatarInsetStart: c } = e,
        [u, m] = l.useState(!1),
        h = (0, r.bG)([G.A], () => G.A.isFocused()),
        g = p.kt.getSetting(),
        A = (0, w.Nx)(),
        { bannerSrc: f, status: x } = (0, B.A)({ displayProfile: n ?? null, size: 480, canAnimate: g ? h : u }),
        I = A ? null : (f ?? null),
        E = (0, P.r)(M.A.unsafe_rawColors.PRIMARY_800).hex(),
        v = null != n ? n.guildId : s,
        C = t.getAvatarURL(v ?? void 0, (0, a.FT)(d)),
        _ = (0, L.LX)((0, D.Ay)(C, E, !1)),
        j = (0, O.A)(n?.primaryColor ?? _).hex,
        { size: N, stroke: y } = (0, a.Kj)(d),
        b = (0, F.A)(d);
    return (0, i.jsx)(H.A, {
        bannerSrc: I,
        backgroundColor: x === B.D.COMPLETE || A ? j : M.A.unsafe_rawColors.PRIMARY_800.css,
        showGifTag: !g && (0, U.o4)(I),
        height: o,
        cutout: { align: "start", insetStart: c + N / 2 - b, insetBottom: y / 2, radius: b },
        onInteractionStart: () => m(!0),
        onInteractionEnd: () => m(!1),
    });
}
var z = n(46653),
    K = n(200035),
    W = n(603131),
    Y = n(587168),
    Z = n(193738),
    X = n(706482);
function q(e) {
    let { user: t, guildId: n } = e;
    return t.isNonUserBot()
        ? (0, i.jsx)(W.C, { user: t })
        : t.bot
          ? (0, i.jsx)(K.$, { user: t, guildId: n })
          : (0, i.jsx)(X.yo, { user: t, guildId: n });
}
function J(e) {
    let { user: t, guildId: n } = e;
    return (0, r.bG)([z.default], () => z.default.getId() === t.id)
        ? null
        : (0, i.jsxs)(Y.A, {
              children: [
                  !t.isNonUserBot() && (0, i.jsx)(Z.A, { user: t }),
                  (0, i.jsx)(q, { user: t, guildId: n ?? void 0 }),
              ],
          });
}
var $ = n(213994),
    Q = n(43990),
    ee = n(146587),
    et = n(820555);
function en(e) {
    let { onOpenProfile: t } = e;
    return (0, i.jsx)("div", {
        className: et.k,
        children: (0, i.jsx)(Q.$, {
            variant: "primary",
            size: "sm",
            fullWidth: !0,
            text: ee.intl.string(ee.t.iXAna6),
            onClick: t,
        }),
    });
}
var ei = n(996988),
    el = n(332757);
let es = a._3.SIZE_80,
    er = {
        "--custom-user-profile-banner-height": "105px",
        "--custom-user-profile-avatar-size": `${(0, a.Kj)(es).size}px`,
        "--custom-user-profile-avatar-stroke": `${(0, a.Kj)(es).stroke}px`,
        "--custom-user-profile-content-inset": "16px",
        "--custom-user-profile-private-banner-height": "0px",
    },
    ea = { ...er, "--custom-user-profile-private-banner-height": "32px" };
function eo(e) {
    let { user: t, guildId: n, channelId: l } = e;
    return !(0, E.A)(t) || t.isNonUserBot()
        ? null
        : (0, i.jsx)(y.A, {
              user: t,
              className: el.I0,
              onOpenProfile: (e) =>
                  (0, C.openUserProfileModal)({
                      userId: t.id,
                      guildId: n,
                      channelId: l,
                      tabSection: e,
                      hideRestrictedProfile: !0,
                  }),
          });
}
function ed(e) {
    let { user: t, guildId: n, channelId: a, messageId: A, headingRef: E } = e,
        y = (0, I.Ay)(t.id, n),
        L = null != y ? y.guildId : n,
        M = f.Ay.useName(L, a, t),
        { analyticsLocations: P } = (0, c.Ay)(d.A.USER_PROFILE_EMBED),
        D = (0, x.pb)({ layout: "EMBED", userId: t.id, guildId: n, channelId: a, messageId: A }),
        O = (0, m.A)(y?.profileFrame?.skuId),
        G = y?.private === !0,
        U = (0, l.useRef)(null),
        [w, B] = (0, v.A)(),
        H = (0, s.A)(U, B),
        { isHovering: F } = (0, g.A)(U),
        z = p.kt.useSetting(),
        K = (0, r.bG)([o.Ay], () => o.Ay.useReducedMotion),
        W = y?.profileEffect?.skuId,
        Y = !z && !K;
    function Z() {
        (0, C.openUserProfileModal)({
            userId: t.id,
            guildId: n,
            channelId: a,
            sourceAnalyticsLocations: P,
            hideRestrictedProfile: !0,
        });
    }
    return (0, i.jsx)(c.f5, {
        value: P,
        children: (0, i.jsx)(x.of, {
            value: D,
            fetchStartedAt: y?.fetchStartedAt,
            fetchEndedAt: y?.fetchEndedAt,
            isLoaded: y?.isLoaded === !0 && w,
            children: (0, i.jsxs)($.A, {
                user: t,
                displayProfile: y,
                size: "sm",
                style: G ? ea : er,
                containerRef: H,
                headingRef: E,
                headingText: ee.intl.formatToPlainString(ee.t["8yRya1"], { name: M }),
                profileEffect:
                    null != W ? (0, i.jsx)(u.A, { skuId: W, autoPlay: z, isHovering: F, useOpacityOnHover: !Y }) : null,
                profileFrame: null != O ? (0, i.jsx)(h.A, { frame: O, fadeIn: !1 }) : null,
                children: [
                    G && (0, i.jsx)(b.A, { className: el.i9 }),
                    (0, i.jsx)(V, {
                        user: t,
                        displayProfile: y,
                        guildId: n,
                        bannerHeight: 105,
                        avatarSize: es,
                        avatarInsetStart: 16,
                    }),
                    (0, i.jsx)(J, { user: t, guildId: n }),
                    (0, i.jsx)(_.A, {
                        user: t,
                        displayProfile: y,
                        guildId: n,
                        channelId: a,
                        avatarSize: es,
                        className: el.H,
                        onOpenProfile: Z,
                    }),
                    (0, i.jsx)(k.A, {
                        user: t,
                        guildId: L ?? void 0,
                        channelId: a ?? void 0,
                        themeType: ei.d.EMBED,
                        className: el.WO,
                        referenceClassName: el.RQ,
                        disableToolbar: !0,
                    }),
                    (0, i.jsx)(N.A, { userId: t.id, className: el.Fd }),
                    (0, i.jsx)(R.Ay, {
                        user: t,
                        guildId: L ?? void 0,
                        contextGuildId: n ?? void 0,
                        displayName: M,
                        onClickName: Z,
                        pronouns: y?.pronouns,
                        className: el.eF,
                        trailing: (0, i.jsx)(j.A, { displayProfile: y, themeType: ei.d.EMBED }),
                    }),
                    (0, i.jsx)(eo, { user: t, guildId: n, channelId: a }),
                    G && (0, i.jsx)(S.A.Overlay, { className: el.In, children: (0, i.jsx)(T.A, { username: M }) }),
                    (0, i.jsx)(en, { onOpenProfile: Z }),
                ],
            }),
        }),
    });
}
function ec(e) {
    let { userId: t, guildId: n, channelId: l, messageId: s, headingRef: a } = e,
        o = (0, r.bG)([A.default], () => A.default.getUser(t));
    return null == o ? null : (0, i.jsx)(ed, { user: o, guildId: n, channelId: l, messageId: s, headingRef: a });
}
