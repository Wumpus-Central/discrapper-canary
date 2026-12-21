var i = n(477900),
    r = n(582128),
    a = n(503698),
    s = n.n(a),
    l = n(500764),
    o = n.n(l),
    d = n(612324),
    c = n(707554),
    u = n(475825),
    _ = n(516521),
    E = n(834730),
    f = n(815390),
    A = n(592551);
function h(e) {
    return r.Children.toArray(e).filter(Boolean).length > 0;
}
function I(e) {
    let { controls: t, children: n, listProps: a, onScroll: l, scrollerRef: E } = e,
        [h, I] = r.useState(!1),
        [p, m] = r.useState(!0),
        [g, T] = r.useState(null != a),
        S = r.useRef(null),
        N = (0, d.A)(S, a?.ref, E),
        C = r.useRef(null),
        O = r.useRef(void 0),
        R = null != t;
    r.useEffect(
        () => (
            (O.current = o()(() => {
                S?.current != null &&
                    (R && I(S.current?.getDistanceFromTop() > 12), m(S.current?.getDistanceFromBottom() > 12));
            }, 200)),
            () => {
                O.current?.cancel();
            }
        ),
        [R],
    );
    let y = r.useCallback(() => {
        (null != O.current && O.current(), null != l && l());
    }, [O, l]);
    r.useEffect(() => {
        O.current?.();
    });
    let L = null != a;
    return (
        r.useLayoutEffect(() => {
            let e = new (C?.current?.ownerDocument?.defaultView ?? window).ResizeObserver(() => {
                    if (L) return void T(!0);
                    let e = S?.current?.getScrollerNode() ?? null;
                    if (null == e || C?.current == null) return;
                    let t = e.getBoundingClientRect();
                    T(C.current.getBoundingClientRect().height > t.height);
                }),
                t = S?.current?.getScrollerNode() ?? null;
            return (null != t && e.observe(t), C?.current != null && e.observe(C.current), () => e.disconnect());
        }, [L]),
        (0, i.jsxs)(c.F, {
            children: [
                (0, i.jsx)("div", { className: s()(A.bodySpacerTop, { [A.bodySpacerTopBorder]: g && null == t }) }),
                null != t && (0, i.jsx)("header", { className: s()(A.bodyControls, { [A.showFade]: h }), children: t }),
                null != a
                    ? (0, i.jsx)(u.Ei, {
                          ...a,
                          className: A.bodyList,
                          innerAriaOrientation: a.innerAriaOrientation ?? "vertical",
                          innerRole: a.innerRole ?? "listbox",
                          ref: N,
                          onScroll: (e) => {
                              (y(), a.onScroll?.(e));
                          },
                      })
                    : (0, i.jsx)(_.Gt, {
                          ref: N,
                          className: A.body,
                          style: f.p,
                          onScroll: y,
                          disableFocusRingScope: !0,
                          children: (0, i.jsx)("main", {
                              ref: C,
                              className: s()(A.bodyInner, { [A.bodyInnerShouldScroll]: g }),
                              children: n,
                          }),
                      }),
                (0, i.jsx)("div", {
                    className: s()(A.bodySpacerBottom, { [A.bodyScrollingSpacerBottom]: g, [A.showFade]: p }),
                }),
            ],
        })
    );
}
n.d(
    t,
    {},
    {
        c: function (e) {
            let { controls: t, children: n, listProps: r, onScroll: a, scrollerRef: s } = e;
            if (!h(n) && null == t && null == r) return null;
            let l =
                "string" == typeof n
                    ? (0, i.jsx)(E.E, { variant: "body-md/normal", color: "text-subtle", children: n })
                    : n;
            return (0, i.jsx)(I, { controls: t, children: l, listProps: r, onScroll: a, scrollerRef: s });
        },
        y: h,
    },
);
