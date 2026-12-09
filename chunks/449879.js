n.r(a);
var t = n(477900);
n(582128);
var o = n(646514),
    s = n(7689),
    r = n(123292),
    p = n(78377),
    c = n(263541),
    i = n(492428),
    l = n(404785);
function u(e) {
    let { capture: a, channelId: p, messageId: c } = e;
    return (0, t.jsxs)("span", {
        "data-cap-capture-ui": !0,
        "data-cap-capture-mention": !0,
        className: l.lE,
        children: [
            (0, t.jsx)(s.MagnifyingGlassIcon, { size: "xxs", color: o.A.colors.ICON_BRAND }),
            (0, t.jsx)("span", {
                className: l.qJ,
                children: (0, t.jsx)(r.Q, {
                    text: `${a.number}. ${a.reference.name}`,
                    textVariant: "body-sm/semibold",
                    lineClamp: 1,
                    "aria-haspopup": "dialog",
                    onMouseDown: (e) => {
                        (e.preventDefault(), e.stopPropagation());
                    },
                    onFocus: (e) => e.stopPropagation(),
                    onBlur: (e) => e.stopPropagation(),
                    onKeyDown: (e) => e.stopPropagation(),
                    onClick: (e) => {
                        (e.stopPropagation(),
                            (async function (e) {
                                let { openCaptureModal: t } = await Promise.all([
                                    n.e(948703),
                                    n.e(257197),
                                    n.e(717829),
                                    n.e(454718),
                                    n.e(73039),
                                    n.e(64347),
                                ]).then(n.bind(n, 505110));
                                t(a, p, c, e);
                            })(e.currentTarget.closest('[role="textbox"]') ?? void 0));
                    },
                }),
            }),
        ],
    });
}
function d(e) {
    let { capture: a, children: n, channelId: o, messageId: s } = e,
        r = (0, p.p)();
    return (0, i.y)()
        ? (0, t.jsx)(u, { capture: a, channelId: o ?? r?.channelId, messageId: null == o ? r?.messageId : s })
        : n;
}
n.d(
    a,
    {},
    {
        CapCaptureCodeBlock: function (e) {
            let { content: a, children: n, channelId: o, messageId: s } = e,
                r = (0, c.p)(a);
            return null != r ? (0, t.jsx)(d, { capture: r, channelId: o, messageId: s, children: n }) : n;
        },
        CapCaptureMention: u,
    },
);
