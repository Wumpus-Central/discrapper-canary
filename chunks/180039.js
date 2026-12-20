n.d(t, { A: () => b });
var l = n(477900),
    i = n(582128),
    r = n(503698),
    s = n.n(r),
    a = n(462180),
    o = n(375499),
    u = n(855986),
    c = n(554146),
    d = n(43105),
    h = n(775602),
    f = n(263775),
    m = n(151271),
    p = n(490035),
    g = n(49999),
    x = n(698279),
    S = n(393700),
    E = n(146587),
    y = n(298079);
function A(e) {
    let { targetElementRef: t, type: n, channelId: r } = e,
        s = (0, u.bG)([h.Ay], () => h.Ay.useReducedMotion),
        a = (0, p.H)("DefaultEmojisPopover"),
        o = (0, m.RQ)((e) => null != e.activeView),
        [A, C] = (0, f.kn)(a && !o ? [c.M.DEFAULT_EMOJIS_POPOVER] : []),
        I = A === c.M.DEFAULT_EMOJIS_POPOVER,
        b = i.useCallback(() => {
            (C(g.i.TAKE_ACTION), (0, m.bf)(x.kx.EMOJI, n, r, { showEmojiPacks: !0 }));
        }, [C, n, r]),
        N = i.useCallback(() => {
            C(g.i.USER_DISMISS);
        }, [C]);
    return I
        ? (0, l.jsx)(d.A, {
              targetElementRef: t,
              graphic: {
                  type: "image",
                  src: s
                      ? y.A
                      : "https://cdn.discordapp.com/assets/content/31005fc3700808e96f5863cc2e9396930e592fdffcd85e1ec942d10c8b3fc2c9.webp",
                  aspectRatio: "6/4",
              },
              badge: { type: "beta", variant: "expressive" },
              position: "top",
              alignmentStrategy: "trigger-center",
              caretConfig: { align: "end" },
              title: E.intl.string(S.default["6mcVBm"]),
              body: E.intl.string(S.default.RhpNnh),
              gradientColor: "nitro-pink",
              onRequestClose: N,
              actions: [{ text: E.intl.string(S.default.HtUpwy), onClick: b }],
          })
        : null;
}
var C = n(355622),
    I = n(495088);
let b = i.memo(function (e) {
    let { disabled: t, type: n, channelId: r, ref: u } = e,
        [c, d, h, f] = (0, m.RQ)((e) => [e.activeView, e.activeViewType, e.pickerId, e.activeChannelId], a.x),
        p = n === C.oU.NORMAL,
        g = i.useRef(null),
        S = i.useCallback(() => {
            (0, m.r$)(x.kx.EMOJI, n, r);
        }, [n, r]);
    return t
        ? null
        : (0, l.jsxs)("div", {
              className: s()(x.VQ, I.UD),
              ref: u,
              children: [
                  (0, l.jsx)(o.A, {
                      ref: g,
                      className: I.Z8,
                      onClick: S,
                      active: c === x.kx.EMOJI && d === n && f === r,
                      "aria-controls": h,
                      tabIndex: 0,
                      focusProps: { offset: { top: 4, bottom: 4, left: -4, right: -4 } },
                      canShowNUXPremiumTooltip: p,
                  }),
                  p && (0, l.jsx)(A, { targetElementRef: g, type: n, channelId: r }),
              ],
          });
});
