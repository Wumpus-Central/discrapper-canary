class n {
    constructor(e) {
        ((this.value = null),
            (this.level = 0),
            (this.hasChildNodes = !1),
            (this.rendered = null),
            (this.textValue = ""),
            (this["aria-label"] = void 0),
            (this.index = 0),
            (this.parentKey = null),
            (this.prevKey = null),
            (this.nextKey = null),
            (this.firstChildKey = null),
            (this.lastChildKey = null),
            (this.props = {}),
            (this.colSpan = null),
            (this.colIndex = null),
            (this.type = this.constructor.type),
            (this.key = e));
    }
    get childNodes() {
        throw Error("childNodes is not supported");
    }
    clone() {
        let e = new this.constructor(this.key);
        return (
            (e.value = this.value),
            (e.level = this.level),
            (e.hasChildNodes = this.hasChildNodes),
            (e.rendered = this.rendered),
            (e.textValue = this.textValue),
            (e["aria-label"] = this["aria-label"]),
            (e.index = this.index),
            (e.parentKey = this.parentKey),
            (e.prevKey = this.prevKey),
            (e.nextKey = this.nextKey),
            (e.firstChildKey = this.firstChildKey),
            (e.lastChildKey = this.lastChildKey),
            (e.props = this.props),
            (e.render = this.render),
            (e.colSpan = this.colSpan),
            (e.colIndex = this.colIndex),
            e
        );
    }
    filter(e, t, r) {
        let n = this.clone();
        return (t.addDescendants(n, e), n);
    }
}
class i extends n {
    filter(e, t, r) {
        let [n, i] = c(e, t, this.firstChildKey, r),
            a = this.clone();
        return ((a.firstChildKey = n), (a.lastChildKey = i), a);
    }
}
class a extends n {
    static #l = (this.type = "header");
}
class o extends n {
    static #l = (this.type = "loader");
}
class s extends i {
    static #l = (this.type = "item");
    filter(e, t, r) {
        if (r(this.textValue, this)) {
            let r = this.clone();
            return (t.addDescendants(r, e), r);
        }
        return null;
    }
}
class l extends i {
    static #l = (this.type = "section");
    filter(e, t, r) {
        let n = super.filter(e, t, r);
        if (n && null !== n.lastChildKey) {
            let t = e.getItem(n.lastChildKey);
            if (t && "header" !== t.type) return n;
        }
        return null;
    }
}
class u {
    get size() {
        return this.itemCount;
    }
    getKeys() {
        return this.keyMap.keys();
    }
    *[Symbol.iterator]() {
        let e = null != this.firstKey ? this.keyMap.get(this.firstKey) : void 0;
        for (; e;) (yield e, (e = null != e.nextKey ? this.keyMap.get(e.nextKey) : void 0));
    }
    getChildren(e) {
        let t = this.keyMap;
        return {
            *[Symbol.iterator]() {
                let r = t.get(e),
                    n = r?.firstChildKey != null ? t.get(r.firstChildKey) : null;
                for (; n;) (yield n, (n = null != n.nextKey ? t.get(n.nextKey) : void 0));
            },
        };
    }
    getKeyBefore(e) {
        let t = this.keyMap.get(e);
        if (!t) return null;
        if (null != t.prevKey) {
            for (t = this.keyMap.get(t.prevKey); t && "item" !== t.type && null != t.lastChildKey;)
                t = this.keyMap.get(t.lastChildKey);
            return t?.key ?? null;
        }
        return t.parentKey;
    }
    getKeyAfter(e) {
        let t = this.keyMap.get(e);
        if (!t) return null;
        if ("item" !== t.type && null != t.firstChildKey) return t.firstChildKey;
        for (; t;) {
            if (null != t.nextKey) return t.nextKey;
            if (null != t.parentKey) t = this.keyMap.get(t.parentKey);
            else break;
        }
        return null;
    }
    getFirstKey() {
        return this.firstKey;
    }
    getLastKey() {
        let e = null != this.lastKey ? this.keyMap.get(this.lastKey) : null;
        for (; e?.lastChildKey != null;) e = this.keyMap.get(e.lastChildKey);
        return e?.key ?? null;
    }
    getItem(e) {
        return this.keyMap.get(e) ?? null;
    }
    at() {
        throw Error("Not implemented");
    }
    clone() {
        let e = new this.constructor();
        return (
            (e.keyMap = new Map(this.keyMap)),
            (e.firstKey = this.firstKey),
            (e.lastKey = this.lastKey),
            (e.itemCount = this.itemCount),
            e
        );
    }
    addNode(e) {
        if (this.frozen) throw Error("Cannot add a node to a frozen collection");
        ("item" === e.type && null == this.keyMap.get(e.key) && this.itemCount++, this.keyMap.set(e.key, e));
    }
    addDescendants(e, t) {
        for (let r of (this.addNode(e), t.getChildren(e.key))) this.addDescendants(r, t);
    }
    removeNode(e) {
        if (this.frozen) throw Error("Cannot remove a node to a frozen collection");
        let t = this.keyMap.get(e);
        (null != t && "item" === t.type && this.itemCount--, this.keyMap.delete(e));
    }
    commit(e, t) {
        let r = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (this.frozen) throw Error("Cannot commit a frozen collection");
        ((this.firstKey = e), (this.lastKey = t), (this.frozen = !r));
    }
    filter(e) {
        let t = new this.constructor(),
            [r, n] = c(this, t, this.firstKey, e);
        return (t?.commit(r, n), t);
    }
    constructor() {
        ((this.keyMap = new Map()),
            (this.firstKey = null),
            (this.lastKey = null),
            (this.frozen = !1),
            (this.itemCount = 0));
    }
}
function c(e, t, r, n) {
    if (null == r) return [null, null];
    let i = null,
        a = null,
        o = e.getItem(r);
    for (; null != o;) {
        let r = o.filter(e, t, n);
        (null != r &&
            ((r.nextKey = null),
            a && ((r.prevKey = a.key), (a.nextKey = r.key)),
            null == i && (i = r),
            t.addNode(r),
            (a = r)),
            (o = null != o.nextKey ? e.getItem(o.nextKey) : null));
    }
    if (a && "separator" === a.type) {
        let e = a.prevKey;
        (t.removeNode(a.key), null != e ? ((a = t.getItem(e)).nextKey = null) : (a = null));
    }
    return [i?.key ?? null, a?.key ?? null];
}
r.d(t, {}, { OJ: o, Pt: n, Wk: u, _B: s, ru: i });
