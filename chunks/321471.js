var l = t(477900),
    r = t(582128),
    i = t(668639),
    a = t(742158),
    s = t(718925);
t.d(
    n,
    {},
    {
        e: function (e) {
            let {
                    children: n,
                    disabled: t = !1,
                    className: o,
                    titleClassName: u,
                    tag: c = "h5",
                    required: d = !1,
                    style: m,
                    title: h,
                    error: p,
                    titleId: x,
                    ref: f,
                    ...g
                } = e,
                v = r.useId(),
                j = r.useId(),
                C = x ?? v,
                I = null != p ? j : void 0,
                [N, y] = r.useState(void 0),
                [A, E] = r.useState(void 0),
                b = void 0 !== A;
            return (0, l.jsx)("div", {
                ref: f,
                className: o ?? void 0,
                style: m ?? void 0,
                children: (0, l.jsx)(i.hN, {
                    "data-migration-pending": !0,
                    titleId: C,
                    errorId: I,
                    error: p ?? void 0,
                    isFocused: N,
                    setIsFocused: y,
                    hasValue: A,
                    setHasValue: E,
                    children: (0, l.jsxs)("div", {
                        className: b ? s.G : void 0,
                        children: [
                            null != h || null != p
                                ? (0, l.jsx)(a.z, {
                                      "data-migration-pending": !0,
                                      tag: c,
                                      disabled: t,
                                      required: d,
                                      error: p,
                                      className: u,
                                      id: C,
                                      errorId: I,
                                      ...g,
                                      children: h,
                                  })
                                : null,
                            n,
                        ],
                    }),
                }),
            });
        },
    },
);
