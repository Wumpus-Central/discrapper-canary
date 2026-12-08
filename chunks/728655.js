n.d(t, { A: () => M });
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
    I = n(140735),
    p = n(554375),
    A = n(817281),
    x = n(4703),
    y = n(121681),
    j = n(7584),
    _ = n(964404),
    N = n(690521),
    C = n(627167),
    S = n(522174),
    b = n(792996),
    v = n(549312);
let O = c.A.convert.fromCodePoint("1f44b"),
    R = [
        { order: C.h.DEFAULT, label: b.t.bBvAEH, icon: u.ListBulletsIcon },
        { order: C.h.NEWEST, label: S.default.L7XfA6, icon: d.SparklesIcon },
        { order: C.h.FREQUENT, label: S.default.rt73eS, icon: m.AnalyticsIcon },
        { order: C.h.RECENT, label: S.default["+ARzoH"], icon: f.ClockIcon },
        { order: C.h.ALPHABETICAL, label: S.default.LzorWu, icon: h.LettersIcon },
    ];
function T(e) {
    return N.Ay.getURL(O + e);
}
function k(e) {
    let { surrogate: t } = e;
    return (0, i.jsx)("img", { "aria-hidden": !0, alt: "", className: v.N, src: T(t) });
}
function L(e) {
    let { onClose: t, options: n } = e,
        l = "sticker" === n.type || n.showSortOptions,
        s = "emoji" === n.type,
        r = (0, o.bG)([y.Ay], () => y.Ay.diversitySurrogate),
        a = (0, o.bG)([_.Ay], () => _.Ay.emojiPickerSortOrder);
    return (0, i.jsxs)(g.W, {
        navId: "expression-picker-options",
        onClose: t,
        onSelect: void 0,
        "aria-label": b.intl.string(b.t["+1H47t"]),
        children: [
            l
                ? (0, i.jsx)(E.rX, {
                      label: b.intl.string(b.t.LxVjvJ),
                      children: R.map((e) => {
                          let { order: n, label: l, icon: s } = e;
                          return (0, i.jsx)(
                              E.iD,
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
                ? (0, i.jsx)(E.rX, {
                      children: (0, i.jsx)(E.Dr, {
                          id: "skin-tone",
                          void_label: (0, i.jsx)(I.A, {
                              children: b.intl.formatToPlainString(b.t["2SfnMp"], { skinTone: (0, x.r)(r) }),
                          }),
                          icon: (0, i.jsx)(k, { surrogate: r }),
                          leadingAccessory: { type: "emoji", src: T(r) },
                          children: ["", ...j.W$].map((e) =>
                              (0, i.jsx)(
                                  E.iD,
                                  {
                                      id: `skin-tone-${"" === e ? "default" : e}`,
                                      group: "emoji-skin-tone",
                                      void_label: (0, i.jsx)(I.A, { children: (0, x.r)(e) }),
                                      leftIcon: (0, i.jsx)(k, { surrogate: e }),
                                      leadingAccessory: { type: "emoji", src: T(e) },
                                      checked: r === e,
                                      action: () => {
                                          (t(), (0, p.dK)(e));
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
function M(e) {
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
                    tooltip: b.intl.string(b.t["+1H47t"]),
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
