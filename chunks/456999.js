n.d(t, { A: () => J });
var l = n(477900),
    i = n(582128),
    a = n(503698),
    r = n.n(a),
    s = n(707554),
    o = n(915089),
    d = n(183555),
    u = n(735321),
    c = n(94343),
    m = n(172218),
    x = n(704824);
n(456647);
var g = n(633075),
    f = n(451395),
    h = n(716804),
    j = n(19333),
    v = n(855986),
    p = n(534514),
    b = n(329921),
    I = n(834730),
    E = n(46653),
    C = n(939496),
    N = n(527748),
    A = n(265872),
    y = n(165862),
    T = n(477782),
    _ = n(138134),
    D = n(939249),
    k = n(365199),
    O = n(442433),
    R = n(627363),
    M = n(587895),
    P = n(928658);
function G(e, t, n) {
    n?.conjureProjectId != null ? (0, P.r3)({ application: n, entrypoint: "user_profile_widget" }) : (0, P.GJ)(e, t);
}
var w = n(146587),
    W = n(216473);
function S(e) {
    let { widget: t, userId: n, className: a, menuItems: s } = e,
        o = i.useRef(null);
    function d() {
        !(function (e, t) {
            if (!(t instanceof g.R)) return (0, P.GJ)(e, t);
            let { applicationId: n } = t;
            M.A.isHydrated(n)
                ? G(e, t, M.A.getApplication(n))
                : R.Ay.fetchApplication(n)
                      .then(() => G(e, t, M.A.getApplication(n)))
                      .catch(() => (0, P.GJ)(e, t));
        })(n, t);
    }
    return (0, l.jsx)(A.Y, {
        targetElementRef: o,
        align: "top",
        position: "right",
        disablePointerEvents: !1,
        renderPopout: (e) => {
            let { closePopout: t } = e;
            return (0, l.jsx)(y.W, {
                "data-menu-migrated": !0,
                navId: "user-profile-widget-context-menu",
                onClose: () => {
                    ((0, O.Z_)(), t());
                },
                onSelect: () => {},
                "aria-label": w.intl.string(w.t.xpSHSk),
                children: (0, l.jsxs)(T.rX, {
                    children: [
                        s,
                        (0, l.jsx)(
                            T.Dr,
                            {
                                id: "flag-widget",
                                label: w.intl.string(w.t.D4GvHE),
                                action: d,
                                color: "danger",
                                icon: _.FlagIcon,
                                leadingAccessory: { type: "icon", icon: _.FlagIcon },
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
                "aria-label": w.intl.string(w.t.xpSHSk),
                className: r()(W.x, a),
                children: (0, l.jsx)(k.MoreHorizontalIcon, { size: "sm", color: "currentColor" }),
            }),
    });
}
var U = n(948939);
function L(e) {
    let {
            userId: t,
            headingId: n,
            widget: i,
            disableInteraction: a = !1,
            title: s,
            subtitle: o,
            actionButtons: d = [],
            className: u,
            additionalMenuItems: c,
        } = e,
        m = (0, N.Z)(i.id),
        { primaryColor: x } = (0, C.E)();
    return (0, l.jsxs)("div", {
        className: r()(U.U1, u),
        children: [
            (0, l.jsxs)("div", {
                className: U.DD,
                children: [
                    (0, l.jsxs)(p.D, {
                        variant: "heading-xs/medium",
                        color: "text-default",
                        id: n,
                        className: U.$D,
                        children: [
                            s,
                            m &&
                                null != s &&
                                (0, l.jsx)(b.N, {
                                    variant: null != x ? "neutral" : "primary",
                                    className: U.Pf,
                                    "aria-label": w.intl.string(w.t.ceMCll),
                                }),
                        ],
                    }),
                    null != o && (0, l.jsx)(I.E, { variant: "body-xs/normal", color: "text-subtle", children: o }),
                ],
            }),
            (0, l.jsx)(H, { widget: i, actionButtons: d, disabledInteraction: a, userId: t, additionalMenuItems: c }),
        ],
    });
}
function H(e) {
    let { widget: t, actionButtons: n, disabledInteraction: i, userId: a, additionalMenuItems: r } = e,
        s = (0, v.bG)([E.default], () => E.default.getId());
    return i
        ? null
        : null != n && n.length > 0
          ? (0, l.jsx)("div", { className: U.o1, children: n })
          : s !== a
            ? (0, l.jsx)("div", {
                  className: U.o1,
                  children: (0, l.jsx)(S, {
                      widget: t,
                      userId: a,
                      className: U.AQ,
                      menuItems: null != r ? [r] : void 0,
                  }),
              })
            : null;
}
var B = n(192),
    F = n(518477),
    z = n(223503);
function K(e) {
    let { index: t, widget: n, additionalManageWidgetMenuItems: a, children: s, getWidth: d } = e,
        c = i.useRef(null),
        m = i.useRef(null),
        { registerManageWidgetButtonRef: x, manageFocusOnReorder: g } = (0, B.r)(),
        h = n.getUniqueKey();
    i.useLayoutEffect(() => {
        let e = x(n.type, h);
        return (e(c.current), () => e(null));
    }, [x, n.type, h]);
    let v = i.useMemo(() => n.id ?? (0, o.Ld)(), [n.id]),
        { isDragging: p, dragSourcePosition: b } = (0, f.gY)({
            dragRef: c,
            dropRef: m,
            index: t,
            listType: "WIDGETS",
            itemType: "WIDGET",
            itemId: v,
            itemPreviewProps: { widget: n, getWidth: d },
            onReorder: u.R_,
            onEnd: () => g(n.type),
        }),
        I = null != b,
        E = I && t < b,
        C = I && t > b;
    return (0, l.jsxs)("div", {
        ref: m,
        className: r()(z.wX, { [z.A]: E, [z.Ze]: C, [z.Id]: p }),
        "aria-label": w.intl.formatToPlainString(w.t.YLczh4, { positionNumber: t + 1 }),
        children: [(0, l.jsx)(j.A, { buttonRef: c, widget: n, className: z.vn, additionalMenuItems: a }), s],
    });
}
function J(e) {
    let {
            userId: t,
            widget: n,
            children: a,
            allowEditing: u,
            disableInteraction: f,
            className: j,
            index: v,
            trailingContent: p,
            headerTitle: b,
            headerSubtitle: I,
            headerActionButtons: E,
            headerClassName: C,
            additionalManageWidgetMenuItems: N,
            labelId: A,
        } = e,
        y = (0, o.GV)(),
        T = i.useRef(null),
        _ = (0, h.g)(),
        { trackUserProfileAction: D } = (0, d.NJ)(),
        k = (function (e) {
            let { widget: t, onAction: n } = e,
                [l, a] = (0, i.useState)(!1),
                r = t instanceof g.R ? t.applicationId : null,
                { fetched: s } = (0, x.U)(r),
                o = (0, i.useCallback)(
                    (e) => {
                        e && (n({ action: "VIEW_WIDGET", ...t.getProfileAnalyticsOptions() }), a(!0));
                    },
                    [n, t],
                );
            return (0, m.K)(o, void 0, !l && (null == r || s));
        })({ widget: n, onAction: D }),
        O = _ === n.type || (null != n.id && _ === (0, F.LT)(n.id));
    (0, c.A)(k, O);
    let R = u && null != v && !f;
    function M() {
        return (0, l.jsxs)("div", {
            ref: T,
            className: r()(z.kL, j),
            children: [
                (0, l.jsx)(L, {
                    userId: t,
                    headingId: y,
                    title: b,
                    subtitle: I,
                    actionButtons: E,
                    widget: n,
                    disableInteraction: f,
                    className: C,
                    additionalMenuItems: N,
                }),
                (0, l.jsxs)(s.F, { children: [a, p] }),
            ],
        });
    }
    return (0, l.jsx)("section", {
        ref: k,
        "aria-labelledby": A ?? y,
        children: R
            ? (0, l.jsx)(K, {
                  index: v ?? 0,
                  widget: n,
                  getWidth: () => T.current?.offsetWidth,
                  additionalManageWidgetMenuItems: N,
                  children: M(),
              })
            : M(),
    });
}
