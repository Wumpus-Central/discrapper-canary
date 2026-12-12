var n = l(477900),
    i = l(582128),
    a = l(775602),
    s = l(818348);
let r = i.createContext(null),
    d = {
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
                d = i.useRef(new Map()),
                c = i.useRef([]),
                o = i.useCallback(() => {
                    c.current = Array.from(s.current.keys()).sort((e, t) => {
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
                        null != t ? d.current.set(e, t) : d.current.delete(e);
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
                            let t = d.current.get(e);
                            t?.focus();
                        });
                }, []),
                x = i.useCallback(
                    (e) => {
                        if (!a.Ay.keyboardModeEnabled) return;
                        o();
                        let t = c.current,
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
                    [l, o],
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
            return i.useContext(r) ?? d;
        },
    },
);
