n.d(t, { A: () => M });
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
    E = n(555704),
    f = n(406810),
    I = n(48507),
    g = n(165862),
    h = n(477782),
    A = n(554375),
    p = n(817281),
    N = n(4703),
    _ = n(121681),
    C = n(7584),
    j = n(964404),
    y = n(690521),
    x = n(627167),
    S = n(522174),
    O = n(792996),
    b = n(549312);
let v = u.A.convert.fromCodePoint("1f44b"),
    T = [
        { order: x.h.DEFAULT, label: O.t.bBvAEH, icon: d.ListBulletsIcon },
        { order: x.h.NEWEST, label: S.default.L7XfA6, icon: m.SparklesIcon },
        { order: x.h.FREQUENT, label: S.default.rt73eS, icon: E.AnalyticsIcon },
        { order: x.h.RECENT, label: S.default["+ARzoH"], icon: f.ClockIcon },
        { order: x.h.ALPHABETICAL, label: S.default.LzorWu, icon: I.LettersIcon },
    ];
function R(e) {
    return y.Ay.getURL(v + e);
}
function L(e) {
    let { surrogate: t } = e;
    return (0, i.jsx)("img", { "aria-hidden": !0, alt: "", className: b.N, src: R(t) });
}
function P(e) {
    let { onClose: t, options: n } = e,
        s = "sticker" === n.type || n.showSortOptions,
        l = "emoji" === n.type,
        r = (0, c.bG)([_.Ay], () => _.Ay.diversitySurrogate),
        a = (0, c.bG)([j.Ay], () => j.Ay.emojiPickerSortOrder);
    return (0, i.jsx)(g.W, {
        navId: "expression-picker-options",
        onClose: t,
        onSelect: void 0,
        "aria-label": O.intl.string(O.t["+1H47t"]),
        children: (0, i.jsxs)(h.rX, {
            children: [
                s
                    ? (0, i.jsx)(h.Dr, {
                          id: "sort-by",
                          label: O.intl.string(O.t.LxVjvJ),
                          children: T.map((e) => {
                              let { order: n, label: s, icon: l } = e;
                              return (0, i.jsx)(
                                  h.iD,
                                  {
                                      id: `sort-by-${n}`,
                                      group: "expression-sort-order",
                                      label: O.intl.string(s),
                                      leftIcon: l,
                                      leadingAccessory: { type: "icon", icon: l },
                                      checked: a === n,
                                      action: () => {
                                          (t(), p.Ay.updatedUnsyncedSettings({ emojiPickerSortOrder: n }));
                                      },
                                  },
                                  n,
                              );
                          }),
                      })
                    : null,
                l
                    ? (0, i.jsx)(h.Dr, {
                          id: "skin-tone",
                          label: O.intl.string(S.default.Qaxl2i),
                          icon: (0, i.jsx)(L, { surrogate: r }),
                          leadingAccessory: { type: "emoji", src: R(r) },
                          children: ["", ...C.W$].map((e) =>
                              (0, i.jsx)(
                                  h.iD,
                                  {
                                      id: `skin-tone-${"" === e ? "default" : e}`,
                                      group: "emoji-skin-tone",
                                      label: (0, N.r)(e),
                                      leftIcon: (0, i.jsx)(L, { surrogate: e }),
                                      leadingAccessory: { type: "emoji", src: R(e) },
                                      checked: r === e,
                                      action: () => {
                                          (t(), (0, A.dK)(e));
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
function M(e) {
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
                    text: O.intl.string(O.t["+1H47t"]),
                    shouldShow: !s,
                    ariaHidden: !0,
                    children: (0, i.jsx)(a.K, {
                        ...e,
                        icon: o.FiltersHorizontalIcon,
                        variant: "icon-only",
                        size: "sm",
                        "aria-label": O.intl.string(O.t["+1H47t"]),
                        "aria-haspopup": "menu",
                    }),
                }),
            });
        },
    });
}
