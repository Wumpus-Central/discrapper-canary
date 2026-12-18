var i = n(477900);
n(582128);
var r = n(855986);
if (588245 != n.j) var s = n(785007);
if (588245 != n.j) var a = n(534514);
if (588245 != n.j) var l = n(331322);
var o = n(73153),
    c = n(915089),
    d = n(336044),
    u = n(450232),
    h = n(526162),
    A = n(603880),
    g = n(236814),
    E = n(146587),
    m = n(40025);
function p(e) {
    let { disabled: t, size: n } = e,
        [s] = (0, r.yK)([h.A], () => [h.A.getCurrentDesktopIcon()]),
        a = (0, d.i)();
    return (0, i.jsx)(i.Fragment, {
        children: (0, g.v8)()
            .filter((e) => {
                let { isHidden: t } = e;
                return !t;
            })
            .map((e, r) => {
                let l = a || (!0 === t && e.isPremium);
                return (0, i.jsx)(
                    A.A,
                    {
                        icon: e,
                        isSelected: s === e.id,
                        onSelect: (e) => {
                            !(0, d.rs)() && o.h.dispatch({ type: "APP_ICON_UPDATED", id: e });
                        },
                        disabled: l,
                        tabIndex: 0 !== r || l ? void 0 : 0,
                        locked: !1,
                        size: n,
                    },
                    e.id,
                );
            }),
    });
}
n.d(
    t,
    {},
    {
        A: function (e) {
            let { className: t, disabled: n, isEditor: r, renderCTAButtons: o, iconSize: d } = e,
                h = (0, c.GV)(),
                { ref: A, ...g } = (0, s._u)({ orientation: "horizontal", labelledBy: h });
            return (0, i.jsx)("div", {
                ...g,
                ref: A,
                children: (0, i.jsxs)("div", {
                    className: t,
                    children: [
                        (0, i.jsxs)("div", {
                            className: m.wx,
                            children: [
                                (0, i.jsxs)("div", {
                                    className: m.so,
                                    children: [
                                        !r &&
                                            (0, i.jsxs)("div", {
                                                className: m.DD,
                                                children: [
                                                    (0, i.jsx)(a.D, {
                                                        className: m.Qw,
                                                        variant: "heading-xl/medium",
                                                        color: "text-strong",
                                                        children: E.intl.string(E.t.NThqTw),
                                                    }),
                                                    (0, i.jsx)(u.A, { color: "strong", size: "sm" }),
                                                ],
                                            }),
                                        (0, i.jsx)(a.D, {
                                            variant: "body-sm/normal",
                                            className: m.W$,
                                            children: E.intl.string(E.t.IgENJo),
                                        }),
                                    ],
                                }),
                                o?.(),
                            ],
                        }),
                        (0, i.jsx)(l.B, {
                            direction: "horizontal",
                            wrap: !0,
                            gap: 8,
                            style: { marginTop: 16 },
                            children: (0, i.jsx)(p, { disabled: n, size: d }),
                        }),
                    ],
                }),
            });
        },
        m: p,
    },
);
