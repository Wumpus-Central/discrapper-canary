var a = e(477900),
    i = e(582128),
    r = e(503698),
    l = e.n(r),
    o = e(314116),
    c = e(404938),
    s = e(192308),
    d = e(772838),
    m = e(834730),
    u = e(866665),
    g = e(408278),
    x = e(872351),
    f = e(708988),
    y = e(22231),
    b = e(241326),
    p = e(599119),
    h = e(219504),
    v = e(848197);
e(771177);
var j = e(996566),
    C = e(146587),
    S = e(654696);
function k(n) {
    (0, s.mM)(async () => {
        let { default: t } = await e.e(226088).then(e.bind(e, 783387));
        return (e) => (0, a.jsx)(t, { ...e, category: n });
    });
}
function A(n) {
    (0, v.YY)(
        n.map((n) => {
            let { id: t } = n;
            return t;
        }),
    );
}
function T(n) {
    let {
            category: t,
            index: e,
            count: i,
            onMove: r,
            onDelete: o,
            onDragStart: c,
            onDragComplete: s,
            onDragReset: h,
        } = n,
        {
            drag: v,
            dragSourcePosition: j,
            drop: A,
            setIsDraggable: T,
        } = (0, p.A)({
            type: "FAVORITE_GIF_CATEGORY",
            index: e,
            optionId: t.id,
            onDragStart: c,
            onDragComplete: s,
            onDragReset: h,
        });
    return (0, a.jsxs)("div", {
        role: "group",
        "data-dnd-name": t.name,
        "aria-label": t.name,
        className: l()(S.nM, { [S.A]: null != j && e < j, [S.Ze]: null != j && e > j }),
        ref: (n) => {
            v(A(n));
        },
        children: [
            (0, a.jsx)("div", {
                className: S.BU,
                onMouseEnter: () => T(!0),
                onMouseLeave: () => T(!1),
                children: (0, a.jsx)(d.DragIcon, { size: "sm", color: "currentColor" }),
            }),
            (0, a.jsx)(m.E, { variant: "body-md/semibold", lineClamp: 1, className: S._k, children: t.name }),
            (0, a.jsxs)("div", {
                className: S.cm,
                children: [
                    (0, a.jsx)(u.m, {
                        text: C.intl.formatToPlainString(C.t.AHecub, { name: t.name }),
                        children: (0, a.jsx)(g.K, {
                            icon: x.ArrowSmallUpIcon,
                            size: "sm",
                            variant: "secondary",
                            "data-category-move": "up",
                            "aria-label": C.intl.formatToPlainString(C.t.AHecub, { name: t.name }),
                            disabled: 0 === e,
                            onClick: () => r(e, e - 1),
                        }),
                    }),
                    (0, a.jsx)(u.m, {
                        text: C.intl.formatToPlainString(C.t["60NhCK"], { name: t.name }),
                        children: (0, a.jsx)(g.K, {
                            icon: f.ArrowSmallDownIcon,
                            size: "sm",
                            variant: "secondary",
                            "data-category-move": "down",
                            "aria-label": C.intl.formatToPlainString(C.t["60NhCK"], { name: t.name }),
                            disabled: e === i - 1,
                            onClick: () => r(e, e + 1),
                        }),
                    }),
                    (0, a.jsx)(u.m, {
                        text: C.intl.string(C.t.bt75uw),
                        ariaHidden: !0,
                        children: (0, a.jsx)(g.K, {
                            "data-category-edit": !0,
                            icon: y.PencilIcon,
                            onClick: () => k(t),
                            "aria-label": C.intl.formatToPlainString(C.t.QGSgD0, { name: t.name }),
                            size: "sm",
                            variant: "secondary",
                        }),
                    }),
                    (0, a.jsx)(u.m, {
                        text: C.intl.string(C.t.oyYWHE),
                        ariaHidden: !0,
                        children: (0, a.jsx)(g.K, {
                            icon: b.TrashIcon,
                            onClick: (n) => o(t, e, n.currentTarget),
                            "aria-label": C.intl.formatToPlainString(C.t["6kD6N8"], { name: t.name }),
                            size: "sm",
                            variant: "critical-secondary",
                        }),
                    }),
                ],
            }),
        ],
    });
}
e.d(
    t,
    {},
    {
        default: function (n) {
            let { transitionState: t, onClose: e, returnRef: r } = n,
                l = (0, j.Kb)(),
                { handleDragStart: s, handleDragReset: d, handleDragComplete: u } = (0, h.A)(l, A),
                g = i.useRef(null),
                x = i.useRef(null);
            function f(n, t) {
                x.current = { id: l[n].id, index: t, direction: t < n ? "up" : "down" };
                let e = [...l],
                    [a] = e.splice(n, 1);
                (e.splice(t, 0, a), A(e));
            }
            function y(n, t, e) {
                let a = { current: e };
                (0, o.A)({
                    title: C.intl.formatToPlainString(C.t.JXHHkx, { name: n.name }),
                    subtitle: C.intl.string(C.t.DIu9Pl),
                    cancelText: C.intl.string(C.t["ETE/oC"]),
                    confirmText: C.intl.string(C.t.oyYWHE),
                    variant: "critical",
                    returnRef: a,
                    onConfirm: () => {
                        let e = g.current?.querySelectorAll("[data-dnd-name]"),
                            i = e?.[t + 1] ?? e?.[t - 1];
                        ((a.current = i?.querySelector("[data-category-edit]") ?? g.current), (0, v.gx)(n.id));
                    },
                    onCloseCallback: () => requestAnimationFrame(() => a.current?.focus()),
                });
            }
            i.useEffect(() => {
                let n = x.current;
                null != n &&
                    l[n.index]?.id === n.id &&
                    requestAnimationFrame(() => {
                        let t = g.current?.querySelectorAll("[data-dnd-name]")[n.index],
                            e = t?.querySelector(`[data-category-move="${n.direction}"]`),
                            a = t?.querySelector("[data-category-move]:not(:disabled)");
                        ((e?.disabled === !0 ? a : e)?.focus(), (x.current = null));
                    });
            }, [l]);
            let b = l.length >= 100;
            return (0, a.jsx)(c.a, {
                returnRef: r,
                transitionState: t,
                title: C.intl.string(C.t.qSVpwd),
                onClose: e,
                input: (0, a.jsxs)("div", {
                    className: S.kL,
                    ref: g,
                    tabIndex: -1,
                    "aria-label": C.intl.string(C.t.qSVpwd),
                    children: [
                        0 === l.length
                            ? (0, a.jsx)(m.E, {
                                  variant: "body-md/normal",
                                  color: "text-muted",
                                  className: S.Ie,
                                  children: C.intl.string(C.t["6m4oj/"]),
                              })
                            : l.map((n, t) =>
                                  (0, a.jsx)(
                                      T,
                                      {
                                          category: n,
                                          index: t,
                                          count: l.length,
                                          onMove: f,
                                          onDelete: y,
                                          onDragStart: s,
                                          onDragComplete: u,
                                          onDragReset: d,
                                      },
                                      n.id,
                                  ),
                              ),
                        b
                            ? (0, a.jsx)(m.E, {
                                  variant: "body-sm/normal",
                                  color: "text-muted",
                                  children: C.intl.format(C.t.n01jzv, { count: 100 }),
                              })
                            : null,
                    ],
                }),
                actions: [
                    { variant: "secondary", text: C.intl.string(C.t.cpT0Cq), onClick: e },
                    { variant: "primary", text: C.intl.string(C.t.fLgtLA), onClick: () => k(), disabled: b },
                ],
            });
        },
    },
);
