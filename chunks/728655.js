n.d(t, { A: () => w });
var i = n(477900),
    l = n(582128),
    s = n(265872),
    r = n(783977),
    a = n(58736),
    o = n(855986),
    c = n(393001),
    u = n(916099),
    d = n(175841),
    m = n(555704),
    f = n(406810),
    h = n(48507),
    g = n(165862),
    E = n(477782),
    p = n(140735),
    I = n(554375),
    A = n(817281),
    y = n(4703),
    x = n(121681),
    j = n(7584),
    N = n(964404),
    C = n(690521),
    S = n(627167),
    _ = n(522174),
    v = n(792996),
    b = n(549312);
let R = c.A.convert.fromCodePoint("1f44b"),
    O = [
        { order: S.h.DEFAULT, label: v.t.bBvAEH, icon: u.ListBulletsIcon },
        { order: S.h.NEWEST, label: _.default.L7XfA6, icon: d.SparklesIcon },
        { order: S.h.FREQUENT, label: _.default.rt73eS, icon: m.AnalyticsIcon },
        { order: S.h.RECENT, label: _.default["+ARzoH"], icon: f.ClockIcon },
        { order: S.h.ALPHABETICAL, label: _.default.LzorWu, icon: h.LettersIcon },
    ];
function T(e) {
    return C.Ay.getURL(R + e);
}
function k(e) {
    let { surrogate: t } = e;
    return (0, i.jsx)("img", { "aria-hidden": !0, alt: "", className: b.N, src: T(t) });
}
function L(e) {
    let { onClose: t, options: n } = e,
        l = "sticker" === n.type || n.showSortOptions,
        s = "emoji" === n.type,
        r = (0, o.bG)([x.Ay], () => x.Ay.diversitySurrogate),
        a = (0, o.bG)([N.Ay], () => N.Ay.emojiPickerSortOrder);
    return (0, i.jsxs)(g.W, {
        navId: "expression-picker-options",
        onClose: t,
        onSelect: void 0,
        "aria-label": v.intl.string(v.t["+1H47t"]),
        children: [
            l
                ? (0, i.jsx)(E.rX, {
                      label: v.intl.string(v.t.LxVjvJ),
                      children: O.map((e) => {
                          let { order: n, label: l, icon: s } = e;
                          return (0, i.jsx)(
                              E.iD,
                              {
                                  id: `sort-by-${n}`,
                                  group: "expression-sort-order",
                                  label: v.intl.string(l),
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
                ? (0, i.jsx)(E.rX, {
                      children: (0, i.jsx)(E.Dr, {
                          id: "skin-tone",
                          void_label: (0, i.jsx)(p.A, {
                              children: v.intl.formatToPlainString(v.t["2SfnMp"], { skinTone: (0, y.r)(r) }),
                          }),
                          icon: (0, i.jsx)(k, { surrogate: r }),
                          leadingAccessory: { type: "emoji", src: T(r) },
                          children: ["", ...j.W$].map((e) =>
                              (0, i.jsx)(
                                  E.iD,
                                  {
                                      id: `skin-tone-${"" === e ? "default" : e}`,
                                      group: "emoji-skin-tone",
                                      void_label: (0, i.jsx)(p.A, { children: (0, y.r)(e) }),
                                      leftIcon: (0, i.jsx)(k, { surrogate: e }),
                                      leadingAccessory: { type: "emoji", src: T(e) },
                                      checked: r === e,
                                      action: () => {
                                          (t(), (0, I.dK)(e));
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
var P = n(54939);
function w(e) {
    let { options: t } = e,
        n = l.useRef(null);
    return (0, i.jsx)(s.Y, {
        targetElementRef: n,
        position: "bottom",
        align: "right",
        renderPopout: (e) => {
            let { closePopout: n } = e;
            return (0, i.jsx)(L, { onClose: n, options: t });
        },
        children: (e, t) => {
            let { isShown: l } = t;
            return (0, i.jsx)("div", {
                ref: n,
                children: (0, i.jsx)(a.Ay.Icon, {
                    icon: r.FiltersHorizontalIcon,
                    onClick: e.onClick,
                    tooltip: v.intl.string(v.t["+1H47t"]),
                    tooltipPosition: "top",
                    tooltipDisabled: l,
                    selected: l,
                    className: l ? P.w : void 0,
                    "aria-haspopup": "menu",
                    "aria-expanded": e["aria-expanded"],
                }),
            });
        },
    });
}
