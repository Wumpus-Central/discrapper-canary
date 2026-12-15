n(321073);
var l = n(477900),
    i = n(582128),
    r = n(503698),
    a = n.n(r),
    o = n(621466),
    s = n(123292),
    u = n(770178),
    c = n(688810),
    d = n(183555),
    f = n(100663),
    h = n(501925),
    A = n(900179),
    S = n(146587),
    T = n(975316);
let m = i.memo(function (e) {
    let {
            userId: t,
            userBio: n,
            onClose: r,
            animateOnHoverOrFocusOnly: m = !1,
            isHoveringOrFocusing: g = !1,
            hidePersonalInformation: x = !1,
            hideRestrictedProfile: E = !1,
            viewFullBioDisabled: p = !1,
        } = e,
        { context: R } = (0, d.NJ)(),
        { analyticsLocations: C } = (0, c.Ay)(),
        [y, v] = i.useState(!1),
        [j, N] = i.useState(null),
        P = i.useRef(null),
        b = i.useRef(null),
        I = i.useRef(null),
        _ = i.useCallback((e) => {
            let t = "" !== e.style.maxHeight,
                n =
                    t || e.getBoundingClientRect().height > 57.75
                        ? (function (e) {
                              let t = [],
                                  n = e.ownerDocument.createRange(),
                                  l = e.ownerDocument.createTreeWalker(
                                      e,
                                      NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT,
                                  );
                              for (let e = l.nextNode(); null != e; e = l.nextNode())
                                  e.nodeType === Node.TEXT_NODE
                                      ? (n.selectNodeContents(e), t.push(...Array.from(n.getClientRects())))
                                      : (0, o.vq)(e, HTMLImageElement) && t.push(e.getBoundingClientRect());
                              t.sort((e, t) => e.top - t.top);
                              let i = 0,
                                  r = -1 / 0;
                              for (let n of t)
                                  if (0 !== n.height) {
                                      if (n.top < r - 1) {
                                          r = Math.max(r, n.bottom);
                                          continue;
                                      }
                                      if (3 === i) return n.top - e.getBoundingClientRect().top + e.scrollTop;
                                      (i++, (r = n.bottom));
                                  }
                              return null;
                          })(e)
                        : null;
            (N(n), v(!t && null == n && e.scrollHeight - e.clientHeight > 1));
        }, []),
        L = i.useCallback(
            (e) => {
                let { width: t, height: n } = e.contentRect,
                    l = I.current;
                (null == l || l.width !== t || l.height !== n) &&
                    ((I.current = { width: t, height: n }), null != P.current && _(P.current));
            },
            [_],
        );
    if (((0, u.g)(b, L, [!x && null != n && "" !== n]), x || null == n || "" === n)) return null;
    let M = y || null != j;
    return (0, l.jsxs)(A.A, {
        heading: S.intl.string(S.t.ZzAR2Y),
        hideHeading: !0,
        children: [
            (0, l.jsx)("div", {
                ref: (e) => {
                    P.current = e;
                    let t = e?.firstElementChild;
                    ((b.current = (0, o.vq)(t, HTMLElement) ? t : null), null != e && _(e));
                },
                className: a()(T.mA, M && T.ps),
                style: null != j ? { maxHeight: j } : void 0,
                onBlur: function (e) {
                    null == P.current ||
                        P.current.contains(e.relatedTarget) ||
                        (null == P.current.querySelector('[aria-expanded="true"][aria-controls]') &&
                            (P.current.scrollTop = 0));
                },
                children: (0, l.jsx)(h.A, {
                    userId: t,
                    guildId: R?.guildId,
                    userBio: n,
                    setLineClamp: !1,
                    textColor: "text-strong",
                    animateOnHoverOrFocusOnly: m,
                    isHoveringOrFocusing: g,
                }),
            }),
            M &&
                (0, l.jsx)("div", {
                    className: T.HV,
                    children: (0, l.jsx)(s.Q, {
                        textVariant: "body-xs/normal",
                        size: "sm",
                        variant: "secondary",
                        text: S.intl.string(S.t.YDiPq8),
                        onClick: function () {
                            (r?.(),
                                (0, f.openUserProfileModal)({
                                    ...R,
                                    userId: t,
                                    hideRestrictedProfile: E,
                                    sourceAnalyticsLocations: C,
                                }));
                        },
                        disabled: p,
                    }),
                }),
        ],
    });
});
n.d(t, {}, { A: m });
