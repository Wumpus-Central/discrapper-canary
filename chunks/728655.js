n.d(t, { A: () => P });
var i = n(477900),
    l = n(582128),
    s = n(265872),
    r = n(866665),
    a = n(408278),
    o = n(783977),
    c = n(855986),
    u = n(393001),
    d = n(916099),
    m = n(175841),
    f = n(555704),
    h = n(406810),
    g = n(48507),
    E = n(165862),
    I = n(477782),
    p = n(554375),
    A = n(817281),
    y = n(4703),
    x = n(121681),
    _ = n(7584),
    j = n(964404),
    N = n(690521),
    C = n(627167),
    S = n(522174),
    b = n(792996),
    v = n(549312);
let O = u.A.convert.fromCodePoint("1f44b"),
    R = [
        { order: C.h.DEFAULT, label: b.t.bBvAEH, icon: d.ListBulletsIcon },
        { order: C.h.NEWEST, label: S.default.L7XfA6, icon: m.SparklesIcon },
        { order: C.h.FREQUENT, label: S.default.rt73eS, icon: f.AnalyticsIcon },
        { order: C.h.RECENT, label: S.default["+ARzoH"], icon: h.ClockIcon },
        { order: C.h.ALPHABETICAL, label: S.default.LzorWu, icon: g.LettersIcon },
    ];
function T(e) {
    return N.Ay.getURL(O + e);
}
function L(e) {
    let { surrogate: t } = e;
    return (0, i.jsx)("img", { "aria-hidden": !0, alt: "", className: v.N, src: T(t) });
}
function k(e) {
    let { onClose: t, options: n } = e,
        l = "sticker" === n.type || n.showSortOptions,
        s = "emoji" === n.type,
        r = (0, c.bG)([x.Ay], () => x.Ay.diversitySurrogate),
        a = (0, c.bG)([j.Ay], () => j.Ay.emojiPickerSortOrder);
    return (0, i.jsx)(E.W, {
        navId: "expression-picker-options",
        onClose: t,
        onSelect: void 0,
        "aria-label": b.intl.string(b.t["+1H47t"]),
        children: (0, i.jsxs)(I.rX, {
            children: [
                l
                    ? (0, i.jsx)(I.Dr, {
                          id: "sort-by",
                          label: b.intl.string(b.t.LxVjvJ),
                          children: R.map((e) => {
                              let { order: n, label: l, icon: s } = e;
                              return (0, i.jsx)(
                                  I.iD,
                                  {
                                      id: `sort-by-${n}`,
                                      group: "expression-sort-order",
                                      label: b.intl.string(l),
                                      leftIcon: s,
                                      leadingAccessory: { type: "icon", icon: s },
                                      checked: a === n,
                                      action: () => {
                                          (t(), A.Ay.updatedUnsyncedSettings({ emojiPickerSortOrder: n }));
                                      },
                                  },
                                  n,
                              );
                          }),
                      })
                    : null,
                s
                    ? (0, i.jsx)(I.Dr, {
                          id: "skin-tone",
                          label: b.intl.string(S.default.Qaxl2i),
                          icon: (0, i.jsx)(L, { surrogate: r }),
                          leadingAccessory: { type: "emoji", src: T(r) },
                          children: ["", ..._.W$].map((e) =>
                              (0, i.jsx)(
                                  I.iD,
                                  {
                                      id: `skin-tone-${"" === e ? "default" : e}`,
                                      group: "emoji-skin-tone",
                                      label: (0, y.r)(e),
                                      leftIcon: (0, i.jsx)(L, { surrogate: e }),
                                      leadingAccessory: { type: "emoji", src: T(e) },
                                      checked: r === e,
                                      action: () => {
                                          (t(), (0, p.dK)(e));
                                      },
                                  },
                                  e,
                              ),
                          ),
                      })
                    : null,
            ],
        }),
    });
}
function P(e) {
    let { options: t } = e,
        n = l.useRef(null);
    return (0, i.jsx)(s.Y, {
        targetElementRef: n,
        position: "bottom",
        align: "right",
        renderPopout: (e) => {
            let { closePopout: n } = e;
            return (0, i.jsx)(k, { onClose: n, options: t });
        },
        children: (e, t) => {
            let { isShown: l } = t;
            return (0, i.jsx)("div", {
                ref: n,
                children: (0, i.jsx)(r.m, {
                    text: b.intl.string(b.t["+1H47t"]),
                    shouldShow: !l,
                    ariaHidden: !0,
                    children: (0, i.jsx)(a.K, {
                        ...e,
                        icon: o.FiltersHorizontalIcon,
                        variant: "icon-only",
                        size: "sm",
                        "aria-label": b.intl.string(b.t["+1H47t"]),
                        "aria-haspopup": "menu",
                    }),
                }),
            });
        },
    });
}
