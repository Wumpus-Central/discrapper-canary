l.d(t, { fh: () => e1, VP: () => eU, fI: () => eZ, XI: () => eI, BF: () => eQ, A0: () => eF });
var n = l(51340),
    o = l(363426),
    r = l(980807),
    i = l(640324),
    s = l(844078),
    a = l(387308),
    c = l(527717),
    d = l(3112);
class u {
    setup(e, t, l) {
        ((this.delegate = e), (this.state = t), (this.direction = l));
    }
    getDropTargetFromPoint(e, t, l) {
        let n = this.delegate.getDropTargetFromPoint(e, t, l);
        return n && "root" !== n.type ? this.resolveDropTarget(n, e, t, l) : n;
    }
    resolveDropTarget(e, t, l, n) {
        let o,
            r = this.pointerTracking,
            i = l - r.lastY,
            s = t - r.lastX,
            a = r.yDirection,
            c = r.xDirection;
        if (
            (Math.abs(i) > 5 && ((r.yDirection = a = i > 0 ? "down" : "up"), (r.lastY = l)),
            Math.abs(s) > 10 && ((r.xDirection = c = s > 0 ? "right" : "left"), (r.lastX = t)),
            "before" === e.dropPosition)
        ) {
            let t = this.state.collection.getKeyBefore(e.key);
            for (; null != t;) {
                let e = this.state.collection.getItem(t);
                if (e?.type === "item") break;
                t = e?.parentKey ?? null;
            }
            if (null != t) {
                let l = { type: "item", key: t, dropPosition: "after" };
                n(l) && (e = l);
            }
        }
        let d = this.getPotentialTargets(e, n);
        return 0 === d.length
            ? { type: "root" }
            : (d.length > 1 ? (o = this.selectTarget(d, e, t, l, a, c)) : ((o = d[0]), (r.boundaryContext = null)), o);
    }
    getPotentialTargets(e, t) {
        if ("on" === e.dropPosition) return [e];
        let l = this.state.collection,
            n = l.getItem(e.key);
        for (; n && n?.type !== "item" && null != n.nextKey;) ((e.key = n.nextKey), (n = l.getItem(n.nextKey)));
        let o = [e];
        if (n && n.hasChildNodes && this.state.expandedKeys.has(n.key) && l.getChildren && "after" === e.dropPosition) {
            let e = null != n.firstChildKey ? l.getItem(n.firstChildKey) : null;
            for (; e && "item" !== e.type;) e = null != e.nextKey ? l.getItem(e.nextKey) : null;
            if (e?.type === "item") {
                let l = { type: "item", key: e.key, dropPosition: "before" };
                return t(l) ? [l] : [];
            }
        }
        if (n?.nextKey != null) return [e];
        let r = n?.parentKey,
            i = [];
        for (; null != r;) {
            let e = l.getItem(r),
                n = e?.nextKey != null ? l.getItem(e.nextKey) : null;
            if (!n || n.parentKey !== r) {
                let e = { type: "item", key: r, dropPosition: "after" };
                if ((t(e) && i.push(e), n)) break;
            }
            r = e?.parentKey;
        }
        if ((i.length > 0 && o.push(...i), 1 === o.length)) {
            let o = l.getKeyAfter(e.key),
                r = null != o ? l.getItem(o) : null;
            if (null != o && r && n && null != r.level && null != n.level && r.level > n.level) {
                let e = { type: "item", key: o, dropPosition: "before" };
                if (t(e)) return [e];
            }
        }
        return o.filter(t);
    }
    selectTarget(e, t, l, n, o, r) {
        if (e.length < 2) return e[0];
        let i = this.pointerTracking,
            s = this.state.collection.getItem(t.key),
            a = s?.parentKey;
        if (null == a) return e[0];
        if (!i.boundaryContext || i.boundaryContext.parentKey !== a) {
            let t = "up" === i.yDirection ? e.length - 1 : 0;
            i.boundaryContext = { parentKey: a, preferredTargetIndex: t, lastSwitchY: n, lastSwitchX: l };
        }
        let c = i.boundaryContext,
            d = Math.abs(l - c.lastSwitchX);
        if (Math.abs(n - c.lastSwitchY) > 5 && o) {
            let t = c.preferredTargetIndex || 0;
            ("down" === o && 0 === t
                ? (c.preferredTargetIndex = e.length - 1)
                : "up" === o && t === e.length - 1 && (c.preferredTargetIndex = 0),
                (i.xDirection = null));
        }
        if (d > 10 && r) {
            let t = c.preferredTargetIndex || 0;
            ("left" === r
                ? "ltr" === this.direction
                    ? t < e.length - 1 && ((c.preferredTargetIndex = t + 1), (c.lastSwitchX = l))
                    : t > 0 && ((c.preferredTargetIndex = t - 1), (c.lastSwitchX = l))
                : "right" === r &&
                  ("ltr" === this.direction
                      ? t > 0 && ((c.preferredTargetIndex = t - 1), (c.lastSwitchX = l))
                      : t < e.length - 1 && ((c.preferredTargetIndex = t + 1), (c.lastSwitchX = l))),
                (i.yDirection = null));
        }
        let u = Math.max(0, Math.min(c.preferredTargetIndex || 0, e.length - 1));
        return e[u];
    }
    constructor() {
        ((this.delegate = null),
            (this.state = null),
            (this.direction = "ltr"),
            (this.pointerTracking = { lastY: 0, lastX: 0, yDirection: null, xDirection: null, boundaryContext: null }));
    }
}
var p = l(959681),
    g = l(243898);
class y {
    constructor(e) {
        ((this.keyMap = new Map()), (this.keyMap = new Map()), (this.columnCount = e?.columnCount), (this.rows = []));
        let t = (n) => {
                let o = this.keyMap.get(n.key);
                (e.visitNode && (n = e.visitNode(n)), this.keyMap.set(n.key, n));
                let r = new Set(),
                    i = null,
                    s = !1;
                if ("item" === n.type) {
                    for (let e of n.childNodes)
                        if (e.props?.colSpan !== void 0) {
                            s = !0;
                            break;
                        }
                }
                for (let e of n.childNodes)
                    ("cell" === e.type &&
                        s &&
                        ((e.colspan = e.props?.colSpan),
                        (e.colSpan = e.props?.colSpan),
                        (e.colIndex = i ? (i.colIndex ?? i.index) + (i.colSpan ?? 1) : e.index)),
                        "cell" === e.type && null == e.parentKey && (e.parentKey = n.key),
                        r.add(e.key),
                        i ? ((i.nextKey = e.key), (e.prevKey = i.key)) : (e.prevKey = null),
                        t(e),
                        (i = e));
                if ((i && (i.nextKey = null), o)) for (let e of o.childNodes) r.has(e.key) || l(e);
            },
            l = (e) => {
                for (let t of (this.keyMap.delete(e.key), e.childNodes)) this.keyMap.get(t.key) === t && l(t);
            },
            n = null;
        for (let [l, o] of e.items.entries()) {
            let e = {
                ...o,
                level: o.level ?? 0,
                key: o.key ?? "row-" + l,
                type: o.type ?? "row",
                value: o.value ?? null,
                hasChildNodes: !0,
                childNodes: [...o.childNodes],
                rendered: o.rendered,
                textValue: o.textValue ?? "",
                index: o.index ?? l,
            };
            (n ? ((n.nextKey = e.key), (e.prevKey = n.key)) : (e.prevKey = null), this.rows.push(e), t(e), (n = e));
        }
        n && (n.nextKey = null);
    }
    *[Symbol.iterator]() {
        yield* [...this.rows];
    }
    get size() {
        return [...this.rows].length;
    }
    getKeys() {
        return this.keyMap.keys();
    }
    getKeyBefore(e) {
        let t = this.keyMap.get(e);
        return t ? (t.prevKey ?? null) : null;
    }
    getKeyAfter(e) {
        let t = this.keyMap.get(e);
        return t ? (t.nextKey ?? null) : null;
    }
    getFirstKey() {
        return [...this.rows][0]?.key;
    }
    getLastKey() {
        let e = [...this.rows];
        return e[e.length - 1]?.key;
    }
    getItem(e) {
        return this.keyMap.get(e) ?? null;
    }
    at(e) {
        let t = [...this.getKeys()];
        return this.getItem(t[e]);
    }
    getChildren(e) {
        let t = this.keyMap.get(e);
        return t?.childNodes || [];
    }
}
let h = "row-header-column-" + Math.random().toString(36).slice(2),
    m = "row-header-column-" + Math.random().toString(36).slice(2);
for (; h === m;) m = "row-header-column-" + Math.random().toString(36).slice(2);
function f(e, t) {
    if (0 === t.length) return [];
    let l = [],
        n = new Map();
    for (let o of t) {
        let t = o.parentKey,
            r = [o];
        for (; null != t;) {
            let l = e.get(t);
            if (!l) break;
            if (n.has(l)) {
                ((l.colSpan ??= 0), l.colSpan++, (l.colspan = l.colSpan));
                let { column: e, index: t } = n.get(l);
                if (t > r.length) break;
                for (let l = t; l < r.length; l++) e.splice(l, 0, null);
                for (let t = r.length; t < e.length; t++) e[t] && n.has(e[t]) && (n.get(e[t]).index = t);
            } else ((l.colSpan = 1), (l.colspan = 1), r.push(l), n.set(l, { column: r, index: r.length - 1 }));
            t = l.parentKey;
        }
        (l.push(r), (o.index = l.length - 1));
    }
    let o = Math.max(...l.map((e) => e.length)),
        r = Array(o)
            .fill(0)
            .map(() => []),
        i = 0;
    for (let e of l) {
        let t = o - 1;
        for (let l of e) {
            if (l) {
                let e = r[t],
                    n = e.reduce((e, t) => e + (t.colSpan ?? 1), 0);
                if (n < i) {
                    let o = {
                        type: "placeholder",
                        key: "placeholder-" + l.key,
                        colspan: i - n,
                        colSpan: i - n,
                        index: n,
                        value: null,
                        rendered: null,
                        level: t,
                        hasChildNodes: !1,
                        childNodes: [],
                        textValue: "",
                    };
                    (e.length > 0 && ((e[e.length - 1].nextKey = o.key), (o.prevKey = e[e.length - 1].key)), e.push(o));
                }
                (e.length > 0 && ((e[e.length - 1].nextKey = l.key), (l.prevKey = e[e.length - 1].key)),
                    (l.level = t),
                    (l.colIndex = i),
                    e.push(l));
            }
            t--;
        }
        i++;
    }
    let s = 0;
    for (let e of r) {
        let l = e.reduce((e, t) => e + (t.colSpan ?? 1), 0);
        if (l < t.length) {
            let n = {
                type: "placeholder",
                key: "placeholder-" + e[e.length - 1].key,
                colSpan: t.length - l,
                colspan: t.length - l,
                index: l,
                value: null,
                rendered: null,
                level: s,
                hasChildNodes: !1,
                childNodes: [],
                textValue: "",
                prevKey: e[e.length - 1].key,
            };
            e.push(n);
        }
        s++;
    }
    return r.map((e, t) => ({
        type: "headerrow",
        key: "headerrow-" + t,
        index: t,
        value: null,
        rendered: null,
        level: 0,
        hasChildNodes: !0,
        childNodes: e,
        textValue: "",
    }));
}
class v extends y {
    constructor(e, t, l) {
        let n = new Set(),
            o = null,
            r = [];
        if (l?.showSelectionCheckboxes) {
            let e = {
                type: "column",
                key: h,
                value: null,
                textValue: "",
                level: 0,
                index: +!!l?.showDragButtons,
                hasChildNodes: !1,
                rendered: null,
                childNodes: [],
                props: { isSelectionCell: !0 },
            };
            r.unshift(e);
        }
        if (l?.showDragButtons) {
            let e = {
                type: "column",
                key: m,
                value: null,
                textValue: "",
                level: 0,
                index: 0,
                hasChildNodes: !1,
                rendered: null,
                childNodes: [],
                props: { isDragButtonCell: !0 },
            };
            r.unshift(e);
        }
        let i = [],
            s = new Map(),
            a = (e) => {
                switch (e.type) {
                    case "body":
                        o = e;
                        break;
                    case "column":
                        (s.set(e.key, e), !e.hasChildNodes && (r.push(e), e.props.isRowHeader && n.add(e.key)));
                        break;
                    case "item":
                        i.push(e);
                        return;
                }
                for (let t of e.childNodes) a(t);
            };
        for (let t of e) a(t);
        let c = f(s, r);
        if (
            (c.forEach((e, t) => i.splice(t, 0, e)),
            super({ columnCount: r.length, items: i, visitNode: (e) => ((e.column = r[e.index]), e) }),
            (this._size = 0),
            (this.columns = r),
            (this.rowHeaderColumnKeys = n),
            (this.body = o),
            (this.headerRows = c),
            (this._size = [...o.childNodes].length),
            0 === this.rowHeaderColumnKeys.size)
        ) {
            let e = this.columns.find((e) => !e.props?.isDragButtonCell && !e.props?.isSelectionCell);
            e && this.rowHeaderColumnKeys.add(e.key);
        }
    }
    *[Symbol.iterator]() {
        yield* this.body.childNodes;
    }
    get size() {
        return this._size;
    }
    getKeys() {
        return this.keyMap.keys();
    }
    getKeyBefore(e) {
        let t = this.keyMap.get(e);
        return t?.prevKey ?? null;
    }
    getKeyAfter(e) {
        let t = this.keyMap.get(e);
        return t?.nextKey ?? null;
    }
    getFirstKey() {
        return (0, g.ue)(this.body.childNodes)?.key ?? null;
    }
    getLastKey() {
        return (0, g.W)(this.body.childNodes)?.key ?? null;
    }
    getItem(e) {
        return e === this.body.key ? this.body : (this.keyMap.get(e) ?? null);
    }
    at(e) {
        let t = [...this.getKeys()];
        return this.getItem(t[e]);
    }
    getChildren(e) {
        if (e === this.body.key) return this.body.childNodes;
        let t = this.getItem(e);
        return t?.type === "item" ? [...t.childNodes].filter((e) => "cell" === e.type) : super.getChildren(e);
    }
    getTextValue(e) {
        let t = this.getItem(e);
        if (!t) return "";
        if (t.textValue) return t.textValue;
        let l = this.rowHeaderColumnKeys;
        if (l) {
            let e = [];
            for (let n of t.childNodes) {
                let t = this.columns[n.index];
                if ((l.has(t.key) && n.textValue && e.push(n.textValue), e.length === l.size)) break;
            }
            return e.join(" ");
        }
        return "";
    }
}
var b = l(507553),
    k = l(892730),
    x = l(912295),
    K = l(212277),
    w = l(605327),
    S = l(523816),
    C = l(652664),
    z = l(161596),
    D = l(582128);
l(333007);
var E = l(75490),
    N = l(94681),
    I = l(210212),
    P = l(500243);
let M = { ascending: "descending", descending: "ascending" };
var $ = l(230240),
    A = l(736570),
    R = l(599291),
    T = l(677654),
    V = l(808529),
    F = l(29474),
    B = l(518206),
    j = l(377872);
class H {
    constructor(e) {
        if (
            ((this.collection = e.collection),
            (this.disabledKeys = e.disabledKeys),
            (this.disabledBehavior = e.disabledBehavior || "all"),
            (this.direction = e.direction),
            (this.collator = e.collator),
            !e.layout && !e.ref)
        )
            throw Error("Either a layout or a ref must be specified.");
        ((this.layoutDelegate = e.layoutDelegate || (e.layout ? new L(e.layout) : new (0, j.K)(e.ref))),
            (this.focusMode = e.focusMode ?? "row"));
    }
    isCell(e) {
        return "cell" === e.type;
    }
    isRow(e) {
        return "row" === e.type || "item" === e.type;
    }
    isDisabled(e) {
        return (
            "all" === this.disabledBehavior &&
            (e.props?.isDisabled || this.disabledKeys.has(e.key)) &&
            e.props?.disabledBehavior !== "selection"
        );
    }
    findPreviousKey(e, t) {
        let l = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
            n = null != e ? this.collection.getKeyBefore(e) : this.collection.getLastKey();
        for (; null != n;) {
            let e = this.collection.getItem(n);
            if (!e) break;
            if ((l || !this.isDisabled(e)) && (!t || t(e))) return n;
            n = this.collection.getKeyBefore(n);
        }
        return null;
    }
    findNextKey(e, t) {
        let l = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
            n = null != e ? this.collection.getKeyAfter(e) : this.collection.getFirstKey();
        for (; null != n;) {
            let e = this.collection.getItem(n);
            if (!e) break;
            if ((l || !this.isDisabled(e)) && (!t || t(e))) return n;
            if (null == (n = this.collection.getKeyAfter(n))) break;
        }
        return null;
    }
    getKeyForItemInRowByIndex(e) {
        let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (t < 0) return null;
        let l = this.collection.getItem(e);
        if (!l) return null;
        let n = 0;
        for (let e of (0, g.iQ)(l, this.collection)) {
            if ((e.colSpan && e.colSpan + n > t) || (e.colSpan && (n = n + e.colSpan - 1), n === t))
                return e.key ?? null;
            n++;
        }
        return null;
    }
    getKeyBelow(e, t) {
        let l = e,
            n = this.collection.getItem(l);
        if (!n || (this.isCell(n) && (l = n.parentKey ?? null), null == l)) return null;
        if (null != (l = this.findNextKey(l, (e) => "item" === e.type, t?.includeDisabled))) {
            if (this.isCell(n)) {
                let e = n.colIndex ? n.colIndex : n.index;
                return this.getKeyForItemInRowByIndex(l, e);
            }
            if ("row" === this.focusMode) return l;
        }
        return null;
    }
    getKeyAbove(e, t) {
        let l = e,
            n = this.collection.getItem(l);
        if (!n || (this.isCell(n) && (l = n.parentKey ?? null), null == l)) return null;
        if (null != (l = this.findPreviousKey(l, (e) => "item" === e.type, t?.includeDisabled))) {
            if (this.isCell(n)) {
                let e = n.colIndex ? n.colIndex : n.index;
                return this.getKeyForItemInRowByIndex(l, e);
            }
            if ("row" === this.focusMode) return l;
        }
        return null;
    }
    getKeyRightOf(e) {
        let t = this.collection.getItem(e);
        if (!t) return null;
        if (this.isRow(t)) {
            let e = (0, g.iQ)(t, this.collection);
            return ("rtl" === this.direction ? (0, g.W)(e)?.key : (0, g.ue)(e)?.key) ?? null;
        }
        if (this.isCell(t) && null != t.parentKey) {
            let l = this.collection.getItem(t.parentKey);
            if (!l) return null;
            let n = (0, g.iQ)(l, this.collection),
                o = ("rtl" === this.direction ? (0, g.cj)(n, t.index - 1) : (0, g.cj)(n, t.index + 1)) ?? null;
            return o
                ? (o.key ?? null)
                : "row" === this.focusMode
                  ? (t.parentKey ?? null)
                  : (("rtl" === this.direction ? this.getFirstKey(e) : this.getLastKey(e)) ?? null);
        }
        return null;
    }
    getKeyLeftOf(e) {
        let t = this.collection.getItem(e);
        if (!t) return null;
        if (this.isRow(t)) {
            let e = (0, g.iQ)(t, this.collection);
            return ("rtl" === this.direction ? (0, g.ue)(e)?.key : (0, g.W)(e)?.key) ?? null;
        }
        if (this.isCell(t) && null != t.parentKey) {
            let l = this.collection.getItem(t.parentKey);
            if (!l) return null;
            let n = (0, g.iQ)(l, this.collection),
                o = ("rtl" === this.direction ? (0, g.cj)(n, t.index + 1) : (0, g.cj)(n, t.index - 1)) ?? null;
            return o
                ? (o.key ?? null)
                : "row" === this.focusMode
                  ? (t.parentKey ?? null)
                  : (("rtl" === this.direction ? this.getLastKey(e) : this.getFirstKey(e)) ?? null);
        }
        return null;
    }
    getFirstKey(e, t) {
        let l,
            n = e ?? null;
        if (null != n) {
            if (!(l = this.collection.getItem(n))) return null;
            if (this.isCell(l) && !t && null != l.parentKey) {
                let e = this.collection.getItem(l.parentKey);
                return e ? ((0, g.ue)((0, g.iQ)(e, this.collection))?.key ?? null) : null;
            }
        }
        if (
            null != (n = this.findNextKey(void 0, (e) => "item" === e.type)) &&
            ((l && this.isCell(l) && t) || "cell" === this.focusMode)
        ) {
            let e = this.collection.getItem(n);
            if (!e) return null;
            n = (0, g.ue)((0, g.iQ)(e, this.collection))?.key ?? null;
        }
        return n;
    }
    getLastKey(e, t) {
        let l,
            n = e ?? null;
        if (null != n) {
            if (!(l = this.collection.getItem(n))) return null;
            if (this.isCell(l) && !t && null != l.parentKey) {
                let e = this.collection.getItem(l.parentKey);
                if (!e) return null;
                let t = (0, g.iQ)(e, this.collection);
                return (0, g.W)(t)?.key ?? null;
            }
        }
        if (
            null != (n = this.findPreviousKey(void 0, (e) => "item" === e.type)) &&
            ((l && this.isCell(l) && t) || "cell" === this.focusMode)
        ) {
            let e = this.collection.getItem(n);
            if (!e) return null;
            let t = (0, g.iQ)(e, this.collection);
            n = (0, g.W)(t)?.key ?? null;
        }
        return n;
    }
    getKeyPageAbove(e) {
        let t = e,
            l = this.layoutDelegate.getItemRect(t);
        if (!l) return null;
        let n = Math.max(0, l.y + l.height - this.layoutDelegate.getVisibleRect().height);
        for (; l && l.y > n && null != t && null != (t = this.getKeyAbove(t) ?? null);)
            l = this.layoutDelegate.getItemRect(t);
        return t;
    }
    getKeyPageBelow(e) {
        let t = e,
            l = this.layoutDelegate.getItemRect(t);
        if (!l) return null;
        let n = this.layoutDelegate.getVisibleRect().height,
            o = Math.min(this.layoutDelegate.getContentSize().height, l.y + n);
        for (; l && l.y + l.height < o;) {
            let e = this.getKeyBelow(t);
            if (null == e) break;
            ((l = this.layoutDelegate.getItemRect(e)), (t = e));
        }
        return t;
    }
    getKeyForSearch(e, t) {
        let l = t ?? null;
        if (!this.collator) return null;
        let n = this.collection;
        if (null == (l = t ?? this.getFirstKey())) return null;
        let o = n.getItem(l);
        if (!o) return null;
        "cell" === o.type && (l = o.parentKey ?? null);
        let r = !1;
        for (; null != l;) {
            let t = n.getItem(l);
            if (!t) break;
            if (t.textValue) {
                let l = t.textValue.slice(0, e.length);
                if (0 === this.collator.compare(l, e)) {
                    if (this.isRow(t) && "cell" === this.focusMode)
                        return (0, g.ue)((0, g.iQ)(t, this.collection))?.key ?? null;
                    return t.key;
                }
            }
            null != (l = this.findNextKey(l, (e) => "item" === e.type)) || r || ((l = this.getFirstKey()), (r = !0));
        }
        return null;
    }
}
class L {
    constructor(e) {
        this.layout = e;
    }
    getContentSize() {
        return this.layout.getContentSize();
    }
    getItemRect(e) {
        return this.layout.getLayoutInfo(e)?.rect || null;
    }
    getVisibleRect() {
        return this.layout.virtualizer.visibleRect;
    }
}
let U = new WeakMap();
var O = l(168538),
    _ = l(72779),
    W = l(279117),
    Q = l(38652),
    q = l(802649),
    Y = l(275837);
let X = new WeakMap();
function G(e) {
    return "string" == typeof e ? e.replace(/\s*/g, "") : "" + e;
}
function Z(e, t, l) {
    let n = X.get(e);
    if (!n) throw Error("Unknown grid");
    return `${n}-${G(t)}-${G(l)}`;
}
function J(e, t) {
    return [...e.collection.rowHeaderColumnKeys].map((l) => Z(e, t, l)).join(" ");
}
var ee = {};
ee = {
    "ar-AE": {
        ascending: "\u062A\u0635\u0627\u0639\u062F\u064A",
        ascendingSort: (e) =>
            `\u{62A}\u{631}\u{62A}\u{64A}\u{628} \u{62D}\u{633}\u{628} \u{627}\u{644}\u{639}\u{645}\u{648}\u{62F} ${e.columnName} \u{628}\u{62A}\u{631}\u{62A}\u{64A}\u{628} \u{62A}\u{635}\u{627}\u{639}\u{62F}\u{64A}`,
        collapse: "\u0637\u064A",
        columnSize: (e) => `${e.value} \u{628}\u{627}\u{644}\u{628}\u{643}\u{633}\u{644}`,
        descending: "\u062A\u0646\u0627\u0632\u0644\u064A",
        descendingSort: (e) =>
            `\u{62A}\u{631}\u{62A}\u{64A}\u{628} \u{62D}\u{633}\u{628} \u{627}\u{644}\u{639}\u{645}\u{648}\u{62F} ${e.columnName} \u{628}\u{62A}\u{631}\u{62A}\u{64A}\u{628} \u{62A}\u{646}\u{627}\u{632}\u{644}\u{64A}`,
        expand: "\u062A\u0645\u062F\u064A\u062F",
        resizerDescription:
            "\u0627\u0636\u063A\u0637 \u0639\u0644\u0649 \u0645\u0641\u062A\u0627\u062D Enter \u0644\u0628\u062F\u0621 \u062A\u063A\u064A\u064A\u0631 \u0627\u0644\u062D\u062C\u0645",
        select: "\u062A\u062D\u062F\u064A\u062F",
        selectAll: "\u062A\u062D\u062F\u064A\u062F \u0627\u0644\u0643\u0644",
        sortable: "\u0639\u0645\u0648\u062F \u0642\u0627\u0628\u0644 \u0644\u0644\u062A\u0631\u062A\u064A\u0628",
    },
    "bg-BG": {
        ascending: "\u0432\u044A\u0437\u0445\u043E\u0434\u044F\u0449",
        ascendingSort: (e) =>
            `\u{441}\u{43E}\u{440}\u{442}\u{438}\u{440}\u{430}\u{43D}\u{43E} \u{43F}\u{43E} \u{43A}\u{43E}\u{43B}\u{43E}\u{43D}\u{430} ${e.columnName} \u{432}\u{44A}\u{432} \u{432}\u{44A}\u{437}\u{445}\u{43E}\u{434}\u{44F}\u{449} \u{440}\u{435}\u{434}`,
        collapse: "\u0421\u0432\u0438\u0432\u0430\u043D\u0435",
        columnSize: (e) => `${e.value} \u{43F}\u{438}\u{43A}\u{441}\u{435}\u{43B}\u{430}`,
        descending: "\u043D\u0438\u0437\u0445\u043E\u0434\u044F\u0449",
        descendingSort: (e) =>
            `\u{441}\u{43E}\u{440}\u{442}\u{438}\u{440}\u{430}\u{43D}\u{43E} \u{43F}\u{43E} \u{43A}\u{43E}\u{43B}\u{43E}\u{43D}\u{430} ${e.columnName} \u{432} \u{43D}\u{438}\u{437}\u{445}\u{43E}\u{434}\u{44F}\u{449} \u{440}\u{435}\u{434}`,
        expand: "\u0420\u0430\u0437\u0448\u0438\u0440\u044F\u0432\u0430\u043D\u0435",
        resizerDescription:
            "\u041D\u0430\u0442\u0438\u0441\u043D\u0435\u0442\u0435 \u201EEnter\u201C, \u0437\u0430 \u0434\u0430 \u0437\u0430\u043F\u043E\u0447\u043D\u0435\u0442\u0435 \u0434\u0430 \u043F\u0440\u0435\u043E\u0440\u0430\u0437\u043C\u0435\u0440\u044F\u0432\u0430\u0442\u0435",
        select: "\u0418\u0437\u0431\u0435\u0440\u0435\u0442\u0435",
        selectAll: "\u0418\u0437\u0431\u0435\u0440\u0435\u0442\u0435 \u0432\u0441\u0438\u0447\u043A\u043E",
        sortable: "\u0441\u043E\u0440\u0442\u0438\u0440\u0430\u0449\u0430 \u043A\u043E\u043B\u043E\u043D\u0430",
    },
    "cs-CZ": {
        ascending: "vzestupn\u011B",
        ascendingSort: (e) => `\u{159}azeno vzestupn\u{11B} podle sloupce ${e.columnName}`,
        collapse: "Sbalit",
        columnSize: (e) => `${e.value} pixel\u{16F}`,
        descending: "sestupn\u011B",
        descendingSort: (e) => `\u{159}azeno sestupn\u{11B} podle sloupce ${e.columnName}`,
        expand: "Rozt\xe1hnout",
        resizerDescription: "Stisknut\xedm kl\xe1vesy Enter za\u010Dnete m\u011Bnit velikost",
        select: "Vybrat",
        selectAll: "Vybrat v\u0161e",
        sortable: "sloupec s mo\u017Enost\xed \u0159azen\xed",
    },
    "da-DK": {
        ascending: "stigende",
        ascendingSort: (e) => `sorteret efter kolonne ${e.columnName} i stigende r\xe6kkef\xf8lge`,
        collapse: "Skjul",
        columnSize: (e) => `${e.value} pixels`,
        descending: "faldende",
        descendingSort: (e) => `sorteret efter kolonne ${e.columnName} i faldende r\xe6kkef\xf8lge`,
        expand: "Udvid",
        resizerDescription: "Tryk p\xe5 Enter for at \xe6ndre st\xf8rrelse",
        select: "V\xe6lg",
        selectAll: "V\xe6lg alle",
        sortable: "sorterbar kolonne",
    },
    "de-DE": {
        ascending: "aufsteigend",
        ascendingSort: (e) => `sortiert nach Spalte ${e.columnName} in aufsteigender Reihenfolge`,
        collapse: "Reduzieren",
        columnSize: (e) => `${e.value} Pixel`,
        descending: "absteigend",
        descendingSort: (e) => `sortiert nach Spalte ${e.columnName} in absteigender Reihenfolge`,
        expand: "Erweitern",
        resizerDescription: "Eingabetaste zum Starten der Gr\xf6\xdfen\xe4nderung dr\xfccken",
        select: "Ausw\xe4hlen",
        selectAll: "Alles ausw\xe4hlen",
        sortable: "sortierbare Spalte",
    },
    "el-GR": {
        ascending: "\u03B1\u03CD\u03BE\u03BF\u03C5\u03C3\u03B1",
        ascendingSort: (e) =>
            `\u{3B4}\u{3B9}\u{3B1}\u{3BB}\u{3BF}\u{3B3}\u{3AE} \u{3B1}\u{3BD}\u{3AC} \u{3C3}\u{3C4}\u{3AE}\u{3BB}\u{3B7} ${e.columnName} \u{3C3}\u{3B5} \u{3B1}\u{3CD}\u{3BE}\u{3BF}\u{3C5}\u{3C3}\u{3B1} \u{3C3}\u{3B5}\u{3B9}\u{3C1}\u{3AC}`,
        collapse: "\u03A3\u03CD\u03BC\u03C0\u03C4\u03C5\u03BE\u03B7",
        columnSize: (e) => `${e.value} pixel`,
        descending: "\u03C6\u03B8\u03AF\u03BD\u03BF\u03C5\u03C3\u03B1",
        descendingSort: (e) =>
            `\u{3B4}\u{3B9}\u{3B1}\u{3BB}\u{3BF}\u{3B3}\u{3AE} \u{3B1}\u{3BD}\u{3AC} \u{3C3}\u{3C4}\u{3AE}\u{3BB}\u{3B7} ${e.columnName} \u{3C3}\u{3B5} \u{3C6}\u{3B8}\u{3AF}\u{3BD}\u{3BF}\u{3C5}\u{3C3}\u{3B1} \u{3C3}\u{3B5}\u{3B9}\u{3C1}\u{3AC}`,
        expand: "\u0391\u03BD\u03AC\u03C0\u03C4\u03C5\u03BE\u03B7",
        resizerDescription:
            "\u03A0\u03B1\u03C4\u03AE\u03C3\u03C4\u03B5 Enter \u03B3\u03B9\u03B1 \u03AD\u03BD\u03B1\u03C1\u03BE\u03B7 \u03C4\u03B7\u03C2 \u03B1\u03BB\u03BB\u03B1\u03B3\u03AE\u03C2 \u03BC\u03B5\u03B3\u03AD\u03B8\u03BF\u03C5\u03C2",
        select: "\u0395\u03C0\u03B9\u03BB\u03BF\u03B3\u03AE",
        selectAll: "\u0395\u03C0\u03B9\u03BB\u03BF\u03B3\u03AE \u03CC\u03BB\u03C9\u03BD",
        sortable: "\u03A3\u03C4\u03AE\u03BB\u03B7 \u03B4\u03B9\u03B1\u03BB\u03BF\u03B3\u03AE\u03C2",
    },
    "en-US": {
        select: "Select",
        selectAll: "Select All",
        sortable: "sortable column",
        ascending: "ascending",
        descending: "descending",
        ascendingSort: (e) => `sorted by column ${e.columnName} in ascending order`,
        descendingSort: (e) => `sorted by column ${e.columnName} in descending order`,
        columnSize: (e) => `${e.value} pixels`,
        resizerDescription: "Press Enter to start resizing",
        expand: "Expand",
        collapse: "Collapse",
    },
    "es-ES": {
        ascending: "ascendente",
        ascendingSort: (e) => `ordenado por columna ${e.columnName} en sentido ascendente`,
        collapse: "Contraer",
        columnSize: (e) => `${e.value} p\xedxeles`,
        descending: "descendente",
        descendingSort: (e) => `ordenado por columna ${e.columnName} en orden descendente`,
        expand: "Ampliar",
        resizerDescription: "Pulse Intro para empezar a redimensionar",
        select: "Seleccionar",
        selectAll: "Seleccionar todos",
        sortable: "columna ordenable",
    },
    "et-EE": {
        ascending: "t\xf5usev j\xe4rjestus",
        ascendingSort: (e) => `sorditud veeru j\xe4rgi ${e.columnName} t\xf5usvas j\xe4rjestuses`,
        collapse: "Ahenda",
        columnSize: (e) => `${e.value} pikslit`,
        descending: "laskuv j\xe4rjestus",
        descendingSort: (e) => `sorditud veeru j\xe4rgi ${e.columnName} laskuvas j\xe4rjestuses`,
        expand: "Laienda",
        resizerDescription: "Suuruse muutmise alustamiseks vajutage klahvi Enter",
        select: "Vali",
        selectAll: "Vali k\xf5ik",
        sortable: "sorditav veerg",
    },
    "fi-FI": {
        ascending: "nouseva",
        ascendingSort: (e) => `lajiteltu sarakkeen ${e.columnName} mukaan nousevassa j\xe4rjestyksess\xe4`,
        collapse: "Pienenn\xe4",
        columnSize: (e) => `${e.value} pikseli\xe4`,
        descending: "laskeva",
        descendingSort: (e) => `lajiteltu sarakkeen ${e.columnName} mukaan laskevassa j\xe4rjestyksess\xe4`,
        expand: "Laajenna",
        resizerDescription: "Aloita koon muutos painamalla Enter-n\xe4pp\xe4int\xe4",
        select: "Valitse",
        selectAll: "Valitse kaikki",
        sortable: "lajiteltava sarake",
    },
    "fr-FR": {
        ascending: "croissant",
        ascendingSort: (e) => `tri\xe9 en fonction de la colonne\xa0${e.columnName} par ordre croissant`,
        collapse: "R\xe9duire",
        columnSize: (e) => `${e.value}\xa0pixels`,
        descending: "d\xe9croissant",
        descendingSort: (e) => `tri\xe9 en fonction de la colonne\xa0${e.columnName} par ordre d\xe9croissant`,
        expand: "D\xe9velopper",
        resizerDescription: "Appuyez sur Entr\xe9e pour commencer le redimensionnement.",
        select: "S\xe9lectionner",
        selectAll: "S\xe9lectionner tout",
        sortable: "colonne triable",
    },
    "he-IL": {
        ascending: "\u05E2\u05D5\u05DC\u05D4",
        ascendingSort: (e) =>
            `\u{5DE}\u{5D5}\u{5D9}\u{5DF} \u{5DC}\u{5E4}\u{5D9} \u{5E2}\u{5DE}\u{5D5}\u{5D3}\u{5D4} ${e.columnName} \u{5D1}\u{5E1}\u{5D3}\u{5E8} \u{5E2}\u{5D5}\u{5DC}\u{5D4}`,
        collapse: "\u05DB\u05D5\u05D5\u05E5",
        columnSize: (e) => `${e.value} \u{5E4}\u{5D9}\u{5E7}\u{5E1}\u{5DC}\u{5D9}\u{5DD}`,
        descending: "\u05D9\u05D5\u05E8\u05D3",
        descendingSort: (e) =>
            `\u{5DE}\u{5D5}\u{5D9}\u{5DF} \u{5DC}\u{5E4}\u{5D9} \u{5E2}\u{5DE}\u{5D5}\u{5D3}\u{5D4} ${e.columnName} \u{5D1}\u{5E1}\u{5D3}\u{5E8} \u{5D9}\u{5D5}\u{5E8}\u{5D3}`,
        expand: "\u05D4\u05E8\u05D7\u05D1",
        resizerDescription:
            "\u05D4\u05E7\u05E9 Enter \u05DB\u05D3\u05D9 \u05DC\u05E9\u05E0\u05D5\u05EA \u05D0\u05EA \u05D4\u05D2\u05D5\u05D3\u05DC",
        select: "\u05D1\u05D7\u05E8",
        selectAll: "\u05D1\u05D7\u05E8 \u05D4\u05DB\u05D5\u05DC",
        sortable: "\u05E2\u05DE\u05D5\u05D3\u05D4 \u05E9\u05E0\u05D9\u05EA\u05DF \u05DC\u05DE\u05D9\u05D9\u05DF",
    },
    "hr-HR": {
        ascending: "rastu\u0107i",
        ascendingSort: (e) => `razvrstano po stupcima ${e.columnName} rastu\u{107}em redoslijedom`,
        collapse: "Sa\u017Emi",
        columnSize: (e) => `${e.value} piksela`,
        descending: "padaju\u0107i",
        descendingSort: (e) => `razvrstano po stupcima ${e.columnName} padaju\u{107}im redoslijedom`,
        expand: "Pro\u0161iri",
        resizerDescription: "Pritisnite Enter da biste zapo\u010Deli promenu veli\u010Dine",
        select: "Odaberite",
        selectAll: "Odaberite sve",
        sortable: "stupac koji se mo\u017Ee razvrstati",
    },
    "hu-HU": {
        ascending: "n\xf6vekv\u0151",
        ascendingSort: (e) => `rendezve a(z) ${e.columnName} oszlop szerint, n\xf6vekv\u{151} sorrendben`,
        collapse: "\xd6sszecsuk\xe1s",
        columnSize: (e) => `${e.value} k\xe9ppont`,
        descending: "cs\xf6kken\u0151",
        descendingSort: (e) => `rendezve a(z) ${e.columnName} oszlop szerint, cs\xf6kken\u{151} sorrendben`,
        expand: "Kibont\xe1s",
        resizerDescription: "Nyomja le az Enter billenty\u0171t az \xe1tm\xe9retez\xe9s megkezd\xe9s\xe9hez",
        select: "Kijel\xf6l\xe9s",
        selectAll: "\xd6sszes kijel\xf6l\xe9se",
        sortable: "rendezend\u0151 oszlop",
    },
    "it-IT": {
        ascending: "crescente",
        ascendingSort: (e) => `in ordine crescente in base alla colonna ${e.columnName}`,
        collapse: "Comprimi",
        columnSize: (e) => `${e.value} pixel`,
        descending: "decrescente",
        descendingSort: (e) => `in ordine decrescente in base alla colonna ${e.columnName}`,
        expand: "Espandi",
        resizerDescription: "Premi Invio per iniziare a ridimensionare",
        select: "Seleziona",
        selectAll: "Seleziona tutto",
        sortable: "colonna ordinabile",
    },
    "ja-JP": {
        ascending: "\u6607\u9806",
        ascendingSort: (e) =>
            `\u{5217} ${e.columnName} \u{3092}\u{6607}\u{9806}\u{3067}\u{4E26}\u{3079}\u{66FF}\u{3048}`,
        collapse: "\u6298\u308A\u305F\u305F\u3080",
        columnSize: (e) => `${e.value} \u{30D4}\u{30AF}\u{30BB}\u{30EB}`,
        descending: "\u964D\u9806",
        descendingSort: (e) =>
            `\u{5217} ${e.columnName} \u{3092}\u{964D}\u{9806}\u{3067}\u{4E26}\u{3079}\u{66FF}\u{3048}`,
        expand: "\u5C55\u958B",
        resizerDescription:
            "Enter \u30AD\u30FC\u3092\u62BC\u3057\u3066\u30B5\u30A4\u30BA\u5909\u66F4\u3092\u958B\u59CB",
        select: "\u9078\u629E",
        selectAll: "\u3059\u3079\u3066\u9078\u629E",
        sortable: "\u4E26\u3079\u66FF\u3048\u53EF\u80FD\u306A\u5217",
    },
    "ko-KR": {
        ascending: "\uC624\uB984\uCC28\uC21C",
        ascendingSort: (e) =>
            `${e.columnName} \u{C5F4}\u{C744} \u{AE30}\u{C900}\u{C73C}\u{B85C} \u{C624}\u{B984}\u{CC28}\u{C21C}\u{C73C}\u{B85C} \u{C815}\u{B82C}\u{B428}`,
        collapse: "\uC811\uAE30",
        columnSize: (e) => `${e.value} \u{D53D}\u{C140}`,
        descending: "\uB0B4\uB9BC\uCC28\uC21C",
        descendingSort: (e) =>
            `${e.columnName} \u{C5F4}\u{C744} \u{AE30}\u{C900}\u{C73C}\u{B85C} \u{B0B4}\u{B9BC}\u{CC28}\u{C21C}\u{C73C}\u{B85C} \u{C815}\u{B82C}\u{B428}`,
        expand: "\uD3BC\uCE58\uAE30",
        resizerDescription:
            "\uD06C\uAE30 \uC870\uC815\uC744 \uC2DC\uC791\uD558\uB824\uBA74 Enter\uB97C \uB204\uB974\uC138\uC694.",
        select: "\uC120\uD0DD",
        selectAll: "\uBAA8\uB450 \uC120\uD0DD",
        sortable: "\uC815\uB82C \uAC00\uB2A5\uD55C \uC5F4",
    },
    "lt-LT": {
        ascending: "did\u0117jan\u010Dia tvarka",
        ascendingSort: (e) => `surikiuota pagal stulpel\u{12F} ${e.columnName} did\u{117}jan\u{10D}ia tvarka`,
        collapse: "Sutraukti",
        columnSize: (e) => `${e.value} piks.`,
        descending: "ma\u017E\u0117jan\u010Dia tvarka",
        descendingSort: (e) => `surikiuota pagal stulpel\u{12F} ${e.columnName} ma\u{17E}\u{117}jan\u{10D}ia tvarka`,
        expand: "I\u0161skleisti",
        resizerDescription: "Paspauskite \u201EEnter\u201C, kad prad\u0117tum\u0117te keisti dyd\u012F",
        select: "Pasirinkti",
        selectAll: "Pasirinkti visk\u0105",
        sortable: "rikiuojamas stulpelis",
    },
    "lv-LV": {
        ascending: "augo\u0161\u0101 sec\u012Bb\u0101",
        ascendingSort: (e) => `k\u{101}rtots p\u{113}c kolonnas ${e.columnName} augo\u{161}\u{101} sec\u{12B}b\u{101}`,
        collapse: "Sak\u013Caut",
        columnSize: (e) => `${e.value} pikse\u{13C}i`,
        descending: "dilsto\u0161\u0101 sec\u012Bb\u0101",
        descendingSort: (e) =>
            `k\u{101}rtots p\u{113}c kolonnas ${e.columnName} dilsto\u{161}\u{101} sec\u{12B}b\u{101}`,
        expand: "Izv\u0113rst",
        resizerDescription: "Nospiediet Enter, lai s\u0101ktu izm\u0113ru main\u012B\u0161anu",
        select: "Atlas\u012Bt",
        selectAll: "Atlas\u012Bt visu",
        sortable: "k\u0101rtojam\u0101 kolonna",
    },
    "nb-NO": {
        ascending: "stigende",
        ascendingSort: (e) => `sortert etter kolonne ${e.columnName} i stigende rekkef\xf8lge`,
        collapse: "Skjul",
        columnSize: (e) => `${e.value} piksler`,
        descending: "synkende",
        descendingSort: (e) => `sortert etter kolonne ${e.columnName} i synkende rekkef\xf8lge`,
        expand: "Utvid",
        resizerDescription: "Trykk p\xe5 Enter for \xe5 starte st\xf8rrelsesendring",
        select: "Velg",
        selectAll: "Velg alle",
        sortable: "kolonne som kan sorteres",
    },
    "nl-NL": {
        ascending: "oplopend",
        ascendingSort: (e) => `gesorteerd in oplopende volgorde in kolom ${e.columnName}`,
        collapse: "Samenvouwen",
        columnSize: (e) => `${e.value} pixels`,
        descending: "aflopend",
        descendingSort: (e) => `gesorteerd in aflopende volgorde in kolom ${e.columnName}`,
        expand: "Uitvouwen",
        resizerDescription: "Druk op Enter om het formaat te wijzigen",
        select: "Selecteren",
        selectAll: "Alles selecteren",
        sortable: "sorteerbare kolom",
    },
    "pl-PL": {
        ascending: "rosn\u0105co",
        ascendingSort: (e) => `posortowano wed\u{142}ug kolumny ${e.columnName} w porz\u{105}dku rosn\u{105}cym`,
        collapse: "Zwi\u0144",
        columnSize: (e) => `Liczba pikseli: ${e.value}`,
        descending: "malej\u0105co",
        descendingSort: (e) => `posortowano wed\u{142}ug kolumny ${e.columnName} w porz\u{105}dku malej\u{105}cym`,
        expand: "Rozwi\u0144",
        resizerDescription: "Naci\u015Bnij Enter, aby rozpocz\u0105\u0107 zmienianie rozmiaru",
        select: "Zaznacz",
        selectAll: "Zaznacz wszystko",
        sortable: "kolumna z mo\u017Cliwo\u015Bci\u0105 sortowania",
    },
    "pt-BR": {
        ascending: "crescente",
        ascendingSort: (e) => `classificado pela coluna ${e.columnName} em ordem crescente`,
        collapse: "Recolher",
        columnSize: (e) => `${e.value} pixels`,
        descending: "decrescente",
        descendingSort: (e) => `classificado pela coluna ${e.columnName} em ordem decrescente`,
        expand: "Expandir",
        resizerDescription: "Pressione Enter para come\xe7ar a redimensionar",
        select: "Selecionar",
        selectAll: "Selecionar tudo",
        sortable: "coluna classific\xe1vel",
    },
    "pt-PT": {
        ascending: "ascendente",
        ascendingSort: (e) => `Ordenar por coluna ${e.columnName} em ordem ascendente`,
        collapse: "Colapsar",
        columnSize: (e) => `${e.value} pixels`,
        descending: "descendente",
        descendingSort: (e) => `Ordenar por coluna ${e.columnName} em ordem descendente`,
        expand: "Expandir",
        resizerDescription: "Prima Enter para iniciar o redimensionamento",
        select: "Selecionar",
        selectAll: "Selecionar tudo",
        sortable: "Coluna orden\xe1vel",
    },
    "ro-RO": {
        ascending: "cresc\u0103toare",
        ascendingSort: (e) => `sortate dup\u{103} coloana ${e.columnName} \xeen ordine cresc\u{103}toare`,
        collapse: "Restr\xe2nge\u021Bi",
        columnSize: (e) => `${e.value} pixeli`,
        descending: "descresc\u0103toare",
        descendingSort: (e) => `sortate dup\u{103} coloana ${e.columnName} \xeen ordine descresc\u{103}toare`,
        expand: "Extinde\u021Bi",
        resizerDescription: "Ap\u0103sa\u021Bi pe Enter pentru a \xeencepe redimensionarea",
        select: "Selectare",
        selectAll: "Selectare total\u0103",
        sortable: "coloan\u0103 sortabil\u0103",
    },
    "ru-RU": {
        ascending: "\u0432\u043E\u0437\u0440\u0430\u0441\u0442\u0430\u043D\u0438\u0435",
        ascendingSort: (e) =>
            `\u{441}\u{43E}\u{440}\u{442}\u{438}\u{440}\u{43E}\u{432}\u{430}\u{442}\u{44C} \u{441}\u{442}\u{43E}\u{43B}\u{431}\u{435}\u{446} ${e.columnName} \u{432} \u{43F}\u{43E}\u{440}\u{44F}\u{434}\u{43A}\u{435} \u{432}\u{43E}\u{437}\u{440}\u{430}\u{441}\u{442}\u{430}\u{43D}\u{438}\u{44F}`,
        collapse: "\u0421\u0432\u0435\u0440\u043D\u0443\u0442\u044C",
        columnSize: (e) => `${e.value} \u{43F}\u{438}\u{43A}\u{441}.`,
        descending: "\u0443\u0431\u044B\u0432\u0430\u043D\u0438\u0435",
        descendingSort: (e) =>
            `\u{441}\u{43E}\u{440}\u{442}\u{438}\u{440}\u{43E}\u{432}\u{430}\u{442}\u{44C} \u{441}\u{442}\u{43E}\u{43B}\u{431}\u{435}\u{446} ${e.columnName} \u{432} \u{43F}\u{43E}\u{440}\u{44F}\u{434}\u{43A}\u{435} \u{443}\u{431}\u{44B}\u{432}\u{430}\u{43D}\u{438}\u{44F}`,
        expand: "\u0420\u0430\u0437\u0432\u0435\u0440\u043D\u0443\u0442\u044C",
        resizerDescription:
            "\u041D\u0430\u0436\u043C\u0438\u0442\u0435 \u043A\u043B\u0430\u0432\u0438\u0448\u0443 Enter \u0434\u043B\u044F \u043D\u0430\u0447\u0430\u043B\u0430 \u0438\u0437\u043C\u0435\u043D\u0435\u043D\u0438\u044F \u0440\u0430\u0437\u043C\u0435\u0440\u043E\u0432",
        select: "\u0412\u044B\u0431\u0440\u0430\u0442\u044C",
        selectAll: "\u0412\u044B\u0431\u0440\u0430\u0442\u044C \u0432\u0441\u0435",
        sortable:
            "\u0441\u043E\u0440\u0442\u0438\u0440\u0443\u0435\u043C\u044B\u0439 \u0441\u0442\u043E\u043B\u0431\u0435\u0446",
    },
    "sk-SK": {
        ascending: "vzostupne",
        ascendingSort: (e) => `zoraden\xe9 zostupne pod\u{13E}a st\u{13A}pca ${e.columnName}`,
        collapse: "Zbali\u0165",
        columnSize: (e) => `Po\u{10D}et pixelov: ${e.value}`,
        descending: "zostupne",
        descendingSort: (e) => `zoraden\xe9 zostupne pod\u{13E}a st\u{13A}pca ${e.columnName}`,
        expand: "Rozbali\u0165",
        resizerDescription: "Stla\u010Den\xedm kl\xe1vesu Enter za\u010Dnete zmenu ve\u013Ekosti",
        select: "Vybra\u0165",
        selectAll: "Vybra\u0165 v\u0161etko",
        sortable: "zoradite\u013En\xfd st\u013Apec",
    },
    "sl-SI": {
        ascending: "nara\u0161\u010Dajo\u010De",
        ascendingSort: (e) =>
            `razvr\u{161}\u{10D}eno po stolpcu ${e.columnName} v nara\u{161}\u{10D}ajo\u{10D}em vrstnem redu`,
        collapse: "Strni",
        columnSize: (e) => `${e.value} slikovnih pik`,
        descending: "padajo\u010De",
        descendingSort: (e) => `razvr\u{161}\u{10D}eno po stolpcu ${e.columnName} v padajo\u{10D}em vrstnem redu`,
        expand: "Raz\u0161iri",
        resizerDescription: "Pritisnite tipko Enter da za\u010Dnete spreminjati velikost",
        select: "Izberite",
        selectAll: "Izberite vse",
        sortable: "razvrstljivi stolpec",
    },
    "sr-SP": {
        ascending: "rastu\u0107i",
        ascendingSort: (e) => `sortirano po kolonama ${e.columnName} rastu\u{107}im redosledom`,
        collapse: "Skupi",
        columnSize: (e) => `${e.value} piksela`,
        descending: "padaju\u0107i",
        descendingSort: (e) => `sortirano po kolonama ${e.columnName} padaju\u{107}im redosledom`,
        expand: "Pro\u0161iri",
        resizerDescription: "Pritisnite Enter da biste zapo\u010Deli promenu veli\u010Dine",
        select: "Izaberite",
        selectAll: "Izaberite sve",
        sortable: "kolona koja se mo\u017Ee sortirati",
    },
    "sv-SE": {
        ascending: "stigande",
        ascendingSort: (e) => `sorterat p\xe5 kolumn ${e.columnName} i stigande ordning`,
        collapse: "D\xf6lj",
        columnSize: (e) => `${e.value} pixlar`,
        descending: "fallande",
        descendingSort: (e) => `sorterat p\xe5 kolumn ${e.columnName} i fallande ordning`,
        expand: "Expandera",
        resizerDescription: "Tryck p\xe5 Retur f\xf6r att b\xf6rja \xe4ndra storlek",
        select: "Markera",
        selectAll: "Markera allt",
        sortable: "sorterbar kolumn",
    },
    "tr-TR": {
        ascending: "artan s\u0131rada",
        ascendingSort: (e) => `${e.columnName} s\xfctuna g\xf6re artan d\xfczende s\u{131}rala`,
        collapse: "Daralt",
        columnSize: (e) => `${e.value} piksel`,
        descending: "azalan s\u0131rada",
        descendingSort: (e) => `${e.columnName} s\xfctuna g\xf6re azalan d\xfczende s\u{131}rala`,
        expand: "Geni\u015Flet",
        resizerDescription: "Yeniden boyutland\u0131rmak i\xe7in Enter'a bas\u0131n",
        select: "Se\xe7",
        selectAll: "T\xfcm\xfcn\xfc Se\xe7",
        sortable: "S\u0131ralanabilir s\xfctun",
    },
    "uk-UA": {
        ascending: "\u0432\u0438\u0441\u0445\u0456\u0434\u043D\u0438\u0439",
        ascendingSort: (e) =>
            `\u{432}\u{456}\u{434}\u{441}\u{43E}\u{440}\u{442}\u{43E}\u{432}\u{430}\u{43D}\u{43E} \u{437}\u{430} \u{441}\u{442}\u{43E}\u{432}\u{43F}\u{446}\u{435}\u{43C} ${e.columnName} \u{443} \u{432}\u{438}\u{441}\u{445}\u{456}\u{434}\u{43D}\u{43E}\u{43C}\u{443} \u{43F}\u{43E}\u{440}\u{44F}\u{434}\u{43A}\u{443}`,
        collapse: "\u0417\u0433\u043E\u0440\u043D\u0443\u0442\u0438",
        columnSize: (e) => `${e.value} \u{43F}\u{456}\u{43A}\u{441}.`,
        descending: "\u043D\u0438\u0437\u0445\u0456\u0434\u043D\u0438\u0439",
        descendingSort: (e) =>
            `\u{432}\u{456}\u{434}\u{441}\u{43E}\u{440}\u{442}\u{43E}\u{432}\u{430}\u{43D}\u{43E} \u{437}\u{430} \u{441}\u{442}\u{43E}\u{432}\u{43F}\u{446}\u{435}\u{43C} ${e.columnName} \u{443} \u{43D}\u{438}\u{437}\u{445}\u{456}\u{434}\u{43D}\u{43E}\u{43C}\u{443} \u{43F}\u{43E}\u{440}\u{44F}\u{434}\u{43A}\u{443}`,
        expand: "\u0420\u043E\u0437\u0433\u043E\u0440\u043D\u0443\u0442\u0438",
        resizerDescription:
            "\u041D\u0430\u0442\u0438\u0441\u043D\u0456\u0442\u044C Enter, \u0449\u043E\u0431 \u043F\u043E\u0447\u0430\u0442\u0438 \u0437\u043C\u0456\u043D\u0443 \u0440\u043E\u0437\u043C\u0456\u0440\u0443",
        select: "\u0412\u0438\u0431\u0440\u0430\u0442\u0438",
        selectAll: "\u0412\u0438\u0431\u0440\u0430\u0442\u0438 \u0432\u0441\u0435",
        sortable:
            "\u0441\u043E\u0440\u0442\u0443\u0432\u0430\u043B\u044C\u043D\u0438\u0439 \u0441\u0442\u043E\u0432\u043F\u0435\u0446\u044C",
    },
    "zh-CN": {
        ascending: "\u5347\u5E8F",
        ascendingSort: (e) => `\u{6309}\u{5217} ${e.columnName} \u{5347}\u{5E8F}\u{6392}\u{5E8F}`,
        collapse: "\u6298\u53E0",
        columnSize: (e) => `${e.value} \u{50CF}\u{7D20}`,
        descending: "\u964D\u5E8F",
        descendingSort: (e) => `\u{6309}\u{5217} ${e.columnName} \u{964D}\u{5E8F}\u{6392}\u{5E8F}`,
        expand: "\u6269\u5C55",
        resizerDescription: "\u6309 Enter \u5F00\u59CB\u8C03\u6574\u5927\u5C0F\u3002",
        select: "\u9009\u62E9",
        selectAll: "\u5168\u9009",
        sortable: "\u53EF\u6392\u5E8F\u7684\u5217",
    },
    "zh-TW": {
        ascending: "\u905E\u589E",
        ascendingSort: (e) =>
            `\u{5DF2}\u{4F9D}\u{64DA}\u{300C}${e.columnName}\u{300D}\u{6B04}\u{905E}\u{589E}\u{6392}\u{5E8F}`,
        collapse: "\u6536\u5408",
        columnSize: (e) => `${e.value} \u{50CF}\u{7D20}`,
        descending: "\u905E\u6E1B",
        descendingSort: (e) =>
            `\u{5DF2}\u{4F9D}\u{64DA}\u{300C}${e.columnName}\u{300D}\u{6B04}\u{905E}\u{6E1B}\u{6392}\u{5E8F}`,
        expand: "\u5C55\u958B",
        resizerDescription: "\u6309 Enter \u9375\u4EE5\u958B\u59CB\u8ABF\u6574\u5927\u5C0F",
        select: "\u9078\u53D6",
        selectAll: "\u5168\u9078",
        sortable: "\u53EF\u6392\u5E8F\u7684\u6B04",
    },
};
class et extends H {
    isCell(e) {
        return "cell" === e.type || "rowheader" === e.type || "column" === e.type;
    }
    getKeyBelow(e, t) {
        let l = this.collection.getItem(e);
        if (!l) return null;
        if ("column" === l.type) {
            let e = (0, g.ue)((0, g.iQ)(l, this.collection));
            if (e) return e.key;
            let t = this.getFirstKey();
            return null != t && this.collection.getItem(t) ? super.getKeyForItemInRowByIndex(t, l.index) : null;
        }
        return super.getKeyBelow(e, t);
    }
    getKeyAbove(e, t) {
        let l = this.collection.getItem(e);
        if (!l) return null;
        if ("column" === l.type) {
            let e = null != l.parentKey ? this.collection.getItem(l.parentKey) : null;
            return e && "column" === e.type ? e.key : null;
        }
        let n = super.getKeyAbove(e, t),
            o = null != n ? this.collection.getItem(n) : null;
        return o && "headerrow" !== o.type
            ? n
            : this.isCell(l)
              ? this.collection.columns[l.index].key
              : this.collection.columns[0].key;
    }
    findNextColumnKey(e) {
        let t = this.findNextKey(e.key, (e) => "column" === e.type);
        if (null != t) return t;
        let l = this.collection.headerRows[e.level];
        for (let e of (0, g.iQ)(l, this.collection)) if ("column" === e.type) return e.key;
        return null;
    }
    findPreviousColumnKey(e) {
        let t = this.findPreviousKey(e.key, (e) => "column" === e.type);
        if (null != t) return t;
        let l = this.collection.headerRows[e.level],
            n = [...(0, g.iQ)(l, this.collection)];
        for (let e = n.length - 1; e >= 0; e--) {
            let t = n[e];
            if ("column" === t.type) return t.key;
        }
        return null;
    }
    getKeyRightOf(e) {
        let t = this.collection.getItem(e);
        return t
            ? "column" === t.type
                ? "rtl" === this.direction
                    ? this.findPreviousColumnKey(t)
                    : this.findNextColumnKey(t)
                : super.getKeyRightOf(e)
            : null;
    }
    getKeyLeftOf(e) {
        let t = this.collection.getItem(e);
        return t
            ? "column" === t.type
                ? "rtl" === this.direction
                    ? this.findNextColumnKey(t)
                    : this.findPreviousColumnKey(t)
                : super.getKeyLeftOf(e)
            : null;
    }
    getKeyForSearch(e, t) {
        if (!this.collator) return null;
        let l = this.collection,
            n = t ?? this.getFirstKey();
        if (null == n) return null;
        let o = l.getItem(n);
        o?.type === "cell" && (n = o.parentKey ?? null);
        let r = !1;
        for (; null != n;) {
            let i = l.getItem(n);
            if (!i) break;
            if (i.textValue) {
                let t = i.textValue.slice(0, e.length);
                if (0 === this.collator.compare(t, e)) return i.key;
            }
            for (let n of (0, g.iQ)(i, this.collection)) {
                let r = l.columns[n.index];
                if (l.rowHeaderColumnKeys.has(r.key) && n.textValue) {
                    let r = n.textValue.slice(0, e.length);
                    if (0 === this.collator.compare(r, e)) {
                        let e = null != t ? l.getItem(t) : o;
                        return e?.type === "cell" ? n.key : i.key;
                    }
                }
            }
            null != (n = this.getKeyBelow(n)) || r || ((n = this.getFirstKey()), (r = !0));
        }
        return null;
    }
}
var el = l(23619),
    en = l(95638),
    eo = l(111035);
function er() {
    return { rowGroupProps: { role: "rowgroup" } };
}
var ei = l(227594),
    es = l(67551),
    ea = l(994965),
    ec = l(494112),
    ed = l(809297),
    eu = l(547993),
    ep = l(478793),
    eg = l(681212),
    ey = l(272275);
function eh(e, t, l) {
    let {
            node: n,
            isVirtualized: o,
            focusMode: r,
            allowsArrowNavigation: i,
            shouldSelectOnPressUp: s,
            onAction: a,
        } = e,
        { direction: c } = (0, T.Y)(),
        {
            keyboardDelegate: d,
            actions: { onCellAction: u },
            keyboardNavigationBehavior: p,
        } = U.get(t),
        g = r ?? ("tab" === p ? "cell" : "child"),
        y = (0, D.useRef)(null),
        h = () => {
            if (l.current) {
                let e = (0, x.N$)(l.current);
                if ("child" === g) {
                    if ((0, B.ae)(l.current) && l.current !== (0, B.bq)((0, ed.TW)(l.current))) return;
                    let n = "last" === t.selectionManager.childFocusStrategy ? em(e) : e.firstChild();
                    if (n) return void (0, ec.l)(n);
                }
                ((null == y.current || n.key === y.current) && (0, B.ae)(l.current)) || (0, ec.l)(l.current);
            }
        },
        { itemProps: m, isPressed: f } = (0, ey.p)({
            selectionManager: t.selectionManager,
            key: n.key,
            ref: l,
            isVirtualized: o,
            focus: h,
            shouldSelectOnPressUp: s,
            onAction: u ? () => u(n.key) : a,
            isDisabled: 0 === t.collection.size,
        }),
        v = (0, C.v)(m, {
            role: "gridcell",
            onKeyDownCapture:
                "tab" !== p || i
                    ? (e) => {
                          let o = (0, B.bq)((0, ed.TW)(l.current));
                          if (
                              !(0, B.sD)(e.currentTarget, (0, B.wt)(e)) ||
                              t.isKeyboardNavigationDisabled ||
                              !l.current ||
                              !o
                          )
                              return;
                          let r = (0, x.N$)(l.current);
                          switch (((r.currentNode = o), e.key)) {
                              case "ArrowLeft": {
                                  let t = "rtl" === c ? r.nextNode() : r.previousNode();
                                  if (
                                      ("child" === g && t === l.current && (t = null),
                                      e.preventDefault(),
                                      e.stopPropagation(),
                                      t)
                                  )
                                      ((0, ec.l)(t), (0, eg.o)(t, { containingElement: (0, eu.m)(l.current) }));
                                  else {
                                      if (d.getKeyLeftOf?.(n.key) !== n.key) {
                                          l.current.parentElement?.dispatchEvent(
                                              new KeyboardEvent(e.nativeEvent.type, e.nativeEvent),
                                          );
                                          break;
                                      }
                                      "cell" === g && "rtl" === c
                                          ? ((0, ec.l)(l.current),
                                            (0, eg.o)(l.current, { containingElement: (0, eu.m)(l.current) }))
                                          : ((r.currentNode = l.current),
                                            (t = "rtl" === c ? r.firstChild() : em(r)) &&
                                                ((0, ec.l)(t),
                                                (0, eg.o)(t, { containingElement: (0, eu.m)(l.current) })));
                                  }
                                  break;
                              }
                              case "ArrowRight": {
                                  let t = "rtl" === c ? r.previousNode() : r.nextNode();
                                  if (
                                      ("child" === g && t === l.current && (t = null),
                                      e.preventDefault(),
                                      e.stopPropagation(),
                                      t)
                                  )
                                      ((0, ec.l)(t), (0, eg.o)(t, { containingElement: (0, eu.m)(l.current) }));
                                  else {
                                      if (d.getKeyRightOf?.(n.key) !== n.key) {
                                          l.current.parentElement?.dispatchEvent(
                                              new KeyboardEvent(e.nativeEvent.type, e.nativeEvent),
                                          );
                                          break;
                                      }
                                      "cell" === g && "ltr" === c
                                          ? ((0, ec.l)(l.current),
                                            (0, eg.o)(l.current, { containingElement: (0, eu.m)(l.current) }))
                                          : ((r.currentNode = l.current),
                                            (t = "rtl" === c ? em(r) : r.firstChild()) &&
                                                ((0, ec.l)(t),
                                                (0, eg.o)(t, { containingElement: (0, eu.m)(l.current) })));
                                  }
                                  break;
                              }
                              case "ArrowUp":
                              case "ArrowDown":
                                  !e.altKey &&
                                      (0, B.sD)(l.current, (0, B.wt)(e)) &&
                                      (e.stopPropagation(),
                                      e.preventDefault(),
                                      l.current.parentElement?.dispatchEvent(
                                          new KeyboardEvent(e.nativeEvent.type, e.nativeEvent),
                                      ));
                          }
                      }
                    : void 0,
            onKeyDown:
                "tab" === p
                    ? (e) => {
                          let n = (0, B.bq)((0, ed.TW)(l.current));
                          if (
                              (0, B.sD)(e.currentTarget, (0, B.wt)(e)) &&
                              !t.isKeyboardNavigationDisabled &&
                              l.current &&
                              n
                          ) {
                              if ("tab" === p && (0, B.wt)(e) !== l.current && "Tab" !== e.key)
                                  return void e.stopPropagation();
                              if ("Tab" === e.key && "tab" === p) {
                                  let t = (0, x.N$)(l.current, { tabbable: !0 });
                                  ((t.currentNode = n),
                                      (e.shiftKey ? t.previousNode() : t.nextNode()) && e.stopPropagation());
                              }
                          }
                      }
                    : void 0,
            "aria-colspan": n.colSpan,
            "aria-colindex": null != n.colIndex ? n.colIndex + 1 : void 0,
            colSpan: o ? void 0 : n.colSpan,
            onFocus: (e) => {
                if (((y.current = n.key), (0, B.wt)(e) !== l.current)) {
                    (0, ep.pP)() || t.selectionManager.setFocusedKey(n.key);
                    return;
                }
                ("child" === g && e.relatedTarget && (0, B.sD)(l.current, e.relatedTarget)) ||
                    requestAnimationFrame(() => {
                        "child" === g && (0, B.bq)((0, ed.TW)(l.current)) === l.current && h();
                    });
            },
            ...("child" === g && "tab" === p ? { tabIndex: -1 } : {}),
        });
    return (
        o && (v["aria-colindex"] = (n.colIndex ?? n.index) + 1),
        s &&
            null != v.tabIndex &&
            null == v.onPointerDown &&
            (v.onPointerDown = (e) => {
                let t = e.currentTarget,
                    l = t.getAttribute("tabindex");
                (t.removeAttribute("tabindex"),
                    requestAnimationFrame(() => {
                        null != l && t.setAttribute("tabindex", l);
                    }));
            }),
        { gridCellProps: v, isPressed: f }
    );
}
function em(e) {
    let t = null,
        l = null;
    do (l = e.lastChild()) && (t = l);
    while (l);
    return t;
}
var ef = l(845062),
    ev = l(685485),
    eb = l(853830),
    ek = l(62998);
let ex = { ltr: "ArrowRight", rtl: "ArrowLeft" },
    eK = { ltr: "ArrowLeft", rtl: "ArrowRight" };
function ew(e, t) {
    return "lastChildKey" in t
        ? null != t.lastChildKey
            ? e.getItem(t.lastChildKey)
            : null
        : Array.from(t.childNodes).findLast((e) => e.parentKey === t.key);
}
var eS = l(77692);
class eC extends p.Wk {
    withExpandedKeys(e) {
        let t = this.clone();
        return ((t.expandedKeys = e), (t.frozen = this.frozen), (t.rows = Array.from(t.getRows())), t);
    }
    addNode(e) {
        (super.addNode(e), (this.columnsDirty ||= "column" === e.type), "tableheader" === e.type && (this.head = e));
    }
    getRows() {
        let e = [];
        for (let t of this) ("tablebody" === t.type || "tablefooter" === t.type) && e.push(...this.getChildren(t.key));
        return e;
    }
    get body() {
        for (let e of this) if ("tablebody" === e.type) return e;
        return new e_(-2);
    }
    commit(e, t) {
        let l = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        for (let n of (this.updateColumns(l),
        (this.firstKey = e),
        (this.lastKey = t),
        (this.rows = []),
        this.getRows())) {
            let e = n.lastChildKey;
            if (null != e) {
                let t = this.getItem(e);
                for (; t && "cell" !== t.type;) t = null != t.prevKey ? this.getItem(t.prevKey) : null;
                if (t) {
                    let e = (t.colIndex ?? t.index) + (t.colSpan ?? 1);
                    if (e !== this.columns.length && !l)
                        throw Error(
                            `Cell count must match column count. Found ${e} cells and ${this.columns.length} columns.`,
                        );
                }
            }
            this.rows.push(n);
        }
        super.commit(e, t, l);
    }
    updateColumns(e) {
        if (!this.columnsDirty) return;
        ((this.rowHeaderColumnKeys = new Set()), (this.columns = []));
        let t = new Map(),
            l = (e) => {
                for (let n of ("column" === e.type &&
                    (t.set(e.key, e),
                    !e.hasChildNodes &&
                        ((e.index = this.columns.length),
                        this.columns.push(e),
                        e.props.isRowHeader && this.rowHeaderColumnKeys.add(e.key))),
                this.getChildren(e.key)))
                    l(n);
            };
        for (let e of this.getChildren(this.head.key)) l(e);
        if (
            ((this.headerRows = f(t, this.columns)),
            (this.columnsDirty = !1),
            0 === this.rowHeaderColumnKeys.size && this.columns.length > 0 && !e)
        )
            throw Error("A table must have at least one Column with the isRowHeader prop set to true");
    }
    get columnCount() {
        return this.columns.length;
    }
    *[Symbol.iterator]() {
        let e = this.firstKey;
        for (; null != e;) {
            let t = this.getItem(e);
            (t && (yield t), (e = t?.nextKey ?? null));
        }
    }
    getFirstKey() {
        for (let e of this) if ("tablebody" === e.type) return e.firstChildKey ?? null;
        return null;
    }
    getLastKey() {
        let e = this.lastKey;
        if (null == e) return null;
        let t = this.getItem(e);
        for (; t?.lastChildKey != null && ("item" !== t.type || this.expandedKeys.has(t.key));)
            t = this.getItem(t.lastChildKey);
        return t?.key;
    }
    getKeyAfter(e) {
        let t = this.getItem(e);
        if (t?.type === "column") return t.nextKey ?? null;
        if (!t) return null;
        if ("item" === t.type && null != t.firstChildKey && this.expandedKeys.has(t.key)) {
            let e = this.getItem(t.firstChildKey);
            for (; e;) {
                if ("item" === e.type) return e.key;
                e = null != e.nextKey ? this.getItem(e.nextKey) : null;
            }
        }
        return super.getKeyAfter(e);
    }
    getKeyBefore(e) {
        let t = this.getItem(e);
        if (t?.type === "column") return t.prevKey ?? null;
        if (!t) return null;
        let l = null;
        if (null != t.prevKey) {
            for (
                t = this.getItem(t.prevKey);
                t && ("item" !== t.type || this.expandedKeys.has(t.key)) && null != t.lastChildKey;
            )
                t = this.getItem(t.lastChildKey);
            l = t?.key ?? null;
        }
        return (null == l && (l = t.parentKey), null != l && this.getItem(l)?.type === "tableheader") ? null : l;
    }
    getChildren(e) {
        let t = this.getItem(e);
        if (!t) {
            for (let t of this.headerRows) if (t.key === e) return t.childNodes;
        }
        let l = this;
        return t?.type === "tablebody" || t?.type === "tablefooter"
            ? {
                  *[Symbol.iterator]() {
                      let e = t.firstChildKey,
                          n = null != e ? l.getItem(e) : null;
                      for (; n;) {
                          yield n;
                          let e = l.getKeyAfter(n.key);
                          if ((n = null != e ? l.getItem(e) : null) && n.parentKey === t.parentKey) break;
                      }
                  },
              }
            : {
                  *[Symbol.iterator]() {
                      let t = l.getItem(e),
                          n = t?.firstChildKey != null ? l.getItem(t.firstChildKey) : null;
                      for (
                          ;
                          n &&
                          (yield n,
                          (n = null != n.nextKey ? l.getItem(n.nextKey) : null),
                          t?.type !== "item" || n?.type === "cell");
                      );
                  },
              };
    }
    clone() {
        let e = super.clone();
        return (
            (e.headerRows = this.headerRows),
            (e.columns = this.columns),
            (e.rows = this.rows),
            (e.rowHeaderColumnKeys = this.rowHeaderColumnKeys),
            (e.head = this.head),
            e
        );
    }
    getTextValue(e) {
        let t = this.getItem(e);
        if (!t) return "";
        if (t.textValue) return t.textValue;
        let l = this.rowHeaderColumnKeys,
            n = [];
        for (let t of this.getChildren(e)) {
            let e = this.columns[t.index];
            if ((l.has(e.key) && t.textValue && n.push(t.textValue), n.length === l.size)) break;
        }
        return n.join(" ");
    }
    constructor(...e) {
        (super(...e),
            (this.headerRows = []),
            (this.columns = []),
            (this.rows = []),
            (this.rowHeaderColumnKeys = new Set()),
            (this.head = new eT(-1)),
            (this.columnsDirty = !0),
            (this.expandedKeys = new Set()));
    }
}
let ez = (0, D.createContext)(null),
    eD = (0, D.createContext)(null),
    eE = (0, D.createContext)(null),
    eN = (0, D.createContext)(null),
    eI = (0, D.forwardRef)(function (e, t) {
        [e, t] = (0, r.JT)(e, t, eD);
        let l = (0, E.R)(e),
            { selectionBehavior: n, selectionMode: o, disallowEmptySelection: i } = l,
            s = !!e.dragAndDropHooks?.useDraggableCollectionState,
            a = (0, D.useMemo)(
                () => ({
                    selectionBehavior: "none" === o ? null : n,
                    selectionMode: o,
                    disallowEmptySelection: i,
                    allowsDragging: s,
                }),
                [n, o, i, s],
            ),
            c = D.createElement(eR.Provider, { value: a }, D.createElement(b.pM, e));
        return D.createElement(b.GQ, { content: c, createCollection: () => new eC() }, (n) =>
            D.createElement(eA, { props: e, forwardedRef: t, selectionState: l, collection: n }),
        );
    }),
    eP = (0, D.forwardRef)(function (e, t) {
        let { isVirtualized: l } = (0, D.useContext)(i.zL);
        return l ? D.createElement(r.tT.div, { ...e, ref: t }) : D.createElement(r.tT.table, { ...e, ref: t });
    }),
    eM = { ltr: "ArrowRight", rtl: "ArrowLeft" },
    e$ = { ltr: "ArrowLeft", rtl: "ArrowRight" };
function eA(e) {
    let t,
        l,
        n,
        o,
        c,
        { props: p, forwardedRef: y, selectionState: h, collection: m } = e;
    [p, y] = (0, r.JT)(p, y, a.Co);
    let { shouldUseVirtualFocus: f, disallowTypeAhead: b, filter: K, ...S } = p,
        $ = (0, D.useContext)(ez);
    y = (0, V.U)((0, D.useMemo)(() => (0, z.P)(y, $?.tableRef), [y, $?.tableRef]));
    let [R, j] = (0, P.P)(
        p.expandedKeys ? new Set(p.expandedKeys) : void 0,
        p.defaultExpandedKeys ? new Set(p.defaultExpandedKeys) : new Set(),
        p.onExpandedChange,
    );
    m = (0, D.useMemo)(() => m.withExpandedKeys(R), [m, R]);
    let L = (function (e) {
            let [t, l] = (0, D.useState)(!1),
                { selectionMode: n = "none", showSelectionCheckboxes: o, showDragButtons: r, treeColumn: i = null } = e,
                s = (0, D.useMemo)(
                    () => ({
                        showSelectionCheckboxes: o && "none" !== n,
                        showDragButtons: r,
                        selectionMode: n,
                        columns: [],
                    }),
                    [e.children, o, n, r],
                ),
                a = (0, I.G)(
                    e,
                    (0, D.useCallback)((e) => new v(e, null, s), [s]),
                    s,
                ),
                { disabledKeys: c, selectionManager: d } = (function (e) {
                    let { collection: t, focusMode: l } = e,
                        n = e.UNSAFE_selectionState || (0, E.R)(e),
                        o = (0, D.useMemo)(
                            () => (e.disabledKeys ? new Set(e.disabledKeys) : new Set()),
                            [e.disabledKeys],
                        ),
                        r = n.setFocusedKey;
                    n.setFocusedKey = (e, n) => {
                        if ("cell" === l && null != e) {
                            let l = t.getItem(e);
                            if (l?.type === "item") {
                                let o = (0, g.iQ)(l, t);
                                e = "last" === n ? ((0, g.W)(o)?.key ?? null) : ((0, g.ue)(o)?.key ?? null);
                            }
                        }
                        r(e, n);
                    };
                    let i = (0, D.useMemo)(() => new (0, N.Y)(t, n), [t, n]),
                        s = (0, D.useRef)(null);
                    return (
                        (0, D.useEffect)(() => {
                            if (null != n.focusedKey && s.current && !t.getItem(n.focusedKey)) {
                                let e = s.current.getItem(n.focusedKey),
                                    l =
                                        e?.parentKey != null &&
                                        ("cell" === e.type || "rowheader" === e.type || "column" === e.type)
                                            ? s.current.getItem(e.parentKey)
                                            : e;
                                if (!l) return void n.setFocusedKey(null);
                                let o = s.current.rows,
                                    r = t.rows,
                                    a = o.length - r.length,
                                    c = Math.min(a > 1 ? Math.max(l.index - a + 1, 0) : l.index, r.length - 1),
                                    d = null;
                                for (let e = Math.max(0, c); e < r.length; e++)
                                    if (!i.isDisabled(r[e].key) && "headerrow" !== r[e].type) {
                                        d = r[e];
                                        break;
                                    }
                                if (null === d) {
                                    for (let e = c - 1; e >= 0; e--)
                                        if (!i.isDisabled(r[e].key) && "headerrow" !== r[e].type) {
                                            d = r[e];
                                            break;
                                        }
                                }
                                if (d) {
                                    let o = d.hasChildNodes ? [...(0, g.iQ)(d, t)] : [],
                                        r =
                                            d.hasChildNodes && l !== e && e && e.index < o.length
                                                ? o[e.index].key
                                                : d.key;
                                    n.setFocusedKey(r);
                                } else n.setFocusedKey(null);
                            }
                            s.current = t;
                        }, [t, i, n, n.focusedKey]),
                        { collection: t, disabledKeys: o, isKeyboardNavigationDisabled: !1, selectionManager: i }
                    );
                })({ ...e, collection: a, disabledBehavior: e.disabledBehavior || "selection" }),
                [u, p] = (0, P.P)(
                    e.expandedKeys ? new Set(e.expandedKeys) : void 0,
                    e.defaultExpandedKeys ? new Set(e.defaultExpandedKeys) : new Set(),
                    e.onExpandedChange,
                );
            return {
                collection: a,
                disabledKeys: c,
                selectionManager: d,
                showSelectionCheckboxes: e.showSelectionCheckboxes || !1,
                sortDescriptor: e.sortDescriptor ?? null,
                isKeyboardNavigationDisabled: 0 === a.size || t,
                setKeyboardNavigationDisabled: l,
                sort(t, l) {
                    e.onSortChange?.({
                        column: t,
                        direction: l ?? (e.sortDescriptor?.column === t ? M[e.sortDescriptor.direction] : "ascending"),
                    });
                },
                expandedKeys: u,
                toggleKey(e) {
                    p((t) => {
                        let l = new Set(t);
                        return (l.has(e) ? l.delete(e) : l.add(e), l);
                    });
                },
                treeColumn: i,
            };
        })({ ...S, collection: m, children: void 0, UNSAFE_selectionState: h, expandedKeys: R, onExpandedChange: j }),
        G =
            ((t = (0, D.useMemo)(() => (K ? L.collection.filter(K) : L.collection), [L.collection, K])),
            (l = L.selectionManager.withCollection(t)),
            { ...L, collection: t, selectionManager: l }),
        { isVirtualized: Z, layoutDelegate: J, dropTargetDelegate: er, CollectionRoot: ei } = (0, D.useContext)(i.zL),
        { dragAndDropHooks: es } = p,
        { gridProps: ea } = (function (e, t, l) {
            var n;
            let { keyboardDelegate: o, isVirtualized: r, layoutDelegate: i, layout: s } = e,
                a = (0, O.Q)({ usage: "search", sensitivity: "base" }),
                { direction: c } = (0, T.Y)(),
                d = t.selectionManager.disabledBehavior,
                u = (0, D.useMemo)(
                    () =>
                        o ||
                        new et({
                            collection: t.collection,
                            disabledKeys: t.disabledKeys,
                            disabledBehavior: d,
                            ref: l,
                            direction: c,
                            collator: a,
                            layoutDelegate: i,
                            layout: s,
                        }),
                    [o, t.collection, t.disabledKeys, d, l, c, a, i, s],
                ),
                p = (0, q.Bi)(e.id);
            X.set(t, p);
            let { gridProps: g } = (function (e, t, l) {
                let {
                        isVirtualized: n,
                        disallowTypeAhead: o,
                        keyboardDelegate: r,
                        focusMode: i,
                        scrollRef: s,
                        getRowText: a,
                        onRowAction: c,
                        onCellAction: d,
                        escapeKeyBehavior: u = "clearSelection",
                        shouldSelectOnPressUp: p,
                        keyboardNavigationBehavior: g = "arrow",
                    } = e,
                    { selectionManager: y } = t;
                e["aria-label"] ||
                    e["aria-labelledby"] ||
                    console.warn("An aria-label or aria-labelledby prop is required for accessibility.");
                let h = (0, O.Q)({ usage: "search", sensitivity: "base" }),
                    { direction: m } = (0, T.Y)(),
                    f = t.selectionManager.disabledBehavior,
                    v = (0, D.useMemo)(
                        () =>
                            r ||
                            new H({
                                collection: t.collection,
                                disabledKeys: t.disabledKeys,
                                disabledBehavior: f,
                                ref: l,
                                direction: m,
                                collator: h,
                                focusMode: i,
                            }),
                        [r, t.collection, t.disabledKeys, f, l, m, h, i],
                    ),
                    { collectionProps: b } = (0, Y.y)({
                        ref: l,
                        selectionManager: y,
                        keyboardDelegate: v,
                        isVirtualized: n,
                        scrollRef: s,
                        disallowTypeAhead: o,
                        escapeKeyBehavior: u,
                    }),
                    x = (0, q.Bi)(e.id);
                U.set(t, {
                    keyboardDelegate: v,
                    actions: { onRowAction: c, onCellAction: d },
                    shouldSelectOnPressUp: p,
                    keyboardNavigationBehavior: g,
                });
                let K = (0, Q.m)({ selectionManager: y, hasItemActions: !!(c || d) }),
                    w = (0, k.$)(e, { labelable: !0 }),
                    S = (0, D.useCallback)(
                        (e) => {
                            if (y.isFocused) {
                                (0, B.sD)(e.currentTarget, (0, B.wt)(e)) || y.setFocused(!1);
                                return;
                            }
                            (0, B.sD)(e.currentTarget, (0, B.wt)(e)) && y.setFocused(!0);
                        },
                        [y],
                    ),
                    z = (0, D.useMemo)(() => ({ onBlur: b.onBlur, onFocus: S }), [S, b.onBlur]),
                    E = (0, W.$)(l, { isDisabled: 0 !== t.collection.size }),
                    N = (0, C.v)(
                        w,
                        {
                            role: "grid",
                            id: x,
                            "aria-multiselectable": "multiple" === y.selectionMode ? "true" : void 0,
                        },
                        t.isKeyboardNavigationDisabled ? z : b,
                        (0 === t.collection.size && { tabIndex: E ? -1 : 0 }) || void 0,
                        K,
                    );
                return (
                    n && ((N["aria-rowcount"] = t.collection.size), (N["aria-colcount"] = t.collection.columnCount)),
                    (0, _.H)({ getRowText: a }, t),
                    { gridProps: N }
                );
            })({ ...e, id: p, keyboardDelegate: u }, t, l);
            (r && (g["aria-rowcount"] = t.collection.size + t.collection.headerRows.length),
                null != t.treeColumn && (g.role = "treegrid"));
            let { column: y, direction: h } = t.sortDescriptor || {},
                m = (0, en.o)((n = ee) && n.__esModule ? n.default : n, "@react-aria/table"),
                f = (0, D.useMemo)(() => {
                    let e = t.collection.columns.find((e) => e.key === y)?.textValue ?? "";
                    return h && y ? m.format(`${h}Sort`, { columnName: e }) : void 0;
                }, [h, y, t.collection.columns]),
                v = (0, el.I)(f);
            return (
                (0, eo.w)(() => {
                    f && (0, F.iP)(f, "assertive", 500);
                }, [f]),
                {
                    gridProps: (0, C.v)(g, v, {
                        "aria-describedby": [v["aria-describedby"], g["aria-describedby"]].filter(Boolean).join(" "),
                    }),
                }
            );
        })({ ...S, layoutDelegate: J, isVirtualized: Z }, G, y),
        ec = G.selectionManager,
        ed = !!es?.useDraggableCollectionState,
        eu = !!es?.useDroppableCollectionState;
    ((0, D.useRef)(ed), (0, D.useRef)(eu), (0, D.useEffect)(() => {}, [ed, eu]));
    let ep = !1,
        eg = null,
        ey = (0, D.useRef)(null),
        { direction: eh } = (0, T.Y)(),
        [em] = (0, D.useState)(() => new u());
    if (ed && es) {
        ((n = es.useDraggableCollectionState({
            collection: G.collection,
            selectionManager: ec,
            preview: es.renderDragPreview ? ey : void 0,
        })),
            es.useDraggableCollection({}, n, y));
        let e = es.DragPreview;
        eg = es.renderDragPreview ? D.createElement(e, { ref: ey }, es.renderDragPreview) : null;
    }
    if (eu && es) {
        o = es.useDroppableCollectionState({ collection: G.collection, selectionManager: ec });
        let e = new (0, w.n)({
                collection: G.collection,
                disabledKeys: ec.disabledKeys,
                disabledBehavior: ec.disabledBehavior,
                ref: y,
                layoutDelegate: J,
            }),
            t = es.dropTargetDelegate || er || new es.ListDropTargetDelegate(m.rows, y);
        (em.setup(t, L, eh),
            (c = es.useDroppableCollection(
                {
                    keyboardDelegate: e,
                    dropTargetDelegate: em,
                    onDropActivate: (e) => {
                        if ("item" === e.target.type) {
                            let t = e.target.key,
                                l = L.collection.getItem(t),
                                n = R.has(t);
                            l && l.hasChildNodes && (!n || es?.isVirtualDragging?.()) && L.toggleKey(t);
                        }
                    },
                    onKeyDown: (e) => {
                        let t = o?.target;
                        if (t && "item" === t.type && "on" === t.dropPosition) {
                            let l = L.collection.getItem(t.key);
                            e.key === eM[eh] && l?.hasChildNodes && !L.expandedKeys.has(t.key)
                                ? L.toggleKey(t.key)
                                : e.key === e$[eh] &&
                                  l?.hasChildNodes &&
                                  L.expandedKeys.has(t.key) &&
                                  L.toggleKey(t.key);
                        }
                    },
                },
                o,
                y,
            )),
            (ep = o.isDropTarget({ type: "root" })));
    }
    let { focusProps: ef, isFocused: ev, isFocusVisible: eb } = (0, A.o)(),
        ek = (0, r.Sl)({
            ...p,
            children: void 0,
            defaultClassName: "react-aria-Table",
            values: { isDropTarget: ep, isFocused: ev, isFocusVisible: eb, state: G },
        }),
        ex = !!(ed && !n?.isDisabled),
        eK = ek.style,
        ew = null;
    $ &&
        ((ew = $.useTableColumnResizeState({ tableWidth: $.tableWidth }, G)),
        Z || (eK = { ...eK, tableLayout: "fixed", width: "min-content" }));
    let eS = (0, k.$)(p, { global: !0 });
    return D.createElement(
        r.Kq,
        {
            values: [
                [eE, G],
                [eN, ew],
                [s.Ux, { dragAndDropHooks: es, dragState: n, dropState: o }],
                [s.U5, { render: e2 }],
                [a.Co, null],
                [a.wv, null],
            ],
        },
        D.createElement(
            x.n1,
            null,
            D.createElement(
                eP,
                {
                    ...(0, C.v)(eS, ek, ea, ef, c?.collectionProps),
                    style: eK,
                    ref: y,
                    slot: p.slot || void 0,
                    onScroll: p.onScroll,
                    "data-allows-dragging": ex || void 0,
                    "data-drop-target": ep || void 0,
                    "data-focused": ev || void 0,
                    "data-focus-visible": eb || void 0,
                },
                D.createElement(
                    d.D,
                    null,
                    D.createElement(ei, {
                        collection: G.collection,
                        scrollRef: $?.scrollRef ?? y,
                        persistedKeys: (0, s.XW)(ec, es, o),
                    }),
                ),
            ),
        ),
        eg,
    );
}
let eR = (0, D.createContext)(null);
class eT extends p.Pt {
    static #e = (this.type = "tableheader");
}
let eV = (0, D.forwardRef)(function (e, t) {
        let { isVirtualized: l } = (0, D.useContext)(i.zL);
        return l ? D.createElement(r.tT.div, { ...e, ref: t }) : D.createElement(r.tT.thead, { ...e, ref: t });
    }),
    eF = (0, b.yq)(
        eT,
        (e, t) => {
            let l = (0, D.useContext)(eE).collection,
                n = (0, $.p)({
                    items: l.headerRows,
                    children: (0, D.useCallback)((e) => {
                        if ("headerrow" === e.type) return D.createElement(ej, { item: e });
                        throw Error("Unsupported node type in TableHeader: " + e.type);
                    }, []),
                }),
                { rowGroupProps: o } = er(),
                { hoverProps: i, isHovered: s } = (0, R.M)({
                    onHoverStart: e.onHoverStart,
                    onHoverChange: e.onHoverChange,
                    onHoverEnd: e.onHoverEnd,
                }),
                a = (0, r.Sl)({
                    ...e,
                    children: void 0,
                    defaultClassName: "react-aria-TableHeader",
                    values: { isHovered: s },
                });
            return D.createElement(
                eV,
                { ...(0, C.v)((0, k.$)(e, { global: !0 }), o, i), ...a, ref: t, "data-hovered": s || void 0 },
                n,
            );
        },
        (e) => D.createElement(b.pM, { dependencies: e.dependencies, items: e.columns }, e.children),
    ),
    eB = (0, D.forwardRef)(function (e, t) {
        let { isVirtualized: l } = (0, D.useContext)(i.zL);
        return l ? D.createElement("div", { ...e, ref: t }) : D.createElement("tr", { ...e, ref: t });
    });
function ej(e) {
    let { item: t } = e,
        l = (0, D.useRef)(null),
        n = (0, D.useContext)(eE),
        { isVirtualized: s, CollectionBranch: a } = (0, D.useContext)(i.zL),
        { rowProps: c } = (function (e, t) {
            let { node: l, isVirtualized: n } = e,
                o = { role: "row" };
            return (n && null == t.treeColumn && (o["aria-rowindex"] = l.index + 1), { rowProps: o });
        })({ node: t, isVirtualized: s }, n),
        { checkboxProps: d } = (function (e) {
            var t;
            let { isEmpty: l, isSelectAll: n, selectionMode: o } = e.selectionManager;
            return {
                checkboxProps: {
                    "aria-label": (0, en.o)((t = ee) && t.__esModule ? t.default : t, "@react-aria/table").format(
                        "single" === o ? "select" : "selectAll",
                    ),
                    isSelected: n,
                    isDisabled:
                        "multiple" !== o ||
                        0 === e.collection.size ||
                        (1 === e.collection.rows.length && "loader" === e.collection.rows[0].type),
                    isIndeterminate: !l && !n,
                    onChange: () => e.selectionManager.toggleSelectAll(),
                },
            };
        })(n);
    return D.createElement(
        eB,
        { ...c, ref: l },
        D.createElement(
            r.Kq,
            {
                values: [
                    [o.BP, { slots: { selection: d } }],
                    [o.t7, { slots: { selection: d } }],
                ],
            },
            D.createElement(a, { collection: n.collection, parent: t }),
        ),
    );
}
class eH extends p.Pt {
    static #e = (this.type = "column");
}
let eL = (0, D.forwardRef)(function (e, t) {
        let { isVirtualized: l } = (0, D.useContext)(i.zL);
        return l ? D.createElement(r.tT.div, { ...e, ref: t }) : D.createElement(r.tT.th, { ...e, ref: t });
    }),
    eU = (0, b.KU)(eH, (e, t, l) => {
        let n = (0, V.U)(t),
            o = (0, D.useContext)(eE),
            { isVirtualized: s } = (0, D.useContext)(i.zL),
            { columnHeaderProps: a, isPressed: c } = (function (e, t, l) {
                var n;
                let o,
                    r,
                    { node: i } = e,
                    s = i.props.allowsSorting,
                    { gridCellProps: a } = eh({ focusMode: "child", ...e }, t, l),
                    c = i.props.isSelectionCell && "single" === t.selectionManager.selectionMode,
                    { pressProps: d, isPressed: u } = (0, ef.d)({
                        isDisabled: !s || c,
                        onPress() {
                            t.sort(i.key);
                        },
                        ref: l,
                    }),
                    { focusableProps: p } = (0, ea.Wc)({}, l),
                    g = t.sortDescriptor?.column === i.key,
                    y = t.sortDescriptor?.direction;
                i.props.allowsSorting && !(0, es.m0)() && (o = g ? y : "none");
                let h = (0, en.o)((n = ee) && n.__esModule ? n.default : n, "@react-aria/table");
                s && ((r = `${h.format("sortable")}`), g && y && (0, es.m0)() && (r = `${r}, ${h.format(y)}`));
                let m = (0, el.I)(r),
                    f = 0 === t.collection.size;
                return (
                    (0, D.useEffect)(() => {
                        f && t.selectionManager.focusedKey === i.key && t.selectionManager.setFocusedKey(null);
                    }, [f, t.selectionManager, i.key]),
                    {
                        columnHeaderProps: {
                            ...(0, C.v)(p, a, d, m, f ? { tabIndex: -1 } : null),
                            role: "columnheader",
                            id: (function (e, t) {
                                let l = X.get(e);
                                if (!l) throw Error("Unknown grid");
                                return `${l}-${G(t)}`;
                            })(t, i.key),
                            "aria-colspan": i.colSpan && i.colSpan > 1 ? i.colSpan : void 0,
                            "aria-sort": o,
                        },
                        isPressed: u,
                    }
                );
            })(
                { node: l, isVirtualized: s, focusMode: e.focusMode, allowsArrowNavigation: e.allowsArrowNavigation },
                o,
                n,
            ),
            { isFocused: d, isFocusVisible: u, focusProps: p } = (0, A.o)(),
            g = (0, D.useContext)(eN),
            y = !1;
        g && (y = g.resizingColumn === l.key);
        let { hoverProps: h, isHovered: m } = (0, R.M)({ isDisabled: !e.allowsSorting }),
            f = (0, r.Sl)({
                ...e,
                id: void 0,
                children: l.rendered,
                defaultClassName: "react-aria-Column",
                values: {
                    isHovered: m,
                    isPressed: c,
                    isFocused: d,
                    isFocusVisible: u,
                    allowsSorting: l.props.allowsSorting,
                    sortDirection: o.sortDescriptor?.column === l.key ? o.sortDescriptor.direction : void 0,
                    isResizing: y,
                    startResize: () => {
                        if (g) (g.startResize(l.key), o.setKeyboardNavigationDisabled(!0));
                        else throw Error("Wrap your <Table> in a <ResizableTableContainer> to enable column resizing");
                    },
                    sort: (e) => {
                        o.sort(l.key, e);
                    },
                },
            }),
            v = f.style;
        g && (v = { ...v, width: g.getColumnWidth(l.key) });
        let b = (0, k.$)(e, { global: !0 });
        return (
            delete b.id,
            D.createElement(
                eL,
                {
                    ...(0, C.v)(b, a, p, h),
                    ...f,
                    style: v,
                    ref: n,
                    "data-hovered": m || void 0,
                    "data-pressed": c || void 0,
                    "data-focused": d || void 0,
                    "data-focus-visible": u || void 0,
                    "data-resizing": y || void 0,
                    "data-allows-sorting": l.props.allowsSorting || void 0,
                    "data-sort-direction": o.sortDescriptor?.column === l.key ? o.sortDescriptor.direction : void 0,
                },
                D.createElement(
                    r.Kq,
                    {
                        values: [
                            [eO, { column: l, triggerRef: n }],
                            [i.zL, i.N],
                        ],
                    },
                    f.children,
                ),
            )
        );
    }),
    eO = (0, D.createContext)(null);
class e_ extends p.ru {
    static #e = (this.type = "tablebody");
}
let eW = (0, D.forwardRef)(function (e, t) {
        let { isVirtualized: l } = (0, D.useContext)(i.zL);
        return l ? D.createElement(r.tT.div, { ...e, ref: t }) : D.createElement(r.tT.tbody, { ...e, ref: t });
    }),
    eQ = (0, b.yq)(e_, (e, t, l) => {
        let n,
            o = (0, D.useContext)(eE),
            { isVirtualized: a } = (0, D.useContext)(i.zL),
            c = o.collection,
            { CollectionBranch: d } = (0, D.useContext)(i.zL),
            { dragAndDropHooks: u, dropState: p } = (0, D.useContext)(s.Ux),
            g = !!u?.useDroppableCollectionState && !p?.isDisabled,
            y = g && !!p && (p.isDropTarget({ type: "root" }) ?? !1),
            h = 0 === c.size,
            m = { isDropTarget: y, isEmpty: h },
            f = (0, r.Sl)({ ...e, id: void 0, children: void 0, defaultClassName: "react-aria-TableBody", values: m }),
            v = c.columnCount;
        if (h && e.renderEmptyState && o) {
            let t = {},
                l = {};
            (a ? ((t["aria-colspan"] = v), (l = { display: "contents" })) : (t.colSpan = v),
                (n = D.createElement(
                    eG,
                    { role: "row", style: l },
                    D.createElement(e0, { role: "rowheader", ...t, style: l }, e.renderEmptyState(m)),
                )));
        }
        let { rowGroupProps: b } = er(),
            x = (0, k.$)(e, { global: !0 });
        return D.createElement(
            eW,
            { ...(0, C.v)(x, f, b), ref: t, "data-empty": h || void 0 },
            g && D.createElement(e6, null),
            D.createElement(d, { collection: c, parent: l, renderDropIndicator: (0, s.oC)(u, p) }),
            n,
        );
    });
class eq extends p.ru {
    static #e = (this.type = "tablefooter");
}
let eY = (0, D.createContext)({ isFocusVisibleWithinRow: !1 });
class eX extends p.Pt {
    static #e = (this.type = "item");
    filter(e, t, l) {
        for (let n of e.getChildren(this.key))
            if (l(n.textValue, n)) {
                let l = this.clone();
                return (t.addDescendants(l, e), l);
            }
        return null;
    }
}
let eG = (0, D.forwardRef)(function (e, t) {
        let { isVirtualized: l } = (0, D.useContext)(i.zL);
        return l ? D.createElement(r.tT.div, { ...e, ref: t }) : D.createElement(r.tT.tr, { ...e, ref: t });
    }),
    eZ = (0, b.yq)(
        eX,
        (e, t, l) => {
            let a,
                d,
                u = (0, V.U)(t),
                p = (0, D.useContext)(eE),
                { dragAndDropHooks: g, dragState: y, dropState: h } = (0, D.useContext)(s.Ux),
                { isVirtualized: m, CollectionBranch: f } = (0, D.useContext)(i.zL),
                v = y && !(y.isDisabled || y.selectionManager.isDisabled(l.key)),
                {
                    rowProps: b,
                    expandButtonProps: x,
                    ...K
                } = (function (e, t, l) {
                    var n;
                    let { node: o, isVirtualized: r } = e,
                        { rowProps: i, ...s } = (function (e, t, l) {
                            let { node: n, isVirtualized: o, shouldSelectOnPressUp: r, onAction: i } = e,
                                { actions: s, shouldSelectOnPressUp: a } = U.get(t),
                                c = s.onRowAction ? () => s.onRowAction?.(n.key) : i,
                                { itemProps: d, ...u } = (0, ey.p)({
                                    selectionManager: t.selectionManager,
                                    key: n.key,
                                    ref: l,
                                    isVirtualized: o,
                                    shouldSelectOnPressUp: a || r,
                                    onAction: c || n?.props?.onAction ? (0, ev.c)(n?.props?.onAction, c) : void 0,
                                    isDisabled: 0 === t.collection.size,
                                }),
                                p = t.selectionManager.isSelected(n.key),
                                g = {
                                    role: "row",
                                    "aria-selected": "none" !== t.selectionManager.selectionMode ? p : void 0,
                                    "aria-disabled": u.isDisabled || void 0,
                                    ...d,
                                };
                            return (o && (g["aria-rowindex"] = n.index + 1), { rowProps: g, ...u });
                        })(e, t, l),
                        { direction: a } = (0, T.Y)();
                    r && null == t.treeColumn
                        ? (i["aria-rowindex"] = o.index + 1 + t.collection.headerRows.length)
                        : delete i["aria-rowindex"];
                    let c = null != t.treeColumn && ("all" === t.expandedKeys || t.expandedKeys.has(o.key)),
                        d = (0, en.o)((n = ee) && n.__esModule ? n.default : n, "@react-aria/table"),
                        u = (0, eb.b)({
                            "aria-label": c ? d.format("collapse") : d.format("expand"),
                            "aria-labelledby": J(t, o.key),
                        }),
                        p = {},
                        g = {};
                    if (null != t.treeColumn) {
                        let e = t.collection.getItem(o.key);
                        if (null != e) {
                            let l = ew(t.collection, o),
                                n = e.props?.hasChildRows || e.props?.UNSTABLE_childItems || l?.type !== "cell",
                                r = t.collection.getItem(o.parentKey),
                                i = "tablebody" === r.type || "body" === r.type,
                                c = ew(t.collection, r);
                            for (; c && "item" !== c.type && null != c.prevKey;) c = t.collection.getItem(c.prevKey);
                            ((p = {
                                onKeyDown: (l) => {
                                    l.key === ex[a] &&
                                    t.selectionManager.focusedKey === e.key &&
                                    n &&
                                    "all" !== t.expandedKeys &&
                                    !t.expandedKeys.has(e.key)
                                        ? (t.toggleKey(e.key), l.stopPropagation())
                                        : l.key === eK[a] &&
                                          t.selectionManager.focusedKey === e.key &&
                                          ("all" !== t.expandedKeys
                                              ? n && t.expandedKeys.has(e.key)
                                                  ? (t.toggleKey(e.key), l.stopPropagation())
                                                  : !t.expandedKeys.has(e.key) &&
                                                    null != e.parentKey &&
                                                    e.level > 0 &&
                                                    (t.selectionManager.setFocusedKey(e.parentKey), l.stopPropagation())
                                              : "all" === t.expandedKeys && (t.toggleKey(e.key), l.stopPropagation()));
                                },
                                "aria-expanded": n ? "all" === t.expandedKeys || t.expandedKeys.has(o.key) : void 0,
                                "aria-level": e.level + 1,
                                "aria-posinset": e.index - (i ? 0 : t.collection.columnCount) + 1,
                                "aria-setsize": c.index - (i ? 0 : t.collection.columnCount) + 1,
                            }),
                                (g = {
                                    isDisabled: s.isDisabled,
                                    onPress: () => {
                                        s.isDisabled ||
                                            (t.toggleKey(o.key),
                                            t.selectionManager.setFocused(!0),
                                            t.selectionManager.setFocusedKey(o.key));
                                    },
                                    excludeFromTabOrder: !0,
                                    preventFocusOnPress: !0,
                                    "data-react-aria-prevent-focus": !0,
                                    ...u,
                                }));
                        }
                    }
                    let y = (0, ek.HI)(o.props),
                        h = s.hasAction ? y : {};
                    return {
                        rowProps: { ...(0, C.v)(i, p, h), "aria-labelledby": J(t, o.key) },
                        expandButtonProps: g,
                        ...s,
                    };
                })({ node: l, shouldSelectOnPressUp: !!y, isVirtualized: m }, p, u),
                { isFocused: w, isFocusVisible: S, focusProps: z } = (0, A.o)(),
                { isFocusVisible: E, focusProps: N } = (0, A.o)({ within: !0 }),
                { hoverProps: I, isHovered: P } = (0, R.M)({
                    isDisabled: !K.allowsSelection && !K.hasAction && !v,
                    onHoverStart: e.onHoverStart,
                    onHoverChange: e.onHoverChange,
                    onHoverEnd: e.onHoverEnd,
                }),
                { checkboxProps: M } = (function (e, t) {
                    let { key: l } = e,
                        { checkboxProps: n } = (function (e, t) {
                            var l;
                            let { key: n } = e,
                                o = t.selectionManager,
                                r = (0, q.Bi)(),
                                i = !t.selectionManager.canSelectItem(n),
                                s = t.selectionManager.isSelected(n);
                            return {
                                checkboxProps: {
                                    id: r,
                                    "aria-label": (0, en.o)(
                                        (l = ei.A) && l.__esModule ? l.default : l,
                                        "@react-aria/grid",
                                    ).format("select"),
                                    isSelected: s,
                                    isDisabled: i,
                                    onChange: () => o.toggleSelection(n),
                                },
                            };
                        })(e, t);
                    return { checkboxProps: { ...n, "aria-labelledby": `${n.id} ${J(t, l)}` } };
                })({ key: l.key }, p);
            y && g && (a = g.useDraggableItem({ key: l.key, hasDragButton: !0 }, y));
            let $ = (0, D.useRef)(null),
                { visuallyHiddenProps: F } = (0, eS.B)();
            h && g && (d = g.useDropIndicator({ target: { type: "item", key: l.key, dropPosition: "on" } }, h, $));
            let B = (0, D.useRef)(null);
            (0, D.useEffect)(() => {
                y && B.current;
            }, []);
            let j = y && y.isDragging(l.key),
                { children: H, ...L } = e,
                O = e.hasChildItems || p.collection.getItem(l.lastChildKey)?.type !== "cell",
                _ = O && p.expandedKeys.has(l.key),
                W = (0, r.Sl)({
                    ...L,
                    id: void 0,
                    defaultClassName: "react-aria-Row",
                    defaultStyle: { "--table-row-level": l.level + 1 },
                    values: {
                        ...K,
                        state: p,
                        isHovered: P,
                        isFocused: w,
                        isFocusVisible: S,
                        selectionMode: p.selectionManager.selectionMode,
                        selectionBehavior: p.selectionManager.selectionBehavior,
                        isDragging: j,
                        isDropTarget: d?.isDropTarget,
                        isFocusVisibleWithin: E,
                        id: l.key,
                        hasChildItems: O,
                        isExpanded: _,
                        level: l.level + 1,
                    },
                }),
                Q = (0, k.$)(e, { global: !0 });
            return (
                delete Q.id,
                delete Q.onClick,
                D.createElement(
                    D.Fragment,
                    null,
                    d &&
                        !d.isHidden &&
                        D.createElement(
                            eG,
                            { role: "row", style: { height: 0 } },
                            D.createElement(
                                e0,
                                { role: "gridcell", colSpan: p.collection.columnCount, style: { padding: 0 } },
                                D.createElement("div", { role: "button", ...F, ...d.dropIndicatorProps, ref: $ }),
                            ),
                        ),
                    D.createElement(
                        eG,
                        {
                            ...(0, C.v)(Q, W, b, z, I, a?.dragProps, N),
                            ref: u,
                            "data-disabled": K.isDisabled || void 0,
                            "data-selected": K.isSelected || void 0,
                            "data-hovered": P || void 0,
                            "data-focused": K.isFocused || void 0,
                            "data-focus-visible": S || void 0,
                            "data-pressed": K.isPressed || void 0,
                            "data-dragging": j || void 0,
                            "data-drop-target": d?.isDropTarget || void 0,
                            "data-selection-mode":
                                "none" === p.selectionManager.selectionMode ? void 0 : p.selectionManager.selectionMode,
                            "data-focus-visible-within": E || void 0,
                            "data-expanded": _ || void 0,
                            "data-has-child-items": O || void 0,
                            "data-level": l.level + 1,
                        },
                        D.createElement(
                            r.Kq,
                            {
                                values: [
                                    [o.BP, { slots: { [r.P_]: {}, selection: M } }],
                                    [o.t7, { slots: { [r.P_]: {}, selection: M } }],
                                    [
                                        n.k,
                                        {
                                            slots: {
                                                [r.P_]: {},
                                                chevron: x,
                                                drag: {
                                                    ...a?.dragButtonProps,
                                                    ref: B,
                                                    style: { pointerEvents: "none" },
                                                },
                                            },
                                        },
                                    ],
                                    [c.r, { isSelected: K.isSelected }],
                                    [eY, { isFocusVisibleWithinRow: E }],
                                ],
                            },
                            D.createElement(f, { collection: p.collection, parent: l }),
                        ),
                    ),
                )
            );
        },
        (e) => {
            if (null == e.id && "function" == typeof e.children)
                throw Error(
                    "No id detected for the Row element. The Row element requires a id to be provided to it when the cells are rendered dynamically.",
                );
            let t = [e.value].concat(e.dependencies);
            return D.createElement(b.pM, { dependencies: t, items: e.columns, idScope: e.id }, e.children);
        },
    );
class eJ extends p.Pt {
    static #e = (this.type = "cell");
}
let e0 = (0, D.forwardRef)(function (e, t) {
        let { isVirtualized: l } = (0, D.useContext)(i.zL);
        return l ? D.createElement(r.tT.div, { ...e, ref: t }) : D.createElement(r.tT.td, { ...e, ref: t });
    }),
    e1 = (0, b.KU)(eJ, (e, t, l) => {
        let n = (0, V.U)(t),
            o = (0, D.useContext)(eE),
            { dragState: a } = (0, D.useContext)(s.Ux),
            { isVirtualized: c } = (0, D.useContext)(i.zL);
        l.column = o.collection.columns[l.index];
        let { gridCellProps: d, isPressed: u } = (function (e, t, l) {
                let { gridCellProps: n, isPressed: o } = eh(e, t, l),
                    r = e.node.column?.key;
                return (
                    null != r &&
                        t.collection.rowHeaderColumnKeys.has(r) &&
                        ((n.role = "rowheader"), (n.id = Z(t, e.node.parentKey, r))),
                    { gridCellProps: n, isPressed: o }
                );
            })(
                {
                    node: l,
                    shouldSelectOnPressUp: !!a,
                    isVirtualized: c,
                    focusMode: e.focusMode,
                    allowsArrowNavigation: e.allowsArrowNavigation,
                },
                o,
                n,
            ),
            { isFocused: p, isFocusVisible: g, focusProps: y } = (0, A.o)(),
            { hoverProps: h, isHovered: m } = (0, R.M)({}),
            { isFocusVisibleWithinRow: f } = (0, D.useContext)(eY),
            v = null != l.parentKey && o.selectionManager.isSelected(l.parentKey),
            b = l.colIndex || l.index,
            x = o.collection.getItem(l.parentKey),
            K = x.props.hasChildItems || o.collection.getItem(x.lastChildKey)?.type !== "cell",
            w = K && o.expandedKeys.has(l.parentKey),
            S = o.selectionManager.isDisabled(l.parentKey),
            z = (0, r.Sl)({
                ...e,
                id: void 0,
                defaultClassName: "react-aria-Cell",
                values: {
                    isFocused: p,
                    isFocusVisible: g,
                    isFocusVisibleWithinRow: f,
                    isPressed: u,
                    isHovered: m,
                    isSelected: v,
                    id: l.key,
                    columnIndex: b,
                    hasChildItems: K,
                    isExpanded: w,
                    isDisabled: S,
                    level: x.level + 1,
                    isTreeColumn: l.column.key === o.treeColumn,
                },
            }),
            E = (0, k.$)(e, { global: !0 });
        return (
            delete E.id,
            D.createElement(
                e0,
                {
                    ...(0, C.v)(E, z, d, y, h),
                    ref: n,
                    "data-focused": p || void 0,
                    "data-focus-visible": g || void 0,
                    "data-focus-visible-within-row": f || void 0,
                    "data-pressed": u || void 0,
                    "data-selected": v || void 0,
                    "data-column-index": b,
                    "data-expanded": w || void 0,
                    "data-has-child-items": K || void 0,
                    "data-level": x.level + 1,
                    "data-tree-column": l.column.key === o.treeColumn || void 0,
                    "data-disabled": S || void 0,
                },
                D.createElement(i.zL.Provider, { value: i.N }, z.children),
            )
        );
    });
function e2(e, t) {
    t = (0, V.U)(t);
    let { dragAndDropHooks: l, dropState: n } = (0, D.useContext)(s.Ux),
        o = (0, D.useRef)(null),
        { dropIndicatorProps: r, isHidden: i, isDropTarget: a } = l.useDropIndicator(e, n, o);
    if (i) return null;
    let c = n && "item" === e.target.type ? (n.collection.getItem(e.target.key)?.level || 0) + 1 : 1;
    return D.createElement(e9, { ...e, dropIndicatorProps: r, isDropTarget: a, buttonRef: o, level: c, ref: t });
}
let e5 = (0, D.forwardRef)(function (e, t) {
        let { isVirtualized: l } = (0, D.useContext)(i.zL);
        return l ? D.createElement(r.tT.div, { ...e, ref: t }) : D.createElement(r.tT.tr, { ...e, ref: t });
    }),
    e7 = (0, D.forwardRef)(function (e, t) {
        let { isVirtualized: l } = (0, D.useContext)(i.zL);
        return l ? D.createElement(r.tT.div, { ...e, ref: t }) : D.createElement(r.tT.td, { ...e, ref: t });
    }),
    e9 = (0, D.forwardRef)(function (e, t) {
        let { dropIndicatorProps: l, isDropTarget: n, buttonRef: o, level: i, ...s } = e,
            a = (0, D.useContext)(eE),
            { visuallyHiddenProps: c } = (0, eS.B)(),
            d = (0, r.Sl)({
                ...s,
                defaultClassName: "react-aria-DropIndicator",
                defaultStyle: { "--table-row-level": i + 1 },
                values: { isDropTarget: n },
            });
        return D.createElement(
            e5,
            {
                ...(0, k.$)(e, { global: !0 }),
                ...d,
                role: "row",
                ref: t,
                "data-drop-target": n || void 0,
                "aria-level": i,
            },
            D.createElement(
                e7,
                { role: "gridcell", colSpan: a.collection.columnCount, style: { padding: 0 } },
                D.createElement("div", { ...c, role: "button", ...l, ref: o }),
                d.children,
            ),
        );
    });
function e6() {
    let e = (0, D.useContext)(eE),
        { dragAndDropHooks: t, dropState: l } = (0, D.useContext)(s.Ux),
        n = (0, D.useRef)(null),
        { dropIndicatorProps: o } = t.useDropIndicator({ target: { type: "root" } }, l, n),
        r = l.isDropTarget({ type: "root" }),
        { visuallyHiddenProps: i } = (0, eS.B)();
    return !r && o["aria-hidden"]
        ? null
        : D.createElement(
              eG,
              { role: "row", "aria-hidden": o["aria-hidden"], style: { height: 0 } },
              D.createElement(
                  e0,
                  { role: "gridcell", colSpan: e.collection.columnCount, style: { padding: 0 } },
                  D.createElement("div", { role: "button", ...i, ...o, ref: n }),
              ),
          );
}
(0, b.KU)(p.OJ, function (e, t, l) {
    let n = (0, D.useContext)(eE),
        { isVirtualized: o } = (0, D.useContext)(i.zL),
        { isLoading: s, onLoadMore: a, scrollOffset: c, ...d } = e,
        u = n.collection.columns.length,
        p = (0, D.useRef)(null),
        g = (0, D.useMemo)(
            () => ({ onLoadMore: a, collection: n?.collection, sentinelRef: p, scrollOffset: c }),
            [a, c, n?.collection],
        );
    (0, S.n)(g, p);
    let y = (0, r.Sl)({
            ...d,
            id: void 0,
            children: l.rendered,
            defaultClassName: "react-aria-TableLoadingIndicator",
            defaultStyle: { "--table-row-level": l.level + 1 },
            values: void 0,
        }),
        h = {},
        m = {};
    return (
        o ? ((h["aria-colspan"] = u), (m = { display: "contents" })) : (h.colSpan = u),
        D.createElement(
            D.Fragment,
            null,
            D.createElement(
                eG,
                { style: { height: 0 }, inert: (0, K.Y)(!0) },
                D.createElement(
                    e0,
                    { style: { padding: 0, border: 0 } },
                    D.createElement("div", {
                        "data-testid": "loadMoreSentinel",
                        ref: p,
                        style: { position: "relative", height: 1, width: 1 },
                    }),
                ),
            ),
            s &&
                y.children &&
                D.createElement(
                    eG,
                    {
                        ...(0, C.v)((0, k.$)(e, { global: !0 }), {}),
                        ...y,
                        role: "row",
                        ref: t,
                        "aria-level": l.level + 1,
                        "data-level": l.level + 1,
                    },
                    D.createElement(e0, { role: "rowheader", ...h, style: m }, y.children),
                ),
        )
    );
});
