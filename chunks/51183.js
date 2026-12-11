var i = n(477900),
    r = n(582128),
    a = n(503698),
    s = n.n(a),
    l = n(866665),
    o = n(565645),
    d = n(7584),
    c = n(253932),
    u = n(673375);
n(851883);
var _ = n(607013);
n.d(
    t,
    {},
    {
        A: function (e) {
            let { emoji: t, className: n, animate: a = !0, hideTooltip: E = !1, tooltipDelay: A = 150 } = e,
                f = c.Sf.useSetting(),
                h = r.useRef(null),
                I = null != t.id ? `:${t.name}:` : d.Ay.translateSurrogatesToInlineEmoji(t.name);
            if (null == t.id && u.V.has(t.name))
                return (0, i.jsx)("span", { className: s()(_.Zg, n), children: t.name });
            let p = {
                className: s()(_.Zg, n),
                emojiId: t.id,
                emojiName: t.name,
                alt: I,
                autoplay: !0,
                animated: !!(t.animated && f && a),
                registerInnerRef: (e) => {
                    h.current = e;
                },
            };
            return E
                ? (0, i.jsx)(o.A, { ...p })
                : (0, i.jsx)(l.m, {
                      targetElementRef: h,
                      text: I,
                      delay: A,
                      ariaHidden: !0,
                      children: (0, i.jsx)(o.A, { ...p }),
                  });
        },
    },
);
