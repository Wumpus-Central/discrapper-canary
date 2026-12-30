var l = t(477900),
    i = t(582128),
    a = t(775602),
    r = t(818348);
let s = i.createContext(null),
    o = {
        registerManageWidgetButtonRef: () => r.tE,
        manageFocusOnReorder: r.tE,
        getManageButtonForWidget: () => null,
        focusAddedWidget: r.tE,
    };
t.d(
    n,
    {},
    {
        D: function (e) {
            let { children: n } = e,
                t = i.useRef(new Map()),
                r = i.useRef(new Map()),
                o = i.useCallback(
                    (e, n) => (l) => {
                        null != l
                            ? (t.current.set(e, l), r.current.set(n, l))
                            : (t.current.delete(e), r.current.delete(n));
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
                    a.Ay.keyboardModeEnabled &&
                        requestAnimationFrame(() => {
                            let n = r.current.get(e);
                            null != n && document.activeElement?.contains(n) && n.focus();
                        });
                }, []),
                m = i.useMemo(
                    () => ({
                        registerManageWidgetButtonRef: o,
                        manageFocusOnReorder: d,
                        getManageButtonForWidget: c,
                        focusAddedWidget: u,
                    }),
                    [o, d, c, u],
                );
            return (0, l.jsx)(s.Provider, { value: m, children: n });
        },
        r: function () {
            return i.useContext(s) ?? o;
        },
    },
);
