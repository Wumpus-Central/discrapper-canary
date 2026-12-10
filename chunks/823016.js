var n = l(477900),
    i = l(582128),
    a = l(775602),
    s = l(818348);
let r = i.createContext(null),
    o = {
        registerItemRef: () => s.tE,
        registerDragHandleRef: () => s.tE,
        manageFocusOnReorder: s.tE,
        manageFocusOnDelete: s.tE,
    };
l.d(
    t,
    {},
    {
        B: function (e) {
            let { children: t, emptyListFallbackRef: l } = e,
                s = i.useRef(new Map()),
                o = i.useRef(new Map()),
                d = i.useRef([]),
                c = i.useCallback(() => {
                    d.current = Array.from(s.current.keys()).sort((e, t) => {
                        let l = s.current.get(e),
                            n = s.current.get(t);
                        if (null == l || null == n) return 0;
                        let i = l.compareDocumentPosition(n);
                        return (i & Node.DOCUMENT_POSITION_FOLLOWING) != 0
                            ? -1
                            : +((i & Node.DOCUMENT_POSITION_PRECEDING) != 0);
                    });
                }, []),
                u = i.useCallback(
                    (e) => (t) => {
                        null != t ? o.current.set(e, t) : o.current.delete(e);
                    },
                    [],
                ),
                m = i.useCallback(
                    (e) => (t) => {
                        null != t ? s.current.set(e, t) : s.current.delete(e);
                    },
                    [],
                ),
                g = i.useCallback((e) => {
                    a.Ay.keyboardModeEnabled &&
                        requestAnimationFrame(() => {
                            let t = o.current.get(e);
                            t?.focus();
                        });
                }, []),
                x = i.useCallback(
                    (e) => {
                        if (!a.Ay.keyboardModeEnabled) return;
                        c();
                        let t = d.current,
                            n = t.indexOf(e);
                        if (-1 === n) return;
                        let i = n + 1 < t.length ? n + 1 : n - 1;
                        if (i >= 0) {
                            let e = t[i];
                            requestAnimationFrame(() => {
                                let t = s.current.get(e);
                                t?.focus();
                            });
                        } else
                            requestAnimationFrame(() => {
                                l?.focus();
                            });
                    },
                    [l, c],
                ),
                f = i.useMemo(
                    () => ({
                        registerDragHandleRef: u,
                        registerItemRef: m,
                        manageFocusOnReorder: g,
                        manageFocusOnDelete: x,
                    }),
                    [u, m, g, x],
                );
            return (0, n.jsx)(r.Provider, { value: f, children: t });
        },
        r: function () {
            return i.useContext(r) ?? o;
        },
    },
);
