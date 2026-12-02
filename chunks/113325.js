var i = n(477900),
    r = n(582128),
    a = n(765178),
    s = n(312138),
    l = n(315710),
    o = n(559106),
    d = n(707554),
    c = n(140735);
function u() {
    let e = r.useId(),
        t = r.useRef(null),
        n = r.useRef(null),
        s = r.useRef(null);
    return (
        r.useEffect(
            () => (
                (n.current = requestAnimationFrame(() => {
                    s.current = setTimeout(() => {
                        a.O.moveTo?.(e, t.current);
                    }, 0);
                })),
                () => {
                    (null != n.current && cancelAnimationFrame(n.current),
                        null != s.current && clearTimeout(s.current),
                        a.O.remove?.(e));
                }
            ),
            [e],
        ),
        (0, i.jsx)(c.A, { ref: t, id: e })
    );
}
let _ = r.createContext({ firstFocusableItemProps: void 0 });
function E(e) {
    let { children: t, ref: n, role: r = "dialog", ...a } = e;
    return (0, i.jsx)(_.Provider, {
        value: { firstFocusableItemProps: void 0 },
        children: (0, i.jsxs)("div", {
            ...a,
            ref: n,
            "data-dialog": "modal",
            role: r,
            "aria-modal": !0,
            tabIndex: -1,
            children: [
                (0, i.jsx)(u, {}),
                (0, i.jsx)(d.F, { forceLevel: 1, children: (0, i.jsx)(o.xp, { containerRef: n, children: t }) }),
            ],
        }),
    });
}
function A(e) {
    let { children: t, role: n = "dialog", ...r } = e;
    return (0, i.jsx)(s.sk, {
        children: (e) =>
            (0, i.jsx)(_.Provider, {
                value: { firstFocusableItemProps: e },
                children: (0, i.jsxs)("div", {
                    ...r,
                    "data-dialog": "non-modal",
                    role: n,
                    children: [(0, i.jsx)(u, {}), t],
                }),
            }),
    });
}
n.d(
    t,
    {},
    {
        MV: _,
        lG: function (e) {
            let { ref: t, returnRef: n, modal: a = !0, setDialogRef: s, ...o } = e,
                d = r.useRef(null);
            return (
                r.useImperativeHandle(t, () => d.current),
                r.useEffect(
                    () => (
                        s?.(d.current),
                        () => {
                            s?.(null);
                        }
                    ),
                    [],
                ),
                (0, l.tj)(d, { returnRef: n, disable: !a }),
                (0, i.jsx)(a ? E : A, { ...o, ref: d })
            );
        },
        zR: u,
    },
);
