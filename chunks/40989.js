n.d(t, { A: () => ei });
var i = n(477900),
    l = n(582128),
    r = n(503698),
    a = n.n(r),
    s = n(707554),
    o = n(915089),
    d = n(183555),
    c = n(735321),
    u = n(94343),
    g = n(172218),
    f = n(704824);
n(456647);
var m = n(633075),
    x = n(451395),
    h = n(716804),
    p = n(675816),
    j = n(855986),
    I = n(939249),
    E = n(772838),
    b = n(140735),
    A = n(834730),
    v = n(866665),
    C = n(192308),
    y = n(265872),
    N = n(165862),
    D = n(477782),
    k = n(241326),
    T = n(442433),
    P = n(775602),
    R = n(46653),
    _ = n(384377),
    w = n(518477),
    M = n(146587),
    W = n(347727);
function G(e) {
    let { widget: t, className: n, buttonRef: l, additionalMenuItems: r } = e,
        s = (0, c.L)(t),
        d = (0, o.GV)();
    return (0, i.jsx)(O, {
        targetRef: l,
        widget: t,
        additionalMenuItems: r,
        children: (e) =>
            (0, i.jsx)(S, {
                children: (0, i.jsxs)(I.D, {
                    innerRef: l,
                    className: a()(W.x6, n),
                    "data-dnd-name": s,
                    "aria-label": M.intl.formatToPlainString(M.t.HWNJJN, { widgetTitle: s }),
                    "aria-describedby": d,
                    "aria-keyshortcuts": "Control+D, Meta+D",
                    ...e,
                    children: [
                        (0, i.jsx)(E.DragIcon, { size: "sm" }),
                        (0, i.jsx)(b.A, { id: d, children: M.intl.string(M.t.bsuqFn) }),
                    ],
                }),
            }),
    });
}
function S(e) {
    let { children: t } = e,
        n = (0, j.bG)([P.Ay], () => P.Ay.keyboardModeEnabled),
        { isDragging: l } = (0, p.V)((e) => ({ isDragging: e.isDragging() }));
    return (0, i.jsx)(v.m, {
        __unsupportedReactNodeAsText: (0, i.jsxs)("div", {
            className: W.HE,
            children: [
                (0, i.jsx)(A.E, {
                    variant: "body-sm/normal",
                    color: "none",
                    children: M.intl.format(n ? M.t["zvln/l"] : M.t["7cdwhg"], {
                        emphasizeHook: (e) => (0, i.jsx)("strong", { children: e }),
                    }),
                }),
                (0, i.jsx)(A.E, {
                    variant: "body-sm/normal",
                    color: "none",
                    children: M.intl.format(M.t["4e0rM4"], {
                        emphasizeHook: (e) => (0, i.jsx)("strong", { children: e }),
                    }),
                }),
            ],
        }),
        position: "top",
        shouldShow: !0 !== l,
        ariaHidden: !0,
        children: t,
    });
}
function O(e) {
    let { children: t, widget: l, targetRef: r, additionalMenuItems: a } = e,
        { trackUserProfileEditAction: s } = (0, d.NJ)();
    function o(e) {
        if (e.shiftKey) {
            ((0, c.qA)(l),
                s({ action: "WIDGET_REMOVED", ...l.getProfileEditAnalyticsOptions() }),
                (0, _.XA)(w.jM.WIDGET_REMOVED));
            return;
        }
        (0, C.mM)(
            async () => {
                let { default: e } = await Promise.all([
                    n.e(12592),
                    n.e(513747),
                    n.e(813057),
                    n.e(991625),
                    n.e(230029),
                    n.e(891089),
                    n.e(569603),
                    n.e(174554),
                    n.e(196063),
                    n.e(392028),
                    n.e(124054),
                    n.e(441674),
                    n.e(152862),
                    n.e(357900),
                    n.e(148729),
                    n.e(650195),
                    n.e(401317),
                    n.e(778082),
                    n.e(311580),
                    n.e(67702),
                    n.e(504026),
                    n.e(31544),
                    n.e(547859),
                    n.e(917587),
                    n.e(166336),
                    n.e(901992),
                    n.e(405714),
                    n.e(523753),
                    n.e(192985),
                    n.e(953032),
                    n.e(325619),
                    n.e(669287),
                    n.e(93012),
                    n.e(99965),
                    n.e(706073),
                    n.e(227512),
                    n.e(806152),
                    n.e(83342),
                    n.e(679502),
                    n.e(734818),
                    n.e(245652),
                    n.e(878504),
                    n.e(104864),
                    n.e(782963),
                    n.e(751775),
                    n.e(362420),
                    n.e(887789),
                    n.e(281652),
                    n.e(425292),
                    n.e(412408),
                    n.e(888499),
                    n.e(193457),
                    n.e(839182),
                    n.e(546547),
                    n.e(102075),
                    n.e(892937),
                    n.e(570385),
                    n.e(490449),
                    n.e(934487),
                    n.e(467506),
                    n.e(342551),
                    n.e(50136),
                    n.e(927719),
                    n.e(361079),
                    n.e(3952),
                    n.e(264236),
                    n.e(913823),
                    n.e(721690),
                    n.e(832817),
                    n.e(480156),
                    n.e(416143),
                    n.e(594692),
                    n.e(844695),
                    n.e(988077),
                    n.e(232551),
                    n.e(561216),
                    n.e(692835),
                    n.e(829177),
                    n.e(106943),
                    n.e(141049),
                    n.e(11237),
                    n.e(526595),
                    n.e(50015),
                    n.e(631644),
                    n.e(422891),
                    n.e(894747),
                    n.e(151820),
                    n.e(170653),
                    n.e(226976),
                    n.e(790244),
                    n.e(482861),
                    n.e(958428),
                    n.e(592731),
                    n.e(348471),
                    n.e(834386),
                    n.e(718573),
                    n.e(784103),
                    n.e(146733),
                    n.e(346102),
                    n.e(545587),
                    n.e(376883),
                    n.e(310612),
                    n.e(647211),
                    n.e(887884),
                    n.e(810034),
                    n.e(817852),
                    n.e(614784),
                    n.e(360781),
                    n.e(8563),
                    n.e(499941),
                    n.e(509793),
                    n.e(831145),
                    n.e(187856),
                    n.e(468076),
                    n.e(220507),
                    n.e(73500),
                    n.e(472627),
                    n.e(837811),
                    n.e(488990),
                    n.e(136015),
                    n.e(912773),
                    n.e(662355),
                    n.e(280371),
                    n.e(872648),
                    n.e(888050),
                    n.e(464242),
                    n.e(225622),
                    n.e(88160),
                    n.e(209518),
                    n.e(446693),
                    n.e(18832),
                    n.e(450048),
                    n.e(587244),
                    n.e(708692),
                    n.e(896137),
                    n.e(957506),
                    n.e(472786),
                    n.e(387933),
                    n.e(362422),
                    n.e(3131),
                    n.e(789573),
                    n.e(28852),
                    n.e(732272),
                    n.e(536973),
                    n.e(220287),
                    n.e(914248),
                    n.e(902938),
                    n.e(43358),
                    n.e(852983),
                    n.e(451778),
                    n.e(886542),
                    n.e(776793),
                    n.e(84250),
                    n.e(24914),
                    n.e(332335),
                    n.e(134504),
                    n.e(86467),
                    n.e(752516),
                    n.e(248985),
                    n.e(553683),
                    n.e(181162),
                    n.e(851359),
                    n.e(720161),
                    n.e(469709),
                    n.e(727532),
                    n.e(787320),
                    n.e(9828),
                    n.e(124981),
                    n.e(608476),
                    n.e(192611),
                    n.e(353600),
                ]).then(n.bind(n, 380035));
                return (t) =>
                    (0, i.jsx)(e, { ...t, userId: R.default.getId(), widget: l, trackUserProfileEditAction: s });
            },
            { stackingBehavior: "stack" },
        );
    }
    return (0, i.jsx)(y.Y, {
        targetElementRef: r,
        align: "top",
        position: "right",
        disablePointerEvents: !1,
        renderPopout: (e) => {
            let { closePopout: t } = e;
            return (0, i.jsx)(N.W, {
                "data-menu-migrated": !0,
                navId: "user-profile-widget-context-menu",
                onClose: () => {
                    ((0, T.Z_)(), t());
                },
                onSelect: () => {},
                "aria-label": M.intl.string(M.t.xpSHSk),
                className: W.MK,
                children: (0, i.jsxs)(D.rX, {
                    children: [
                        a,
                        (0, i.jsx)(D.Dr, {
                            id: "remove-widget",
                            label: M.intl.string(M.t.Mm07Yc),
                            action: o,
                            color: "danger",
                            icon: k.TrashIcon,
                            leadingAccessory: { type: "icon", icon: k.TrashIcon },
                        }),
                    ],
                }),
            });
        },
        children: t,
    });
}
var L = n(534514),
    U = n(329921),
    F = n(939496),
    z = n(527748),
    B = n(138134),
    H = n(365199),
    K = n(627363),
    q = n(587895),
    Y = n(928658);
function Z(e, t, n) {
    n?.conjureProjectId != null ? (0, Y.r3)({ application: n, entrypoint: "user_profile_widget" }) : (0, Y.GJ)(e, t);
}
var J = n(216473);
function V(e) {
    let { widget: t, userId: n, className: r, menuItems: s } = e,
        o = l.useRef(null);
    function d() {
        !(function (e, t) {
            if (!(t instanceof m.R)) return (0, Y.GJ)(e, t);
            let { applicationId: n } = t;
            q.A.isHydrated(n)
                ? Z(e, t, q.A.getApplication(n))
                : K.Ay.fetchApplication(n)
                      .then(() => Z(e, t, q.A.getApplication(n)))
                      .catch(() => (0, Y.GJ)(e, t));
        })(n, t);
    }
    return (0, i.jsx)(y.Y, {
        targetElementRef: o,
        align: "top",
        position: "right",
        disablePointerEvents: !1,
        renderPopout: (e) => {
            let { closePopout: t } = e;
            return (0, i.jsx)(N.W, {
                "data-menu-migrated": !0,
                navId: "user-profile-widget-context-menu",
                onClose: () => {
                    ((0, T.Z_)(), t());
                },
                onSelect: () => {},
                "aria-label": M.intl.string(M.t.xpSHSk),
                children: (0, i.jsxs)(D.rX, {
                    children: [
                        s,
                        (0, i.jsx)(
                            D.Dr,
                            {
                                id: "flag-widget",
                                label: M.intl.string(M.t.D4GvHE),
                                action: d,
                                color: "danger",
                                icon: B.FlagIcon,
                                leadingAccessory: { type: "icon", icon: B.FlagIcon },
                            },
                            "flag-widget",
                        ),
                    ],
                }),
            });
        },
        children: (e) =>
            (0, i.jsx)(I.D, {
                ...e,
                innerRef: o,
                "aria-label": M.intl.string(M.t.xpSHSk),
                className: a()(J.x, r),
                children: (0, i.jsx)(H.MoreHorizontalIcon, { size: "sm", color: "currentColor" }),
            }),
    });
}
var X = n(948939);
function $(e) {
    let {
            userId: t,
            headingId: n,
            widget: l,
            disableInteraction: r = !1,
            title: s,
            subtitle: o,
            actionButtons: d = [],
            className: c,
            additionalMenuItems: u,
        } = e,
        g = (0, z.Z)(l.id),
        { primaryColor: f } = (0, F.E)();
    return (0, i.jsxs)("div", {
        className: a()(X.U1, c),
        children: [
            (0, i.jsxs)("div", {
                className: X.DD,
                children: [
                    (0, i.jsxs)(L.D, {
                        variant: "heading-xs/medium",
                        color: "text-default",
                        id: n,
                        className: X.$D,
                        children: [
                            s,
                            g &&
                                null != s &&
                                (0, i.jsx)(U.N, {
                                    variant: null != f ? "neutral" : "primary",
                                    className: X.Pf,
                                    "aria-label": M.intl.string(M.t.ceMCll),
                                }),
                        ],
                    }),
                    null != o && (0, i.jsx)(A.E, { variant: "body-xs/normal", color: "text-subtle", children: o }),
                ],
            }),
            (0, i.jsx)(Q, { widget: l, actionButtons: d, disabledInteraction: r, userId: t, additionalMenuItems: u }),
        ],
    });
}
function Q(e) {
    let { widget: t, actionButtons: n, disabledInteraction: l, userId: r, additionalMenuItems: a } = e,
        s = (0, j.bG)([R.default], () => R.default.getId());
    return l
        ? null
        : null != n && n.length > 0
          ? (0, i.jsx)("div", { className: X.o1, children: n })
          : s !== r
            ? (0, i.jsx)("div", {
                  className: X.o1,
                  children: (0, i.jsx)(V, {
                      widget: t,
                      userId: r,
                      className: X.AQ,
                      menuItems: null != a ? [a] : void 0,
                  }),
              })
            : null;
}
var ee = n(192),
    et = n(223503);
function en(e) {
    let { index: t, widget: n, additionalManageWidgetMenuItems: r, children: s, getWidth: d } = e,
        u = l.useRef(null),
        g = l.useRef(null),
        { registerManageWidgetButtonRef: f, manageFocusOnReorder: m } = (0, ee.r)(),
        h = n.getUniqueKey();
    l.useLayoutEffect(() => {
        let e = f(n.type, h);
        return (e(u.current), () => e(null));
    }, [f, n.type, h]);
    let p = l.useMemo(() => n.id ?? (0, o.Ld)(), [n.id]),
        { isDragging: j, dragSourcePosition: I } = (0, x.gY)({
            dragRef: u,
            dropRef: g,
            index: t,
            listType: "WIDGETS",
            itemType: "WIDGET",
            itemId: p,
            itemPreviewProps: { widget: n, getWidth: d },
            onReorder: c.R_,
            onEnd: () => m(n.type),
        }),
        E = null != I,
        b = E && t < I,
        A = E && t > I;
    return (0, i.jsxs)("div", {
        ref: g,
        className: a()(et.wX, { [et.A]: b, [et.Ze]: A, [et.Id]: j }),
        "aria-label": M.intl.formatToPlainString(M.t.YLczh4, { positionNumber: t + 1 }),
        children: [(0, i.jsx)(G, { buttonRef: u, widget: n, className: et.vn, additionalMenuItems: r }), s],
    });
}
function ei(e) {
    let {
            userId: t,
            widget: n,
            children: r,
            allowEditing: c,
            disableInteraction: x,
            className: p,
            index: j,
            trailingContent: I,
            headerTitle: E,
            headerSubtitle: b,
            headerActionButtons: A,
            headerClassName: v,
            additionalManageWidgetMenuItems: C,
            labelId: y,
        } = e,
        N = (0, o.GV)(),
        D = l.useRef(null),
        k = (0, h.g)(),
        { trackUserProfileAction: T } = (0, d.NJ)(),
        P = (function (e) {
            let { widget: t, onAction: n } = e,
                [i, r] = (0, l.useState)(!1),
                a = t instanceof m.R ? t.applicationId : null,
                { fetched: s } = (0, f.U)(a),
                o = (0, l.useCallback)(
                    (e) => {
                        e && (n({ action: "VIEW_WIDGET", ...t.getProfileAnalyticsOptions() }), r(!0));
                    },
                    [n, t],
                );
            return (0, g.K)(o, void 0, !i && (null == a || s));
        })({ widget: n, onAction: T }),
        R = k === n.type || (null != n.id && k === (0, w.LT)(n.id));
    (0, u.A)(P, R);
    let _ = c && null != j && !x;
    function M() {
        return (0, i.jsxs)("div", {
            ref: D,
            className: a()(et.kL, p),
            children: [
                (0, i.jsx)($, {
                    userId: t,
                    headingId: N,
                    title: E,
                    subtitle: b,
                    actionButtons: A,
                    widget: n,
                    disableInteraction: x,
                    className: v,
                    additionalMenuItems: C,
                }),
                (0, i.jsxs)(s.F, { children: [r, I] }),
            ],
        });
    }
    return (0, i.jsx)("section", {
        ref: P,
        "aria-labelledby": y ?? N,
        children: _
            ? (0, i.jsx)(en, {
                  index: j ?? 0,
                  widget: n,
                  getWidth: () => D.current?.offsetWidth,
                  additionalManageWidgetMenuItems: C,
                  children: M(),
              })
            : M(),
    });
}
