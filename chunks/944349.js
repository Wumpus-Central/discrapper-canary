var t = n(477900),
    i = n(582128),
    a = n(333007),
    r = n(855986),
    o = n(192308),
    s = n(966608),
    c = n(91242),
    d = n(672929),
    u = n(20465),
    h = n(249288),
    A = n(66456),
    m = n(717519);
n.d(
    l,
    {},
    {
        A: function (e) {
            let { channelId: l, applicationId: n, surface: f, topOffset: b = 0, onOpenChat: p } = e,
                w = (0, d.A)(n, f),
                v = w?.id ?? null,
                g = (0, r.bG)([c.A], () => null != v && c.A.isFrameVisible(v), [v]),
                j = (0, r.bG)([h.A], () => h.A.getToastsEnabled(l), [l]),
                x = g && j,
                C = (0, o.Rv)(),
                I = (0, A.A)(v, x),
                T = i.useCallback(
                    (e) => {
                        (p(), s.A.jumpToMessage({ channelId: e.channel_id, messageId: e.id, flash: !0 }));
                    },
                    [p],
                );
            return !x || null == I || C
                ? null
                : (0, a.createPortal)(
                      (0, t.jsx)("div", {
                          className: m.T,
                          style: {
                              top: I.top + b,
                              left: I.left,
                              width: I.width,
                              height: Math.max(0, I.height / 2 - b),
                          },
                          children: (0, t.jsx)("div", {
                              className: m.f,
                              children: (0, t.jsx)(u.A, { channelId: l, onToastClick: T }),
                          }),
                      }),
                      document.body,
                  );
        },
    },
);
