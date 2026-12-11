var i = n(477900),
    r = n(582128),
    a = n(503698),
    s = n.n(a),
    l = n(561028),
    o = n(559106),
    d = n(939249),
    c = n(88686),
    u = n(118555),
    _ = n(996205);
n.d(
    t,
    {},
    {
        A: function (e) {
            let {
                ref: t,
                avatar: n,
                name: a,
                nameplate: E,
                children: A,
                subText: f,
                decorators: h,
                onClick: I,
                hovered: p,
                selected: m,
                muted: g,
                to: T,
                avatarClassName: S,
                selectedClassName: N,
                innerClassName: C,
                wrapContent: O,
                highlighted: R,
                focusProps: y,
                ...L
            } = e;
            ((L.className = s()(L.className, _.kL, {
                [_.wH]: m,
                [_.mr]: R,
                [N ?? ""]: m,
                [_.vk]: !m && (null != T || null != I),
            })),
                (L["aria-selected"] = L["aria-selected"] ?? m));
            let b = r.useRef(null),
                D = (0, i.jsxs)("div", {
                    className: s()(_.sn, { [_.EY]: null != E }),
                    children: [
                        (0, i.jsx)(u.A, {
                            nameplate: E,
                            hovered: p,
                            selected: m,
                            content: b,
                            placement: c.u.MEMBER_LIST,
                        }),
                        (0, i.jsxs)("div", {
                            ref: b,
                            className: s()(C, _.Zp, { [_.SU]: !m && g, [_.Ib]: O }),
                            children: [
                                (0, i.jsx)("div", { className: s()(_.my, S), children: n }),
                                (0, i.jsxs)("div", {
                                    className: _.Qs,
                                    children: [
                                        (0, i.jsxs)("div", {
                                            className: _.BG,
                                            children: [
                                                (0, i.jsx)("div", { className: s()(_.UU, { [_.to]: O }), children: a }),
                                                h,
                                            ],
                                        }),
                                        null != f ? (0, i.jsx)("div", { className: _.Sv, children: f }) : null,
                                    ],
                                }),
                                null != A ? (0, i.jsx)("div", { className: _.Y_, children: A }) : null,
                            ],
                        }),
                    ],
                });
            return null != T
                ? (0, i.jsx)(o.vN, {
                      ...y,
                      children: (0, i.jsx)(l.N_, { to: T, onClick: I, ...L, role: "listitem", ref: t, children: D }),
                  })
                : null != I
                  ? (0, i.jsx)(d.D, { onClick: I, focusProps: y, ...L, role: "listitem", innerRef: t, children: D })
                  : (0, i.jsx)(o.vN, {
                        ...y,
                        children: (0, i.jsx)("div", { ...L, role: "listitem", ref: t, children: D }),
                    });
        },
    },
);
