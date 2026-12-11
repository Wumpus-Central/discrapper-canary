var i = e(477900),
    l = e(582128),
    u = e(404938),
    a = e(231723),
    s = e(95477),
    r = e(203982),
    c = e(848197);
e(771177);
var o = e(652215),
    p = e(146587);
e.d(
    n,
    {},
    {
        default: function (t) {
            let { transitionState: n, onClose: e, category: d, gifKey: f, gif: h } = t,
                [m, g] = l.useState(d?.name ?? ""),
                j = m.trim(),
                v = l.useRef(null);
            return (
                l.useEffect(() => {
                    n === a.ip.ENTERED && v.current?.focus();
                }, [n]),
                (0, i.jsx)("form", {
                    onSubmit: function (t) {
                        (t.preventDefault(),
                            "" !== j &&
                                (null != d
                                    ? (0, c.j6)(d.id, j)
                                    : null != h
                                      ? ((0, c.gv)(j, h), r._.dispatch(o.jej.FAVORITE_GIF))
                                      : (0, c.jv)(j, f),
                                e()));
                    },
                    children: (0, i.jsx)(u.a, {
                        title: p.intl.string(null != d ? p.t.qlfwKn : p.t.fLgtLA),
                        actions: [
                            {
                                variant: "primary",
                                text: p.intl.string(null != d ? p.t["R3BPH+"] : p.t.CumH4u),
                                type: "submit",
                                disabled: "" === j,
                            },
                        ],
                        transitionState: n,
                        onClose: e,
                        children: (0, i.jsx)(s.k, {
                            label: p.intl.string(p.t.MhWODo),
                            maxLength: 100,
                            value: m,
                            onChange: g,
                            inputRef: v,
                        }),
                    }),
                })
            );
        },
    },
);
