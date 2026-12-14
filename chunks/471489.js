n.d(t, { A: () => z });
var l = n(477900),
    i = n(582128),
    r = n(503698),
    s = n.n(r),
    a = n(677654),
    o = n(38021),
    u = n(366010),
    c = n(331322),
    d = n(403581),
    h = n(534514),
    f = n(805251),
    m = n(834730),
    p = n(43990),
    g = n(408278),
    x = n(342917),
    S = n(404778),
    E = n(793574),
    y = n(688810),
    A = n(915089),
    C = n(465794),
    I = n(855986),
    b = n(921853),
    v = n(320448),
    N = n(775602),
    k = n(713517),
    T = n(559106),
    j = n(983851),
    _ = n(565645),
    R = n(792348),
    O = n(650583);
function P(e) {
    (e.key === O.dh.ENTER || e.key === O.dh.SPACE) && e.stopPropagation();
}
var w = n(146587),
    L = n(958623);
let D = i.memo(function (e) {
    let { sound: t, isDecorative: n = !1, className: i, children: r, onPreview: o } = e,
        { direction: u } = (0, a.Y)(),
        { previewSound: c } = (0, R.A)(t, null),
        d = w.intl.formatToPlainString(w.t["/8fYO5"], { emojiName: t.emojiName, soundName: t.name }),
        h = (0, l.jsxs)(
            "span",
            {
                className: L.Us,
                dir: u,
                children: [
                    (0, l.jsx)("span", {
                        className: L.aP,
                        "aria-hidden": "true",
                        children: (0, l.jsx)(_.A, {
                            emojiId: t.emojiId,
                            emojiName: t.emojiName ?? "\uD83D\uDD0A",
                            shouldAnimate: !1,
                            size: "jumbo",
                        }),
                    }),
                    (0, l.jsx)(m.E, {
                        tag: "span",
                        variant: "body-md/medium",
                        color: "text-default",
                        lineClamp: 1,
                        children: t.name,
                    }),
                ],
            },
            t.soundId,
        );
    return n
        ? (0, l.jsx)("span", { className: s()(L.Vs, i), children: h })
        : (0, l.jsx)(T.vN, {
              children: (0, l.jsxs)("button", {
                  type: "button",
                  className: null == r ? L.Vs : L.A,
                  "aria-label": d,
                  onKeyDown: P,
                  onClick: (e) => {
                      (e.stopPropagation(), o?.(), c());
                  },
                  children: [
                      r ?? h,
                      (0, l.jsxs)("span", {
                          className: L.mP,
                          "aria-hidden": "true",
                          children: [
                              (0, l.jsx)("span", { className: L.x3 }),
                              (0, l.jsx)(j.VoiceNormalIcon, { size: "sm", color: "currentColor", className: L.Bp }),
                          ],
                      }),
                  ],
              }),
          });
});
var M = n(270888),
    U = n(130496),
    V = n(768755);
function W(e) {
    let { sounds: t } = e,
        [n, r] = i.useState(0),
        [o, u] = i.useState(null),
        c = i.useRef(null),
        { isFocusing: d, isHoveringOrFocusing: h } = (0, k.A)(c),
        f = i.useRef(null),
        m = (0, I.bG)([N.Ay], () => N.Ay.useReducedMotion),
        p = "rtl" === (0, a.Y)().direction,
        x = t.length >= 2,
        S = t.length > 1,
        E = t.length > 2,
        y = t.length > 0,
        A = y ? n % t.length : 0,
        C = y ? (A + (o ?? 0) + t.length) % t.length : 0,
        T = -1 === o ? C : A,
        j = t[T],
        _ = t[C],
        R = i.useCallback(
            (e) => {
                x && null == o && (m ? r((n) => (n + e + t.length) % t.length) : u(e));
            },
            [x, t.length, o, m],
        ),
        O = i.useCallback(() => {
            null != o && (r(C), u(null));
        }, [o, C]);
    return (i.useEffect(() => {
        var e;
        let t;
        if (null == o) return;
        let n = f.current,
            l = setTimeout(
                O,
                (Number.isFinite(
                    (t = Number.parseFloat((e = null == n ? "" : getComputedStyle(n).getPropertyValue(M.JW)))),
                )
                    ? t * (e.trim().endsWith("ms") ? 1 : 1e3)
                    : 0) + 100,
            ),
            i = (e) => {
                e.target === n && O();
            };
        return (
            n?.addEventListener("animationcancel", i),
            () => {
                (clearTimeout(l), n?.removeEventListener("animationcancel", i));
            }
        );
    }, [o, O]),
    i.useEffect(() => {
        if (m || h || !x || null != o) return;
        let e = setInterval(() => R(1), 3e3);
        return () => clearInterval(e);
    }, [m, h, x, o, R]),
    m && null != o && (r(C), u(null)),
    null == j)
        ? null
        : (0, l.jsxs)("div", {
              ref: c,
              role: "group",
              "aria-roledescription": w.intl.string(U.default.fUfSsZ),
              "aria-label": w.intl.string(U.default.ZDndBD),
              className: s()(V.Dk, { [V.$j]: 1 === o, [V.FC]: -1 === o }),
              onKeyDown: function (e) {
                  x &&
                      (e.key === M.ST || e.key === M.Zh) &&
                      (e.preventDefault(), e.stopPropagation(), R(e.key === (p ? M.Zh : M.ST) ? -1 : 1));
              },
              children: [
                  (0, l.jsx)("div", {
                      className: V.kn,
                      children: (0, l.jsx)(g.K, {
                          "aria-label": w.intl.string(w.t.vgfxaA),
                          variant: "icon-only",
                          size: "sm",
                          icon: b.ChevronSmallLeftIcon,
                          disabled: !x,
                          onKeyDown: P,
                          onClick: () => R(-1),
                      }),
                  }),
                  (0, l.jsx)("div", {
                      className: V.Q6,
                      dir: "ltr",
                      children: (0, l.jsxs)(D, {
                          sound: _,
                          onPreview: O,
                          children: [
                              E
                                  ? (0, l.jsx)("span", {
                                        className: V.u2,
                                        "aria-hidden": "true",
                                        children: (0, l.jsx)(D, {
                                            sound: t[(T + 2) % t.length],
                                            isDecorative: !0,
                                            className: V.N4,
                                        }),
                                    })
                                  : null,
                              S
                                  ? (0, l.jsx)("span", {
                                        className: V.wQ,
                                        "aria-hidden": "true",
                                        children: (0, l.jsx)(D, { sound: t[(T + 1) % t.length], isDecorative: !0 }),
                                    })
                                  : null,
                              (0, l.jsx)("span", {
                                  ref: f,
                                  className: V.ip,
                                  "aria-hidden": "true",
                                  onAnimationEnd: (e) => {
                                      e.target === e.currentTarget && O();
                                  },
                                  children: (0, l.jsx)(D, { sound: j, isDecorative: !0, className: V.ZB }),
                              }),
                          ],
                      }),
                  }),
                  (0, l.jsx)("div", {
                      className: V.K2,
                      children: (0, l.jsx)(g.K, {
                          "aria-label": w.intl.string(w.t.XiOHRX),
                          variant: "icon-only",
                          size: "sm",
                          icon: v.ChevronSmallRightIcon,
                          disabled: !x,
                          onKeyDown: P,
                          onClick: () => R(1),
                      }),
                  }),
                  (0, l.jsx)("div", {
                      className: V.uF,
                      "aria-live": d || m ? "polite" : "off",
                      "aria-atomic": "true",
                      children: w.intl.formatToPlainString(U.default.gi5HMy, {
                          soundName: j.name,
                          position: T + 1,
                          total: t.length,
                      }),
                  }),
              ],
          });
}
var F = n(682901),
    B = n(983622);
function G(e) {
    let { sounds: t, hasNitro: n, onClose: i, onCheckItOutClick: r, onGetNitroClick: I } = e,
        { direction: b } = (0, a.Y)(),
        v = (0, A.GV)(),
        { theme: N } = (0, o.wR)(),
        k = (0, u.q)(N),
        { analyticsLocations: T } = (0, y.Ay)(E.A.PREMIUM_UPSELL);
    return 0 === t.length
        ? null
        : (0, l.jsx)("div", {
              className: B.lm,
              children: (0, l.jsxs)("section", {
                  className: s()(B.vK, { [B.F6]: k }),
                  "aria-labelledby": v,
                  dir: b,
                  children: [
                      (0, l.jsxs)("div", {
                          className: B.Zp,
                          children: [
                              (0, l.jsxs)(c.B, {
                                  gap: 12,
                                  justify: "center",
                                  fullWidth: !1,
                                  className: B.Qs,
                                  children: [
                                      (0, l.jsxs)(c.B, {
                                          gap: 4,
                                          fullWidth: !1,
                                          children: [
                                              (0, l.jsxs)(c.B, {
                                                  direction: "horizontal",
                                                  align: "center",
                                                  wrap: !0,
                                                  gap: 4,
                                                  fullWidth: !1,
                                                  children: [
                                                      (0, l.jsx)(d.NitroWheelIcon, {
                                                          size: "xs",
                                                          color: "var(--icon-default)",
                                                      }),
                                                      (0, l.jsx)(h.D, {
                                                          id: v,
                                                          variant: "heading-xs/semibold",
                                                          color: "text-default",
                                                          children: w.intl.string(U.default.zzXrvT),
                                                      }),
                                                      (0, l.jsx)(f.E, { type: "beta", variant: "primary" }),
                                                  ],
                                              }),
                                              (0, l.jsx)(m.E, {
                                                  variant: "body-sm/medium",
                                                  color: "text-default",
                                                  children: w.intl.format(U.default.codVim, { count: 10 }),
                                              }),
                                          ],
                                      }),
                                      (0, l.jsx)("div", {
                                          children: n
                                              ? (0, l.jsx)(p.$, {
                                                    size: "sm",
                                                    minWidth: 64,
                                                    variant: "secondary",
                                                    text: w.intl.string(U.default["2ChYpV"]),
                                                    onKeyDown: P,
                                                    onClick: r,
                                                })
                                              : (0, l.jsx)(y.f5, {
                                                    value: T,
                                                    children: (0, l.jsx)(C.A, {
                                                        size: "sm",
                                                        minWidth: 64,
                                                        subscriptionTier: F.pe.TIER_2,
                                                        buttonTextOverride: w.intl.string(w.t.hIVbiP),
                                                        onKeyDown: P,
                                                        onClick: I,
                                                    }),
                                                }),
                                      }),
                                  ],
                              }),
                              (0, l.jsx)(W, { sounds: t }),
                          ],
                      }),
                      (0, l.jsx)("div", {
                          className: B.VN,
                          children: (0, l.jsx)(g.K, {
                              "aria-label": w.intl.string(w.t.WAI6xu),
                              icon: x.XXsmallIcon,
                              variant: "icon-only",
                              size: "sm",
                              onKeyDown: P,
                              onClick: i,
                          }),
                      }),
                      (0, l.jsx)(S.c, { gap: 8, className: B.Eb }),
                      (0, l.jsx)("div", { "aria-hidden": !0, className: B.D7 }),
                  ],
              }),
          });
}
var K = n(232212),
    H = n(49999);
function z(e) {
    let { sounds: t, hasNitro: n, markAsDismissed: r, onCheckItOutClick: s, onGetNitroClick: a, onDismissFocus: o } = e,
        u = i.useRef(null),
        c = i.useRef(!1);
    function d(e, t) {
        c.current ||
            ((c.current = !0), u.current?.contains(document.activeElement) === !0 && o(), (0, K.$u)(), r(e), t?.());
    }
    return (0, l.jsx)("div", {
        ref: u,
        children: (0, l.jsx)(G, {
            sounds: t,
            hasNitro: n,
            onClose: () => d(H.i.USER_DISMISS),
            onCheckItOutClick: () => d(H.i.TAKE_ACTION, s),
            onGetNitroClick: () => d(H.i.TAKE_ACTION, a),
        }),
    });
}
