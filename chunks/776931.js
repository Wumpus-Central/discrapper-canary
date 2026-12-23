n.d(t, { A: () => ei });
var l,
    i = n(477900),
    r = n(582128),
    s = n(793574),
    a = n(688810),
    o = n(807348),
    u = n(246042),
    c = n(129230),
    d = n(652215),
    h = n(698279);
let f = "nitro_sounds_carousel";
var m = (((l = {}).INITIAL = "initial"), (l.AUTO = "auto"), (l.MANUAL = "manual"), l),
    p = n(503698),
    g = n.n(p),
    x = n(677654),
    S = n(38021),
    E = n(366010),
    y = n(331322),
    A = n(403581),
    C = n(534514),
    I = n(805251),
    b = n(834730),
    N = n(43990),
    v = n(408278),
    T = n(342917),
    k = n(404778),
    _ = n(915089),
    j = n(465794),
    R = n(855986),
    O = n(921853),
    P = n(320448),
    L = n(775602),
    w = n(713517),
    D = n(559106),
    M = n(983851),
    U = n(565645),
    V = n(465351),
    F = n(792348),
    W = n(967198),
    B = n(650583);
function G(e) {
    (e.key === B.dh.ENTER || e.key === B.dh.SPACE) && e.stopPropagation();
}
var K = n(146587),
    H = n(958623);
let z = r.memo(function (e) {
    let { sound: t, isDecorative: n = !1, className: l, children: r, onPreview: s } = e,
        { direction: o } = (0, x.Y)(),
        { previewSound: u } = (0, F.A)(t, null),
        { analyticsLocations: c } = (0, a.Ay)(),
        d = K.intl.formatToPlainString(K.t["/8fYO5"], { emojiName: t.emojiName, soundName: t.name }),
        h = (0, i.jsxs)(
            "span",
            {
                className: H.Us,
                dir: o,
                children: [
                    (0, i.jsx)("span", {
                        className: H.aP,
                        "aria-hidden": "true",
                        children: (0, i.jsx)(U.A, {
                            emojiId: t.emojiId,
                            emojiName: t.emojiName ?? "\uD83D\uDD0A",
                            shouldAnimate: !1,
                            size: "jumbo",
                        }),
                    }),
                    (0, i.jsx)(b.E, {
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
        ? (0, i.jsx)("span", { className: g()(H.Vs, l), children: h })
        : (0, i.jsx)(D.vN, {
              children: (0, i.jsxs)("button", {
                  type: "button",
                  className: null == r ? H.Vs : H.A,
                  "aria-label": d,
                  onKeyDown: G,
                  onClick: (e) => {
                      (e.stopPropagation(),
                          s?.(),
                          (0, V.A)({ sound: t, channel: null, location_stack: c, location_guild_id: W.A.getGuildId() }),
                          u());
                  },
                  children: [
                      r ?? h,
                      (0, i.jsxs)("span", {
                          className: H.mP,
                          "aria-hidden": "true",
                          children: [
                              (0, i.jsx)("span", { className: H.x3 }),
                              (0, i.jsx)(M.VoiceNormalIcon, { size: "sm", color: "currentColor", className: H.Bp }),
                          ],
                      }),
                  ],
              }),
          });
});
var q = n(270888),
    Q = n(588484),
    $ = n(768755);
function Z(e) {
    let { sounds: t } = e,
        [n, l] = r.useState(0),
        [s, o] = r.useState(null),
        u = r.useRef(null),
        { isFocusing: h, isHoveringOrFocusing: p } = (0, w.A)(u),
        S = r.useRef(null),
        E = (0, R.bG)([L.Ay], () => L.Ay.useReducedMotion),
        y = "rtl" === (0, x.Y)().direction,
        { analyticsLocations: A } = (0, a.Ay)(),
        C = r.useRef(m.INITIAL),
        I = r.useRef(null),
        b = t.length >= 2,
        N = t.length > 1,
        T = t.length > 2,
        k = t.length > 0,
        _ = k ? n % t.length : 0,
        j = k ? (_ + (s ?? 0) + t.length) % t.length : 0,
        D = -1 === s ? j : _,
        M = t[D],
        U = t[j],
        V = t[_],
        F = r.useCallback(
            (e, n) => !!b && null == s && ((C.current = n), E ? l((n) => (n + e + t.length) % t.length) : o(e), !0),
            [b, t.length, s, E],
        );
    function W(e) {
        let n = (_ + e + t.length) % t.length;
        null != V &&
            F(e, m.MANUAL) &&
            (function (e) {
                let {
                    currentSound: t,
                    currentSlideIndex: n,
                    nextSound: l,
                    nextSlideIndex: i,
                    analyticsLocations: r,
                } = e;
                c.default.track(d.HAw.SLIDE_CAROUSEL_PAGINATION_CLICKED, {
                    carousel_id: f,
                    current_slide_id: t.soundId,
                    next_slide_id: l?.soundId,
                    current_slide_index: n,
                    next_slide_index: i,
                    location_stack: r,
                });
            })({ currentSound: V, currentSlideIndex: _, nextSound: t[n], nextSlideIndex: n, analyticsLocations: A });
    }
    r.useEffect(() => {
        let e = C.current;
        null != V &&
            null != e &&
            I.current !== _ &&
            ((C.current = null),
            (I.current = _),
            (function (e) {
                let { sound: t, slideIndex: n, advanceType: l, analyticsLocations: i } = e;
                c.default.track(d.HAw.SLIDE_CAROUSEL_ITEM_VIEWED, {
                    carousel_id: f,
                    slide_id: t.soundId,
                    slide_index: n,
                    advance_type: l,
                    location_stack: i,
                });
            })({ sound: V, slideIndex: _, advanceType: e, analyticsLocations: A }));
    }, [_, V, A]);
    let B = r.useCallback(() => {
        null != s && (l(j), o(null));
    }, [s, j]);
    return (r.useEffect(() => {
        var e;
        let t;
        if (null == s) return;
        let n = S.current,
            l = setTimeout(
                B,
                (Number.isFinite(
                    (t = Number.parseFloat((e = null == n ? "" : getComputedStyle(n).getPropertyValue(q.JW)))),
                )
                    ? t * (e.trim().endsWith("ms") ? 1 : 1e3)
                    : 0) + 100,
            ),
            i = (e) => {
                e.target === n && B();
            };
        return (
            n?.addEventListener("animationcancel", i),
            () => {
                (clearTimeout(l), n?.removeEventListener("animationcancel", i));
            }
        );
    }, [s, B]),
    r.useEffect(() => {
        if (E || p || !b || null != s) return;
        let e = setInterval(() => F(1, m.AUTO), 3e3);
        return () => clearInterval(e);
    }, [E, p, b, s, F]),
    E && null != s && (l(j), o(null)),
    null == M)
        ? null
        : (0, i.jsxs)("div", {
              ref: u,
              role: "group",
              "aria-roledescription": K.intl.string(Q.default.fUfSsZ),
              "aria-label": K.intl.string(Q.default.ZDndBD),
              className: g()($.Dk, { [$.$j]: 1 === s, [$.FC]: -1 === s }),
              onKeyDown: function (e) {
                  b &&
                      (e.key === q.ST || e.key === q.Zh) &&
                      (e.preventDefault(), e.stopPropagation(), W(e.key === (y ? q.Zh : q.ST) ? -1 : 1));
              },
              children: [
                  (0, i.jsx)("div", {
                      className: $.kn,
                      children: (0, i.jsx)(v.K, {
                          "aria-label": K.intl.string(K.t.vgfxaA),
                          variant: "icon-only",
                          size: "sm",
                          icon: O.ChevronSmallLeftIcon,
                          disabled: !b,
                          onKeyDown: G,
                          onClick: () => W(-1),
                      }),
                  }),
                  (0, i.jsx)("div", {
                      className: $.Q6,
                      dir: "ltr",
                      children: (0, i.jsxs)(z, {
                          sound: U,
                          onPreview: B,
                          children: [
                              T
                                  ? (0, i.jsx)("span", {
                                        className: $.u2,
                                        "aria-hidden": "true",
                                        children: (0, i.jsx)(z, {
                                            sound: t[(D + 2) % t.length],
                                            isDecorative: !0,
                                            className: $.N4,
                                        }),
                                    })
                                  : null,
                              N
                                  ? (0, i.jsx)("span", {
                                        className: $.wQ,
                                        "aria-hidden": "true",
                                        children: (0, i.jsx)(z, { sound: t[(D + 1) % t.length], isDecorative: !0 }),
                                    })
                                  : null,
                              (0, i.jsx)("span", {
                                  ref: S,
                                  className: $.ip,
                                  "aria-hidden": "true",
                                  onAnimationEnd: (e) => {
                                      e.target === e.currentTarget && B();
                                  },
                                  children: (0, i.jsx)(z, { sound: M, isDecorative: !0, className: $.ZB }),
                              }),
                          ],
                      }),
                  }),
                  (0, i.jsx)("div", {
                      className: $.K2,
                      children: (0, i.jsx)(v.K, {
                          "aria-label": K.intl.string(K.t.XiOHRX),
                          variant: "icon-only",
                          size: "sm",
                          icon: P.ChevronSmallRightIcon,
                          disabled: !b,
                          onKeyDown: G,
                          onClick: () => W(1),
                      }),
                  }),
                  (0, i.jsx)("div", {
                      className: $.uF,
                      "aria-live": h || E ? "polite" : "off",
                      "aria-atomic": "true",
                      children: K.intl.formatToPlainString(Q.default.gi5HMy, {
                          soundName: M.name,
                          position: D + 1,
                          total: t.length,
                      }),
                  }),
              ],
          });
}
var X = n(682901),
    Y = n(983622);
let J = { section: d.JJy.SOUNDBOARD_NITRO_SOUNDS_CAROUSEL };
function ee(e) {
    let { sounds: t, hasNitro: n, onClose: l, onCheckItOutClick: r, onGetNitroClick: o } = e,
        { direction: u } = (0, x.Y)(),
        c = (0, _.GV)(),
        { theme: d } = (0, S.wR)(),
        h = (0, E.q)(d),
        { analyticsLocations: f } = (0, a.Ay)(s.A.PREMIUM_UPSELL);
    return 0 === t.length
        ? null
        : (0, i.jsx)("div", {
              className: Y.lm,
              children: (0, i.jsxs)("section", {
                  className: g()(Y.vK, { [Y.F6]: h }),
                  "aria-labelledby": c,
                  dir: u,
                  children: [
                      (0, i.jsxs)("div", {
                          className: Y.Zp,
                          children: [
                              (0, i.jsxs)(y.B, {
                                  gap: 12,
                                  justify: "center",
                                  fullWidth: !1,
                                  className: Y.Qs,
                                  children: [
                                      (0, i.jsxs)(y.B, {
                                          gap: 4,
                                          fullWidth: !1,
                                          children: [
                                              (0, i.jsxs)(y.B, {
                                                  direction: "horizontal",
                                                  align: "center",
                                                  wrap: !0,
                                                  gap: 4,
                                                  fullWidth: !1,
                                                  children: [
                                                      (0, i.jsx)(A.NitroWheelIcon, {
                                                          size: "xs",
                                                          color: "var(--icon-default)",
                                                      }),
                                                      (0, i.jsx)(C.D, {
                                                          id: c,
                                                          variant: "heading-xs/semibold",
                                                          color: "text-default",
                                                          children: K.intl.string(Q.default.zzXrvT),
                                                      }),
                                                      (0, i.jsx)(I.E, { type: "beta", variant: "primary" }),
                                                  ],
                                              }),
                                              (0, i.jsx)(b.E, {
                                                  variant: "body-sm/medium",
                                                  color: "text-default",
                                                  children: K.intl.format(Q.default.codVim, { count: 10 }),
                                              }),
                                          ],
                                      }),
                                      (0, i.jsx)("div", {
                                          children: n
                                              ? (0, i.jsx)(N.$, {
                                                    size: "sm",
                                                    minWidth: 64,
                                                    variant: "secondary",
                                                    text: K.intl.string(Q.default["2ChYpV"]),
                                                    onKeyDown: G,
                                                    onClick: r,
                                                })
                                              : (0, i.jsx)(a.f5, {
                                                    value: f,
                                                    children: (0, i.jsx)(j.A, {
                                                        size: "sm",
                                                        minWidth: 64,
                                                        subscriptionTier: X.pe.TIER_2,
                                                        buttonTextOverride: K.intl.string(K.t.hIVbiP),
                                                        premiumModalAnalyticsLocation: J,
                                                        onKeyDown: G,
                                                        onClick: o,
                                                    }),
                                                }),
                                      }),
                                  ],
                              }),
                              (0, i.jsx)(Z, { sounds: t }),
                          ],
                      }),
                      (0, i.jsx)("div", {
                          className: Y.VN,
                          children: (0, i.jsx)(v.K, {
                              "aria-label": K.intl.string(K.t.WAI6xu),
                              icon: T.XXsmallIcon,
                              variant: "icon-only",
                              size: "sm",
                              onKeyDown: G,
                              onClick: l,
                          }),
                      }),
                      (0, i.jsx)(k.c, { gap: 8, className: Y.Eb }),
                      (0, i.jsx)("div", { "aria-hidden": !0, className: Y.D7 }),
                  ],
              }),
          });
}
var et = n(21234),
    en = n(232212),
    el = n(49999);
function ei(e) {
    let { sounds: t, hasNitro: n, guildId: l, markAsDismissed: f, onCheckItOutClick: m, onDismissFocus: p } = e,
        { analyticsLocations: g } = (0, a.Ay)(s.A.SOUNDBOARD_NITRO_SOUNDS_CAROUSEL),
        x = r.useRef(null),
        S = r.useRef(!1);
    function E(e, t) {
        S.current ||
            ((S.current = !0), x.current?.contains(document.activeElement) === !0 && p(), (0, en.$u)(), f(e), t?.());
    }
    function y() {
        (!(function (e) {
            let { guildId: t, soundsCount: n } = e;
            c.default.track(d.HAw.EXPRESSION_PICKER_CATEGORY_SELECTED, {
                location: { page: d.liQ.SOUNDBOARD_POPOUT, section: d.JJy.SOUNDBOARD_NITRO_SOUNDS_CAROUSEL },
                guild_id: t,
                num_expressions: n,
                tab: h.kx.SOUNDBOARD,
                sticker_pack_id: null,
                pack_id: null,
                section: (0, u.A)(o.Cx.NITRO_PREMIUM),
            });
        })({ guildId: l, soundsCount: t.length }),
            m());
    }
    return (0, i.jsx)(a.f5, {
        value: g,
        children: (0, i.jsx)("div", {
            ref: x,
            children: (0, i.jsx)(ee, {
                sounds: t,
                hasNitro: n,
                onClose: () => E(el.i.USER_DISMISS),
                onCheckItOutClick: () => E(el.i.TAKE_ACTION, y),
                onGetNitroClick: () => E(el.i.TAKE_ACTION, () => (0, et.WV)(g)),
            }),
        }),
    });
}
