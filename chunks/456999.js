t.d(n, { A: () => q });
var l = t(477900),
    i = t(582128),
    a = t(503698),
    r = t.n(a),
    s = t(707554),
    o = t(915089),
    d = t(183555),
    c = t(735321),
    u = t(94343),
    m = t(172218),
    g = t(704824);
t(456647);
var x = t(633075),
    f = t(451395),
    h = t(716804),
    p = t(19333),
    j = t(855986),
    I = t(534514),
    v = t(329921),
    C = t(834730),
    b = t(46653),
    A = t(939496),
    E = t(527748),
    N = t(954040),
    y = t(165862),
    k = t(477782),
    P = t(138134),
    T = t(939249),
    D = t(365199),
    w = t(442433),
    _ = t(627363),
    R = t(587895),
    M = t(928658);
function S(e, n, t) {
    t?.conjureProjectId != null ? (0, M.r3)({ application: t, entrypoint: "user_profile_widget" }) : (0, M.GJ)(e, n);
}
var W = t(146587),
    O = t(216473);
function G(e) {
    let { widget: n, userId: t, className: a, menuItems: s } = e,
        o = i.useRef(null);
    function d() {
        !(function (e, n) {
            if (!(n instanceof x.R)) return (0, M.GJ)(e, n);
            let { applicationId: t } = n;
            R.A.isHydrated(t)
                ? S(e, n, R.A.getApplication(t))
                : _.Ay.fetchApplication(t)
                      .then(() => S(e, n, R.A.getApplication(t)))
                      .catch(() => (0, M.GJ)(e, n));
        })(t, n);
    }
    return (0, l.jsx)(N.Y, {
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
                children: (0, l.jsxs)(k.rX, {
                    children: [
                        s,
                        (0, l.jsx)(
                            k.Dr,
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
                className: r()(O.x, a),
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
            disableInteraction: a = !1,
            title: s,
            subtitle: o,
            actionButtons: d = [],
            className: c,
            additionalMenuItems: u,
        } = e,
        m = (0, E.Z)(i.id),
        { primaryColor: g } = (0, A.E)();
    return (0, l.jsxs)("div", {
        className: r()(L.U1, c),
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
                            m &&
                                null != s &&
                                (0, l.jsx)(v.N, {
                                    variant: null != g ? "neutral" : "primary",
                                    className: L.Pf,
                                    "aria-label": W.intl.string(W.t.ceMCll),
                                }),
                        ],
                    }),
                    null != o && (0, l.jsx)(C.E, { variant: "body-xs/normal", color: "text-subtle", children: o }),
                ],
            }),
            (0, l.jsx)(F, { widget: i, actionButtons: d, disabledInteraction: a, userId: n, additionalMenuItems: u }),
        ],
    });
}
function F(e) {
    let { widget: n, actionButtons: t, disabledInteraction: i, userId: a, additionalMenuItems: r } = e,
        s = (0, j.bG)([b.default], () => b.default.getId());
    return i
        ? null
        : null != t && t.length > 0
          ? (0, l.jsx)("div", { className: L.o1, children: t })
          : s !== a
            ? (0, l.jsx)("div", {
                  className: L.o1,
                  children: (0, l.jsx)(G, {
                      widget: n,
                      userId: a,
                      className: L.AQ,
                      menuItems: null != r ? [r] : void 0,
                  }),
              })
            : null;
}
var H = t(192),
    z = t(518477),
    B = t(223503);
function K(e) {
    let { index: n, widget: t, additionalManageWidgetMenuItems: a, children: s, getWidth: d } = e,
        u = i.useRef(null),
        m = i.useRef(null),
        { registerManageWidgetButtonRef: g, manageFocusOnReorder: x } = (0, H.r)(),
        h = t.getUniqueKey();
    i.useLayoutEffect(() => {
        let e = g(t.type, h);
        return (e(u.current), () => e(null));
    }, [g, t.type, h]);
    let j = i.useMemo(() => t.id ?? (0, o.Ld)(), [t.id]),
        { isDragging: I, dragSourcePosition: v } = (0, f.gY)({
            dragRef: u,
            dropRef: m,
            index: n,
            listType: "WIDGETS",
            itemType: "WIDGET",
            itemId: j,
            itemPreviewProps: { widget: t, getWidth: d },
            onReorder: c.R_,
            onEnd: () => x(t.type),
        }),
        C = null != v,
        b = C && n < v,
        A = C && n > v;
    return (0, l.jsxs)("div", {
        ref: m,
        className: r()(B.wX, { [B.A]: b, [B.Ze]: A, [B.Id]: I }),
        "aria-label": W.intl.formatToPlainString(W.t.YLczh4, { positionNumber: n + 1 }),
        children: [(0, l.jsx)(p.A, { buttonRef: u, widget: t, className: B.vn, additionalMenuItems: a }), s],
    });
}
function q(e) {
    let {
            userId: n,
            widget: t,
            children: a,
            allowEditing: c,
            disableInteraction: f,
            className: p,
            index: j,
            trailingContent: I,
            headerTitle: v,
            headerSubtitle: C,
            headerActionButtons: b,
            headerClassName: A,
            additionalManageWidgetMenuItems: E,
            labelId: N,
        } = e,
        y = (0, o.GV)(),
        k = i.useRef(null),
        P = (0, h.g)(),
        { trackUserProfileAction: T } = (0, d.NJ)(),
        D = (function (e) {
            let { widget: n, onAction: t } = e,
                [l, a] = (0, i.useState)(!1),
                r = n instanceof x.R ? n.applicationId : null,
                { fetched: s } = (0, g.U)(r),
                o = (0, i.useCallback)(
                    (e) => {
                        e && (t({ action: "VIEW_WIDGET", ...n.getProfileAnalyticsOptions() }), a(!0));
                    },
                    [t, n],
                );
            return (0, m.K)(o, void 0, !l && (null == r || s));
        })({ widget: t, onAction: T }),
        w = P === t.type || (null != t.id && P === (0, z.LT)(t.id));
    (0, u.A)(D, w);
    let _ = c && null != j && !f;
    function R() {
        return (0, l.jsxs)("div", {
            ref: k,
            className: r()(B.kL, p),
            children: [
                (0, l.jsx)(U, {
                    userId: n,
                    headingId: y,
                    title: v,
                    subtitle: C,
                    actionButtons: b,
                    widget: t,
                    disableInteraction: f,
                    className: A,
                    additionalMenuItems: E,
                }),
                (0, l.jsxs)(s.F, { children: [a, I] }),
            ],
        });
    }
    return (0, l.jsx)("section", {
        ref: D,
        "aria-labelledby": N ?? y,
        children: _
            ? (0, l.jsx)(K, {
                  index: j ?? 0,
                  widget: t,
                  getWidth: () => k.current?.offsetWidth,
                  additionalManageWidgetMenuItems: E,
                  children: R(),
              })
            : R(),
    });
}
