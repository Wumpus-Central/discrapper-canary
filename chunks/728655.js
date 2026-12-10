n.d(t, { A: () => K });
var i = n(477900),
    l = n(582128),
    s = n(265872),
    r = n(866665),
    o = n(408278),
    a = n(783977),
    c = n(212245),
    u = n(149468),
    d = n(964404),
    m = n(855986),
    f = n(393001),
    h = n(916099),
    g = n(175841),
    E = n(555704),
    p = n(406810),
    I = n(48507),
    A = n(165862),
    y = n(477782),
    x = n(140735),
    _ = n(554375),
    j = n(817281),
    C = n(4703),
    N = n(121681),
    S = n(7584),
    v = n(690521),
    b = n(627167),
    R = n(652215),
    O = n(698279),
    T = n(522174),
    k = n(792996),
    w = n(549312);
let L = f.A.convert.fromCodePoint("1f44b"),
    P = [
        { order: b.h.DEFAULT, label: k.t.bBvAEH, icon: h.ListBulletsIcon },
        { order: b.h.NEWEST, label: T.default.L7XfA6, icon: g.SparklesIcon },
        { order: b.h.FREQUENT, label: T.default.rt73eS, icon: E.AnalyticsIcon },
        { order: b.h.RECENT, label: T.default["+ARzoH"], icon: p.ClockIcon },
        { order: b.h.ALPHABETICAL, label: T.default.LzorWu, icon: I.LettersIcon },
    ];
function M(e) {
    return v.Ay.getURL(L + e);
}
function D(e) {
    let { surrogate: t } = e;
    return (0, i.jsx)("img", { "aria-hidden": !0, alt: "", className: w.N, src: M(t) });
}
function U(e) {
    return "sticker" === e.type ? O.kx.STICKER : O.kx.EMOJI;
}
function G(e) {
    let { onClose: t, options: n } = e,
        l = "sticker" === n.type || n.showSortOptions,
        s = "emoji" === n.type,
        r = (0, m.bG)([N.Ay], () => N.Ay.diversitySurrogate),
        { location: o } = (0, c.p)(),
        a = U(n),
        f = (0, m.bG)([d.Ay], () => d.Ay.emojiPickerSortOrder);
    return (0, i.jsxs)(A.W, {
        navId: "expression-picker-options",
        onClose: t,
        onSelect: void 0,
        "aria-label": k.intl.string(k.t["+1H47t"]),
        children: [
            l
                ? (0, i.jsx)(y.rX, {
                      label: k.intl.string(k.t.LxVjvJ),
                      children: P.map((e) => {
                          let { order: n, label: l, icon: s } = e;
                          return (0, i.jsx)(
                              y.iD,
                              {
                                  id: `sort-by-${n}`,
                                  group: "expression-sort-order",
                                  label: k.intl.string(l),
                                  leftIcon: s,
                                  leadingAccessory: { type: "icon", icon: s },
                                  checked: f === n,
                                  action: () => {
                                      (t(),
                                          n !== f &&
                                              u.Ay.trackWithMetadata(R.HAw.EXPRESSION_PICKER_SORT_ORDER_CHANGED, {
                                                  location: o,
                                                  from_sort_order: f,
                                                  to_sort_order: n,
                                                  tab: a,
                                              }),
                                          j.Ay.updatedUnsyncedSettings({ emojiPickerSortOrder: n }));
                                  },
                              },
                              n,
                          );
                      }),
                  })
                : null,
            s
                ? (0, i.jsx)(y.rX, {
                      children: (0, i.jsx)(y.Dr, {
                          id: "skin-tone",
                          label: k.intl.string(T.default.Qaxl2i),
                          icon: (0, i.jsx)(D, { surrogate: r }),
                          leadingAccessory: { type: "emoji", src: M(r) },
                          children: ["", ...S.W$].map((e) =>
                              (0, i.jsx)(
                                  y.iD,
                                  {
                                      id: `skin-tone-${"" === e ? "default" : e}`,
                                      group: "emoji-skin-tone",
                                      void_label: (0, i.jsx)(x.A, { children: (0, C.r)(e) }),
                                      leftIcon: (0, i.jsx)(D, { surrogate: e }),
                                      leadingAccessory: { type: "emoji", src: M(e) },
                                      checked: r === e,
                                      action: () => {
                                          (t(), (0, _.dK)(e, "picker_options_menu"));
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
var F = n(54939);
function K(e) {
    let { options: t } = e,
        n = l.useRef(null),
        { location: m } = (0, c.p)(),
        f = U(t),
        h = l.useCallback(() => {
            u.Ay.trackWithMetadata(R.HAw.EXPRESSION_PICKER_OPTIONS_MENU_OPENED, {
                location: m,
                tab: f,
                sort_order: d.Ay.emojiPickerSortOrder,
            });
        }, [m, f]);
    return (0, i.jsx)(s.Y, {
        targetElementRef: n,
        position: "bottom",
        align: "right",
        onRequestOpen: h,
        renderPopout: (e) => {
            let { closePopout: n } = e;
            return (0, i.jsx)(G, { onClose: n, options: t });
        },
        children: (e, t) => {
            let { isShown: l } = t;
            return (0, i.jsx)("div", {
                ref: n,
                className: F.F,
                children: (0, i.jsx)(r.m, {
                    text: k.intl.string(k.t["+1H47t"]),
                    position: "top",
                    shouldShow: !l,
                    ariaHidden: !0,
                    children: (0, i.jsx)(o.K, {
                        ...e,
                        icon: a.FiltersHorizontalIcon,
                        variant: "icon-only",
                        size: "sm",
                        "aria-label": k.intl.string(k.t["+1H47t"]),
                        "aria-haspopup": "menu",
                    }),
                }),
            });
        },
    });
}
