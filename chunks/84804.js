var i = n(477900),
    r = n(582128),
    a = n(451988),
    s = n(265872);
function l(e) {
    e.stopPropagation();
}
n.d(
    t,
    {},
    {
        A: function (e) {
            let { renderPopout: t, children: n, childWrapperClassName: o } = e,
                d = r.useRef(null),
                [c, u] = r.useState(!1),
                _ = r.useRef(
                    new a.J_(50, () => {
                        u(!0);
                    }),
                ),
                E = r.useRef(
                    new a.J_(175, () => {
                        u(!1);
                    }),
                );
            r.useEffect(() => {
                let e = _.current,
                    t = E.current;
                return () => {
                    (e.cancel(), t.cancel());
                };
            }, []);
            let A = r.useCallback(() => {
                    (E.current.cancel(), _.current.delay());
                }, []),
                f = r.useCallback(() => {
                    (_.current.cancel(), E.current.delay());
                }, []),
                h = r.useCallback(() => {
                    (_.current.cancel(), u(!1));
                }, []);
            return (0, i.jsx)(s.Y, {
                targetElementRef: d,
                animation: s.Y.Animation.TRANSLATE,
                shouldShow: c,
                onRequestClose: h,
                renderPopout: () =>
                    (0, i.jsx)("div", { onMouseEnter: A, onMouseLeave: f, onClick: l, onKeyPress: l, children: t() }),
                children: () =>
                    (0, i.jsx)("div", { className: o, ref: d, onMouseEnter: A, onMouseLeave: f, children: n }),
            });
        },
    },
);
