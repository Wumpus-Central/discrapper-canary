var i = n(477900),
    l = n(582128),
    a = n(503698),
    s = n.n(a),
    r = n(435558),
    o = n(115560),
    c = n(855986),
    d = n(73153),
    u = n(565645),
    p = n(775602),
    h = n(213160);
let A = [h.u8, h.n$, h.uN, h.no],
    m = l.memo(function (e) {
        let { emoji: t, onAnimationEnd: n } = e,
            a = (0, r.sample)(A),
            o = l.useCallback(() => {
                n(t.key);
            }, [t.key, n]);
        return (0, i.jsx)("div", {
            className: s()(h.Zg, a),
            onAnimationEnd: o,
            children: (0, i.jsx)(u.A, { emojiId: t.id, emojiName: t.name, animated: t.animated ?? !1 }),
        });
    });
n.d(
    t,
    {},
    {
        A: function (e) {
            let { channelId: t, callHeight: n } = e,
                a = (0, c.bG)([p.Ay], () => p.Ay.useReducedMotion),
                [s, r] = l.useState([]);
            l.useEffect(() => {
                function e(e) {
                    let { channelId: n, emoji: i } = e;
                    n !== t || a || null == i || r((e) => [...e, { key: (0, o.A)(), ...i }]);
                }
                return (
                    d.h.subscribe("VOICE_CHANNEL_EFFECT_SEND", e),
                    () => {
                        d.h.unsubscribe("VOICE_CHANNEL_EFFECT_SEND", e);
                    }
                );
            }, [t, a]);
            let u = l.useCallback((e) => {
                r((t) => t.filter((t) => t.key !== e));
            }, []);
            return a
                ? null
                : (0, i.jsx)("div", {
                      className: h.kL,
                      style: { top: n - 50, left: "52%" },
                      "aria-hidden": !0,
                      children: s.map((e) => (0, i.jsx)(m, { emoji: e, onAnimationEnd: u }, e.key)),
                  });
        },
    },
);
