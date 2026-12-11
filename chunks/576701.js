var t = l(477900);
l(582128);
var e = l(855986),
    a = l(477782),
    c = l(811893),
    o = l(165862),
    d = l(442433),
    s = l(886393),
    u = l(475777),
    r = l(836887),
    h = l(293432),
    g = l(574172),
    p = l(253932),
    A = l(922795),
    v = l(71393),
    L = l(652215),
    b = l(146587);
l.d(
    i,
    {},
    {
        default: function (n) {
            var i;
            let l,
                x,
                C,
                j,
                { channel: k, onSelect: w, onInteraction: _ } = n,
                G = (0, A.A)(),
                I = p.vL.useSetting(),
                W =
                    ((i = k ?? void 0),
                    (l = (0, e.bG)([h.A], () => h.A.getWindow(L.MLl.CHANNEL_CALL_POPOUT))),
                    null == i || null != l
                        ? null
                        : (0, t.jsx)(a.Dr, {
                              id: "popout-call",
                              label: b.intl.string(b.t.JzWezz),
                              icon: c.WindowLaunchIcon,
                              trailingIndicator: { type: "icon", icon: c.WindowLaunchIcon },
                              action: () => g.d8(i),
                          })),
                S =
                    ((x = (0, e.bG)([v.A], () => v.A.getGuild(k?.guild_id))),
                    (C = (0, u.A)(k ?? null, x ?? null)),
                    (j = (0, s.A)(k ?? null)),
                    null != k && k.isGuildVocal() ? (0, t.jsxs)(a.rX, { children: [C, j] }) : null),
                X = (0, r.A)(k, "RTCConnectionMenu");
            return (0, t.jsxs)(o.W, {
                "data-menu-migrated-auto": !0,
                navId: "rtc-channel",
                "aria-label": b.intl.string(b.t.ogxXGq),
                onClose: d.Z_,
                onSelect: w,
                onInteraction: _,
                children: [
                    G,
                    S,
                    (0, t.jsxs)(a.rX, {
                        children: [
                            W,
                            (0, t.jsx)(a.sL, {
                                id: "show-voice-states",
                                checked: I,
                                action: () => p.vL.updateSetting(!I),
                                label: b.intl.string(b.t.vkbSB0),
                            }),
                        ],
                    }),
                    (0, t.jsx)(a.rX, { children: X }),
                ],
            });
        },
    },
);
