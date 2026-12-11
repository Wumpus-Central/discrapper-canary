a.d(i, { A: () => er });
var l = a(477900),
    r = a(582128),
    n = a(503698),
    s = a.n(n),
    t = a(855986),
    d = a(778712),
    o = a(346055),
    u = a(971217),
    c = a(287727),
    m = a(744808),
    g = a(527212),
    p = a(101928),
    h = a(854627),
    v = a(946356),
    y = a(804329),
    A = a(696451),
    f = a(919395),
    x = a(97808),
    P = a(935154),
    j = a(939249),
    I = a(403581),
    b = a(265872),
    N = a(22231),
    C = a(688810),
    w = a(562819),
    D = a(290863),
    k = a(253400),
    T = a(165862),
    S = a(477782),
    O = a(146587);
let U = function (e) {
    let { onChangeAvatar: i, onChangeAvatarDecoration: a, onClose: r } = e;
    return (0, l.jsxs)(T.W, {
        "data-menu-migrated": !0,
        onClose: r,
        onSelect: void 0,
        navId: "user-settings-change-avatar",
        "aria-label": O.intl.string(O.t.ldIeAd),
        children: [
            (0, l.jsx)(S.Dr, { id: "change-avatar", action: i, label: O.intl.string(O.t["4OynCD"]) }),
            (0, l.jsx)(S.Dr, { id: "change-avatar-decoration", action: a, label: O.intl.string(O.t.BVcYCx) }),
        ],
    });
};
var B = a(468450),
    V = a(339984),
    _ = a(531835);
let z = k.Ay.getEnableHardwareAcceleration() ? x.Js : x.eu;
function E(e) {
    let {
            user: i,
            guild: a,
            displayProfile: n,
            canUsePremiumCustomization: o,
            previewAvatar: u,
            previewAvatarDecorationSrc: c,
            previewTheme: m,
            previewPrimaryColor: g,
            className: p,
            disabledInputs: h,
            isTryItOut: v,
            onUpsellClick: y,
        } = e,
        A = r.useRef(null),
        { analyticsLocations: f, newestAnalyticsLocation: x } = (0, C.Ay)(),
        k = (0, t.bG)([D.A], () => D.A.getStatus(i.id)),
        T = null == a || n?.canUsePremiumProfileCustomization || o,
        S = (0, l.jsx)(z, {
            src: u,
            avatarDecoration: c,
            imageClassName: s()(p, { [_.Lw]: !h }),
            size: d._3.SIZE_80,
            "aria-label": i.username,
            status: k,
            statusTooltip: !1,
            statusBackdropColor: null != g ? (0, P.C$)(m) : void 0,
        });
    return h
        ? (0, l.jsx)("div", { className: _.my, children: S })
        : T
          ? (0, l.jsx)(b.Y, {
                targetElementRef: A,
                renderPopout: (e) => {
                    let { closePopout: i } = e;
                    return (0, l.jsx)(U, {
                        onClose: i,
                        onChangeAvatar: () =>
                            (0, B.XD)({ uploadType: V.HL.AVATAR, guildId: a?.id, analyticsSource: x, isTryItOut: v }),
                        onChangeAvatarDecoration: () => {
                            (0, w.L)({ guild: null == a ? void 0 : a, analyticsLocations: f });
                        },
                    });
                },
                children: (e) =>
                    (0, l.jsxs)(j.D, {
                        ...e,
                        innerRef: A,
                        className: s()(_.my, _.vk),
                        children: [
                            S,
                            (0, l.jsx)(N.PencilIcon, {
                                size: "custom",
                                className: _.QY,
                                width: 20,
                                height: 20,
                                color: "white",
                            }),
                        ],
                    }),
            })
          : (0, l.jsxs)(j.D, {
                onClick: y,
                className: s()(_.my, _.vk),
                children: [
                    S,
                    (0, l.jsx)(I.NitroWheelIcon, {
                        size: "custom",
                        className: _.QY,
                        width: 20,
                        height: 20,
                        color: "white",
                    }),
                ],
            });
}
var L = a(534514),
    R = a(702211),
    F = a(915614),
    G = a(996988),
    M = a(687468);
function Y(e) {
    let {
            user: i,
            displayProfile: a,
            guildId: r,
            canUsePremiumCustomization: n,
            pendingBanner: s,
            pendingAccentColor: t,
            isTryItOut: d,
            disabledInputs: o,
            onUpsellClick: u,
        } = e,
        { newestAnalyticsLocation: c } = (0, C.Ay)(),
        m = n || a?.canUsePremiumProfileCustomization || !1,
        g = m ? N.PencilIcon : I.NitroWheelIcon,
        p = (0, R.b)(m);
    return (0, l.jsx)(F.A, {
        user: i,
        displayProfile: a,
        guildId: r,
        themeType: G.d.POPOUT,
        pendingBanner: s,
        pendingAccentColor: t,
        canUsePremiumProfileCustomization: n,
        overlay:
            !o &&
            (0, l.jsxs)(j.D, {
                onClick: function () {
                    m || p
                        ? (0, B.XD)({ uploadType: V.HL.BANNER, analyticsSource: c, guildId: r, isTryItOut: d })
                        : u?.();
                },
                className: M.v,
                children: [
                    (0, l.jsx)(g, { size: "xs", color: "white" }),
                    (0, l.jsx)(L.D, {
                        variant: "body-sm/medium",
                        color: "text-overlay-light",
                        children: m || p ? O.intl.string(O.t.N0bC3P) : O.intl.string(O.t.O1sT5v),
                    }),
                ],
            }),
    });
}
var Z = a(685073),
    H = a(522411),
    W = a(465829),
    q = a(442228),
    Q = a(192867),
    X = a(351906),
    J = a(47453);
function K(e) {
    let {
            user: i,
            displayProfile: a,
            guild: r,
            pendingAvatar: n,
            pendingNickname: s,
            pendingGlobalName: d,
            pendingBio: o,
            pendingPronouns: u,
            pendingLegacyUsernameDisabled: c,
            pendingBadges: m,
            pendingDisplayNameStyles: g,
            pendingPrimaryGuildId: p,
            hideBioSection: h,
        } = e,
        v = (0, t.bG)([A.Ay], () => (null == r ? null : A.Ay.getMember(r.id, i.id))),
        y = (0, t.bG)([X.A], () => X.A.hidePersonalInformation),
        f = a?.getPreviewBio(o),
        x = u ?? a?.pronouns,
        P = (0, B.eh)({ pendingNickname: s, pendingGlobalName: d, user: i, guildMember: v }),
        j = (0, Z.gS)(p);
    return (0, l.jsxs)("div", {
        className: J.rf,
        inert: !0,
        children: [
            (0, l.jsx)(W.Ay, {
                user: i,
                guildId: r?.id,
                displayName: P,
                pendingDisplayNameStyles: g,
                usernameIcon: (function () {
                    if (null != v) {
                        if (null !== n && (null != v.avatar || null != n))
                            return (0, l.jsx)(Q.A, { user: i, nickname: P });
                    }
                })(),
                pronouns: x,
                primaryGuild: j,
                trailing: (0, l.jsx)(H.A, {
                    displayProfile: a,
                    themeType: G.d.POPOUT,
                    pendingLegacyUsernameDisabled: c,
                    pendingBadges: m,
                }),
            }),
            !h &&
                null != f &&
                "" !== f &&
                (0, l.jsx)(q.A, { userId: i.id, userBio: f, hidePersonalInformation: y, viewFullBioDisabled: !0 }),
        ],
    });
}
var $ = a(993401),
    ee = a(784886);
function ei(e) {
    let { user: i, hideMessageInput: a, hideExampleButton: r } = e;
    return a
        ? r
            ? null
            : (0, l.jsx)("div", {
                  className: J.qr,
                  children: (0, l.jsx)($.FD, {
                      variant: "primary",
                      text: O.intl.string(O.t.hZkfwY),
                      onClick: () => {},
                      fullWidth: !0,
                  }),
              })
        : (0, l.jsx)("div", { className: J.qr, inert: !0, children: (0, l.jsx)(ee.A, { user: i }) });
}
var ea = a(652215),
    el = a(394898);
function er(e) {
    let {
            user: i,
            guild: a,
            canUsePremiumCustomization: r,
            onUpsellClick: n,
            pendingBanner: x,
            pendingAccentColor: P,
            pendingBio: j,
            pendingPronouns: I,
            pendingAvatar: b,
            pendingAvatarDecoration: N,
            pendingNickname: C,
            pendingGlobalName: w,
            pendingThemeColors: D,
            pendingProfileEffect: k,
            profileEffectRestartKey: T,
            pendingProfileFrame: S,
            pendingLegacyUsernameDisabled: U,
            pendingDisplayNameStyles: B,
            pendingPrimaryGuildId: V,
            className: _,
            avatarClassName: z,
            containerClassName: L,
            isTryItOut: R = !1,
            disabledInputs: F = !1,
            hideCustomStatus: M = !1,
            hideBioSection: Z = !1,
            hideMessageInput: H = !0,
            hideProfileFrame: W = !1,
            pendingBadges: q,
            hideExampleButton: Q = !1,
            interactive: X = !0,
        } = e,
        J = (0, g.Ay)(i.id, a?.id),
        $ = (0, t.bG)([A.Ay], () => (null != a ? A.Ay.getMember(a.id, i.id) : null)),
        ee = (0, f.lw)({
            pendingValue: N,
            userValue: i?.avatarDecoration,
            guildValue: $?.avatarDecoration,
            guildId: a?.id,
        }),
        { avatarSrc: er, avatarDecorationSrc: en } = (0, h.A)({
            userId: i?.id,
            guildId: a?.id,
            avatarDecorationOverride: ee,
            avatarOverride: b,
            size: d._3.SIZE_80,
            showPending: !0,
        }),
        es = (0, f.lw)({
            pendingValue: k,
            userValue: J?._userProfile?.profileEffect,
            guildValue: J?._guildMemberProfile?.profileEffect,
            guildId: a?.id,
        }),
        et = W
            ? void 0
            : (0, f.lw)({
                  pendingValue: S,
                  userValue: J?._userProfile?.profileFrame,
                  guildValue: J?._guildMemberProfile?.profileFrame,
                  guildId: a?.id,
              }),
        ed = (0, c.A)(et?.skuId),
        { theme: eo, primaryColor: eu } = (0, p.A)({ user: i, displayProfile: J, pendingThemeColors: D, isPreview: r }),
        ec = (0, l.jsxs)(v.A, {
            user: i,
            displayProfile: J,
            themeType: G.d.POPOUT,
            pendingThemeColors: D,
            profileFrameSkuIdOverride: et?.skuId ?? null,
            className: s()(el.kL, _),
            forceShowPremium: r,
            children: [
                (0, l.jsxs)("div", {
                    className: el.wx,
                    children: [
                        (0, l.jsx)(Y, {
                            user: i,
                            displayProfile: J,
                            guildId: a?.id,
                            canUsePremiumCustomization: r,
                            pendingBanner: x,
                            pendingAccentColor: P,
                            isTryItOut: R,
                            disabledInputs: F,
                            onUpsellClick: () => n?.({ object: ea.ZSU.EDIT_PROFILE_BANNER }),
                        }),
                        (0, l.jsx)(E, {
                            user: i,
                            guild: a,
                            displayProfile: J,
                            canUsePremiumCustomization: r,
                            previewAvatar: er,
                            previewAvatarDecorationSrc: en,
                            previewTheme: eo,
                            previewPrimaryColor: eu,
                            className: z,
                            disabledInputs: F,
                            isTryItOut: R,
                            onUpsellClick: () => n?.({ object: ea.ZSU.AVATAR }),
                        }),
                        !M && (0, l.jsx)(y.A, { user: i, themeType: G.d.POPOUT, disableToolbar: F }),
                    ],
                }),
                (0, l.jsx)(K, {
                    user: i,
                    displayProfile: J,
                    guild: a,
                    pendingAvatar: b,
                    pendingNickname: C,
                    pendingGlobalName: w,
                    pendingBio: j,
                    pendingPronouns: I,
                    pendingLegacyUsernameDisabled: U,
                    pendingDisplayNameStyles: B,
                    pendingPrimaryGuildId: V,
                    hideBioSection: Z,
                    pendingBadges: q,
                }),
                (0, l.jsx)(ei, { user: i, hideMessageInput: H, hideExampleButton: Q }),
                null != es && (0, l.jsx)(u.A, { skuId: es.skuId, restartKey: T }),
                null != ed && (0, l.jsx)(m.A, { frame: ed, className: el.hH }),
            ],
        });
    return X
        ? (0, l.jsx)("div", { className: s()(el.i1, L), children: ec })
        : (0, l.jsx)("div", {
              role: "img",
              className: s()(el.i1, L),
              "aria-label": O.intl.string(O.t.ayozFl),
              children: (0, l.jsx)(o.M, { children: ec }),
          });
}
