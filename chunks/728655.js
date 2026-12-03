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
    E = n(406810),
    h = n(48507),
    g = n(165862),
    I = n(477782),
    p = n(554375),
    A = n(817281),
    _ = n(4703),
    y = n(121681),
    x = n(7584),
    N = n(964404),
    j = n(690521),
    C = n(627167),
    S = n(522174),
    v = n(792996),
    b = n(549312);
let O = u.A.convert.fromCodePoint("1f44b"),
    T = [
        { order: C.h.DEFAULT, label: v.t.bBvAEH, icon: d.ListBulletsIcon },
        { order: C.h.NEWEST, label: S.default.L7XfA6, icon: m.SparklesIcon },
        { order: C.h.FREQUENT, label: S.default.rt73eS, icon: f.AnalyticsIcon },
        { order: C.h.RECENT, label: S.default["+ARzoH"], icon: E.ClockIcon },
        { order: C.h.ALPHABETICAL, label: S.default.LzorWu, icon: h.LettersIcon },
    ];
function R(e) {
    return j.Ay.getURL(O + e);
}
function L(e) {
    let { surrogate: t } = e;
    return (0, i.jsx)("img", { "aria-hidden": !0, alt: "", className: b.N, src: R(t) });
}
function P(e) {
    let { onClose: t, options: n } = e,
        s = "sticker" === n.type || n.showSortOptions,
        l = "emoji" === n.type,
        r = (0, c.bG)([y.Ay], () => y.Ay.diversitySurrogate),
        a = (0, c.bG)([N.Ay], () => N.Ay.emojiPickerSortOrder);
    return (0, i.jsx)(g.W, {
        navId: "expression-picker-options",
        onClose: t,
        onSelect: void 0,
        "aria-label": v.intl.string(v.t["+1H47t"]),
        children: (0, i.jsxs)(I.rX, {
            children: [
                s
                    ? (0, i.jsx)(I.Dr, {
                          id: "sort-by",
                          label: v.intl.string(v.t.LxVjvJ),
                          children: T.map((e) => {
                              let { order: n, label: s, icon: l } = e;
                              return (0, i.jsx)(
                                  I.iD,
                                  {
                                      id: `sort-by-${n}`,
                                      group: "expression-sort-order",
                                      label: v.intl.string(s),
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
                          label: v.intl.string(S.default.Qaxl2i),
                          icon: (0, i.jsx)(L, { surrogate: r }),
                          leadingAccessory: { type: "emoji", src: R(r) },
                          children: ["", ...x.W$].map((e) =>
                              (0, i.jsx)(
                                  I.iD,
                                  {
                                      id: `skin-tone-${"" === e ? "default" : e}`,
                                      group: "emoji-skin-tone",
                                      label: (0, _.r)(e),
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
                    text: v.intl.string(v.t["+1H47t"]),
                    shouldShow: !s,
                    ariaHidden: !0,
                    children: (0, i.jsx)(a.K, {
                        ...e,
                        icon: o.FiltersHorizontalIcon,
                        variant: "icon-only",
                        size: "sm",
                        "aria-label": v.intl.string(v.t["+1H47t"]),
                        "aria-haspopup": "menu",
                    }),
                }),
            });
        },
    });
}
