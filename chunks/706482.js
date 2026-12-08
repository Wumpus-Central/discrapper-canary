n.d(t, { yo: () => er, Zt: () => en });
var l = n(477900),
    r = n(582128),
    i = n(855986),
    o = n(365199),
    a = n(265872),
    s = n(165862),
    u = n(477782),
    c = n(793574),
    d = n(688810),
    f = n(886913),
    p = n(738676),
    _ = n(674954),
    R = n(708645),
    A = n(554146),
    E = n(263775),
    h = n(43105),
    O = n(844222),
    g = n(403581),
    b = n(626584),
    I = n(531685),
    v = n(49999),
    x = n(873909),
    S = n(792996),
    m = n(78294);
let C = new b.A("TryDisplayNameStyleMarketingPopover");
function N(e) {
    let { markAsDismissed: t, targetElementRef: n, onDismissibleContentClick: o } = e,
        a = r.useRef(null),
        s = (0, i.bG)([I.A], () => I.A.isFocused()),
        { reducedMotion: u } = r.useContext(O.C);
    return (
        r.useEffect(() => {
            null != a.current && (!u.enabled && s ? a.current.play().catch(C.error) : a.current.pause());
        }, [s, u.enabled]),
        (0, l.jsx)(h.A, {
            graphic: { type: "video", ref: a, src: m.A, aspectRatio: "21/9", loop: !0 },
            gradientColor: "nitro-pink",
            title: S.intl.string(x.default.t8z5gn),
            size: "lg",
            body: S.intl.string(x.default.ajHWbZ),
            position: "right",
            alignmentStrategy: "edge",
            align: "top",
            caretConfig: { align: "start" },
            targetElementRef: n,
            onRequestClose: () => t(v.i.USER_DISMISS),
            actions: [
                { text: S.intl.string(x.default["D7+kY/"]), variant: "primary", icon: g.NitroWheelIcon, onClick: o },
            ],
        })
    );
}
var k = n(414636),
    P = n(503898),
    j = n(239211),
    T = n(284009),
    M = n.n(T),
    y = n(342053),
    L = n(527212),
    D = n(640794),
    U = n(253932),
    w = n(957565),
    F = n(652215),
    V = n(518477),
    K = n(399476),
    H = n(889460),
    W = n(865116),
    B = n(928658);
let G = (0, n(600975).C)({
    kind: "user",
    id: "2023-09_iar_user_reporting",
    label: "Safety Experience IAR User Reporting",
    defaultConfig: { enabled: !1 },
    treatments: [{ id: 1, label: "Enabled", config: { enabled: !0 } }],
});
var Y = n(46653),
    Q = n(287809),
    q = n(183555),
    Z = n(256847),
    X = n(939496),
    z = n(993401),
    J = n(673383),
    $ = n(996988),
    ee = n(207566);
function et(e) {
    let {
            user: t,
            guildId: n,
            viewProfileItem: R,
            appContext: A,
            popoutTargetRef: E,
            shouldShow: h,
            onRequestOpen: O,
            onRequestClose: g,
            children: b,
        } = e,
        { themeType: I } = (0, X.E)(),
        { trackUserProfileAction: v } = (0, q.NJ)(),
        { analyticsLocations: x, newestAnalyticsLocation: m } = (0, d.Ay)(c.A.USER_PROFILE_OVERFLOW_MENU),
        C = (0, i.bG)([Y.default], () => Y.default.getId() === t.id);
    (0, f.A)(t.id, n, !C);
    let N = {
            action: V.pt.PRESS_OPTIONS,
            icon: o.MoreHorizontalIcon,
            tooltipText: S.intl.string(S.t["UKOtz+"]),
            "aria-label": S.intl.string(S.t["UKOtz+"]),
        },
        T = (0, H.A)({
            user: t,
            guildId: n,
            onAction: () => v({ action: "PRESS_INVITE_TO_SERVER", analyticsLocations: x }),
        }),
        z = (0, P.A)({ user: t, location: "user_profile_overflow_menu", source: J.VK.USER_PROFILE }),
        $ = (0, j.A)({
            user: t,
            guildId: n,
            location: m,
            appContext: A,
            onBlock: () => v({ action: "BLOCK", analyticsLocations: x }),
            onIgnore: () => v({ action: "IGNORE", analyticsLocations: x }),
            onUnblock: () => v({ action: "UNBLOCK", analyticsLocations: x }),
        }),
        ee = (0, K.A)({
            user: t,
            guildId: n,
            location: m,
            appContext: A,
            onBlock: () => v({ action: "BLOCK", analyticsLocations: x }),
            onIgnore: () => v({ action: "IGNORE", analyticsLocations: x }),
            onUnignore: () => v({ action: "UNIGNORE", analyticsLocations: x }),
        }),
        et = (function (e) {
            let { user: t, guildId: n, color: r, onAction: o, location: a = c.A.CONTEXT_MENU, appContext: s } = e,
                d = G.useExperiment({ location: a }, { autoTrackExposure: !0 }).enabled,
                f = (0, i.bG)([Y.default], () => Y.default.getId() === t.id);
            return !d || f || t.isNonUserBot()
                ? null
                : (0, l.jsx)(u.Dr, {
                      id: "report-user",
                      color: r,
                      label: S.intl.string(S.t.A1MM3D),
                      action: () => (0, B.NW)(t, n === F.ME ? void 0 : n, o, s),
                  });
        })({
            user: t,
            guildId: n,
            location: m,
            appContext: A,
            color: "danger",
            onAction: () => v({ action: "REPORT", analyticsLocations: x }),
        }),
        en = (function (e) {
            let { user: t, guildId: n, color: r, onAction: o, appContext: a } = e,
                s = (0, i.bG)([W.Ay], () => W.Ay.get("iar_testing")),
                c = (0, i.bG)([Q.default], () => Q.default.getCurrentUser());
            return null != c && (t.id === c.id || t.isNonUserBot() || !c.isStaff() || !s)
                ? null
                : (0, l.jsx)(u.Dr, {
                      id: "staff-test-report-user",
                      color: r,
                      label: "[STAFF] Test Profile Report",
                      action: () => (0, B.RR)(t, n === F.ME ? void 0 : n, o, a),
                  });
        })({
            user: t,
            guildId: n,
            location: m,
            appContext: A,
            color: "danger",
            onAction: () => v({ action: "REPORT", analyticsLocations: x }),
        }),
        el = (function (e) {
            let { user: t, guildId: n, onSuccess: i } = e,
                o = (0, L.Ay)(t.id, n ?? void 0),
                a = U.Q_.useSetting(),
                s = (0, y.g)("useCopyUserInfoItem"),
                c = r.useMemo(() => (null == o ? null : o.getBannerURL({ canAnimate: !0, size: 1024 })), [o]),
                d = r.useCallback(() => {
                    ((0, w.C)(t.id), i?.(V.pt.COPY_USER_ID));
                }, [t.id, i]),
                f = r.useCallback(() => {
                    ((0, w.C)((0, D.A)(t.id)), i?.(V.pt.COPY_PROFILE_LINK));
                }, [t.id, i]),
                p = r.useCallback(() => {
                    let e = t.getAvatarURL(n, 1024, !0);
                    (M()(null != e, "cannot copy null avatar URL"), (0, w.C)(e), i?.(V.pt.COPY_AVATAR_IMAGE_LINK));
                }, [t, n, i]),
                _ = r.useCallback(() => {
                    (M()(null != c, "cannot copy null banner URL"), (0, w.C)(c), i?.(V.pt.COPY_BANNER_IMAGE_LINK));
                }, [c, i]);
            return !__OVERLAY__ && a && w.p5 && null != t.id
                ? (0, l.jsxs)(u.Dr, {
                      id: "copy-user-info",
                      label: S.intl.string(S.t.QvQeLv),
                      children: [
                          (0, l.jsx)(u.Dr, { id: "copy-user-id", label: S.intl.string(S.t["/AXYnE"]), action: d }),
                          s &&
                              (0, l.jsx)(u.Dr, {
                                  id: "copy-user-profile-link",
                                  label: S.intl.string(S.t["E+rSVy"]),
                                  action: f,
                              }),
                          (null != t.avatar || t.hasAvatarForGuild(n)) &&
                              (0, l.jsx)(u.Dr, {
                                  id: "copy-user-avatar-link",
                                  label: S.intl.string(S.t.gERDvM),
                                  action: p,
                              }),
                          null != c &&
                              (0, l.jsx)(u.Dr, {
                                  id: "copy-user-banner-link",
                                  label: S.intl.string(S.t.hsNv0R),
                                  action: _,
                              }),
                      ],
                  })
                : null;
        })({ user: t, guildId: n, onSuccess: (e) => v({ action: e, analyticsLocations: x }) }),
        er = (0, p.iX)(),
        ei = (0, _.Ay)(t, n, I),
        eo = (0, k.p7)(t, n),
        ea = [
            [R, (0, Z.A)({ user: t, location: "UserProfileOverflowMenuButton" }), eo, er ? null : ei, T, z],
            [ee, $, et, en],
            [el],
        ];
    return ea.every((e) => e.every((e) => null == e))
        ? null
        : (0, l.jsx)(d.f5, {
              value: x,
              children: (0, l.jsx)(a.Y, {
                  targetElementRef: E,
                  shouldShow: h,
                  onRequestOpen: O,
                  onRequestClose: g,
                  renderPopout: (e) => {
                      let { closePopout: t } = e;
                      return (0, l.jsx)(s.W, {
                          "data-menu-migrated-auto": !0,
                          navId: "user-profile-overflow-menu",
                          onSelect: void 0,
                          onClose: t,
                          "aria-label": S.intl.string(S.t.AXIHpV),
                          children: ea.map((e, t) => (0, l.jsx)(u.rX, { children: e.map((e) => e) }, t)),
                      });
                  },
                  children: (e) => b({ ...e, ...N }),
              }),
          });
}
function en(e) {
    let t = r.useRef(null);
    return (0, l.jsx)(R.ZQ, {
        user: e.user,
        guildId: e.guildId,
        location: "UserProfileOverflowMenuIconButton",
        children: (0, l.jsx)(et, {
            ...e,
            popoutTargetRef: t,
            children: (e) => (0, l.jsx)(z.q3, { buttonRef: t, ...e }),
        }),
    });
}
function el(e) {
    let t = r.useRef(null),
        { themeType: n } = (0, X.E)(),
        i = n === $.d.POPOUT,
        { isVisible: o, markAsDismissed: a } = (function (e) {
            let [t, n] = (0, E.kn)(e ? [A.M.DISPLAY_NAME_STYLES_TRY_COACHMARK] : []);
            return { isVisible: null != t, markAsDismissed: n };
        })((0, R.sn)() && i),
        [s, u] = r.useState(!1),
        c = r.useCallback(() => {
            (u(!0), a(v.i.TAKE_ACTION));
        }, [a]);
    return (0, l.jsxs)("div", {
        className: ee.g2,
        children: [
            (0, l.jsx)("div", {
                className: o ? ee.t8 : void 0,
                children: (0, l.jsx)(et, {
                    ...e,
                    popoutTargetRef: t,
                    shouldShow: i ? s : void 0,
                    onRequestOpen: c,
                    onRequestClose: () => u(!1),
                    children: (e) => (0, l.jsx)(z.br, { buttonRef: t, ...e }),
                }),
            }),
            o &&
                (0, l.jsxs)(l.Fragment, {
                    children: [
                        (0, l.jsx)("div", { className: ee.Vx, "aria-hidden": !0 }),
                        (0, l.jsx)(N, { markAsDismissed: a, targetElementRef: t, onDismissibleContentClick: c }),
                    ],
                }),
        ],
    });
}
function er(e) {
    return (0, l.jsx)(R.ZQ, {
        user: e.user,
        guildId: e.guildId,
        location: "UserProfileOverflowMenuBannerButton",
        children: (0, l.jsx)(el, { ...e }),
    });
}
