r.d(t, { vw: () => ei, CR: () => ee, LY: () => er });
var n = r(51340),
    i = r(980807),
    a = r(640324),
    o = r(24322),
    s = r(655214),
    l = r(387308),
    u = r(527717),
    c = r(3112),
    d = r(301153),
    f = r(892730);
let p = new WeakMap();
function h(e, t) {
    var r;
    let { id: n } = p.get(e) ?? {};
    if (!n) throw Error("Unknown list");
    return `${n}-${"string" == typeof (r = t) ? r.replace(/\s*/g, "") : "" + r}`;
}
var m = r(652664),
    g = r(72779),
    y = r(279117),
    v = r(38652),
    b = r(802649),
    _ = r(555790),
    w = r(605327),
    E = r(795094),
    x = r(371716),
    T = r(677654),
    C = r(582128);
let S = new WeakMap();
var P = {};
P = {
    "ar-AE": {
        removeButtonLabel: "\u0625\u0632\u0627\u0644\u0629",
        removeDescription:
            "\u0627\u0636\u063A\u0637 \u0639\u0644\u0649 \u0645\u0641\u062A\u0627\u062D DELETE \u0644\u0625\u0632\u0627\u0644\u0629 \u0639\u0644\u0627\u0645\u0629.",
    },
    "bg-BG": {
        removeButtonLabel: "\u041F\u0440\u0435\u043C\u0430\u0445\u0432\u0430\u043D\u0435",
        removeDescription:
            "\u041D\u0430\u0442\u0438\u0441\u043D\u0435\u0442\u0435 Delete, \u0437\u0430 \u0434\u0430 \u043F\u0440\u0435\u043C\u0430\u0445\u043D\u0435\u0442\u0435 \u043C\u0430\u0440\u043A\u0435\u0440\u0430.",
    },
    "cs-CZ": {
        removeButtonLabel: "Odebrat",
        removeDescription: "Stisknut\xedm kl\xe1vesy Delete odeberete zna\u010Dku.",
    },
    "da-DK": { removeButtonLabel: "Fjern", removeDescription: "Tryk p\xe5 Slet for at fjerne tag." },
    "de-DE": {
        removeButtonLabel: "Entfernen",
        removeDescription: "Auf \u201EL\xf6schen\u201C dr\xfccken, um das Tag zu entfernen.",
    },
    "el-GR": {
        removeButtonLabel: "\u039A\u03B1\u03C4\u03AC\u03C1\u03B3\u03B7\u03C3\u03B7",
        removeDescription:
            "\u03A0\u03B1\u03C4\u03AE\u03C3\u03C4\u03B5 \u0394\u03B9\u03B1\u03B3\u03C1\u03B1\u03C6\u03AE \u03B3\u03B9\u03B1 \u03BD\u03B1 \u03BA\u03B1\u03C4\u03B1\u03C1\u03B3\u03AE\u03C3\u03B5\u03C4\u03B5 \u03C4\u03B7\u03BD \u03B5\u03C4\u03B9\u03BA\u03AD\u03C4\u03B1.",
    },
    "en-US": { removeDescription: "Press Delete to remove tag.", removeButtonLabel: "Remove" },
    "es-ES": { removeButtonLabel: "Quitar", removeDescription: "Pulse Eliminar para quitar la etiqueta." },
    "et-EE": { removeButtonLabel: "Eemalda", removeDescription: "Sildi eemaldamiseks vajutage kustutusklahvi Delete." },
    "fi-FI": { removeButtonLabel: "Poista", removeDescription: "Poista tunniste painamalla Poista-painiketta." },
    "fr-FR": {
        removeButtonLabel: "Supprimer",
        removeDescription: "Appuyez sur Supprimer pour supprimer l\u2019\xe9tiquette.",
    },
    "he-IL": {
        removeButtonLabel: "\u05D4\u05E1\u05E8",
        removeDescription:
            "\u05DC\u05D7\u05E5 \u05E2\u05DC \u05DE\u05D7\u05E7 \u05DB\u05D3\u05D9 \u05DC\u05D4\u05E1\u05D9\u05E8 \u05EA\u05D2.",
    },
    "hr-HR": { removeButtonLabel: "Ukloni", removeDescription: "Pritisnite Delete za uklanjanje oznake." },
    "hu-HU": {
        removeButtonLabel: "Elt\xe1vol\xedt\xe1s",
        removeDescription: "Nyomja meg a Delete billenty\u0171t a c\xedmke elt\xe1vol\xedt\xe1s\xe1hoz.",
    },
    "it-IT": { removeButtonLabel: "Rimuovi", removeDescription: "Premi Elimina per rimuovere il tag." },
    "ja-JP": {
        removeButtonLabel: "\u524A\u9664",
        removeDescription:
            "\u30BF\u30B0\u3092\u524A\u9664\u3059\u308B\u306B\u306F\u3001Delete \u30AD\u30FC\u3092\u62BC\u3057\u307E\u3059\u3002",
    },
    "ko-KR": {
        removeButtonLabel: "\uC81C\uAC70",
        removeDescription:
            "\uD0DC\uADF8\uB97C \uC81C\uAC70\uD558\uB824\uBA74 Delete \uD0A4\uB97C \uB204\uB974\uC2ED\uC2DC\uC624.",
    },
    "lt-LT": {
        removeButtonLabel: "Pa\u0161alinti",
        removeDescription:
            "Nor\u0117dami pa\u0161alinti \u017Eym\u0105, paspauskite \u201EDelete\u201C klavi\u0161\u0105.",
    },
    "lv-LV": {
        removeButtonLabel: "No\u0146emt",
        removeDescription: "Nospiediet Delete [Dz\u0113st], lai no\u0146emtu tagu.",
    },
    "nb-NO": { removeButtonLabel: "Fjern", removeDescription: "Trykk p\xe5 Slett for \xe5 fjerne taggen." },
    "nl-NL": { removeButtonLabel: "Verwijderen", removeDescription: "Druk op Verwijderen om de tag te verwijderen." },
    "pl-PL": {
        removeButtonLabel: "Usu\u0144",
        removeDescription: "Naci\u015Bnij Usu\u0144, aby usun\u0105\u0107 znacznik.",
    },
    "pt-BR": { removeButtonLabel: "Remover", removeDescription: "Pressione Delete para remover a tag." },
    "pt-PT": { removeButtonLabel: "Eliminar", removeDescription: "Prima Delete para eliminar a tag." },
    "ro-RO": {
        removeButtonLabel: "\xcendep\u0103rta\u0163i",
        removeDescription: "Ap\u0103sa\u021Bi pe Delete (\u0218tergere) pentru a elimina eticheta.",
    },
    "ru-RU": {
        removeButtonLabel: "\u0423\u0434\u0430\u043B\u0438\u0442\u044C",
        removeDescription:
            "\u041D\u0430\u0436\u043C\u0438\u0442\u0435 DELETE, \u0447\u0442\u043E\u0431\u044B \u0443\u0434\u0430\u043B\u0438\u0442\u044C \u0442\u0435\u0433.",
    },
    "sk-SK": {
        removeButtonLabel: "Odstr\xe1ni\u0165",
        removeDescription: "Ak chcete odstr\xe1ni\u0165 zna\u010Dku, stla\u010Dte kl\xe1ves Delete.",
    },
    "sl-SI": { removeButtonLabel: "Odstrani", removeDescription: "Pritisnite Delete, da odstranite oznako." },
    "sr-SP": { removeButtonLabel: "Ukloni", removeDescription: "Pritisnite Obri\u0161i da biste uklonili oznaku." },
    "sv-SE": { removeButtonLabel: "Ta bort", removeDescription: "Tryck p\xe5 Radera f\xf6r att ta bort taggen." },
    "tr-TR": {
        removeButtonLabel: "Kald\u0131r",
        removeDescription: "Etiketi kald\u0131rmak i\xe7in Sil tu\u015Funa bas\u0131n.",
    },
    "uk-UA": {
        removeButtonLabel: "\u0412\u0438\u043B\u0443\u0447\u0438\u0442\u0438",
        removeDescription:
            "\u041D\u0430\u0442\u0438\u0441\u043D\u0456\u0442\u044C Delete, \u0449\u043E\u0431 \u0432\u0438\u043B\u0443\u0447\u0438\u0442\u0438 \u0442\u0435\u0433.",
    },
    "zh-CN": {
        removeButtonLabel: "\u5220\u9664",
        removeDescription: "\u6309\u4E0B\u201C\u5220\u9664\u201D\u4EE5\u5220\u9664\u6807\u8BB0\u3002",
    },
    "zh-TW": {
        removeButtonLabel: "\u79FB\u9664",
        removeDescription: "\u6309 Delete \u9375\u4EE5\u79FB\u9664\u6A19\u8A18\u3002",
    },
};
var k = r(23619),
    M = r(994965),
    A = r(685485),
    R = r(494112),
    D = r(518206),
    I = r(912295),
    O = r(809297),
    L = r(547993),
    N = r(478793),
    F = r(681212),
    j = r(272275),
    V = r(62998);
let B = { ltr: "ArrowRight", rtl: "ArrowLeft" },
    U = { ltr: "ArrowLeft", rtl: "ArrowRight" };
function W(e, t, r, n, i, a, o, s) {
    if (!("expandedKeys" in t) || (!s && a !== o)) return !1;
    if (e.key === B[i] && t.selectionManager.focusedKey === r.key && n && !t.expandedKeys.has(r.key))
        return (t.toggleKey(r.key), e.stopPropagation(), !0);
    if (e.key === U[i] && t.selectionManager.focusedKey === r.key) {
        if (n && t.expandedKeys.has(r.key)) return (t.toggleKey(r.key), e.stopPropagation(), !0);
        else if (!t.expandedKeys.has(r.key) && r.parentKey && t.collection.getItem(r.parentKey)?.type === "item")
            return (t.selectionManager.setFocusedKey(r.parentKey), e.stopPropagation(), !0);
    }
    return !1;
}
function $(e) {
    let t = null,
        r = null;
    do (r = e.lastChild()) && (t = r);
    while (r);
    return t;
}
var H = r(376541),
    K = r(95638),
    z = r(507553),
    Y = r(959681),
    G = r(580584),
    q = r(736570),
    X = r(599291),
    J = r(808529);
let Z = (0, C.createContext)(null),
    Q = (0, C.createContext)(null),
    ee = (0, C.forwardRef)(function (e, t) {
        return (
            ([e, t] = (0, i.JT)(e, t, Z)),
            C.createElement(
                s.DN.Provider,
                { value: null },
                C.createElement(z.GQ, { content: e.children }, (r) =>
                    C.createElement(et, { props: e, forwardedRef: t, collection: r }),
                ),
            )
        );
    });
function et(e) {
    let { props: t, forwardedRef: r, collection: n } = e,
        a = (0, C.useRef)(null),
        { id: u, ...c } = t;
    [c, a] = (0, i.JT)(c, a, l.Co);
    let { filter: h, shouldUseVirtualFocus: P, ...k } = c,
        [M, A] = (0, i._E)(!t["aria-label"] && !t["aria-labelledby"]),
        R = (0, G.p)({ ...k, children: void 0, collection: n }),
        D = (0, G.Z)(R, h),
        I = (0, f.$)(c, { global: !0 }),
        O = Object.fromEntries(
            Object.entries(I).map((e) => {
                let [t, r] = e;
                return [t, "id" === t ? r : void 0];
            }),
        ),
        {
            gridProps: L,
            labelProps: N,
            descriptionProps: F,
            errorMessageProps: j,
        } = (function (e, t, r) {
            let { direction: n } = (0, T.Y)(),
                i =
                    e.keyboardDelegate ||
                    new (0, w.n)({
                        collection: t.collection,
                        ref: r,
                        orientation: "horizontal",
                        direction: n,
                        disabledKeys: t.disabledKeys,
                        disabledBehavior: t.selectionManager.disabledBehavior,
                    }),
                {
                    labelProps: a,
                    fieldProps: o,
                    descriptionProps: s,
                    errorMessageProps: l,
                } = (0, E.M)({ ...e, labelElementType: "span" }),
                { gridProps: u } = (function (e, t, r) {
                    let {
                        isVirtualized: n,
                        keyboardDelegate: i,
                        layoutDelegate: a,
                        onAction: o,
                        disallowTypeAhead: s,
                        linkBehavior: l = "action",
                        keyboardNavigationBehavior: u = "arrow",
                        escapeKeyBehavior: c = "clearSelection",
                        shouldSelectOnPressUp: d,
                    } = e;
                    e["aria-label"] ||
                        e["aria-labelledby"] ||
                        console.warn("An aria-label or aria-labelledby prop is required for accessibility.");
                    let { listProps: h } = (0, _.y)({
                            selectionManager: t.selectionManager,
                            collection: t.collection,
                            disabledKeys: t.disabledKeys,
                            ref: r,
                            keyboardDelegate: i,
                            layoutDelegate: a,
                            isVirtualized: n,
                            selectOnFocus: "replace" === t.selectionManager.selectionBehavior,
                            shouldFocusWrap: e.shouldFocusWrap,
                            linkBehavior: l,
                            disallowTypeAhead: s,
                            autoFocus: e.autoFocus,
                            escapeKeyBehavior: c,
                            UNSTABLE_focusOnEntry: e.UNSTABLE_focusOnEntry,
                        }),
                        w = (0, b.Bi)(e.id);
                    p.set(t, {
                        id: w,
                        onAction: o,
                        linkBehavior: l,
                        keyboardNavigationBehavior: u,
                        shouldSelectOnPressUp: d,
                    });
                    let E = (0, v.m)({ selectionManager: t.selectionManager, hasItemActions: !!o }),
                        x = (0, y.$)(r, { isDisabled: 0 !== t.collection.size }),
                        T = (0, f.$)(e, { labelable: !0 }),
                        C = (0, m.v)(
                            T,
                            {
                                role: "grid",
                                id: w,
                                "aria-multiselectable":
                                    "multiple" === t.selectionManager.selectionMode ? "true" : void 0,
                            },
                            0 === t.collection.size ? { tabIndex: x ? -1 : 0 } : h,
                            E,
                        );
                    return (
                        n && ((C["aria-rowcount"] = t.collection.size), (C["aria-colcount"] = 1)),
                        (0, g.H)({}, t),
                        { gridProps: C }
                    );
                })(
                    {
                        ...e,
                        ...o,
                        keyboardDelegate: i,
                        shouldFocusWrap: !0,
                        linkBehavior: "override",
                        keyboardNavigationBehavior: "tab",
                    },
                    t,
                    r,
                ),
                [c, d] = (0, C.useState)(!1),
                { focusWithinProps: h } = (0, x.R)({ onFocusWithinChange: d }),
                P = (0, f.$)(e),
                k = (0, C.useRef)(t.collection.size);
            return (
                (0, C.useEffect)(() => {
                    (r.current && k.current > 0 && 0 === t.collection.size && c && r.current.focus(),
                        (k.current = t.collection.size));
                }, [t.collection.size, c, r]),
                S.set(t, { onRemove: e.onRemove }),
                {
                    gridProps: (0, m.v)(u, P, {
                        role: t.collection.size ? "grid" : "group",
                        "aria-atomic": !1,
                        "aria-relevant": "additions",
                        "aria-live": c ? "polite" : "off",
                        ...h,
                        ...o,
                    }),
                    labelProps: a,
                    descriptionProps: s,
                    errorMessageProps: l,
                }
            );
        })({ ...k, ...O, label: A }, D, a);
    return C.createElement(
        i.tT.div,
        {
            render: t.render,
            ...I,
            id: u,
            ref: r,
            slot: t.slot || void 0,
            className: t.className ?? "react-aria-TagGroup",
            style: t.style,
        },
        C.createElement(
            i.Kq,
            {
                values: [
                    [o.I, { ...N, elementType: "span", ref: M }],
                    [Q, { ...L, ref: a }],
                    [s.DN, D],
                    [d.h, { slots: { description: F, errorMessage: j } }],
                ],
            },
            t.children,
        ),
    );
}
let er = (0, C.forwardRef)(function (e, t) {
    return (0, C.useContext)(s.DN) ? C.createElement(en, { props: e, forwardedRef: t }) : C.createElement(z.pM, e);
});
function en(e) {
    let { props: t, forwardedRef: r } = e,
        n = (0, C.useContext)(s.DN),
        { CollectionRoot: o } = (0, C.useContext)(a.zL),
        [l, u] = (0, i.JT)({}, r, Q),
        { focusProps: d, isFocused: p, isFocusVisible: h } = (0, q.o)(),
        g = { isEmpty: 0 === n.collection.size, isFocused: p, isFocusVisible: h, state: n },
        y = (0, i.Sl)({ ...t, children: void 0, defaultClassName: "react-aria-TagList", values: g }),
        v = (0, a.l2)(n.selectionManager.focusedKey),
        b = (0, f.$)(t, { global: !0 });
    return C.createElement(
        i.tT.div,
        {
            ...(0, m.v)(b, y, l, d),
            ref: u,
            "data-empty": 0 === n.collection.size || void 0,
            "data-focused": p || void 0,
            "data-focus-visible": h || void 0,
        },
        C.createElement(
            c.D,
            null,
            0 === n.collection.size && t.renderEmptyState
                ? t.renderEmptyState(g)
                : C.createElement(o, { collection: n.collection, persistedKeys: v }),
        ),
    );
}
let ei = (0, z.KU)(Y._B, (e, t, r) => {
    let o = (0, C.useContext)(s.DN),
        l = (0, J.U)(t),
        { focusProps: c, isFocusVisible: d } = (0, q.o)({ within: !1 }),
        {
            rowProps: g,
            gridCellProps: y,
            removeButtonProps: v,
            ..._
        } = (function (e, t, r) {
            var n;
            let { item: i } = e,
                a = (0, K.o)((n = P) && n.__esModule ? n.default : n, "@react-aria/tag"),
                o = (0, b.Bi)(),
                { onRemove: s } = S.get(t) || {},
                {
                    rowProps: l,
                    gridCellProps: u,
                    ...c
                } = (function (e, t, r) {
                    let { node: n, isVirtualized: i, focusMode: a = "row", allowsArrowNavigation: o } = e,
                        { direction: s } = (0, T.Y)(),
                        {
                            onAction: l,
                            linkBehavior: u,
                            keyboardNavigationBehavior: c,
                            shouldSelectOnPressUp: d,
                        } = p.get(t),
                        f = (0, b.X1)(),
                        g = (0, C.useRef)(null),
                        y = () => {
                            if (null !== r.current) {
                                if ("child" === a) {
                                    if ((0, D.ae)(r.current) && r.current !== (0, D.bq)((0, O.TW)(r.current))) return;
                                    let e = (0, I.N$)(r.current, { tabbable: !0 }).firstChild();
                                    if (e) {
                                        ((0, R.l)(e), (0, F.o)(e, { containingElement: (0, L.m)(e) }));
                                        return;
                                    }
                                }
                                ((null == g.current || n.key === g.current) && (0, D.ae)(r.current)) ||
                                    (0, R.l)(r.current);
                            }
                        },
                        v = {},
                        _ = e.hasChildItems,
                        w = t.selectionManager.isLink(n.key);
                    if (null != n && "expandedKeys" in t) {
                        let e = t.collection.getChildren?.(n.key);
                        ((_ = _ || [...(e ?? [])].length > 1),
                            null == l &&
                                !w &&
                                "none" === t.selectionManager.selectionMode &&
                                _ &&
                                (l = () => t.toggleKey(n.key)));
                        let r = _ ? t.expandedKeys.has(n.key) : void 0,
                            i = 1,
                            a = n.index;
                        if (n.level >= 0 && n?.parentKey != null) {
                            let e = t.collection.getItem(n.parentKey);
                            if (e) {
                                let r = (function (e, t) {
                                    let r = t.getChildren?.(e.key),
                                        n = r ? Array.from(r) : [],
                                        i = n.length > 0 ? n[0] : null,
                                        a = [];
                                    for (; i;) (a.push(i), (i = null != i.nextKey ? t.getItem(i.nextKey) : null));
                                    return a;
                                })(e, t.collection);
                                ((i = [...r].filter((e) => "item" === e.type).length),
                                    a > 0 && "item" !== r[0].type && (a -= 1));
                            }
                        } else i = [...t.collection].filter((e) => 0 === e.level && "item" === e.type).length;
                        v = {
                            "aria-expanded": r,
                            "aria-level": n.level + 1,
                            "aria-posinset": a + 1,
                            "aria-setsize": i,
                        };
                    }
                    let { itemProps: E, ...x } = (0, j.p)({
                            selectionManager: t.selectionManager,
                            key: n.key,
                            ref: r,
                            isVirtualized: i,
                            shouldSelectOnPressUp: e.shouldSelectOnPressUp || d,
                            onAction:
                                l || n.props?.onAction
                                    ? (0, A.c)(n.props?.onAction, l ? () => l(n.key) : void 0)
                                    : void 0,
                            focus: y,
                            linkBehavior: u,
                        }),
                        S = (0, V.HI)(n.props),
                        P = x.hasAction ? S : {},
                        k = (0, m.v)(E, P, {
                            role: "row",
                            onKeyDownCapture:
                                "arrow" === c || o
                                    ? (e) => {
                                          let i = (0, D.bq)((0, O.TW)(r.current));
                                          if (!(0, D.sD)(e.currentTarget, (0, D.wt)(e)) || !r.current || !i) return;
                                          let a = (0, I.N$)(r.current);
                                          if (((a.currentNode = i), !W(e, t, n, _, s, i, r.current, o)))
                                              switch (e.key) {
                                                  case "ArrowLeft":
                                                      if ("arrow" === c) {
                                                          let t = "rtl" === s ? a.nextNode() : a.previousNode();
                                                          if (t)
                                                              (e.preventDefault(),
                                                                  e.stopPropagation(),
                                                                  (0, R.l)(t),
                                                                  (0, F.o)(t, {
                                                                      containingElement: (0, L.m)(r.current),
                                                                  }));
                                                          else if (
                                                              (e.preventDefault(), e.stopPropagation(), "rtl" === s)
                                                          )
                                                              ((0, R.l)(r.current),
                                                                  (0, F.o)(r.current, {
                                                                      containingElement: (0, L.m)(r.current),
                                                                  }));
                                                          else {
                                                              a.currentNode = r.current;
                                                              let e = $(a);
                                                              e &&
                                                                  ((0, R.l)(e),
                                                                  (0, F.o)(e, {
                                                                      containingElement: (0, L.m)(r.current),
                                                                  }));
                                                          }
                                                      }
                                                      break;
                                                  case "ArrowRight":
                                                      if ("arrow" === c) {
                                                          let t = "rtl" === s ? a.previousNode() : a.nextNode();
                                                          if (t)
                                                              (e.preventDefault(),
                                                                  e.stopPropagation(),
                                                                  (0, R.l)(t),
                                                                  (0, F.o)(t, {
                                                                      containingElement: (0, L.m)(r.current),
                                                                  }));
                                                          else if (
                                                              (e.preventDefault(), e.stopPropagation(), "ltr" === s)
                                                          )
                                                              ((0, R.l)(r.current),
                                                                  (0, F.o)(r.current, {
                                                                      containingElement: (0, L.m)(r.current),
                                                                  }));
                                                          else {
                                                              a.currentNode = r.current;
                                                              let e = $(a);
                                                              e &&
                                                                  ((0, R.l)(e),
                                                                  (0, F.o)(e, {
                                                                      containingElement: (0, L.m)(r.current),
                                                                  }));
                                                          }
                                                      }
                                                      break;
                                                  case "ArrowUp":
                                                  case "ArrowDown":
                                                      !e.altKey &&
                                                          (0, D.sD)(r.current, (0, D.wt)(e)) &&
                                                          (e.stopPropagation(),
                                                          e.preventDefault(),
                                                          r.current.parentElement?.dispatchEvent(
                                                              new KeyboardEvent(e.nativeEvent.type, e.nativeEvent),
                                                          ));
                                              }
                                      }
                                    : void 0,
                            onFocus: (e) => {
                                if (((g.current = n.key), (0, D.wt)(e) !== r.current)) {
                                    (0, N.pP)() || t.selectionManager.setFocusedKey(n.key);
                                    return;
                                }
                                ("child" === a && e.relatedTarget && (0, D.sD)(r.current, e.relatedTarget)) ||
                                    requestAnimationFrame(() => {
                                        "child" === a && (0, D.bq)((0, O.TW)(r.current)) === r.current && y();
                                    });
                            },
                            "aria-label": n["aria-label"] || n.textValue || void 0,
                            "aria-selected": t.selectionManager.canSelectItem(n.key)
                                ? t.selectionManager.isSelected(n.key)
                                : void 0,
                            "aria-disabled": t.selectionManager.isDisabled(n.key) || void 0,
                            "aria-labelledby": f && (n["aria-label"] || n.textValue) ? `${h(t, n.key)} ${f}` : void 0,
                            id: h(t, n.key),
                        });
                    "child" === a && o && "tab" === c && (k.tabIndex = -1);
                    let M = k.onKeyDown;
                    if (
                        ((k.onKeyDown = (e) => {
                            (((e) => {
                                let i = (0, D.bq)((0, O.TW)(r.current));
                                if ((0, D.sD)(e.currentTarget, (0, D.wt)(e)) && r.current && i) {
                                    if ("tab" === c) {
                                        if ((0, D.wt)(e) !== r.current && "Tab" !== e.key) return e.stopPropagation();
                                        if (W(e, t, n, _, s, i, r.current, o)) return;
                                    }
                                    if ("Tab" === e.key && "tab" === c) {
                                        let t = (0, I.N$)(r.current, { tabbable: !0 });
                                        ((t.currentNode = i),
                                            (e.shiftKey ? t.previousNode() : t.nextNode()) && e.stopPropagation());
                                    }
                                }
                            })(e),
                                e.isPropagationStopped() || M?.(e));
                        }),
                        i)
                    ) {
                        let { collection: e } = t,
                            r = [...e];
                        k["aria-rowindex"] = r.find((e) => "section" === e.type)
                            ? [...e.getKeys()]
                                  .filter((t) => e.getItem(t)?.type !== "section")
                                  .findIndex((e) => e === n.key) + 1
                            : n.index + 1;
                    }
                    return {
                        rowProps: { ...(0, m.v)(k, v) },
                        gridCellProps: { role: "gridcell", "aria-colindex": 1 },
                        descriptionProps: { id: f },
                        ...x,
                    };
                })({ node: i }, t, r),
                { descriptionProps: d, ...g } = c,
                y = t.disabledKeys.has(i.key) || i.props.isDisabled,
                { keyboardProps: v } = (0, H.d)({
                    isDisabled: y,
                    shortcuts: {
                        Delete: () => {
                            t.selectionManager.isSelected(i.key)
                                ? s?.(new Set(t.selectionManager.selectedKeys))
                                : s?.(new Set([i.key]));
                        },
                        Backspace: () => {
                            t.selectionManager.isSelected(i.key)
                                ? s?.(new Set(t.selectionManager.selectedKeys))
                                : s?.(new Set([i.key]));
                        },
                    },
                    allowRepeats: !0,
                }),
                _ = (0, N.lb)();
            "virtual" === _ && "u" > typeof window && "ontouchstart" in window && (_ = "pointer");
            let w = s && ("keyboard" === _ || "virtual" === _) ? a.format("removeDescription") : "",
                E = (0, k.I)(w),
                x = i.key === t.selectionManager.focusedKey,
                B = null != t.selectionManager.focusedKey,
                U = -1;
            y || (!x && B) || (U = 0);
            let z = (0, f.$)(i.props),
                Y = (0, V.HI)(i.props),
                { focusableProps: G } = (0, M.Wc)({ ...i.props, isDisabled: y }, r);
            return {
                removeButtonProps: {
                    "aria-label": a.format("removeButtonLabel"),
                    "aria-labelledby": `${o} ${l.id}`,
                    isDisabled: y,
                    id: o,
                    onPress: () => (s ? s(new Set([i.key])) : null),
                },
                rowProps: (0, m.v)(G, l, z, Y, {
                    tabIndex: U,
                    ...(s ? v : {}),
                    "aria-describedby": E["aria-describedby"],
                }),
                gridCellProps: (0, m.v)(u, {
                    "aria-errormessage": e["aria-errormessage"],
                    "aria-label": e["aria-label"],
                }),
                ...g,
                allowsRemoving: !!s,
            };
        })({ item: r }, o, l),
        { hoverProps: w, isHovered: E } = (0, X.M)({
            isDisabled: !_.allowsSelection && !_.hasAction,
            onHoverStart: r.props.onHoverStart,
            onHoverChange: r.props.onHoverChange,
            onHoverEnd: r.props.onHoverEnd,
        }),
        x = (0, i.Sl)({
            ...e,
            id: void 0,
            children: r.rendered,
            defaultClassName: "react-aria-Tag",
            values: {
                ..._,
                isFocusVisible: d,
                isHovered: E,
                selectionMode: o.selectionManager.selectionMode,
                selectionBehavior: o.selectionManager.selectionBehavior,
            },
        });
    (0, C.useEffect)(() => {
        r.textValue;
    }, [r.textValue]);
    let B = (0, f.$)(e, { global: !0 });
    return (
        delete B.id,
        delete B.onClick,
        C.createElement(
            i.tT.div,
            {
                ref: l,
                ...(0, m.v)(B, x, g, c, w),
                "data-selected": _.isSelected || void 0,
                "data-disabled": _.isDisabled || void 0,
                "data-hovered": E || void 0,
                "data-focused": _.isFocused || void 0,
                "data-focus-visible": d || void 0,
                "data-pressed": _.isPressed || void 0,
                "data-allows-removing": _.allowsRemoving || void 0,
                "data-selection-mode":
                    "none" === o.selectionManager.selectionMode ? void 0 : o.selectionManager.selectionMode,
            },
            C.createElement(
                "div",
                { ...y, style: { display: "contents" } },
                C.createElement(
                    i.Kq,
                    {
                        values: [
                            [n.k, { slots: { remove: v } }],
                            [a.zL, a.N],
                            [u.r, { isSelected: _.isSelected }],
                        ],
                    },
                    x.children,
                ),
            ),
        )
    );
});
