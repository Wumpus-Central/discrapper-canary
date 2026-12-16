var i = n(477900),
    l = n(582128),
    r = n(775602),
    a = n(818348);
let s = l.createContext(null),
    o = {
        registerManageWidgetButtonRef: () => a.tE,
        manageFocusOnReorder: a.tE,
        getManageButtonForWidget: () => null,
        focusAddedWidget: a.tE,
    };
n.d(
    t,
    {},
    {
        D: function (e) {
            let { children: t } = e,
                n = l.useRef(new Map()),
                a = l.useRef(new Map()),
                o = l.useCallback(
                    (e, t) => (i) => {
                        null != i
                            ? (n.current.set(e, i), a.current.set(t, i))
                            : (n.current.delete(e), a.current.delete(t));
                    },
                    [],
                ),
                d = l.useCallback((e) => {
                    requestAnimationFrame(() => {
                        let t = n.current.get(e);
                        t?.focus();
                    });
                }, []),
                c = l.useCallback((e) => n.current.get(e) ?? null, []),
                u = l.useCallback((e) => {
                    r.Ay.keyboardModeEnabled &&
                        requestAnimationFrame(() => {
                            let t = a.current.get(e);
                            null != t && document.activeElement?.contains(t) && t.focus();
                        });
                }, []),
                g = l.useMemo(
                    () => ({
                        registerManageWidgetButtonRef: o,
                        manageFocusOnReorder: d,
                        getManageButtonForWidget: c,
                        focusAddedWidget: u,
                    }),
                    [o, d, c, u],
                );
            return (0, i.jsx)(s.Provider, { value: g, children: t });
        },
        r: function () {
            return l.useContext(s) ?? o;
        },
    },
);
