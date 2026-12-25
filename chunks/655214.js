r.d(t, { qF: () => $, nh: () => Y, DN: () => W });
var n = r(980807),
    i = r(640324),
    a = r(844078),
    o = r(582128);
let s = (0, o.createContext)({});
var l = r(387308),
    u = r(527717),
    c = r(959681);
let d = (0, o.createContext)({});
class f extends c.Pt {
    static #f = (this.type = "separator");
    filter(e, t) {
        let r = t.getItem(this.prevKey);
        if (r && "separator" !== r.type) {
            let r = this.clone();
            return (t.addDescendants(r, e), r);
        }
        return null;
    }
}
var p = r(3112),
    h = r(301153),
    m = r(892730);
let g = new WeakMap();
var y = r(652664),
    v = r(371716),
    b = r(802649),
    _ = r(514912),
    w = r(555790),
    E = r(685485),
    x = r(478793),
    T = r(272275),
    C = r(599291),
    S = r(62998),
    P = r(243898);
let k = new WeakMap();
var M = r(507553),
    A = r(912295),
    R = r(212277),
    D = r(605327),
    I = r(580584),
    O = r(523816),
    L = r(168538),
    N = r(454101),
    F = r(736570),
    j = r(376541),
    V = r(677654),
    B = r(808529);
let U = (0, o.createContext)(null),
    W = (0, o.createContext)(null),
    $ = (0, o.forwardRef)(function (e, t) {
        [e, t] = (0, n.JT)(e, t, U);
        let r = (0, o.useContext)(W);
        return r
            ? o.createElement(K, { state: r, props: e, listBoxRef: t })
            : o.createElement(M.GQ, { content: o.createElement(M.pM, e) }, (r) =>
                  o.createElement(H, { props: e, listBoxRef: t, collection: r }),
              );
    });
function H(e) {
    let { props: t, listBoxRef: r, collection: n } = e;
    t = { ...t, collection: n, children: null, items: null };
    let { layoutDelegate: a } = (0, o.useContext)(i.zL),
        s = (0, I.p)({ ...t, layoutDelegate: a });
    return o.createElement(K, { state: s, props: t, listBoxRef: r });
}
function K(e) {
    let t,
        r,
        s,
        { state: u, props: c, listBoxRef: f } = e;
    [c, f] = (0, n.JT)(c, f, l.Co);
    let { dragAndDropHooks: h, layout: E = "stack", orientation: x = "vertical", filter: T } = c,
        C = (0, I.Z)(u, T),
        { collection: S, selectionManager: P } = C,
        k = !!h?.useDraggableCollectionState,
        M = !!h?.useDroppableCollectionState,
        { direction: R } = (0, V.Y)(),
        { disabledBehavior: O, disabledKeys: N } = P,
        j = (0, L.Q)({ usage: "search", sensitivity: "base" }),
        { isVirtualized: B, layoutDelegate: $, dropTargetDelegate: H, CollectionRoot: K } = (0, o.useContext)(i.zL),
        Y = (0, o.useMemo)(
            () =>
                c.keyboardDelegate ||
                new (0, D.n)({
                    collection: S,
                    collator: j,
                    ref: f,
                    disabledKeys: N,
                    disabledBehavior: O,
                    layout: E,
                    orientation: x,
                    direction: R,
                    layoutDelegate: $,
                }),
            [S, j, f, O, N, x, R, c.keyboardDelegate, E, $],
        ),
        { listBoxProps: q } = (function (e, t, r) {
            let n = (0, m.$)(e, { labelable: !0 }),
                i = e.selectionBehavior || "toggle",
                a = e.orientation || "vertical",
                o = e.linkBehavior || ("replace" === i ? "action" : "override");
            "toggle" === i && "action" === o && (o = "override");
            let { listProps: s } = (0, w.y)({
                    ...e,
                    ref: r,
                    selectionManager: t.selectionManager,
                    collection: t.collection,
                    disabledKeys: t.disabledKeys,
                    linkBehavior: o,
                }),
                { focusWithinProps: l } = (0, v.R)({
                    onFocusWithin: e.onFocus,
                    onBlurWithin: e.onBlur,
                    onFocusWithinChange: e.onFocusChange,
                }),
                u = (0, b.Bi)(e.id);
            g.set(t, {
                id: u,
                shouldUseVirtualFocus: e.shouldUseVirtualFocus,
                shouldSelectOnPressUp: e.shouldSelectOnPressUp,
                shouldFocusOnHover: e.shouldFocusOnHover,
                isVirtualized: e.isVirtualized,
                onAction: e.onAction,
                linkBehavior: o,
                UNSTABLE_itemBehavior: e.UNSTABLE_itemBehavior,
            });
            let { labelProps: c, fieldProps: d } = (0, _.M)({ ...e, id: u, labelElementType: "span" });
            return {
                labelProps: c,
                listBoxProps: (0, y.v)(
                    n,
                    l,
                    "multiple" === t.selectionManager.selectionMode ? { "aria-multiselectable": "true" } : {},
                    { role: "listbox", "aria-orientation": a, ...(0, y.v)(d, s) },
                ),
            };
        })({ ...c, shouldSelectOnPressUp: k || c.shouldSelectOnPressUp, keyboardDelegate: Y, isVirtualized: B }, C, f);
    ((0, o.useRef)(k), (0, o.useRef)(M), (0, o.useEffect)(() => {}, [k, M]));
    let X = !1,
        J = null,
        Z = (0, o.useRef)(null);
    if (k && h) {
        ((t = h.useDraggableCollectionState({
            collection: S,
            selectionManager: P,
            preview: h.renderDragPreview ? Z : void 0,
        })),
            h.useDraggableCollection({}, t, f));
        let e = h.DragPreview;
        J = h.renderDragPreview ? o.createElement(e, { ref: Z }, h.renderDragPreview) : null;
    }
    if (M && h) {
        r = h.useDroppableCollectionState({ collection: S, selectionManager: P });
        let e =
            h.dropTargetDelegate ||
            H ||
            new h.ListDropTargetDelegate(S, f, { orientation: x, layout: E, direction: R });
        ((s = h.useDroppableCollection({ keyboardDelegate: Y, dropTargetDelegate: e }, r, f)),
            (X = r.isDropTarget({ type: "root" })));
    }
    let { focusProps: Q, isFocused: ee, isFocusVisible: et } = (0, F.o)(),
        er = 0 === C.collection.size,
        en = {
            isDropTarget: X,
            isEmpty: er,
            isFocused: ee,
            isFocusVisible: et,
            layout: c.layout || "stack",
            orientation: x,
            state: C,
        },
        ei = (0, n.Sl)({ ...c, children: void 0, defaultClassName: "react-aria-ListBox", values: en }),
        ea = null;
    er &&
        c.renderEmptyState &&
        (ea = o.createElement("div", { role: "option", style: { display: "contents" } }, c.renderEmptyState(en)));
    let eo = (0, m.$)(c, { global: !0 });
    return o.createElement(
        A.n1,
        null,
        o.createElement(
            n.tT.div,
            {
                ...(0, y.v)(eo, ei, q, Q, s?.collectionProps),
                ref: f,
                slot: c.slot || void 0,
                onScroll: c.onScroll,
                "data-drop-target": X || void 0,
                "data-empty": er || void 0,
                "data-focused": ee || void 0,
                "data-focus-visible": et || void 0,
                "data-layout": c.layout || "stack",
                "data-orientation": x,
            },
            o.createElement(
                n.Kq,
                {
                    values: [
                        [U, c],
                        [W, C],
                        [a.Ux, { dragAndDropHooks: h, dragState: t, dropState: r }],
                        [d, { elementType: "div" }],
                        [a.U5, { render: G }],
                        [i.P2, { name: "ListBoxSection", render: z }],
                    ],
                },
                o.createElement(
                    p.D,
                    null,
                    o.createElement(K, {
                        collection: S,
                        scrollRef: f,
                        persistedKeys: (0, a.XW)(P, h, r),
                        renderDropIndicator: (0, a.oC)(h, r),
                    }),
                ),
            ),
            ea,
            J,
        ),
    );
}
function z(e, t, r) {
    let l = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "react-aria-ListBoxSection",
        u = (0, o.useContext)(W),
        { dragAndDropHooks: c, dropState: d } = (0, o.useContext)(a.Ux),
        { CollectionBranch: f } = (0, o.useContext)(i.zL),
        [p, h] = (0, n._E)(),
        { headingProps: g, groupProps: v } = (function (e) {
            let { heading: t, "aria-label": r } = e,
                n = (0, b.Bi)();
            return {
                itemProps: { role: "presentation" },
                headingProps: t
                    ? {
                          id: n,
                          role: "presentation",
                          onMouseDown: (e) => {
                              e.preventDefault();
                          },
                      }
                    : {},
                groupProps: { role: "group", "aria-label": r, "aria-labelledby": t ? n : void 0 },
            };
        })({ heading: h, "aria-label": e["aria-label"] ?? void 0 }),
        _ = (0, n.Sl)({ ...e, id: void 0, children: void 0, defaultClassName: l, values: void 0 }),
        w = (0, m.$)(e, { global: !0 });
    return (
        delete w.id,
        o.createElement(
            n.tT.section,
            { ...(0, y.v)(w, _, v), ref: t },
            o.createElement(
                s.Provider,
                { value: { ...g, ref: p } },
                o.createElement(f, { collection: u.collection, parent: r, renderDropIndicator: (0, a.oC)(c, d) }),
            ),
        )
    );
}
let Y = (0, M.KU)(c._B, function (e, t, r) {
    let i = (0, B.U)(t),
        s = (0, o.useContext)(W),
        { dragAndDropHooks: l, dragState: c, dropState: d } = (0, o.useContext)(a.Ux),
        f = c && !(c.isDisabled || c.selectionManager.isDisabled(r.key)),
        {
            optionProps: p,
            labelProps: v,
            descriptionProps: _,
            ...w
        } = (function (e, t, r) {
            let { key: n } = e,
                i = g.get(t),
                a = e.isDisabled ?? t.selectionManager.isDisabled(n),
                o = e.isSelected ?? t.selectionManager.isSelected(n),
                s = e.shouldSelectOnPressUp ?? i?.shouldSelectOnPressUp,
                l = e.shouldFocusOnHover ?? i?.shouldFocusOnHover,
                u = e.shouldUseVirtualFocus ?? i?.shouldUseVirtualFocus,
                c = e.isVirtualized ?? i?.isVirtualized,
                d = (0, b.X1)(),
                f = (0, b.X1)(),
                p = {
                    role: "option",
                    "aria-disabled": a || void 0,
                    "aria-selected": "none" !== t.selectionManager.selectionMode ? o : void 0,
                    "aria-label": e["aria-label"],
                    "aria-labelledby": d,
                    "aria-describedby": f,
                },
                h = t.collection.getItem(n);
            if (c) {
                let e = Number(h?.index);
                ((p["aria-posinset"] = Number.isNaN(e) ? void 0 : e + 1),
                    (p["aria-setsize"] = (function (e) {
                        let t = k.get(e);
                        if (null != t) return t;
                        let r = 0,
                            n = (t) => {
                                for (let i of t) "section" === i.type ? n((0, P.iQ)(i, e)) : "item" === i.type && r++;
                            };
                        return (n(e), k.set(e, r), r);
                    })(t.collection)));
            }
            let v = i?.onAction ? () => i?.onAction?.(n) : void 0,
                _ = (function (e, t) {
                    let r = g.get(e);
                    if (!r) throw Error("Unknown list");
                    return `${r.id}-option-${"string" == typeof t ? t.replace(/\s*/g, "") : "" + t}`;
                })(t, n),
                {
                    itemProps: w,
                    isPressed: M,
                    isFocused: A,
                    hasAction: R,
                    allowsSelection: D,
                } = (0, T.p)({
                    selectionManager: t.selectionManager,
                    key: n,
                    ref: r,
                    shouldSelectOnPressUp: s,
                    allowsDifferentPressOrigin: s && l,
                    isVirtualized: c,
                    shouldUseVirtualFocus: u,
                    isDisabled: a,
                    onAction: v || h?.props?.onAction ? (0, E.c)(h?.props?.onAction, v) : void 0,
                    linkBehavior: i?.linkBehavior,
                    UNSTABLE_itemBehavior: i?.UNSTABLE_itemBehavior,
                    id: _,
                }),
                { hoverProps: I } = (0, C.M)({
                    isDisabled: a || !l,
                    onHoverStart() {
                        (0, x.pP)() || (t.selectionManager.setFocused(!0), t.selectionManager.setFocusedKey(n));
                    },
                }),
                O = (0, m.$)(h?.props);
            delete O.id;
            let L = (0, S._h)(h?.props);
            return {
                optionProps: { ...p, ...(0, y.v)(O, w, I, L), id: _ },
                labelProps: { id: d },
                descriptionProps: { id: f },
                isFocused: A,
                isFocusVisible: A && t.selectionManager.isFocused && (0, x.pP)(),
                isSelected: o,
                isDisabled: a,
                isPressed: M,
                allowsSelection: D,
                hasAction: R,
            };
        })({ key: r.key, "aria-label": e?.["aria-label"] }, s, i),
        { hoverProps: M, isHovered: A } = (0, C.M)({
            isDisabled: !w.allowsSelection && !w.hasAction && !f,
            onHoverStart: r.props.onHoverStart,
            onHoverChange: r.props.onHoverChange,
            onHoverEnd: r.props.onHoverEnd,
        }),
        { keyboardProps: R } = (0, j.d)(e),
        { focusProps: D } = (0, N.i)(e),
        I = null;
    c && l && (I = l.useDraggableItem({ key: r.key, hasAction: w.hasAction }, c));
    let O = null;
    d && l && (O = l.useDroppableItem({ target: { type: "item", key: r.key, dropPosition: "on" } }, d, i));
    let L = c && c.isDragging(r.key),
        F = (0, n.Sl)({
            ...e,
            id: void 0,
            children: e.children,
            defaultClassName: "react-aria-ListBoxItem",
            values: {
                ...w,
                isHovered: A,
                selectionMode: s.selectionManager.selectionMode,
                selectionBehavior: s.selectionManager.selectionBehavior,
                allowsDragging: !!c,
                isDragging: L,
                isDropTarget: O?.isDropTarget,
            },
        });
    (0, o.useEffect)(() => {
        r.textValue;
    }, [r.textValue]);
    let V = e.href ? n.tT.a : n.tT.div,
        U = (0, m.$)(e, { global: !0 });
    return (
        delete U.id,
        delete U.onClick,
        e.href && null == p.tabIndex && (p.tabIndex = -1),
        o.createElement(
            V,
            {
                ...(0, y.v)(U, F, p, M, R, D, I?.dragProps, O?.dropProps),
                ref: i,
                "data-allows-dragging": !!c || void 0,
                "data-selected": w.isSelected || void 0,
                "data-disabled": w.isDisabled || void 0,
                "data-hovered": A || void 0,
                "data-focused": w.isFocused || void 0,
                "data-focus-visible": w.isFocusVisible || void 0,
                "data-pressed": w.isPressed || void 0,
                "data-dragging": L || void 0,
                "data-drop-target": O?.isDropTarget || void 0,
                "data-selection-mode":
                    "none" === s.selectionManager.selectionMode ? void 0 : s.selectionManager.selectionMode,
            },
            o.createElement(
                n.Kq,
                {
                    values: [
                        [h.h, { slots: { [n.P_]: v, label: v, description: _ } }],
                        [u.r, { isSelected: w.isSelected }],
                    ],
                },
                F.children,
            ),
        )
    );
});
function G(e, t) {
    t = (0, B.U)(t);
    let { dragAndDropHooks: r, dropState: n } = (0, o.useContext)(a.Ux),
        { dropIndicatorProps: i, isHidden: s, isDropTarget: l } = r.useDropIndicator(e, n, t);
    return s ? null : o.createElement(q, { ...e, dropIndicatorProps: i, isDropTarget: l, ref: t });
}
let q = (0, o.forwardRef)(function (e, t) {
    let { dropIndicatorProps: r, isDropTarget: i, ...a } = e,
        s = (0, n.Sl)({ ...a, defaultClassName: "react-aria-DropIndicator", values: { isDropTarget: i } });
    return o.createElement(
        o.Fragment,
        null,
        o.createElement(n.tT.div, { ...r, ...s, role: "option", ref: t, "data-drop-target": i || void 0 }),
    );
});
(0, M.KU)(c.OJ, function (e, t, r) {
    let i = (0, o.useContext)(W),
        { isLoading: a, onLoadMore: s, scrollOffset: l, ...u } = e,
        c = (0, o.useRef)(null),
        d = (0, o.useMemo)(
            () => ({ onLoadMore: s, collection: i?.collection, sentinelRef: c, scrollOffset: l }),
            [s, l, i?.collection],
        );
    (0, O.n)(d, c);
    let f = (0, n.Sl)({
        ...u,
        id: void 0,
        children: r.rendered,
        defaultClassName: "react-aria-ListBoxLoadingIndicator",
        values: void 0,
    });
    return o.createElement(
        o.Fragment,
        null,
        o.createElement(
            "div",
            { style: { position: "relative", width: 0, height: 0 }, inert: (0, R.Y)(!0) },
            o.createElement("div", {
                "data-testid": "loadMoreSentinel",
                ref: c,
                style: { position: "absolute", height: 1, width: 1 },
            }),
        ),
        a &&
            f.children &&
            o.createElement(
                o.Fragment,
                null,
                o.createElement(
                    n.tT.div,
                    { ...(0, y.v)((0, m.$)(e, { global: !0 }), { tabIndex: -1 }), ...f, role: "option", ref: t },
                    f.children,
                ),
            ),
    );
});
