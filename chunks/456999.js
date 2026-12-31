t.d(n, { A: () => q });
var l = t(477900),
    i = t(582128),
    r = t(503698),
    a = t.n(r),
    s = t(707554),
    o = t(915089),
    d = t(183555),
    c = t(735321),
    u = t(94343),
    g = t(172218),
    m = t(704824);
t(456647);
var f = t(633075),
    x = t(451395),
    h = t(716804),
    p = t(19333),
    j = t(855986),
    I = t(534514),
    C = t(329921),
    v = t(834730),
    b = t(46653),
    A = t(939496),
    E = t(527748),
    k = t(954040),
    y = t(165862),
    N = t(477782),
    P = t(138134),
    T = t(939249),
    D = t(365199),
    w = t(442433),
    _ = t(627363),
    M = t(587895),
    R = t(928658);
function O(e, n, t) {
    t?.conjureProjectId != null ? (0, R.r3)({ application: t, entrypoint: "user_profile_widget" }) : (0, R.GJ)(e, n);
}
var W = t(146587),
    S = t(216473);
function G(e) {
    let { widget: n, userId: t, className: r, menuItems: s } = e,
        o = i.useRef(null);
    function d() {
        !(function (e, n) {
            if (!(n instanceof f.R)) return (0, R.GJ)(e, n);
            let { applicationId: t } = n;
            M.A.isHydrated(t)
                ? O(e, n, M.A.getApplication(t))
                : _.Ay.fetchApplication(t)
                      .then(() => O(e, n, M.A.getApplication(t)))
                      .catch(() => (0, R.GJ)(e, n));
        })(t, n);
    }
    return (0, l.jsx)(k.Y, {
        targetElementRef: o,
        align: "top",
        position: "right",
        disablePointerEvents: !1,
        renderPopout: (e) => {
            let { closePopout: n } = e;
            return (0, l.jsx)(y.W, {
                "data-menu-migrated": !0,
                navId: "user-profile-widget-context-menu",
                onClose: () => {
                    ((0, w.Z_)(), n());
                },
                onSelect: () => {},
                "aria-label": W.intl.string(W.t.xpSHSk),
                children: (0, l.jsxs)(N.rX, {
                    children: [
                        s,
                        (0, l.jsx)(
                            N.Dr,
                            {
                                id: "flag-widget",
                                label: W.intl.string(W.t.D4GvHE),
                                action: d,
                                color: "danger",
                                icon: P.FlagIcon,
                                leadingAccessory: { type: "icon", icon: P.FlagIcon },
                            },
                            "flag-widget",
                        ),
                    ],
                }),
            });
        },
        children: (e) =>
            (0, l.jsx)(T.D, {
                ...e,
                innerRef: o,
                "aria-label": W.intl.string(W.t.xpSHSk),
                className: a()(S.x, r),
                children: (0, l.jsx)(D.MoreHorizontalIcon, { size: "sm", color: "currentColor" }),
            }),
    });
}
var L = t(948939);
function U(e) {
    let {
            userId: n,
            headingId: t,
            widget: i,
            disableInteraction: r = !1,
            title: s,
            subtitle: o,
            actionButtons: d = [],
            className: c,
            additionalMenuItems: u,
        } = e,
        g = (0, E.Z)(i.id),
        { primaryColor: m } = (0, A.E)();
    return (0, l.jsxs)("div", {
        className: a()(L.U1, c),
        children: [
            (0, l.jsxs)("div", {
                className: L.DD,
                children: [
                    (0, l.jsxs)(I.D, {
                        variant: "heading-xs/medium",
                        color: "text-default",
                        id: t,
                        className: L.$D,
                        children: [
                            s,
                            g &&
                                null != s &&
                                (0, l.jsx)(C.N, {
                                    variant: null != m ? "neutral" : "primary",
                                    className: L.Pf,
                                    "aria-label": W.intl.string(W.t.ceMCll),
                                }),
                        ],
                    }),
                    null != o && (0, l.jsx)(v.E, { variant: "body-xs/normal", color: "text-subtle", children: o }),
                ],
            }),
            (0, l.jsx)(F, { widget: i, actionButtons: d, disabledInteraction: r, userId: n, additionalMenuItems: u }),
        ],
    });
}
function F(e) {
    let { widget: n, actionButtons: t, disabledInteraction: i, userId: r, additionalMenuItems: a } = e,
        s = (0, j.bG)([b.default], () => b.default.getId());
    return i
        ? null
        : null != t && t.length > 0
          ? (0, l.jsx)("div", { className: L.o1, children: t })
          : s !== r
            ? (0, l.jsx)("div", {
                  className: L.o1,
                  children: (0, l.jsx)(G, {
                      widget: n,
                      userId: r,
                      className: L.AQ,
                      menuItems: null != a ? [a] : void 0,
                  }),
              })
            : null;
}
var H = t(192),
    z = t(518477),
    B = t(223503);
function K(e) {
    let { index: n, widget: t, additionalManageWidgetMenuItems: r, children: s, getWidth: d } = e,
        u = i.useRef(null),
        g = i.useRef(null),
        { registerManageWidgetButtonRef: m, manageFocusOnReorder: f } = (0, H.r)(),
        h = t.getUniqueKey();
    i.useLayoutEffect(() => {
        let e = m(t.type, h);
        return (e(u.current), () => e(null));
    }, [m, t.type, h]);
    let j = i.useMemo(() => t.id ?? (0, o.Ld)(), [t.id]),
        { isDragging: I, dragSourcePosition: C } = (0, x.gY)({
            dragRef: u,
            dropRef: g,
            index: n,
            listType: "WIDGETS",
            itemType: "WIDGET",
            itemId: j,
            itemPreviewProps: { widget: t, getWidth: d },
            onReorder: c.R_,
            onEnd: () => f(t.type),
        }),
        v = null != C,
        b = v && n < C,
        A = v && n > C;
    return (0, l.jsxs)("div", {
        ref: g,
        className: a()(B.wX, { [B.A]: b, [B.Ze]: A, [B.Id]: I }),
        "aria-label": W.intl.formatToPlainString(W.t.YLczh4, { positionNumber: n + 1 }),
        children: [(0, l.jsx)(p.A, { buttonRef: u, widget: t, className: B.vn, additionalMenuItems: r }), s],
    });
}
function q(e) {
    let {
            userId: n,
            widget: t,
            children: r,
            allowEditing: c,
            disableInteraction: x,
            className: p,
            index: j,
            trailingContent: I,
            headerTitle: C,
            headerSubtitle: v,
            headerActionButtons: b,
            headerClassName: A,
            additionalManageWidgetMenuItems: E,
            labelId: k,
        } = e,
        y = (0, o.GV)(),
        N = i.useRef(null),
        P = (0, h.g)(),
        { trackUserProfileAction: T } = (0, d.NJ)(),
        D = (function (e) {
            let { widget: n, onAction: t } = e,
                [l, r] = (0, i.useState)(!1),
                a = n instanceof f.R ? n.applicationId : null,
                { fetched: s } = (0, m.U)(a),
                o = (0, i.useCallback)(
                    (e) => {
                        e && (t({ action: "VIEW_WIDGET", ...n.getProfileAnalyticsOptions() }), r(!0));
                    },
                    [t, n],
                );
            return (0, g.K)(o, void 0, !l && (null == a || s));
        })({ widget: t, onAction: T }),
        w = P === t.type || (null != t.id && P === (0, z.LT)(t.id));
    (0, u.A)(D, w);
    let _ = c && null != j && !x;
    function M() {
        return (0, l.jsxs)("div", {
            ref: N,
            className: a()(B.kL, p),
            children: [
                (0, l.jsx)(U, {
                    userId: n,
                    headingId: y,
                    title: C,
                    subtitle: v,
                    actionButtons: b,
                    widget: t,
                    disableInteraction: x,
                    className: A,
                    additionalMenuItems: E,
                }),
                (0, l.jsxs)(s.F, { children: [r, I] }),
            ],
        });
    }
    return (0, l.jsx)("section", {
        ref: D,
        "aria-labelledby": k ?? y,
        children: _
            ? (0, l.jsx)(K, {
                  index: j ?? 0,
                  widget: t,
                  getWidth: () => N.current?.offsetWidth,
                  additionalManageWidgetMenuItems: E,
                  children: M(),
              })
            : M(),
    });
}
