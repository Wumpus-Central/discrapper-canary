n.d(t, { A: () => F });
var i = n(477900),
    l = n(582128),
    s = n(265872),
    r = n(783977),
    o = n(212245),
    a = n(149468),
    c = n(58736),
    u = n(964404),
    d = n(855986),
    m = n(393001),
    f = n(916099),
    h = n(175841),
    g = n(555704),
    E = n(406810),
    p = n(48507),
    I = n(165862),
    A = n(477782),
    y = n(140735),
    x = n(554375),
    _ = n(817281),
    j = n(4703),
    C = n(121681),
    N = n(7584),
    S = n(690521),
    v = n(627167),
    b = n(652215),
    R = n(698279),
    O = n(522174),
    T = n(792996),
    k = n(549312);
let w = m.A.convert.fromCodePoint("1f44b"),
    L = [
        { order: v.h.DEFAULT, label: T.t.bBvAEH, icon: f.ListBulletsIcon },
        { order: v.h.NEWEST, label: O.default.L7XfA6, icon: h.SparklesIcon },
        { order: v.h.FREQUENT, label: O.default.rt73eS, icon: g.AnalyticsIcon },
        { order: v.h.RECENT, label: O.default["+ARzoH"], icon: E.ClockIcon },
        { order: v.h.ALPHABETICAL, label: O.default.LzorWu, icon: p.LettersIcon },
    ];
function P(e) {
    return S.Ay.getURL(w + e);
}
function M(e) {
    let { surrogate: t } = e;
    return (0, i.jsx)("img", { "aria-hidden": !0, alt: "", className: k.N, src: P(t) });
}
function D(e) {
    return "sticker" === e.type ? R.kx.STICKER : R.kx.EMOJI;
}
function U(e) {
    let { onClose: t, options: n } = e,
        l = "sticker" === n.type || n.showSortOptions,
        s = "emoji" === n.type,
        r = (0, d.bG)([C.Ay], () => C.Ay.diversitySurrogate),
        { location: c } = (0, o.p)(),
        m = D(n),
        f = (0, d.bG)([u.Ay], () => u.Ay.emojiPickerSortOrder);
    return (0, i.jsxs)(I.W, {
        navId: "expression-picker-options",
        onClose: t,
        onSelect: void 0,
        "aria-label": T.intl.string(T.t["+1H47t"]),
        children: [
            l
                ? (0, i.jsx)(A.rX, {
                      label: T.intl.string(T.t.LxVjvJ),
                      children: L.map((e) => {
                          let { order: n, label: l, icon: s } = e;
                          return (0, i.jsx)(
                              A.iD,
                              {
                                  id: `sort-by-${n}`,
                                  group: "expression-sort-order",
                                  label: T.intl.string(l),
                                  leftIcon: s,
                                  leadingAccessory: { type: "icon", icon: s },
                                  checked: f === n,
                                  action: () => {
                                      (t(),
                                          n !== f &&
                                              a.Ay.trackWithMetadata(b.HAw.EXPRESSION_PICKER_SORT_ORDER_CHANGED, {
                                                  location: c,
                                                  from_sort_order: f,
                                                  to_sort_order: n,
                                                  tab: m,
                                              }),
                                          _.Ay.updatedUnsyncedSettings({ emojiPickerSortOrder: n }));
                                  },
                              },
                              n,
                          );
                      }),
                  })
                : null,
            s
                ? (0, i.jsx)(A.rX, {
                      children: (0, i.jsx)(A.Dr, {
                          id: "skin-tone",
                          void_label: (0, i.jsx)(y.A, {
                              children: T.intl.formatToPlainString(T.t["2SfnMp"], { skinTone: (0, j.r)(r) }),
                          }),
                          icon: (0, i.jsx)(M, { surrogate: r }),
                          leadingAccessory: { type: "emoji", src: P(r) },
                          children: ["", ...N.W$].map((e) =>
                              (0, i.jsx)(
                                  A.iD,
                                  {
                                      id: `skin-tone-${"" === e ? "default" : e}`,
                                      group: "emoji-skin-tone",
                                      void_label: (0, i.jsx)(y.A, { children: (0, j.r)(e) }),
                                      leftIcon: (0, i.jsx)(M, { surrogate: e }),
                                      leadingAccessory: { type: "emoji", src: P(e) },
                                      checked: r === e,
                                      action: () => {
                                          (t(), (0, x.dK)(e, "picker_options_menu"));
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
var G = n(54939);
function F(e) {
    let { options: t } = e,
        n = l.useRef(null),
        { location: d } = (0, o.p)(),
        m = D(t),
        f = l.useCallback(() => {
            a.Ay.trackWithMetadata(b.HAw.EXPRESSION_PICKER_OPTIONS_MENU_OPENED, {
                location: d,
                tab: m,
                sort_order: u.Ay.emojiPickerSortOrder,
            });
        }, [d, m]);
    return (0, i.jsx)(s.Y, {
        targetElementRef: n,
        position: "bottom",
        align: "right",
        onRequestOpen: f,
        renderPopout: (e) => {
            let { closePopout: n } = e;
            return (0, i.jsx)(U, { onClose: n, options: t });
        },
        children: (e, t) => {
            let { isShown: l } = t;
            return (0, i.jsx)("div", {
                ref: n,
                children: (0, i.jsx)(c.Ay.Icon, {
                    icon: r.FiltersHorizontalIcon,
                    onClick: e.onClick,
                    tooltip: T.intl.string(T.t["+1H47t"]),
                    tooltipPosition: "top",
                    tooltipDisabled: l,
                    selected: l,
                    className: l ? G.w : void 0,
                    "aria-haspopup": "menu",
                    "aria-expanded": e["aria-expanded"],
                }),
            });
        },
    });
}
