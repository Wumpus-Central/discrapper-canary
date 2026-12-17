n.d(t, { A: () => H });
var i = n(477900),
    l = n(582128),
    s = n(503698),
    r = n.n(s),
    o = n(265872),
    a = n(866665),
    c = n(408278),
    u = n(783977),
    d = n(212245),
    m = n(149468),
    f = n(964404),
    h = n(855986),
    g = n(393001),
    E = n(916099),
    p = n(175841),
    I = n(555704),
    A = n(406810),
    y = n(48507),
    x = n(165862),
    C = n(477782),
    _ = n(140735),
    j = n(554375),
    S = n(817281),
    N = n(4703),
    v = n(121681),
    b = n(7584),
    R = n(690521),
    O = n(627167),
    T = n(652215),
    k = n(698279),
    L = n(522174),
    w = n(146587),
    P = n(549312);
let M = g.A.convert.fromCodePoint("1f44b"),
    D = [
        { order: O.h.DEFAULT, label: w.t.bBvAEH, icon: E.ListBulletsIcon },
        { order: O.h.NEWEST, label: L.default.L7XfA6, icon: p.SparklesIcon },
        { order: O.h.FREQUENT, label: L.default.rt73eS, icon: I.AnalyticsIcon },
        { order: O.h.RECENT, label: L.default["+ARzoH"], icon: A.ClockIcon },
        { order: O.h.ALPHABETICAL, label: L.default.LzorWu, icon: y.LettersIcon },
    ];
function U(e) {
    return R.Ay.getURL(M + e);
}
function G(e) {
    let { surrogate: t } = e;
    return (0, i.jsx)("img", { "aria-hidden": !0, alt: "", className: P.N, src: U(t) });
}
function F(e) {
    return "sticker" === e.type ? k.kx.STICKER : k.kx.EMOJI;
}
function K(e) {
    let { onClose: t, options: n } = e,
        l = "sticker" === n.type || n.showSortOptions,
        s = "emoji" === n.type,
        r = (0, h.bG)([v.Ay], () => v.Ay.diversitySurrogate),
        { location: o } = (0, d.p)(),
        a = F(n),
        c = (0, h.bG)([f.Ay], () => f.Ay.emojiPickerSortOrder);
    return (0, i.jsxs)(x.W, {
        navId: "expression-picker-options",
        onClose: t,
        onSelect: void 0,
        "aria-label": w.intl.string(w.t["+1H47t"]),
        children: [
            l
                ? (0, i.jsx)(C.rX, {
                      label: w.intl.string(w.t.LxVjvJ),
                      children: D.map((e) => {
                          let { order: n, label: l, icon: s } = e;
                          return (0, i.jsx)(
                              C.iD,
                              {
                                  id: `sort-by-${n}`,
                                  group: "expression-sort-order",
                                  label: w.intl.string(l),
                                  leftIcon: s,
                                  leadingAccessory: { type: "icon", icon: s },
                                  checked: c === n,
                                  action: () => {
                                      (t(),
                                          n !== c &&
                                              m.Ay.trackWithMetadata(T.HAw.EXPRESSION_PICKER_SORT_ORDER_CHANGED, {
                                                  location: o,
                                                  from_sort_order: c,
                                                  to_sort_order: n,
                                                  tab: a,
                                              }),
                                          S.Ay.updatedUnsyncedSettings({ emojiPickerSortOrder: n }));
                                  },
                              },
                              n,
                          );
                      }),
                  })
                : null,
            s
                ? (0, i.jsx)(C.rX, {
                      children: (0, i.jsx)(C.Dr, {
                          id: "skin-tone",
                          label: w.intl.string(L.default.Qaxl2i),
                          icon: (0, i.jsx)(G, { surrogate: r }),
                          leadingAccessory: { type: "emoji", src: U(r) },
                          children: ["", ...b.W$].map((e) =>
                              (0, i.jsx)(
                                  C.iD,
                                  {
                                      id: `skin-tone-${"" === e ? "default" : e}`,
                                      group: "emoji-skin-tone",
                                      void_label: (0, i.jsx)(_.A, { children: (0, N.r)(e) }),
                                      leftIcon: (0, i.jsx)(G, { surrogate: e }),
                                      leadingAccessory: { type: "emoji", src: U(e) },
                                      checked: r === e,
                                      action: () => {
                                          (t(), (0, j.dK)(e, "picker_options_menu"));
                                      },
                                  },
                                  e,
                              ),
                          ),
                      }),
                  })
                : null,
        ],
    });
}
var J = n(54939);
function H(e) {
    let { options: t } = e,
        n = l.useRef(null),
        { location: s } = (0, d.p)(),
        h = F(t),
        g = l.useCallback(() => {
            m.Ay.trackWithMetadata(T.HAw.EXPRESSION_PICKER_OPTIONS_MENU_OPENED, {
                location: s,
                tab: h,
                sort_order: f.Ay.emojiPickerSortOrder,
            });
        }, [s, h]);
    return (0, i.jsx)(o.Y, {
        targetElementRef: n,
        position: "bottom",
        align: "right",
        onRequestOpen: g,
        renderPopout: (e) => {
            let { closePopout: n } = e;
            return (0, i.jsx)(K, { onClose: n, options: t });
        },
        children: (e, t) => {
            let { isShown: l } = t;
            return (0, i.jsx)("div", {
                ref: n,
                className: r()(J.FW, { [J.YF]: l }),
                children: (0, i.jsx)(a.m, {
                    text: w.intl.string(w.t["+1H47t"]),
                    position: "top",
                    shouldShow: !l,
                    ariaHidden: !0,
                    children: (0, i.jsx)(c.K, {
                        ...e,
                        icon: u.FiltersHorizontalIcon,
                        variant: "icon-only",
                        size: "sm",
                        "aria-label": w.intl.string(w.t["+1H47t"]),
                        "aria-haspopup": "menu",
                    }),
                }),
            });
        },
    });
}
