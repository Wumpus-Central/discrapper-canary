var t = e(477900);
e(582128);
var a = e(855986),
    m = e(460905),
    o = e(834730),
    d = e(565645),
    l = e(121681),
    r = e(730906),
    n = e(240248),
    c = e(146587),
    j = e(441664);
function x(s) {
    let { width: i, marginBottom: e } = s;
    return (0, t.jsx)("div", { className: j.E3, style: { width: i, marginBottom: e } });
}
e.d(
    i,
    {},
    {
        A: function (s) {
            let { reactionEmoji: i } = s,
                e = (0, a.bG)([l.Ay], () => (i?.emojiId != null ? l.Ay.getUsableCustomEmojiById(i.emojiId) : null)),
                h = (0, r.A)({ emojiId: i?.emojiId })?.trim(),
                u = (0, n.uJ)(h) ? i?.emojiName?.trim() : h;
            return (0, t.jsxs)("div", {
                className: j.kL,
                children: [
                    (0, t.jsxs)("div", {
                        className: j.rf,
                        children: [
                            (0, t.jsxs)("div", {
                                className: j.lm,
                                children: [
                                    (0, t.jsx)(x, { width: "100%", marginBottom: 8 }),
                                    (0, t.jsx)(x, { width: "80%", marginBottom: 16 }),
                                    (0, t.jsx)(x, { width: "50%", marginBottom: 8 }),
                                    (0, t.jsx)(x, { width: "60%", marginBottom: 16 }),
                                ],
                            }),
                            (0, t.jsx)("div", { className: j.oW }),
                        ],
                    }),
                    (0, t.jsxs)("div", {
                        className: j.qr,
                        children: [
                            (0, t.jsxs)("div", {
                                className: j.mJ,
                                children: [
                                    null != i
                                        ? (0, t.jsx)(d.A, {
                                              className: j.Ys,
                                              emojiId: i.emojiId,
                                              emojiName: i.emojiName,
                                              alt: (0, n.uJ)(u) ? c.intl.string(c.t["1LJjZD"]) : u,
                                              animated: !!e?.animated,
                                          })
                                        : (0, t.jsx)(m.ReactionIcon, {
                                              size: "sm",
                                              color: "currentColor",
                                              className: j.Ys,
                                          }),
                                    (0, t.jsx)(o.E, {
                                        variant: "body-sm/semibold",
                                        color: "interactive-text-default",
                                        children: 17,
                                    }),
                                ],
                            }),
                            (0, t.jsx)(x, { width: "24px", marginBottom: 0 }),
                            (0, t.jsx)("div", { className: j.Om }),
                            (0, t.jsx)(x, { width: "24px", marginBottom: 0 }),
                        ],
                    }),
                ],
            });
        },
    },
);
