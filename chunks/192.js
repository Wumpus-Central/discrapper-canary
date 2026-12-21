var l = t(477900),
    i = t(582128),
    r = t(775602),
    a = t(818348);
let s = i.createContext(null),
    o = {
        registerManageWidgetButtonRef: () => a.tE,
        manageFocusOnReorder: a.tE,
        getManageButtonForWidget: () => null,
        focusAddedWidget: a.tE,
    };
t.d(
    n,
    {},
    {
        D: function (e) {
            let { children: n } = e,
                t = i.useRef(new Map()),
                a = i.useRef(new Map()),
                o = i.useCallback(
                    (e, n) => (l) => {
                        null != l
                            ? (t.current.set(e, l), a.current.set(n, l))
                            : (t.current.delete(e), a.current.delete(n));
                    },
                    [],
                ),
                d = i.useCallback((e) => {
                    requestAnimationFrame(() => {
                        let n = t.current.get(e);
                        n?.focus();
                    });
                }, []),
                c = i.useCallback((e) => t.current.get(e) ?? null, []),
                u = i.useCallback((e) => {
                    r.Ay.keyboardModeEnabled &&
                        requestAnimationFrame(() => {
                            let n = a.current.get(e);
                            null != n && document.activeElement?.contains(n) && n.focus();
                        });
                }, []),
                g = i.useMemo(
                    () => ({
                        registerManageWidgetButtonRef: o,
                        manageFocusOnReorder: d,
                        getManageButtonForWidget: c,
                        focusAddedWidget: u,
                    }),
                    [o, d, c, u],
                );
            return (0, l.jsx)(s.Provider, { value: g, children: n });
        },
        r: function () {
            return i.useContext(s) ?? o;
        },
    },
);
