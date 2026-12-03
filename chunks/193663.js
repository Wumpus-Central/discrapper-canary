var i = n(477900),
    l = n(582128),
    r = n(503698),
    a = n.n(r),
    s = n(561028),
    o = n(559106),
    u = n(939249),
    d = n(88686),
    c = n(214881),
    m = n(996205);
n.d(
    t,
    {},
    {
        A: function (e) {
            let {
                ref: t,
                avatar: n,
                name: r,
                nameplate: f,
                children: h,
                subText: p,
                decorators: A,
                onClick: g,
                hovered: E,
                selected: v,
                muted: j,
                to: x,
                avatarClassName: _,
                selectedClassName: I,
                innerClassName: b,
                wrapContent: y,
                highlighted: T,
                focusProps: S,
                ...N
            } = e;
            ((N.className = a()(N.className, m.kL, {
                [m.wH]: v,
                [m.mr]: T,
                [I ?? ""]: v,
                [m.vk]: !v && (null != x || null != g),
            })),
                (N["aria-selected"] = N["aria-selected"] ?? v));
            let L = l.useRef(null),
                P = (0, i.jsxs)("div", {
                    className: a()(m.sn, { [m.EY]: null != f }),
                    children: [
                        (0, i.jsx)(c.A, {
                            nameplate: f,
                            hovered: E,
                            selected: v,
                            content: L,
                            placement: d.u.MEMBER_LIST,
                        }),
                        (0, i.jsxs)("div", {
                            ref: L,
                            className: a()(b, m.Zp, { [m.SU]: !v && j, [m.Ib]: y }),
                            children: [
                                (0, i.jsx)("div", { className: a()(m.my, _), children: n }),
                                (0, i.jsxs)("div", {
                                    className: m.Qs,
                                    children: [
                                        (0, i.jsxs)("div", {
                                            className: m.BG,
                                            children: [
                                                (0, i.jsx)("div", { className: a()(m.UU, { [m.to]: y }), children: r }),
                                                A,
                                            ],
                                        }),
                                        null != p ? (0, i.jsx)("div", { className: m.Sv, children: p }) : null,
                                    ],
                                }),
                                null != h ? (0, i.jsx)("div", { className: m.Y_, children: h }) : null,
                            ],
                        }),
                    ],
                });
            return null != x
                ? (0, i.jsx)(o.vN, {
                      ...S,
                      children: (0, i.jsx)(s.N_, { to: x, onClick: g, ...N, role: "listitem", ref: t, children: P }),
                  })
                : null != g
                  ? (0, i.jsx)(u.D, { onClick: g, focusProps: S, ...N, role: "listitem", innerRef: t, children: P })
                  : (0, i.jsx)(o.vN, {
                        ...S,
                        children: (0, i.jsx)("div", { ...N, role: "listitem", ref: t, children: P }),
                    });
        },
    },
);
