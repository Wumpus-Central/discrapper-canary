var l = t(477900),
    r = t(582128);
let i = r.createContext(null),
    a = {
        Root(e) {
            let { containerInnerWidth: n, children: t } = e,
                a = r.useMemo(
                    () => ({
                        isParentWidthLimited: !0,
                        parentContainerInnerWidth: n,
                        rootContainerInnerWidth: n,
                        widthReductions: 0,
                    }),
                    [n],
                );
            return (0, l.jsx)(i.Provider, { value: a, children: t });
        },
        NestedContainer(e) {
            let { containerOuterWidth: n, containerInnerWidth: t, children: a } = e,
                {
                    isParentWidthLimited: o,
                    parentContainerInnerWidth: u,
                    rootContainerInnerWidth: c,
                    widthReductions: d,
                } = s(),
                m = o && u === n,
                h = Math.max(0, n - t),
                p = r.useMemo(
                    () => ({
                        isParentWidthLimited: m,
                        parentContainerInnerWidth: t,
                        rootContainerInnerWidth: c,
                        widthReductions: d + h,
                    }),
                    [m, t, c, d, h],
                );
            return (0, l.jsx)(i.Provider, { value: p, children: a });
        },
        AutoMeasuredNestedContainer(e) {
            let { children: n } = e,
                [t, r, i] = o(!0);
            return (0, l.jsx)(a.NestedContainer, { containerOuterWidth: r, containerInnerWidth: i, children: n(t) });
        },
    };
function s() {
    let e = r.useContext(i);
    if (null == e) throw Error("Cannot use the ComponentLayoutLimitContext system when not within the context");
    return e;
}
function o() {
    let e = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
        n = r.useRef(null),
        [t, l] = r.useState(0),
        [i, a] = r.useState(0);
    return (
        r.useLayoutEffect(() => {
            if (null == n.current) return;
            let t = new ResizeObserver(() => {
                let t = n.current.getBoundingClientRect().width,
                    r = getComputedStyle(n.current);
                (l(t + (parseFloat(r.marginLeft) + parseFloat(r.marginRight))),
                    e &&
                        a(
                            t -
                                (parseFloat(r.paddingLeft) +
                                    parseFloat(r.paddingRight) +
                                    parseFloat(r.borderLeftWidth) +
                                    parseFloat(r.borderRightWidth)),
                        ));
            });
            return (t.observe(n.current), () => t.disconnect());
        }, [e]),
        [n, t, i]
    );
}
t.d(
    n,
    {},
    {
        Hq: function (e) {
            let { isParentWidthLimited: n, parentContainerInnerWidth: t } = s();
            return n && t === e;
        },
        O7: a,
        QR: function () {
            let { rootContainerInnerWidth: e, widthReductions: n } = s();
            return 0 === e || (e > 480 && e - n >= 440);
        },
        zn: o,
    },
);
