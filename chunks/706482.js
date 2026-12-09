n.d(t, { yo: () => el, Zt: () => et });
var l = n(477900),
    r = n(582128),
    i = n(855986),
    a = n(365199),
    o = n(265872),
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
    v = n(531685),
    I = n(49999),
    x = n(873909),
    S = n(792996),
    m = n(78294);
let C = new b.A("TryDisplayNameStyleMarketingPopover");
function N(e) {
    let { markAsDismissed: t, targetElementRef: n, onDismissibleContentClick: a } = e,
        o = r.useRef(null),
        s = (0, i.bG)([v.A], () => v.A.isFocused()),
        { reducedMotion: u } = r.useContext(O.C);
    return (
        r.useEffect(() => {
            null != o.current && (!u.enabled && s ? o.current.play().catch(C.error) : o.current.pause());
        }, [s, u.enabled]),
        (0, l.jsx)(h.A, {
            graphic: { type: "video", ref: o, src: m.A, aspectRatio: "21/9", loop: !0 },
            gradientColor: "nitro-pink",
            title: S.intl.string(x.default.t8z5gn),
            size: "lg",
            body: S.intl.string(x.default.ajHWbZ),
            position: "right",
            alignmentStrategy: "edge",
            align: "top",
            caretConfig: { align: "start" },
            targetElementRef: n,
            onRequestClose: () => t(I.i.USER_DISMISS),
            actions: [
                { text: S.intl.string(x.default["D7+kY/"]), variant: "primary", icon: g.NitroWheelIcon, onClick: a },
            ],
        })
    );
}
var k = n(414636),
    j = n(503898),
    P = n(239211),
    T = n(284009),
    M = n.n(T),
    y = n(527212),
    L = n(640794),
    D = n(253932),
    U = n(957565),
    w = n(652215),
    F = n(518477),
    V = n(399476),
    K = n(889460),
    H = n(865116),
    W = n(928658);
let G = (0, n(600975).C)({
    kind: "user",
    id: "2023-09_iar_user_reporting",
    label: "Safety Experience IAR User Reporting",
    defaultConfig: { enabled: !1 },
    treatments: [{ id: 1, label: "Enabled", config: { enabled: !0 } }],
});
var B = n(46653),
    Y = n(287809),
    Q = n(183555),
    q = n(256847),
    Z = n(939496),
    X = n(993401),
    z = n(673383),
    J = n(996988),
    $ = n(207566);
function ee(e) {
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
        { themeType: v } = (0, Z.E)(),
        { trackUserProfileAction: I } = (0, Q.NJ)(),
        { analyticsLocations: x, newestAnalyticsLocation: m } = (0, d.Ay)(c.A.USER_PROFILE_OVERFLOW_MENU),
        C = (0, i.bG)([B.default], () => B.default.getId() === t.id);
    (0, f.A)(t.id, n, !C);
    let N = {
            action: F.pt.PRESS_OPTIONS,
            icon: a.MoreHorizontalIcon,
            tooltipText: S.intl.string(S.t["UKOtz+"]),
            "aria-label": S.intl.string(S.t["UKOtz+"]),
        },
        T = (0, K.A)({
            user: t,
            guildId: n,
            onAction: () => I({ action: "PRESS_INVITE_TO_SERVER", analyticsLocations: x }),
        }),
        X = (0, j.A)({ user: t, location: "user_profile_overflow_menu", source: z.VK.USER_PROFILE }),
        J = (0, P.A)({
            user: t,
            guildId: n,
            location: m,
            appContext: A,
            onBlock: () => I({ action: "BLOCK", analyticsLocations: x }),
            onIgnore: () => I({ action: "IGNORE", analyticsLocations: x }),
            onUnblock: () => I({ action: "UNBLOCK", analyticsLocations: x }),
        }),
        $ = (0, V.A)({
            user: t,
            guildId: n,
            location: m,
            appContext: A,
            onBlock: () => I({ action: "BLOCK", analyticsLocations: x }),
            onIgnore: () => I({ action: "IGNORE", analyticsLocations: x }),
            onUnignore: () => I({ action: "UNIGNORE", analyticsLocations: x }),
        }),
        ee = (function (e) {
            let { user: t, guildId: n, color: r, onAction: a, location: o = c.A.CONTEXT_MENU, appContext: s } = e,
                d = G.useExperiment({ location: o }, { autoTrackExposure: !0 }).enabled,
                f = (0, i.bG)([B.default], () => B.default.getId() === t.id);
            return !d || f || t.isNonUserBot()
                ? null
                : (0, l.jsx)(u.Dr, {
                      id: "report-user",
                      color: r,
                      label: S.intl.string(S.t.A1MM3D),
                      action: () => (0, W.NW)(t, n === w.ME ? void 0 : n, a, s),
                  });
        })({
            user: t,
            guildId: n,
            location: m,
            appContext: A,
            color: "danger",
            onAction: () => I({ action: "REPORT", analyticsLocations: x }),
        }),
        et = (function (e) {
            let { user: t, guildId: n, color: r, onAction: a, appContext: o } = e,
                s = (0, i.bG)([H.Ay], () => H.Ay.get("iar_testing")),
                c = (0, i.bG)([Y.default], () => Y.default.getCurrentUser());
            return null != c && (t.id === c.id || t.isNonUserBot() || !c.isStaff() || !s)
                ? null
                : (0, l.jsx)(u.Dr, {
                      id: "staff-test-report-user",
                      color: r,
                      label: "[STAFF] Test Profile Report",
                      action: () => (0, W.RR)(t, n === w.ME ? void 0 : n, a, o),
                  });
        })({
            user: t,
            guildId: n,
            location: m,
            appContext: A,
            color: "danger",
            onAction: () => I({ action: "REPORT", analyticsLocations: x }),
        }),
        en = (function (e) {
            let { user: t, guildId: n, onSuccess: i } = e,
                a = (0, y.Ay)(t.id, n ?? void 0),
                o = D.Q_.useSetting(),
                s = r.useMemo(() => (null == a ? null : a.getBannerURL({ canAnimate: !0, size: 1024 })), [a]),
                c = r.useCallback(() => {
                    ((0, U.C)(t.id), i?.(F.pt.COPY_USER_ID));
                }, [t.id, i]),
                d = r.useCallback(() => {
                    ((0, U.C)((0, L.A)(t.id)), i?.(F.pt.COPY_PROFILE_LINK));
                }, [t.id, i]),
                f = r.useCallback(() => {
                    let e = t.getAvatarURL(n, 1024, !0);
                    (M()(null != e, "cannot copy null avatar URL"), (0, U.C)(e), i?.(F.pt.COPY_AVATAR_IMAGE_LINK));
                }, [t, n, i]),
                p = r.useCallback(() => {
                    (M()(null != s, "cannot copy null banner URL"), (0, U.C)(s), i?.(F.pt.COPY_BANNER_IMAGE_LINK));
                }, [s, i]);
            return !__OVERLAY__ && o && U.p5 && null != t.id
                ? (0, l.jsxs)(u.Dr, {
                      id: "copy-user-info",
                      label: S.intl.string(S.t.QvQeLv),
                      children: [
                          (0, l.jsx)(u.Dr, { id: "copy-user-id", label: S.intl.string(S.t["/AXYnE"]), action: c }),
                          (0, l.jsx)(u.Dr, {
                              id: "copy-user-profile-link",
                              label: S.intl.string(S.t["E+rSVy"]),
                              action: d,
                          }),
                          (null != t.avatar || t.hasAvatarForGuild(n)) &&
                              (0, l.jsx)(u.Dr, {
                                  id: "copy-user-avatar-link",
                                  label: S.intl.string(S.t.gERDvM),
                                  action: f,
                              }),
                          null != s &&
                              (0, l.jsx)(u.Dr, {
                                  id: "copy-user-banner-link",
                                  label: S.intl.string(S.t.hsNv0R),
                                  action: p,
                              }),
                      ],
                  })
                : null;
        })({ user: t, guildId: n, onSuccess: (e) => I({ action: e, analyticsLocations: x }) }),
        el = (0, p.iX)(),
        er = (0, _.Ay)(t, n, v),
        ei = (0, k.p7)(t, n),
        ea = [[R, (0, q.A)({ user: t }), ei, el ? null : er, T, X], [$, J, ee, et], [en]];
    return ea.every((e) => e.every((e) => null == e))
        ? null
        : (0, l.jsx)(d.f5, {
              value: x,
              children: (0, l.jsx)(o.Y, {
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
function et(e) {
    let t = r.useRef(null);
    return (0, l.jsx)(R.ZQ, {
        user: e.user,
        guildId: e.guildId,
        location: "UserProfileOverflowMenuIconButton",
        children: (0, l.jsx)(ee, {
            ...e,
            popoutTargetRef: t,
            children: (e) => (0, l.jsx)(X.q3, { buttonRef: t, ...e }),
        }),
    });
}
function en(e) {
    let t = r.useRef(null),
        { themeType: n } = (0, Z.E)(),
        i = n === J.d.POPOUT,
        { isVisible: a, markAsDismissed: o } = (function (e) {
            let [t, n] = (0, E.kn)(e ? [A.M.DISPLAY_NAME_STYLES_TRY_COACHMARK] : []);
            return { isVisible: null != t, markAsDismissed: n };
        })((0, R.sn)() && i),
        [s, u] = r.useState(!1),
        c = r.useCallback(() => {
            (u(!0), o(I.i.TAKE_ACTION));
        }, [o]);
    return (0, l.jsxs)("div", {
        className: $.g2,
        children: [
            (0, l.jsx)("div", {
                className: a ? $.t8 : void 0,
                children: (0, l.jsx)(ee, {
                    ...e,
                    popoutTargetRef: t,
                    shouldShow: i ? s : void 0,
                    onRequestOpen: c,
                    onRequestClose: () => u(!1),
                    children: (e) => (0, l.jsx)(X.br, { buttonRef: t, ...e }),
                }),
            }),
            a &&
                (0, l.jsxs)(l.Fragment, {
                    children: [
                        (0, l.jsx)("div", { className: $.Vx, "aria-hidden": !0 }),
                        (0, l.jsx)(N, { markAsDismissed: o, targetElementRef: t, onDismissibleContentClick: c }),
                    ],
                }),
        ],
    });
}
function el(e) {
    return (0, l.jsx)(R.ZQ, {
        user: e.user,
        guildId: e.guildId,
        location: "UserProfileOverflowMenuBannerButton",
        children: (0, l.jsx)(en, { ...e }),
    });
}
