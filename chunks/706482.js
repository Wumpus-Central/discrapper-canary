n.d(t, { yo: () => er, Zt: () => en });
var l = n(477900),
    r = n(582128),
    i = n(365199),
    o = n(265872),
    s = n(165862),
    a = n(477782),
    u = n(793574),
    c = n(688810),
    d = n(886913),
    f = n(738676),
    p = n(674954),
    E = n(708645),
    R = n(554146),
    g = n(263775),
    m = n(855986),
    _ = n(43105),
    I = n(844222),
    h = n(403581),
    A = n(626584),
    x = n(531685),
    b = n(49999),
    O = n(873909),
    N = n(792996),
    v = n(78294);
let j = new A.A("TryDisplayNameStyleMarketingPopover");
function S(e) {
    let { markAsDismissed: t, targetElementRef: n, onDismissibleContentClick: i } = e,
        o = r.useRef(null),
        s = (0, m.bG)([x.A], () => x.A.isFocused()),
        { reducedMotion: a } = r.useContext(I.C);
    return (
        r.useEffect(() => {
            null != o.current && (!a.enabled && s ? o.current.play().catch(j.error) : o.current.pause());
        }, [s, a.enabled]),
        (0, l.jsx)(_.A, {
            graphic: { type: "video", ref: o, src: v.A, aspectRatio: "21/9", loop: !0 },
            gradientColor: "nitro-pink",
            title: N.intl.string(O.default.t8z5gn),
            size: "lg",
            body: N.intl.string(O.default.ajHWbZ),
            position: "right",
            alignmentStrategy: "edge",
            align: "top",
            caretConfig: { align: "start" },
            targetElementRef: n,
            onRequestClose: () => t(b.i.USER_DISMISS),
            actions: [
                { text: N.intl.string(O.default["D7+kY/"]), variant: "primary", icon: h.NitroWheelIcon, onClick: i },
            ],
        })
    );
}
var C = n(414636),
    P = n(503898),
    k = n(239211),
    T = n(284009),
    M = n.n(T),
    y = n(342053),
    D = n(527212),
    L = n(640794),
    U = n(253932),
    F = n(957565),
    G = n(652215),
    w = n(518477),
    K = n(399476),
    V = n(889460),
    W = n(865116),
    H = n(928658);
let Q = (0, n(600975).C)({
    kind: "user",
    id: "2023-09_iar_user_reporting",
    label: "Safety Experience IAR User Reporting",
    defaultConfig: { enabled: !1 },
    treatments: [{ id: 1, label: "Enabled", config: { enabled: !0 } }],
});
var q = n(46653),
    B = n(287809),
    Y = n(183555),
    z = n(256847),
    X = n(939496),
    $ = n(993401),
    Z = n(673383),
    J = n(996988),
    ee = n(207566);
function et(e) {
    let {
            user: t,
            guildId: n,
            viewProfileItem: E,
            appContext: R,
            popoutTargetRef: g,
            shouldShow: _,
            onRequestOpen: I,
            onRequestClose: h,
            children: A,
        } = e,
        { themeType: x } = (0, X.E)(),
        { trackUserProfileAction: b } = (0, Y.NJ)(),
        { analyticsLocations: O, newestAnalyticsLocation: v } = (0, c.Ay)(u.A.USER_PROFILE_OVERFLOW_MENU);
    (0, d.A)(t.id, n, !0);
    let j = {
            action: w.pt.PRESS_OPTIONS,
            icon: i.MoreHorizontalIcon,
            tooltipText: N.intl.string(N.t["UKOtz+"]),
            "aria-label": N.intl.string(N.t["UKOtz+"]),
        },
        S = (0, V.A)({
            user: t,
            guildId: n,
            onAction: () => b({ action: "PRESS_INVITE_TO_SERVER", analyticsLocations: O }),
        }),
        T = (0, P.A)({ user: t, location: "user_profile_overflow_menu", source: Z.VK.USER_PROFILE }),
        $ = (0, k.A)({
            user: t,
            guildId: n,
            location: v,
            appContext: R,
            onBlock: () => b({ action: "BLOCK", analyticsLocations: O }),
            onIgnore: () => b({ action: "IGNORE", analyticsLocations: O }),
            onUnblock: () => b({ action: "UNBLOCK", analyticsLocations: O }),
        }),
        J = (0, K.A)({
            user: t,
            guildId: n,
            location: v,
            appContext: R,
            onBlock: () => b({ action: "BLOCK", analyticsLocations: O }),
            onIgnore: () => b({ action: "IGNORE", analyticsLocations: O }),
            onUnignore: () => b({ action: "UNIGNORE", analyticsLocations: O }),
        }),
        ee = (function (e) {
            let { user: t, guildId: n, color: r, onAction: i, location: o = u.A.CONTEXT_MENU, appContext: s } = e,
                c = Q.useExperiment({ location: o }, { autoTrackExposure: !0 }).enabled,
                d = (0, m.bG)([q.default], () => q.default.getId() === t.id);
            return !c || d || t.isNonUserBot()
                ? null
                : (0, l.jsx)(a.Dr, {
                      id: "report-user",
                      color: r,
                      label: N.intl.string(N.t.A1MM3D),
                      action: () => (0, H.NW)(t, n === G.ME ? void 0 : n, i, s),
                  });
        })({
            user: t,
            guildId: n,
            location: v,
            appContext: R,
            color: "danger",
            onAction: () => b({ action: "REPORT", analyticsLocations: O }),
        }),
        et = (function (e) {
            let { user: t, guildId: n, color: r, onAction: i, appContext: o } = e,
                s = (0, m.bG)([W.Ay], () => W.Ay.get("iar_testing")),
                u = (0, m.bG)([B.default], () => B.default.getCurrentUser());
            return null != u && (t.id === u.id || t.isNonUserBot() || !u.isStaff() || !s)
                ? null
                : (0, l.jsx)(a.Dr, {
                      id: "staff-test-report-user",
                      color: r,
                      label: "[STAFF] Test Profile Report",
                      action: () => (0, H.RR)(t, n === G.ME ? void 0 : n, i, o),
                  });
        })({
            user: t,
            guildId: n,
            location: v,
            appContext: R,
            color: "danger",
            onAction: () => b({ action: "REPORT", analyticsLocations: O }),
        }),
        en = (function (e) {
            let { user: t, guildId: n, onSuccess: i } = e,
                o = (0, D.Ay)(t.id, n ?? void 0),
                s = U.Q_.useSetting(),
                u = (0, y.g)("useCopyUserInfoItem"),
                c = r.useMemo(() => (null == o ? null : o.getBannerURL({ canAnimate: !0, size: 1024 })), [o]),
                d = r.useCallback(() => {
                    ((0, F.C)(t.id), i?.(w.pt.COPY_USER_ID));
                }, [t.id, i]),
                f = r.useCallback(() => {
                    ((0, F.C)((0, L.A)(t.id)), i?.(w.pt.COPY_PROFILE_LINK));
                }, [t.id, i]),
                p = r.useCallback(() => {
                    let e = t.getAvatarURL(n, 1024, !0);
                    (M()(null != e, "cannot copy null avatar URL"), (0, F.C)(e), i?.(w.pt.COPY_AVATAR_IMAGE_LINK));
                }, [t, n, i]),
                E = r.useCallback(() => {
                    (M()(null != c, "cannot copy null banner URL"), (0, F.C)(c), i?.(w.pt.COPY_BANNER_IMAGE_LINK));
                }, [c, i]);
            return !__OVERLAY__ && s && F.p5 && null != t.id
                ? (0, l.jsxs)(a.Dr, {
                      id: "copy-user-info",
                      label: N.intl.string(N.t.QvQeLv),
                      children: [
                          (0, l.jsx)(a.Dr, { id: "copy-user-id", label: N.intl.string(N.t["/AXYnE"]), action: d }),
                          u &&
                              (0, l.jsx)(a.Dr, {
                                  id: "copy-user-profile-link",
                                  label: N.intl.string(N.t["E+rSVy"]),
                                  action: f,
                              }),
                          (null != t.avatar || t.hasAvatarForGuild(n)) &&
                              (0, l.jsx)(a.Dr, {
                                  id: "copy-user-avatar-link",
                                  label: N.intl.string(N.t.gERDvM),
                                  action: p,
                              }),
                          null != c &&
                              (0, l.jsx)(a.Dr, {
                                  id: "copy-user-banner-link",
                                  label: N.intl.string(N.t.hsNv0R),
                                  action: E,
                              }),
                      ],
                  })
                : null;
        })({ user: t, guildId: n, onSuccess: (e) => b({ action: e, analyticsLocations: O }) }),
        el = (0, f.iX)(),
        er = (0, p.Ay)(t, n, x),
        ei = (0, C.p7)(t, n),
        eo = [
            [E, (0, z.A)({ user: t, location: "UserProfileOverflowMenuButton" }), ei, el ? null : er, S, T],
            [J, $, ee, et],
            [en],
        ];
    return eo.every((e) => e.every((e) => null == e))
        ? null
        : (0, l.jsx)(c.f5, {
              value: O,
              children: (0, l.jsx)(o.Y, {
                  targetElementRef: g,
                  shouldShow: _,
                  onRequestOpen: I,
                  onRequestClose: h,
                  renderPopout: (e) => {
                      let { closePopout: t } = e;
                      return (0, l.jsx)(s.W, {
                          "data-menu-migrated-auto": !0,
                          navId: "user-profile-overflow-menu",
                          onSelect: void 0,
                          onClose: t,
                          "aria-label": N.intl.string(N.t.AXIHpV),
                          children: eo.map((e, t) => (0, l.jsx)(a.rX, { children: e.map((e) => e) }, t)),
                      });
                  },
                  children: (e) => A({ ...e, ...j }),
              }),
          });
}
function en(e) {
    let t = r.useRef(null);
    return (0, l.jsx)(E.ZQ, {
        user: e.user,
        guildId: e.guildId,
        location: "UserProfileOverflowMenuIconButton",
        children: (0, l.jsx)(et, {
            ...e,
            popoutTargetRef: t,
            children: (e) => (0, l.jsx)($.q3, { buttonRef: t, ...e }),
        }),
    });
}
function el(e) {
    let t = r.useRef(null),
        { themeType: n } = (0, X.E)(),
        i = n === J.d.POPOUT,
        { isVisible: o, markAsDismissed: s } = (function (e) {
            let [t, n] = (0, g.kn)(e ? [R.M.DISPLAY_NAME_STYLES_TRY_COACHMARK] : []);
            return { isVisible: null != t, markAsDismissed: n };
        })((0, E.sn)() && i),
        [a, u] = r.useState(!1),
        c = r.useCallback(() => {
            (u(!0), s(b.i.TAKE_ACTION));
        }, [s]);
    return (0, l.jsxs)("div", {
        className: ee.g2,
        children: [
            (0, l.jsx)("div", {
                className: o ? ee.t8 : void 0,
                children: (0, l.jsx)(et, {
                    ...e,
                    popoutTargetRef: t,
                    shouldShow: i ? a : void 0,
                    onRequestOpen: c,
                    onRequestClose: () => u(!1),
                    children: (e) => (0, l.jsx)($.br, { buttonRef: t, ...e }),
                }),
            }),
            o &&
                (0, l.jsxs)(l.Fragment, {
                    children: [
                        (0, l.jsx)("div", { className: ee.Vx, "aria-hidden": !0 }),
                        (0, l.jsx)(S, { markAsDismissed: s, targetElementRef: t, onDismissibleContentClick: c }),
                    ],
                }),
        ],
    });
}
function er(e) {
    return (0, l.jsx)(E.ZQ, {
        user: e.user,
        guildId: e.guildId,
        location: "UserProfileOverflowMenuBannerButton",
        children: (0, l.jsx)(el, { ...e }),
    });
}
