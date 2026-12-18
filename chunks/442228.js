t(321073);
var l = t(477900),
    a = t(582128),
    r = t(503698),
    i = t.n(r),
    s = t(621466),
    o = t(123292),
    u = t(770178),
    c = t(688810),
    d = t(183555),
    S = t(100663),
    f = t(501925),
    A = t(900179),
    T = t(146587),
    h = t(975316);
let m = a.memo(function (e) {
    let {
            userId: n,
            userBio: t,
            onClose: r,
            animateOnHoverOrFocusOnly: m = !1,
            isHoveringOrFocusing: x = !1,
            hidePersonalInformation: p = !1,
            hideRestrictedProfile: R = !1,
            viewFullBioDisabled: g = !1,
        } = e,
        { context: E } = (0, d.NJ)(),
        { analyticsLocations: C } = (0, c.Ay)(),
        [j, y] = a.useState(!1),
        [N, b] = a.useState(null),
        v = a.useRef(null),
        P = a.useRef(null),
        I = a.useRef(null),
        _ = a.useCallback((e) => {
            let n = e.style.maxHeight,
                { scrollTop: t } = e;
            e.style.maxHeight = "";
            let l =
                    e.getBoundingClientRect().height > 57.75
                        ? (function (e) {
                              let n = [],
                                  t = e.ownerDocument.createRange(),
                                  l = e.ownerDocument.createTreeWalker(
                                      e,
                                      NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT,
                                  );
                              for (let e = l.nextNode(); null != e; e = l.nextNode())
                                  e.nodeType === Node.TEXT_NODE
                                      ? (t.selectNodeContents(e), n.push(...Array.from(t.getClientRects())))
                                      : (0, s.vq)(e, HTMLImageElement) && n.push(e.getBoundingClientRect());
                              n.sort((e, n) => e.top - n.top);
                              let a = 0,
                                  r = -1 / 0;
                              for (let t of n)
                                  if (0 !== t.height) {
                                      if (t.top < r - 1) {
                                          r = Math.max(r, t.bottom);
                                          continue;
                                      }
                                      if (3 === a) return t.top - e.getBoundingClientRect().top + e.scrollTop;
                                      (a++, (r = t.bottom));
                                  }
                              return null;
                          })(e)
                        : null,
                a = null == l && e.scrollHeight - e.clientHeight > 1;
            ((e.style.maxHeight = n), (e.scrollTop = t), b(l), y(a));
        }, []),
        U = a.useCallback((e) => {
            v.current = e;
            let n = e?.firstElementChild;
            ((P.current = (0, s.vq)(n, HTMLElement) ? n : null), null == e && (I.current = null));
        }, []),
        L = a.useCallback(
            (e) => {
                let { width: n, height: t } = e.contentRect,
                    l = I.current;
                (null == l || l.width !== n || l.height !== t) &&
                    null != v.current &&
                    ((I.current = { width: n, height: t }), _(v.current));
            },
            [_],
        ),
        V = !p && null != t && "" !== t;
    if (
        ((0, u.g)(P, L, [V]),
        a.useLayoutEffect(() => {
            null != v.current && _(v.current);
        }, [_, t, V]),
        p || null == t || "" === t)
    )
        return null;
    let M = j || null != N;
    return (0, l.jsxs)(A.A, {
        heading: T.intl.string(T.t.ZzAR2Y),
        hideHeading: !0,
        children: [
            (0, l.jsx)("div", {
                ref: U,
                className: i()(h.mA, M && h.ps),
                style: null != N ? { maxHeight: N } : void 0,
                onBlur: function (e) {
                    null == v.current ||
                        v.current.contains(e.relatedTarget) ||
                        (null == v.current.querySelector('[aria-expanded="true"][aria-controls]') &&
                            (v.current.scrollTop = 0));
                },
                children: (0, l.jsx)(f.A, {
                    userId: n,
                    guildId: E?.guildId,
                    userBio: t,
                    setLineClamp: !1,
                    textColor: "text-strong",
                    animateOnHoverOrFocusOnly: m,
                    isHoveringOrFocusing: x,
                }),
            }),
            M &&
                (0, l.jsx)("div", {
                    className: h.HV,
                    children: (0, l.jsx)(o.Q, {
                        textVariant: "body-xs/normal",
                        size: "sm",
                        variant: "secondary",
                        text: T.intl.string(T.t.YDiPq8),
                        onClick: function () {
                            (r?.(),
                                (0, S.openUserProfileModal)({
                                    ...E,
                                    userId: n,
                                    hideRestrictedProfile: R,
                                    sourceAnalyticsLocations: C,
                                }));
                        },
                        disabled: g,
                    }),
                }),
        ],
    });
});
t.d(n, {}, { A: m });
