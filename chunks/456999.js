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
    y = t(954040),
    N = t(165862),
    k = t(477782),
    T = t(138134),
    D = t(939249),
    P = t(365199),
    w = t(442433),
    R = t(627363),
    _ = t(587895),
    M = t(928658);
function W(e, n, t) {
    t?.conjureProjectId != null ? (0, M.r3)({ application: t, entrypoint: "user_profile_widget" }) : (0, M.GJ)(e, n);
}
var O = t(146587),
    G = t(216473);
function S(e) {
    let { widget: n, userId: t, className: r, menuItems: s } = e,
        o = i.useRef(null);
    function d() {
        !(function (e, n) {
            if (!(n instanceof x.R)) return (0, M.GJ)(e, n);
            let { applicationId: t } = n;
            _.A.isHydrated(t)
                ? W(e, n, _.A.getApplication(t))
                : R.Ay.fetchApplication(t)
                      .then(() => W(e, n, _.A.getApplication(t)))
                      .catch(() => (0, M.GJ)(e, n));
        })(t, n);
    }
    return (0, l.jsx)(y.Y, {
        targetElementRef: o,
        align: "top",
        position: "right",
        disablePointerEvents: !1,
        renderPopout: (e) => {
            let { closePopout: n } = e;
            return (0, l.jsx)(N.W, {
                "data-menu-migrated": !0,
                navId: "user-profile-widget-context-menu",
                onClose: () => {
                    ((0, w.Z_)(), n());
                },
                onSelect: () => {},
                "aria-label": O.intl.string(O.t.xpSHSk),
                children: (0, l.jsxs)(k.rX, {
                    children: [
                        s,
                        (0, l.jsx)(
                            k.Dr,
                            {
                                id: "flag-widget",
                                label: O.intl.string(O.t.D4GvHE),
                                action: d,
                                color: "danger",
                                icon: T.FlagIcon,
                                leadingAccessory: { type: "icon", icon: T.FlagIcon },
                            },
                            "flag-widget",
                        ),
                    ],
                }),
            });
        },
        children: (e) =>
            (0, l.jsx)(D.D, {
                ...e,
                innerRef: o,
                "aria-label": O.intl.string(O.t.xpSHSk),
                className: a()(G.x, r),
                children: (0, l.jsx)(P.MoreHorizontalIcon, { size: "sm", color: "currentColor" }),
            }),
    });
}
var L = t(948939);
function H(e) {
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
                                (0, l.jsx)(v.N, {
                                    variant: null != m ? "neutral" : "primary",
                                    className: L.Pf,
                                    "aria-label": O.intl.string(O.t.ceMCll),
                                }),
                        ],
                    }),
                    null != o && (0, l.jsx)(C.E, { variant: "body-xs/normal", color: "text-subtle", children: o }),
                ],
            }),
            (0, l.jsx)(U, { widget: i, actionButtons: d, disabledInteraction: r, userId: n, additionalMenuItems: u }),
        ],
    });
}
function U(e) {
    let { widget: n, actionButtons: t, disabledInteraction: i, userId: r, additionalMenuItems: a } = e,
        s = (0, j.bG)([b.default], () => b.default.getId());
    return i
        ? null
        : null != t && t.length > 0
          ? (0, l.jsx)("div", { className: L.o1, children: t })
          : s !== r
            ? (0, l.jsx)("div", {
                  className: L.o1,
                  children: (0, l.jsx)(S, {
                      widget: n,
                      userId: r,
                      className: L.AQ,
                      menuItems: null != a ? [a] : void 0,
                  }),
              })
            : null;
}
var F = t(192),
    z = t(518477),
    B = t(223503);
function K(e) {
    let { index: n, widget: t, additionalManageWidgetMenuItems: r, children: s, getWidth: d } = e,
        u = i.useRef(null),
        g = i.useRef(null),
        { registerManageWidgetButtonRef: m, manageFocusOnReorder: x } = (0, F.r)(),
        h = t.getUniqueKey();
    i.useLayoutEffect(() => {
        let e = m(t.type, h);
        return (e(u.current), () => e(null));
    }, [m, t.type, h]);
    let j = i.useMemo(() => t.id ?? (0, o.Ld)(), [t.id]),
        { isDragging: I, dragSourcePosition: v } = (0, f.gY)({
            dragRef: u,
            dropRef: g,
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
        ref: g,
        className: a()(B.wX, { [B.A]: b, [B.Ze]: A, [B.Id]: I }),
        "aria-label": O.intl.formatToPlainString(O.t.YLczh4, { positionNumber: n + 1 }),
        children: [(0, l.jsx)(p.A, { buttonRef: u, widget: t, className: B.vn, additionalMenuItems: r }), s],
    });
}
function q(e) {
    let {
            userId: n,
            widget: t,
            children: r,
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
            labelId: y,
        } = e,
        N = (0, o.GV)(),
        k = i.useRef(null),
        T = (0, h.g)(),
        { trackUserProfileAction: D } = (0, d.NJ)(),
        P = (function (e) {
            let { widget: n, onAction: t } = e,
                [l, r] = (0, i.useState)(!1),
                a = n instanceof x.R ? n.applicationId : null,
                { fetched: s } = (0, m.U)(a),
                o = (0, i.useCallback)(
                    (e) => {
                        e && (t({ action: "VIEW_WIDGET", ...n.getProfileAnalyticsOptions() }), r(!0));
                    },
                    [t, n],
                );
            return (0, g.K)(o, void 0, !l && (null == a || s));
        })({ widget: t, onAction: D }),
        w = T === t.type || (null != t.id && T === (0, z.LT)(t.id));
    (0, u.A)(P, w);
    let R = c && null != j && !f;
    function _() {
        return (0, l.jsxs)("div", {
            ref: k,
            className: a()(B.kL, p),
            children: [
                (0, l.jsx)(H, {
                    userId: n,
                    headingId: N,
                    title: v,
                    subtitle: C,
                    actionButtons: b,
                    widget: t,
                    disableInteraction: f,
                    className: A,
                    additionalMenuItems: E,
                }),
                (0, l.jsxs)(s.F, { children: [r, I] }),
            ],
        });
    }
    return (0, l.jsx)("section", {
        ref: P,
        "aria-labelledby": y ?? N,
        children: R
            ? (0, l.jsx)(K, {
                  index: j ?? 0,
                  widget: t,
                  getWidth: () => k.current?.offsetWidth,
                  additionalManageWidgetMenuItems: E,
                  children: _(),
              })
            : _(),
    });
}
