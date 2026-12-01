i.d(t, { A: () => k });
var n = i(477900),
    l = i(582128),
    s = i(265872),
    o = i(866665),
    r = i(408278),
    a = i(783977),
    c = i(855986),
    u = i(393001),
    d = i(916099),
    m = i(175841),
    g = i(555704),
    E = i(406810),
    I = i(48507),
    h = i(165862),
    j = i(477782),
    f = i(554375),
    y = i(817281),
    x = i(4703),
    A = i(121681),
    p = i(7584),
    N = i(964404),
    C = i(690521),
    S = i(627167),
    O = i(522174),
    v = i(792996),
    b = i(513075);
let P = u.A.convert.fromCodePoint("1f44b"),
    L = [
        { order: S.N.DEFAULT, label: v.t.bBvAEH, icon: d.ListBulletsIcon },
        { order: S.N.NEWEST, label: O.default.L7XfA6, icon: m.SparklesIcon },
        { order: S.N.FREQUENT, label: O.default.rt73eS, icon: g.AnalyticsIcon },
        { order: S.N.RECENT, label: O.default["+ARzoH"], icon: E.ClockIcon },
        { order: S.N.ALPHABETICAL, label: O.default.LzorWu, icon: I.LettersIcon },
    ];
function _(e) {
    return C.Ay.getURL(P + e);
}
function R(e) {
    let { surrogate: t } = e;
    return (0, n.jsx)("img", { "aria-hidden": !0, alt: "", className: b.N, src: _(t) });
}
function D(e) {
    let { onClose: t, showSortOptions: i } = e,
        l = (0, c.bG)([A.Ay], () => A.Ay.diversitySurrogate),
        s = (0, c.bG)([N.Ay], () => N.Ay.emojiPickerSortOrder);
    return (0, n.jsx)(h.W, {
        navId: "emoji-picker-options",
        onClose: t,
        onSelect: void 0,
        "aria-label": v.intl.string(v.t["+1H47t"]),
        children: (0, n.jsxs)(j.rX, {
            children: [
                i
                    ? (0, n.jsx)(j.Dr, {
                          id: "sort-by",
                          label: v.intl.string(v.t.LxVjvJ),
                          children: L.map((e) => {
                              let { order: i, label: l, icon: o } = e;
                              return (0, n.jsx)(
                                  j.iD,
                                  {
                                      id: `sort-by-${i}`,
                                      group: "emoji-sort-order",
                                      label: v.intl.string(l),
                                      leftIcon: o,
                                      leadingAccessory: { type: "icon", icon: o },
                                      checked: s === i,
                                      action: () => {
                                          (t(), y.Ay.updatedUnsyncedSettings({ emojiPickerSortOrder: i }));
                                      },
                                  },
                                  i,
                              );
                          }),
                      })
                    : null,
                (0, n.jsx)(j.Dr, {
                    id: "skin-tone",
                    label: v.intl.string(O.default.Qaxl2i),
                    icon: (0, n.jsx)(R, { surrogate: l }),
                    leadingAccessory: { type: "emoji", src: _(l) },
                    children: ["", ...p.W$].map((e) =>
                        (0, n.jsx)(
                            j.iD,
                            {
                                id: `skin-tone-${"" === e ? "default" : e}`,
                                group: "emoji-skin-tone",
                                label: (0, x.r)(e),
                                leftIcon: (0, n.jsx)(R, { surrogate: e }),
                                leadingAccessory: { type: "emoji", src: _(e) },
                                checked: l === e,
                                action: () => {
                                    (t(), (0, f.dK)(e));
                                },
                            },
                            e,
                        ),
                    ),
                }),
            ],
        }),
    });
}
function k(e) {
    let { showSortOptions: t } = e,
        i = l.useRef(null);
    return (0, n.jsx)(s.Y, {
        targetElementRef: i,
        position: "bottom",
        align: "right",
        renderPopout: (e) => {
            let { closePopout: i } = e;
            return (0, n.jsx)(D, { onClose: i, showSortOptions: t });
        },
        children: (e, t) => {
            let { isShown: l } = t;
            return (0, n.jsx)("div", {
                ref: i,
                children: (0, n.jsx)(o.m, {
                    text: v.intl.string(v.t["+1H47t"]),
                    shouldShow: !l,
                    ariaHidden: !0,
                    children: (0, n.jsx)(r.K, {
                        ...e,
                        icon: a.FiltersHorizontalIcon,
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
