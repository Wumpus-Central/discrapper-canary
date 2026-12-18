var a = o(477900);
o(582128);
var t = o(916630),
    r = o(656435),
    n = o(334567);
o.d(
    e,
    {},
    {
        A: function (s) {
            let {
                    status: e,
                    threadId: o,
                    statusEmoji: i,
                    statusEmojiId: _,
                    needsYou: d,
                    muted: c,
                    archived: h = !1,
                    iconRef: b,
                } = s,
                u = !h && d && e !== t.x.ERROR && null == i ? t.x.NEEDS_REVIEW : e;
            return (0, a.jsx)("span", {
                ref: b,
                className: n.q,
                children: (0, a.jsx)(r.A, {
                    threadId: o,
                    status: u,
                    statusEmoji: i,
                    statusEmojiId: _,
                    archived: h,
                    muted: c,
                    compact: !0,
                }),
            });
        },
    },
);
