var l = s(477900),
    n = s(582128),
    i = s(503698),
    a = s.n(i),
    c = s(561028),
    r = s(559106),
    d = s(939249),
    o = s(88686),
    u = s(214881),
    h = s(996205);
s.d(
    t,
    {},
    {
        A: function (e) {
            let {
                ref: t,
                avatar: s,
                name: i,
                nameplate: m,
                children: x,
                subText: f,
                decorators: p,
                onClick: A,
                hovered: v,
                selected: j,
                muted: N,
                to: C,
                avatarClassName: E,
                selectedClassName: g,
                innerClassName: M,
                wrapContent: y,
                highlighted: I,
                focusProps: S,
                ..._
            } = e;
            ((_.className = a()(_.className, h.kL, {
                [h.wH]: j,
                [h.mr]: I,
                [g ?? ""]: j,
                [h.vk]: !j && (null != C || null != A),
            })),
                (_["aria-selected"] = _["aria-selected"] ?? j));
            let b = n.useRef(null),
                w = (0, l.jsxs)("div", {
                    className: a()(h.sn, { [h.EY]: null != m }),
                    children: [
                        (0, l.jsx)(u.A, {
                            nameplate: m,
                            hovered: v,
                            selected: j,
                            content: b,
                            placement: o.u.MEMBER_LIST,
                        }),
                        (0, l.jsxs)("div", {
                            ref: b,
                            className: a()(M, h.Zp, { [h.SU]: !j && N, [h.Ib]: y }),
                            children: [
                                (0, l.jsx)("div", { className: a()(h.my, E), children: s }),
                                (0, l.jsxs)("div", {
                                    className: h.Qs,
                                    children: [
                                        (0, l.jsxs)("div", {
                                            className: h.BG,
                                            children: [
                                                (0, l.jsx)("div", { className: a()(h.UU, { [h.to]: y }), children: i }),
                                                p,
                                            ],
                                        }),
                                        null != f ? (0, l.jsx)("div", { className: h.Sv, children: f }) : null,
                                    ],
                                }),
                                null != x ? (0, l.jsx)("div", { className: h.Y_, children: x }) : null,
                            ],
                        }),
                    ],
                });
            return null != C
                ? (0, l.jsx)(r.vN, {
                      ...S,
                      children: (0, l.jsx)(c.N_, { to: C, onClick: A, ..._, role: "listitem", ref: t, children: w }),
                  })
                : null != A
                  ? (0, l.jsx)(d.D, { onClick: A, focusProps: S, ..._, role: "listitem", innerRef: t, children: w })
                  : (0, l.jsx)(r.vN, {
                        ...S,
                        children: (0, l.jsx)("div", { ..._, role: "listitem", ref: t, children: w }),
                    });
        },
    },
);
