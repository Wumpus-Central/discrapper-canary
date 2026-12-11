var i = n(477900),
    r = n(582128),
    a = n(503698),
    s = n.n(a),
    l = n(115560),
    o = n(683063),
    d = n(939249),
    c = n(265872),
    u = n(565645),
    _ = n(149468),
    E = n(189551),
    A = n(129230),
    f = n(103048),
    h = n(188645),
    I = n(516287),
    p = n(652215),
    m = n(307731),
    g = n(682901),
    T = n(146587),
    S = n(795127);
function N(e) {
    let { emojiNode: t, isCustomEmoji: n, nonce: i } = e;
    _.Ay.trackWithMetadata(p.HAw.EXPRESSION_TOOLTIP_VIEWED, {
        type: g.e.EMOJI_IN_MESSAGE_HOVER,
        expression_id: t.emojiId,
        expression_name: t.name,
        is_animated: t.animated,
        is_custom: n,
        nonce: i,
    });
}
n.d(
    t,
    {},
    {
        H: function (e) {
            let {
                    node: t,
                    tooltipPosition: n = h.Uk.position,
                    enableClick: a = !0,
                    focusable: l = !0,
                    channelId: _,
                    messageId: E,
                } = e,
                A = r.useRef(null),
                I = t.originalMatch?.[0],
                [p, m] = r.useState(!1);
            function g(e) {
                return (0, i.jsx)(u.A, {
                    emojiName: t.name,
                    size: e ?? (t.jumboable ? "jumbo" : "default"),
                    src: t.src,
                    alt: I,
                    animated: !1,
                    channelId: _,
                    messageId: E,
                });
            }
            function C(e) {
                return (0, i.jsx)(o.u, {
                    asset: g("jumbo"),
                    title: t.name ?? "",
                    titleLineClamp: 1,
                    body: a ? T.intl.string(T.t["515vjG"]) : "",
                    ariaHidden: !0,
                    ...h.Uk,
                    position: n,
                    shouldShow: !p,
                    onTooltipShow: () => {
                        a && N({ emojiNode: t, isCustomEmoji: !1 });
                    },
                    children: (0, i.jsx)(d.D, {
                        ...e,
                        innerRef: A,
                        tag: "span",
                        tabIndex: l ? 0 : -1,
                        onClick: (t) => {
                            (m(!0), e?.onClick?.(t));
                        },
                        className: s()(S.qq, { [S._Y]: a, [S.gp]: t.jumboable }),
                        children: g(),
                    }),
                });
            }
            return a
                ? (0, i.jsx)(c.Y, {
                      animation: c.Y.Animation.TRANSLATE,
                      scrollBehavior: "close",
                      align: "center",
                      autoInvert: !0,
                      nudgeAlignIntoViewport: !0,
                      position: "right",
                      onRequestClose: () => {
                          m(!1);
                      },
                      renderPopout: (e) => (0, i.jsx)(f.MV, { ...e, node: t }),
                      targetElementRef: A,
                      children: C,
                  })
                : C();
        },
        X: (e) => {
            let {
                    node: t,
                    tooltipPosition: n = h.Uk.position,
                    enableClick: a = !0,
                    focusable: _ = !0,
                    channelId: g,
                    messageId: C,
                } = e,
                O = (0, I.n)(),
                [R, y] = r.useState(String(Date.now())),
                [L, b] = r.useState(!1),
                [D, v] = r.useState(!1),
                P = r.useRef(null);
            function M(e) {
                return (0, i.jsx)(u.A, {
                    emojiName: t.name,
                    size: e ?? (t.jumboable ? "jumbo" : "default"),
                    emojiId: t.emojiId,
                    animated: t.animated,
                    isInteracting: O,
                    channelId: g,
                    messageId: C,
                });
            }
            let U = (0, l.A)();
            function w(e) {
                return (0, i.jsx)(o.u, {
                    asset: M("jumbo"),
                    title: t.name,
                    titleLineClamp: 1,
                    body: a ? T.intl.string(T.t["515vjG"]) : "",
                    ariaHidden: !0,
                    ...h.Uk,
                    position: n,
                    shouldShow: !D,
                    onTooltipShow: () => {
                        (b(!0),
                            a &&
                                (N({ emojiNode: t, isCustomEmoji: !0, nonce: U }),
                                (0, E.K)(m.Vl.CustomEmojiTooltipShown)));
                    },
                    children: (0, i.jsx)(d.D, {
                        ...e,
                        innerRef: P,
                        onMouseEnter: () => {
                            e?.onMouseEnter?.();
                        },
                        onClick: a
                            ? (t) => {
                                  (b(!1), v(!0), e?.onClick?.(t));
                              }
                            : void 0,
                        onMouseLeave: () => {
                            L && (A.default.track(p.HAw.CLOSE_POPOUT, { nonce: U }), b(!1));
                        },
                        tag: "span",
                        tabIndex: _ ? 0 : -1,
                        className: s()(S.qq, { [S._Y]: a, [S.gp]: t.jumboable }),
                        children: M(),
                    }),
                });
            }
            return a
                ? (0, i.jsx)(c.Y, {
                      animation: c.Y.Animation.FADE,
                      scrollBehavior: "close",
                      align: "center",
                      onRequestClose: () => {
                          (A.default.track(p.HAw.CLOSE_POPOUT, { nonce: U }), b(!1), v(!1));
                      },
                      autoInvert: !0,
                      nudgeAlignIntoViewport: !0,
                      position: "right",
                      renderPopout: function (e) {
                          return (0, i.jsx)(f.iP, {
                              ...e,
                              node: t,
                              refreshPositionKey: () => y(String(Date.now())),
                              nonce: U,
                          });
                      },
                      positionKey: R,
                      targetElementRef: P,
                      children: w,
                  })
                : w();
        },
    },
);
