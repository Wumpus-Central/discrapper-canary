var i = n(582128),
    r = n(557361);
let a = "u" < typeof document ? void 0 : document,
    s = null == a ? () => void 0 : r.Ay,
    l = null == a ? i.useEffect : i.useLayoutEffect;
function o(e) {
    return null != e && "element" in e ? e.element : e;
}
let d = 0,
    u = new Set(),
    c = { current: !0 };
function _(e) {
    var t, n, r;
    let _,
        E,
        f,
        A,
        h,
        I = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
    ((t = I.returnRef),
        (n = !0 === I.disable),
        (r = !0 === I.disableReturn),
        (_ = i.useRef(a?.activeElement)),
        (E = i.useRef(null)),
        (f = i.useRef(t)),
        (A = i.useRef(n)),
        (h = i.useRef(r)),
        l(() => {
            (null != e.current && (E.current = e.current), (f.current = t), (A.current = n), (h.current = r));
        }),
        l(() => {
            let e = null == E.current ? null : { containerElementRef: E, disabledRef: A, sequence: d++ };
            return (
                null != e && u.add(e),
                () => {
                    if (!A.current && !h.current) {
                        let t = o(f.current?.current ?? null);
                        if (null != (t ?? _.current)) {
                            let n = !0,
                                i = [],
                                r = E.current?.ownerDocument ?? a,
                                s = r?.activeElement;
                            i =
                                null != s && null != e
                                    ? Array.from(u).filter((t) => {
                                          let { containerElementRef: n, disabledRef: i, sequence: r } = t;
                                          return !i.current && r > e.sequence && n.current?.contains(s) === !0;
                                      })
                                    : [];
                            let l = null == s || s === r?.body,
                                d = null != s && E.current?.contains(s) === !0;
                            if (null == t) {
                                let e = null == E.current;
                                n = l || d || i.length > 0 || e;
                            }
                            n &&
                                requestAnimationFrame(() => {
                                    let t = f.current?.current ?? null,
                                        n = o(t),
                                        r = n?.isConnected ? n : _.current,
                                        s = E.current?.ownerDocument ?? a,
                                        c = s?.activeElement,
                                        A = l || d;
                                    Array.from(u).some((t) => {
                                        let n, i;
                                        return (
                                            t !== e &&
                                            null != c &&
                                            t.containerElementRef.current?.contains(c) === !0 &&
                                            ((n = null != e && t.sequence < e.sequence),
                                            (i = null != r && t.containerElementRef.current?.contains(r) === !0),
                                            !A || !n || !i)
                                        );
                                    }) ||
                                        null == r ||
                                        !r.isConnected ||
                                        i.some((e) => u.has(e) && !e.disabledRef.current) ||
                                        (null != t && "element" in t && n?.isConnected
                                            ? t.focus()
                                            : n?.isConnected
                                              ? r.focus()
                                              : r.focus({ preventScroll: !0 }));
                                });
                        }
                    }
                    null != e && u.delete(e);
                }
            );
        }, []));
    let p = i.useMemo(() => I.attachTo ?? e.current?.ownerDocument ?? a, [I.attachTo, e]),
        m = i.useRef(null);
    return s(I.disable ? m : e, { disable: I.disable, disableReturnRef: c, attachTo: p });
}
n.d(
    t,
    {},
    {
        Ok: function (e) {
            let { disableReturn: t } = e;
            return (_(e.containerRef, { disableReturn: t }), e.children);
        },
        se: function () {
            return r.rx.isActive();
        },
        tj: _,
    },
);
