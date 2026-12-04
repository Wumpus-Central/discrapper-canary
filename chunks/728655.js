n.d(t, { A: () => k });
var i = n(477900),
    s = n(582128),
    l = n(265872),
    r = n(866665),
    a = n(408278),
    o = n(783977),
    c = n(855986),
    u = n(393001),
    d = n(916099),
    m = n(175841),
    f = n(555704),
    g = n(406810),
    h = n(48507),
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
    T = [
        { order: C.h.DEFAULT, label: b.t.bBvAEH, icon: d.ListBulletsIcon },
        { order: C.h.NEWEST, label: S.default.L7XfA6, icon: m.SparklesIcon },
        { order: C.h.FREQUENT, label: S.default.rt73eS, icon: f.AnalyticsIcon },
        { order: C.h.RECENT, label: S.default["+ARzoH"], icon: g.ClockIcon },
        { order: C.h.ALPHABETICAL, label: S.default.LzorWu, icon: h.LettersIcon },
    ];
function R(e) {
    return N.Ay.getURL(O + e);
}
function L(e) {
    let { surrogate: t } = e;
    return (0, i.jsx)("img", { "aria-hidden": !0, alt: "", className: v.N, src: R(t) });
}
function P(e) {
    let { onClose: t, options: n } = e,
        s = "sticker" === n.type || n.showSortOptions,
        l = "emoji" === n.type,
        r = (0, c.bG)([x.Ay], () => x.Ay.diversitySurrogate),
        a = (0, c.bG)([j.Ay], () => j.Ay.emojiPickerSortOrder);
    return (0, i.jsx)(E.W, {
        navId: "expression-picker-options",
        onClose: t,
        onSelect: void 0,
        "aria-label": b.intl.string(b.t["+1H47t"]),
        children: (0, i.jsxs)(I.rX, {
            children: [
                s
                    ? (0, i.jsx)(I.Dr, {
                          id: "sort-by",
                          label: b.intl.string(b.t.LxVjvJ),
                          children: T.map((e) => {
                              let { order: n, label: s, icon: l } = e;
                              return (0, i.jsx)(
                                  I.iD,
                                  {
                                      id: `sort-by-${n}`,
                                      group: "expression-sort-order",
                                      label: b.intl.string(s),
                                      leftIcon: l,
                                      leadingAccessory: { type: "icon", icon: l },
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
                l
                    ? (0, i.jsx)(I.Dr, {
                          id: "skin-tone",
                          label: b.intl.string(S.default.Qaxl2i),
                          icon: (0, i.jsx)(L, { surrogate: r }),
                          leadingAccessory: { type: "emoji", src: R(r) },
                          children: ["", ..._.W$].map((e) =>
                              (0, i.jsx)(
                                  I.iD,
                                  {
                                      id: `skin-tone-${"" === e ? "default" : e}`,
                                      group: "emoji-skin-tone",
                                      label: (0, y.r)(e),
                                      leftIcon: (0, i.jsx)(L, { surrogate: e }),
                                      leadingAccessory: { type: "emoji", src: R(e) },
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
function k(e) {
    let { options: t } = e,
        n = s.useRef(null);
    return (0, i.jsx)(l.Y, {
        targetElementRef: n,
        position: "bottom",
        align: "right",
        renderPopout: (e) => {
            let { closePopout: n } = e;
            return (0, i.jsx)(P, { onClose: n, options: t });
        },
        children: (e, t) => {
            let { isShown: s } = t;
            return (0, i.jsx)("div", {
                ref: n,
                children: (0, i.jsx)(r.m, {
                    text: b.intl.string(b.t["+1H47t"]),
                    shouldShow: !s,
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
