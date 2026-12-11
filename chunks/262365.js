r.d(t, { vw: () => es, CR: () => en, LY: () => ea });
var n = r(51340),
    i = r(980807),
    a = r(640324),
    o = r(24322),
    s = r(507553),
    l = r(892730),
    u = r(212277),
    c = r(959681),
    d = r(523816),
    f = r(652664),
    h = r(582128);
let p = (0, h.createContext)(null);
(0, s.KU)(c.OJ, function (e, t, r) {
    let n = (0, h.useContext)(p),
        { isLoading: a, onLoadMore: o, scrollOffset: s, ...c } = e,
        m = (0, h.useRef)(null),
        g = (0, h.useMemo)(
            () => ({ onLoadMore: o, collection: n?.collection, sentinelRef: m, scrollOffset: s }),
            [o, s, n?.collection],
        );
    (0, d.n)(g, m);
    let y = (0, i.Sl)({
        ...c,
        id: void 0,
        children: r.rendered,
        defaultClassName: "react-aria-ListBoxLoadingIndicator",
        values: void 0,
    });
    return h.createElement(
        h.Fragment,
        null,
        h.createElement(
            "div",
            { style: { position: "relative", width: 0, height: 0 }, inert: (0, u.Y)(!0) },
            h.createElement("div", {
                "data-testid": "loadMoreSentinel",
                ref: m,
                style: { position: "absolute", height: 1, width: 1 },
            }),
        ),
        a &&
            y.children &&
            h.createElement(
                h.Fragment,
                null,
                h.createElement(
                    i.tT.div,
                    { ...(0, f.v)((0, l.$)(e, { global: !0 }), { tabIndex: -1 }), ...y, role: "option", ref: t },
                    y.children,
                ),
            ),
    );
});
var m = r(387308),
    g = r(527717),
    y = r(3112),
    v = r(301153);
let b = new WeakMap();
function _(e, t) {
    var r;
    let { id: n } = b.get(e) ?? {};
    if (!n) throw Error("Unknown list");
    return `${n}-${"string" == typeof (r = t) ? r.replace(/\s*/g, "") : "" + r}`;
}
var w = r(72779),
    E = r(279117),
    x = r(38652),
    T = r(802649),
    C = r(275837),
    P = r(605327),
    S = r(168538),
    k = r(795094),
    A = r(371716),
    M = r(677654);
let R = new WeakMap();
var O = {};
O = {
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
var I = r(23619),
    D = r(994965),
    L = r(685485),
    N = r(494112),
    F = r(518206),
    j = r(912295),
    V = r(809297),
    B = r(547993),
    U = r(478793),
    $ = r(681212),
    W = r(272275),
    H = r(62998);
let z = { ltr: "ArrowRight", rtl: "ArrowLeft" },
    K = { ltr: "ArrowLeft", rtl: "ArrowRight" };
function G(e, t, r, n, i, a, o, s) {
    if (!("expandedKeys" in t) || (!s && a !== o)) return !1;
    if (e.key === z[i] && t.selectionManager.focusedKey === r.key && n && !t.expandedKeys.has(r.key))
        return (t.toggleKey(r.key), e.stopPropagation(), !0);
    if (e.key === K[i] && t.selectionManager.focusedKey === r.key) {
        if (n && t.expandedKeys.has(r.key)) return (t.toggleKey(r.key), e.stopPropagation(), !0);
        else if (!t.expandedKeys.has(r.key) && r.parentKey && t.collection.getItem(r.parentKey)?.type === "item")
            return (t.selectionManager.setFocusedKey(r.parentKey), e.stopPropagation(), !0);
    }
    return !1;
}
function Y(e) {
    let t = null,
        r = null;
    do (r = e.lastChild()) && (t = r);
    while (r);
    return t;
}
var q = r(376541),
    X = r(95638),
    J = r(580584),
    Z = r(736570),
    Q = r(599291),
    ee = r(808529);
let et = (0, h.createContext)(null),
    er = (0, h.createContext)(null),
    en = (0, h.forwardRef)(function (e, t) {
        return (
            ([e, t] = (0, i.JT)(e, t, et)),
            h.createElement(
                p.Provider,
                { value: null },
                h.createElement(s.GQ, { content: e.children }, (r) =>
                    h.createElement(ei, { props: e, forwardedRef: t, collection: r }),
                ),
            )
        );
    });
function ei(e) {
    let { props: t, forwardedRef: r, collection: n } = e,
        a = (0, h.useRef)(null),
        { id: s, ...u } = t;
    [u, a] = (0, i.JT)(u, a, m.Co);
    let { filter: c, shouldUseVirtualFocus: d, ...g } = u,
        [y, _] = (0, i._E)(!t["aria-label"] && !t["aria-labelledby"]),
        O = (0, J.p)({ ...g, children: void 0, collection: n }),
        I = (0, J.Z)(O, c),
        D = (0, l.$)(u, { global: !0 }),
        L = Object.fromEntries(
            Object.entries(D).map((e) => {
                let [t, r] = e;
                return [t, "id" === t ? r : void 0];
            }),
        ),
        {
            gridProps: N,
            labelProps: F,
            descriptionProps: j,
            errorMessageProps: V,
        } = (function (e, t, r) {
            let { direction: n } = (0, M.Y)(),
                i =
                    e.keyboardDelegate ||
                    new (0, P.n)({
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
                    errorMessageProps: u,
                } = (0, k.M)({ ...e, labelElementType: "span" }),
                { gridProps: c } = (function (e, t, r) {
                    let {
                        isVirtualized: n,
                        keyboardDelegate: i,
                        layoutDelegate: a,
                        onAction: o,
                        disallowTypeAhead: s,
                        linkBehavior: u = "action",
                        keyboardNavigationBehavior: c = "arrow",
                        escapeKeyBehavior: d = "clearSelection",
                        shouldSelectOnPressUp: p,
                    } = e;
                    e["aria-label"] ||
                        e["aria-labelledby"] ||
                        console.warn("An aria-label or aria-labelledby prop is required for accessibility.");
                    let { listProps: m } = (function (e) {
                            let {
                                    selectionManager: t,
                                    collection: r,
                                    disabledKeys: n,
                                    ref: i,
                                    keyboardDelegate: a,
                                    layoutDelegate: o,
                                    orientation: s,
                                } = e,
                                l = (0, S.Q)({ usage: "search", sensitivity: "base" }),
                                u = t.disabledBehavior,
                                c = (0, h.useMemo)(
                                    () =>
                                        a ||
                                        new (0, P.n)({
                                            collection: r,
                                            disabledKeys: n,
                                            disabledBehavior: u,
                                            ref: i,
                                            collator: l,
                                            layoutDelegate: o,
                                            orientation: s,
                                        }),
                                    [a, o, r, n, i, l, u, s],
                                ),
                                { collectionProps: d } = (0, C.y)({
                                    ...e,
                                    ref: i,
                                    selectionManager: t,
                                    keyboardDelegate: c,
                                });
                            return { listProps: d };
                        })({
                            selectionManager: t.selectionManager,
                            collection: t.collection,
                            disabledKeys: t.disabledKeys,
                            ref: r,
                            keyboardDelegate: i,
                            layoutDelegate: a,
                            isVirtualized: n,
                            selectOnFocus: "replace" === t.selectionManager.selectionBehavior,
                            shouldFocusWrap: e.shouldFocusWrap,
                            linkBehavior: u,
                            disallowTypeAhead: s,
                            autoFocus: e.autoFocus,
                            escapeKeyBehavior: d,
                            UNSTABLE_focusOnEntry: e.UNSTABLE_focusOnEntry,
                        }),
                        g = (0, T.Bi)(e.id);
                    b.set(t, {
                        id: g,
                        onAction: o,
                        linkBehavior: u,
                        keyboardNavigationBehavior: c,
                        shouldSelectOnPressUp: p,
                    });
                    let y = (0, x.m)({ selectionManager: t.selectionManager, hasItemActions: !!o }),
                        v = (0, E.$)(r, { isDisabled: 0 !== t.collection.size }),
                        _ = (0, l.$)(e, { labelable: !0 }),
                        k = (0, f.v)(
                            _,
                            {
                                role: "grid",
                                id: g,
                                "aria-multiselectable":
                                    "multiple" === t.selectionManager.selectionMode ? "true" : void 0,
                            },
                            0 === t.collection.size ? { tabIndex: v ? -1 : 0 } : m,
                            y,
                        );
                    return (
                        n && ((k["aria-rowcount"] = t.collection.size), (k["aria-colcount"] = 1)),
                        (0, w.H)({}, t),
                        { gridProps: k }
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
                [d, p] = (0, h.useState)(!1),
                { focusWithinProps: m } = (0, A.R)({ onFocusWithinChange: p }),
                g = (0, l.$)(e),
                y = (0, h.useRef)(t.collection.size);
            return (
                (0, h.useEffect)(() => {
                    (r.current && y.current > 0 && 0 === t.collection.size && d && r.current.focus(),
                        (y.current = t.collection.size));
                }, [t.collection.size, d, r]),
                R.set(t, { onRemove: e.onRemove }),
                {
                    gridProps: (0, f.v)(c, g, {
                        role: t.collection.size ? "grid" : "group",
                        "aria-atomic": !1,
                        "aria-relevant": "additions",
                        "aria-live": d ? "polite" : "off",
                        ...m,
                        ...o,
                    }),
                    labelProps: a,
                    descriptionProps: s,
                    errorMessageProps: u,
                }
            );
        })({ ...g, ...L, label: _ }, I, a);
    return h.createElement(
        i.tT.div,
        {
            render: t.render,
            ...D,
            id: s,
            ref: r,
            slot: t.slot || void 0,
            className: t.className ?? "react-aria-TagGroup",
            style: t.style,
        },
        h.createElement(
            i.Kq,
            {
                values: [
                    [o.I, { ...F, elementType: "span", ref: y }],
                    [er, { ...N, ref: a }],
                    [p, I],
                    [v.h, { slots: { description: j, errorMessage: V } }],
                ],
            },
            t.children,
        ),
    );
}
let ea = (0, h.forwardRef)(function (e, t) {
    return (0, h.useContext)(p) ? h.createElement(eo, { props: e, forwardedRef: t }) : h.createElement(s.pM, e);
});
function eo(e) {
    let { props: t, forwardedRef: r } = e,
        n = (0, h.useContext)(p),
        { CollectionRoot: o } = (0, h.useContext)(a.zL),
        [s, u] = (0, i.JT)({}, r, er),
        { focusProps: c, isFocused: d, isFocusVisible: m } = (0, Z.o)(),
        g = { isEmpty: 0 === n.collection.size, isFocused: d, isFocusVisible: m, state: n },
        v = (0, i.Sl)({ ...t, children: void 0, defaultClassName: "react-aria-TagList", values: g }),
        b = (0, a.l2)(n.selectionManager.focusedKey),
        _ = (0, l.$)(t, { global: !0 });
    return h.createElement(
        i.tT.div,
        {
            ...(0, f.v)(_, v, s, c),
            ref: u,
            "data-empty": 0 === n.collection.size || void 0,
            "data-focused": d || void 0,
            "data-focus-visible": m || void 0,
        },
        h.createElement(
            y.D,
            null,
            0 === n.collection.size && t.renderEmptyState
                ? t.renderEmptyState(g)
                : h.createElement(o, { collection: n.collection, persistedKeys: b }),
        ),
    );
}
let es = (0, s.KU)(c._B, (e, t, r) => {
    let o = (0, h.useContext)(p),
        s = (0, ee.U)(t),
        { focusProps: u, isFocusVisible: c } = (0, Z.o)({ within: !1 }),
        {
            rowProps: d,
            gridCellProps: m,
            removeButtonProps: y,
            ...v
        } = (function (e, t, r) {
            var n;
            let { item: i } = e,
                a = (0, X.o)((n = O) && n.__esModule ? n.default : n, "@react-aria/tag"),
                o = (0, T.Bi)(),
                { onRemove: s } = R.get(t) || {},
                {
                    rowProps: u,
                    gridCellProps: c,
                    ...d
                } = (function (e, t, r) {
                    let { node: n, isVirtualized: i, focusMode: a = "row", allowsArrowNavigation: o } = e,
                        { direction: s } = (0, M.Y)(),
                        {
                            onAction: l,
                            linkBehavior: u,
                            keyboardNavigationBehavior: c,
                            shouldSelectOnPressUp: d,
                        } = b.get(t),
                        p = (0, T.X1)(),
                        m = (0, h.useRef)(null),
                        g = () => {
                            if (null !== r.current) {
                                if ("child" === a) {
                                    if ((0, F.ae)(r.current) && r.current !== (0, F.bq)((0, V.TW)(r.current))) return;
                                    let e = (0, j.N$)(r.current, { tabbable: !0 }).firstChild();
                                    if (e) {
                                        ((0, N.l)(e), (0, $.o)(e, { containingElement: (0, B.m)(e) }));
                                        return;
                                    }
                                }
                                ((null == m.current || n.key === m.current) && (0, F.ae)(r.current)) ||
                                    (0, N.l)(r.current);
                            }
                        },
                        y = {},
                        v = e.hasChildItems,
                        w = t.selectionManager.isLink(n.key);
                    if (null != n && "expandedKeys" in t) {
                        let e = t.collection.getChildren?.(n.key);
                        ((v = v || [...(e ?? [])].length > 1),
                            null == l &&
                                !w &&
                                "none" === t.selectionManager.selectionMode &&
                                v &&
                                (l = () => t.toggleKey(n.key)));
                        let r = v ? t.expandedKeys.has(n.key) : void 0,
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
                        y = {
                            "aria-expanded": r,
                            "aria-level": n.level + 1,
                            "aria-posinset": a + 1,
                            "aria-setsize": i,
                        };
                    }
                    let { itemProps: E, ...x } = (0, W.p)({
                            selectionManager: t.selectionManager,
                            key: n.key,
                            ref: r,
                            isVirtualized: i,
                            shouldSelectOnPressUp: e.shouldSelectOnPressUp || d,
                            onAction:
                                l || n.props?.onAction
                                    ? (0, L.c)(n.props?.onAction, l ? () => l(n.key) : void 0)
                                    : void 0,
                            focus: g,
                            linkBehavior: u,
                        }),
                        C = (0, H.HI)(n.props),
                        P = x.hasAction ? C : {},
                        S = (0, f.v)(E, P, {
                            role: "row",
                            onKeyDownCapture:
                                "arrow" === c || o
                                    ? (e) => {
                                          let i = (0, F.bq)((0, V.TW)(r.current));
                                          if (!(0, F.sD)(e.currentTarget, (0, F.wt)(e)) || !r.current || !i) return;
                                          let a = (0, j.N$)(r.current);
                                          if (((a.currentNode = i), !G(e, t, n, v, s, i, r.current, o)))
                                              switch (e.key) {
                                                  case "ArrowLeft":
                                                      if ("arrow" === c) {
                                                          let t = "rtl" === s ? a.nextNode() : a.previousNode();
                                                          if (t)
                                                              (e.preventDefault(),
                                                                  e.stopPropagation(),
                                                                  (0, N.l)(t),
                                                                  (0, $.o)(t, {
                                                                      containingElement: (0, B.m)(r.current),
                                                                  }));
                                                          else if (
                                                              (e.preventDefault(), e.stopPropagation(), "rtl" === s)
                                                          )
                                                              ((0, N.l)(r.current),
                                                                  (0, $.o)(r.current, {
                                                                      containingElement: (0, B.m)(r.current),
                                                                  }));
                                                          else {
                                                              a.currentNode = r.current;
                                                              let e = Y(a);
                                                              e &&
                                                                  ((0, N.l)(e),
                                                                  (0, $.o)(e, {
                                                                      containingElement: (0, B.m)(r.current),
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
                                                                  (0, N.l)(t),
                                                                  (0, $.o)(t, {
                                                                      containingElement: (0, B.m)(r.current),
                                                                  }));
                                                          else if (
                                                              (e.preventDefault(), e.stopPropagation(), "ltr" === s)
                                                          )
                                                              ((0, N.l)(r.current),
                                                                  (0, $.o)(r.current, {
                                                                      containingElement: (0, B.m)(r.current),
                                                                  }));
                                                          else {
                                                              a.currentNode = r.current;
                                                              let e = Y(a);
                                                              e &&
                                                                  ((0, N.l)(e),
                                                                  (0, $.o)(e, {
                                                                      containingElement: (0, B.m)(r.current),
                                                                  }));
                                                          }
                                                      }
                                                      break;
                                                  case "ArrowUp":
                                                  case "ArrowDown":
                                                      !e.altKey &&
                                                          (0, F.sD)(r.current, (0, F.wt)(e)) &&
                                                          (e.stopPropagation(),
                                                          e.preventDefault(),
                                                          r.current.parentElement?.dispatchEvent(
                                                              new KeyboardEvent(e.nativeEvent.type, e.nativeEvent),
                                                          ));
                                              }
                                      }
                                    : void 0,
                            onFocus: (e) => {
                                if (((m.current = n.key), (0, F.wt)(e) !== r.current)) {
                                    (0, U.pP)() || t.selectionManager.setFocusedKey(n.key);
                                    return;
                                }
                                ("child" === a && e.relatedTarget && (0, F.sD)(r.current, e.relatedTarget)) ||
                                    requestAnimationFrame(() => {
                                        "child" === a && (0, F.bq)((0, V.TW)(r.current)) === r.current && g();
                                    });
                            },
                            "aria-label": n["aria-label"] || n.textValue || void 0,
                            "aria-selected": t.selectionManager.canSelectItem(n.key)
                                ? t.selectionManager.isSelected(n.key)
                                : void 0,
                            "aria-disabled": t.selectionManager.isDisabled(n.key) || void 0,
                            "aria-labelledby": p && (n["aria-label"] || n.textValue) ? `${_(t, n.key)} ${p}` : void 0,
                            id: _(t, n.key),
                        });
                    "child" === a && o && "tab" === c && (S.tabIndex = -1);
                    let k = S.onKeyDown;
                    if (
                        ((S.onKeyDown = (e) => {
                            (((e) => {
                                let i = (0, F.bq)((0, V.TW)(r.current));
                                if ((0, F.sD)(e.currentTarget, (0, F.wt)(e)) && r.current && i) {
                                    if ("tab" === c) {
                                        if ((0, F.wt)(e) !== r.current && "Tab" !== e.key) return e.stopPropagation();
                                        if (G(e, t, n, v, s, i, r.current, o)) return;
                                    }
                                    if ("Tab" === e.key && "tab" === c) {
                                        let t = (0, j.N$)(r.current, { tabbable: !0 });
                                        ((t.currentNode = i),
                                            (e.shiftKey ? t.previousNode() : t.nextNode()) && e.stopPropagation());
                                    }
                                }
                            })(e),
                                e.isPropagationStopped() || k?.(e));
                        }),
                        i)
                    ) {
                        let { collection: e } = t,
                            r = [...e];
                        S["aria-rowindex"] = r.find((e) => "section" === e.type)
                            ? [...e.getKeys()]
                                  .filter((t) => e.getItem(t)?.type !== "section")
                                  .findIndex((e) => e === n.key) + 1
                            : n.index + 1;
                    }
                    return {
                        rowProps: { ...(0, f.v)(S, y) },
                        gridCellProps: { role: "gridcell", "aria-colindex": 1 },
                        descriptionProps: { id: p },
                        ...x,
                    };
                })({ node: i }, t, r),
                { descriptionProps: p, ...m } = d,
                g = t.disabledKeys.has(i.key) || i.props.isDisabled,
                { keyboardProps: y } = (0, q.d)({
                    isDisabled: g,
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
                v = (0, U.lb)();
            "virtual" === v && "u" > typeof window && "ontouchstart" in window && (v = "pointer");
            let w = s && ("keyboard" === v || "virtual" === v) ? a.format("removeDescription") : "",
                E = (0, I.I)(w),
                x = i.key === t.selectionManager.focusedKey,
                C = null != t.selectionManager.focusedKey,
                P = -1;
            g || (!x && C) || (P = 0);
            let S = (0, l.$)(i.props),
                k = (0, H.HI)(i.props),
                { focusableProps: A } = (0, D.Wc)({ ...i.props, isDisabled: g }, r);
            return {
                removeButtonProps: {
                    "aria-label": a.format("removeButtonLabel"),
                    "aria-labelledby": `${o} ${u.id}`,
                    isDisabled: g,
                    id: o,
                    onPress: () => (s ? s(new Set([i.key])) : null),
                },
                rowProps: (0, f.v)(A, u, S, k, {
                    tabIndex: P,
                    ...(s ? y : {}),
                    "aria-describedby": E["aria-describedby"],
                }),
                gridCellProps: (0, f.v)(c, {
                    "aria-errormessage": e["aria-errormessage"],
                    "aria-label": e["aria-label"],
                }),
                ...m,
                allowsRemoving: !!s,
            };
        })({ item: r }, o, s),
        { hoverProps: w, isHovered: E } = (0, Q.M)({
            isDisabled: !v.allowsSelection && !v.hasAction,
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
                ...v,
                isFocusVisible: c,
                isHovered: E,
                selectionMode: o.selectionManager.selectionMode,
                selectionBehavior: o.selectionManager.selectionBehavior,
            },
        });
    (0, h.useEffect)(() => {
        r.textValue;
    }, [r.textValue]);
    let C = (0, l.$)(e, { global: !0 });
    return (
        delete C.id,
        delete C.onClick,
        h.createElement(
            i.tT.div,
            {
                ref: s,
                ...(0, f.v)(C, x, d, u, w),
                "data-selected": v.isSelected || void 0,
                "data-disabled": v.isDisabled || void 0,
                "data-hovered": E || void 0,
                "data-focused": v.isFocused || void 0,
                "data-focus-visible": c || void 0,
                "data-pressed": v.isPressed || void 0,
                "data-allows-removing": v.allowsRemoving || void 0,
                "data-selection-mode":
                    "none" === o.selectionManager.selectionMode ? void 0 : o.selectionManager.selectionMode,
            },
            h.createElement(
                "div",
                { ...m, style: { display: "contents" } },
                h.createElement(
                    i.Kq,
                    {
                        values: [
                            [n.k, { slots: { remove: y } }],
                            [a.zL, a.N],
                            [g.r, { isSelected: v.isSelected }],
                        ],
                    },
                    x.children,
                ),
            ),
        )
    );
});
