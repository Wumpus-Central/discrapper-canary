n.d(t, { u: () => u });
var i = n(477900),
    r = n(582128),
    a = n(116711),
    s = n(189213),
    l = n(696208);
function o(e) {
    let {
            confirmText: t,
            cancelText: n,
            checkboxProps: o,
            onConfirm: d,
            onCancel: u,
            onCloseCallback: c,
            variant: _ = "critical",
            children: E,
            ...f
        } = e,
        { i18n: A } = (0, a.G9)(),
        h = A.CANCEL,
        I = A.INLINE_NOTICE_GENERIC_ERROR,
        [p, m] = r.useState(!1),
        g = r.useRef(c);
    (r.useLayoutEffect(() => {
        g.current = c;
    }),
        r.useLayoutEffect(
            () => () => {
                g.current?.();
            },
            [],
        ));
    let [T, S] = r.useState(void 0);
    function N(e) {
        S(e);
    }
    return (0, i.jsx)(s.a, {
        actions: [
            {
                text: n ?? h,
                variant: "secondary",
                onClick: () => {
                    (u?.(), f.onClose());
                },
            },
            {
                text: t,
                variant: "critical" === _ ? "critical-primary" : _,
                onClick: async () => {
                    if (!p) {
                        (S(void 0), m(!0));
                        try {
                            (await d?.(N), f.onClose());
                        } catch {
                            (m(!1), S((e) => e ?? I));
                        }
                    }
                },
                "aria-disabled": p,
                loading: p,
            },
        ],
        actionBarInput: null != o ? (0, i.jsx)(l.e, { ...o }) : void 0,
        role: "alertdialog",
        notice: null != T ? { message: T, type: "critical", role: "alert" } : void 0,
        ...f,
        children: E,
    });
}
var d = n(588454);
function u(e) {
    let { trackingProps: t, ...n } = e;
    return (0, i.jsxs)(i.Fragment, { children: [(0, i.jsx)(d.A, { trackingProps: t }), (0, i.jsx)(o, { ...n })] });
}
