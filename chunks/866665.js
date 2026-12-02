var i = n(477900),
    r = n(582128),
    a = n(140735),
    s = n(475358),
    l = n(834730),
    o = n(160733),
    d = n(710778),
    c = n(280336),
    u = n(57587),
    _ = n(402883),
    E = n(770915);
n.d(
    t,
    {},
    {
        m: function (e) {
            let {
                    children: t,
                    text: n,
                    keyboardShortcut: A,
                    __unsupportedReactNodeAsText: f,
                    asContainer: h = !1,
                    tag: I = "span",
                    position: p = "top",
                    align: m = "center",
                    spacing: g,
                    targetElementRef: T,
                    anchorRef: S,
                    caretConfig: N,
                    positionKey: C,
                    ariaHidden: O = !1,
                    ...R
                } = e,
                { targetElement: L, setTargetElementRef: y } = (0, u.q)(S, T),
                {
                    tooltipId: D,
                    isVisible: b,
                    targetElementRef: v,
                    trigger: P,
                } = (0, _.D)({
                    children: t,
                    targetElementRef: y,
                    asContainer: h,
                    containerTag: I,
                    ariaHidden: O,
                    ...R,
                }),
                [M, U] = r.useState(!1),
                w = r.useMemo(
                    () =>
                        null != f
                            ? f
                            : null == n || "" === n
                              ? null
                              : null != A && "" !== A
                                ? (0, i.jsxs)("div", {
                                      className: E.Cl,
                                      children: [
                                          (0, i.jsx)(l.E, { variant: "body-sm/medium", children: n }),
                                          (0, i.jsx)(s.e, { shortcut: A }),
                                      ],
                                  })
                                : n,
                    [n, A, f],
                ),
                G = null != w && ("string" != typeof w || "" !== w),
                x = b || M;
            r.useEffect(() => {
                b && G ? U(!0) : G || U(!1);
            }, [b, G]);
            let k = r.useCallback(() => {
                    U(!1);
                }, []),
                F = (0, c.j)({ shouldShow: b, onExitComplete: k });
            if (!G && (b || !M)) return t;
            if (null == t || (!h && !r.isValidElement(t))) return null;
            let B = C ?? (0, d.Xj)(n),
                V = F((e, t) =>
                    t
                        ? (0, i.jsx)(o.R, {
                              isVisible: b,
                              isRendered: x,
                              targetElementRef: v,
                              targetElement: L,
                              anchorRef: S,
                              id: D,
                              content: w,
                              position: p,
                              align: m,
                              spacing: g,
                              caretConfig: N,
                              animationStyle: e,
                              positionKey: B,
                          })
                        : null,
                );
            return (0, i.jsxs)(i.Fragment, {
                children: [P, O || null == w || "" === w ? null : (0, i.jsx)(a.A, { id: D, children: w }), V],
            });
        },
    },
);
