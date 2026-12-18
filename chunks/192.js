var l = n(477900),
    i = n(582128),
    a = n(775602),
    r = n(818348);
let s = i.createContext(null),
    o = {
        registerManageWidgetButtonRef: () => r.tE,
        manageFocusOnReorder: r.tE,
        getManageButtonForWidget: () => null,
        focusAddedWidget: r.tE,
    };
n.d(
    t,
    {},
    {
        D: function (e) {
            let { children: t } = e,
                n = i.useRef(new Map()),
                r = i.useRef(new Map()),
                o = i.useCallback(
                    (e, t) => (l) => {
                        null != l
                            ? (n.current.set(e, l), r.current.set(t, l))
                            : (n.current.delete(e), r.current.delete(t));
                    },
                    [],
                ),
                d = i.useCallback((e) => {
                    requestAnimationFrame(() => {
                        let t = n.current.get(e);
                        t?.focus();
                    });
                }, []),
                u = i.useCallback((e) => n.current.get(e) ?? null, []),
                c = i.useCallback((e) => {
                    a.Ay.keyboardModeEnabled &&
                        requestAnimationFrame(() => {
                            let t = r.current.get(e);
                            null != t && document.activeElement?.contains(t) && t.focus();
                        });
                }, []),
                m = i.useMemo(
                    () => ({
                        registerManageWidgetButtonRef: o,
                        manageFocusOnReorder: d,
                        getManageButtonForWidget: u,
                        focusAddedWidget: c,
                    }),
                    [o, d, u, c],
                );
            return (0, l.jsx)(s.Provider, { value: m, children: t });
        },
        r: function () {
            return i.useContext(s) ?? o;
        },
    },
);
