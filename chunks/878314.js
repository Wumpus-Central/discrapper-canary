var a = s(477900),
    n = s(582128),
    i = s(559106),
    l = s(834730),
    r = s(999470),
    c = s(906471);
s.d(
    t,
    {},
    {
        A: function (e) {
            let { icon: t, message: s, onClick: o, autoFocus: d, isSlideReady: u } = e,
                m = n.useRef(null);
            return (
                n.useEffect(() => {
                    !0 === d && !0 === u && m.current?.focus({ preventScroll: !0 });
                }, [d, u]),
                (0, a.jsx)(i.vN, {
                    children: (0, a.jsxs)("button", {
                        ref: m,
                        className: r.kL,
                        onClick: o,
                        autoFocus: null == u && d,
                        children: [
                            (0, a.jsx)("img", { className: r.Kk, alt: "", src: t }),
                            (0, a.jsx)(l.E, { className: r.Qq, variant: "body-md/semibold", children: s }),
                            (0, a.jsx)("img", { className: r.UE, alt: "", src: c }),
                        ],
                    }),
                })
            );
        },
    },
);
