r.d(t, { n1: () => g, C7: () => M, N$: () => P });
var n = r(518206),
    i = r(842836);
class a {
    constructor(e, t, r, n) {
        ((this._walkerStack = []),
            (this._currentSetFor = new Set()),
            (this._acceptNode = (e) => {
                if (e.nodeType === Node.ELEMENT_NODE) {
                    let t = e.shadowRoot;
                    if (t) {
                        let e = this._doc.createTreeWalker(t, this.whatToShow, { acceptNode: this._acceptNode });
                        return (this._walkerStack.unshift(e), NodeFilter.FILTER_ACCEPT);
                    }
                    if ("function" == typeof this.filter) return this.filter(e);
                    if (this.filter?.acceptNode) return this.filter.acceptNode(e);
                    else if (null === this.filter) return NodeFilter.FILTER_ACCEPT;
                }
                return NodeFilter.FILTER_SKIP;
            }),
            (this._doc = e),
            (this.root = t),
            (this.filter = n ?? null),
            (this.whatToShow = r ?? NodeFilter.SHOW_ALL),
            (this._currentNode = t),
            this._walkerStack.unshift(e.createTreeWalker(t, r, this._acceptNode)));
        let i = t.shadowRoot;
        if (i) {
            let e = this._doc.createTreeWalker(i, this.whatToShow, { acceptNode: this._acceptNode });
            this._walkerStack.unshift(e);
        }
    }
    get currentNode() {
        return this._currentNode;
    }
    set currentNode(e) {
        if (!(0, n.sD)(this.root, e))
            throw Error("Cannot set currentNode to a node that is not contained by the root node.");
        let t = [],
            r = e,
            i = e;
        for (this._currentNode = e; r && r !== this.root;)
            if (r.nodeType === Node.DOCUMENT_FRAGMENT_NODE) {
                let e = r,
                    n = this._doc.createTreeWalker(e, this.whatToShow, { acceptNode: this._acceptNode });
                (t.push(n), (n.currentNode = i), this._currentSetFor.add(n), (r = i = e.host));
            } else r = r.parentNode;
        let a = this._doc.createTreeWalker(this.root, this.whatToShow, { acceptNode: this._acceptNode });
        (t.push(a), (a.currentNode = i), this._currentSetFor.add(a), (this._walkerStack = t));
    }
    get doc() {
        return this._doc;
    }
    firstChild() {
        let e = this.currentNode,
            t = this.nextNode();
        return (0, n.sD)(e, t) ? (t && (this.currentNode = t), t) : ((this.currentNode = e), null);
    }
    lastChild() {
        let e = this._walkerStack[0].lastChild();
        return (e && (this.currentNode = e), e);
    }
    nextNode() {
        let e = this._walkerStack[0].nextNode();
        if (e) {
            if (e.shadowRoot) {
                let t;
                if (
                    ("function" == typeof this.filter
                        ? (t = this.filter(e))
                        : this.filter?.acceptNode && (t = this.filter.acceptNode(e)),
                    t === NodeFilter.FILTER_ACCEPT)
                )
                    return ((this.currentNode = e), e);
                let r = this.nextNode();
                return (r && (this.currentNode = r), r);
            }
            return (e && (this.currentNode = e), e);
        }
        if (!(this._walkerStack.length > 1)) return null;
        {
            this._walkerStack.shift();
            let e = this.nextNode();
            return (e && (this.currentNode = e), e);
        }
    }
    previousNode() {
        let e = this._walkerStack[0];
        if (e.currentNode === e.root) {
            if (this._currentSetFor.has(e) && (this._currentSetFor.delete(e), this._walkerStack.length > 1)) {
                this._walkerStack.shift();
                let e = this.previousNode();
                return (e && (this.currentNode = e), e);
            }
            return null;
        }
        let t = e.previousNode();
        if (t) {
            if (t.shadowRoot) {
                let e;
                if (
                    ("function" == typeof this.filter
                        ? (e = this.filter(t))
                        : this.filter?.acceptNode && (e = this.filter.acceptNode(t)),
                    e === NodeFilter.FILTER_ACCEPT)
                )
                    return (t && (this.currentNode = t), t);
                let r = this.lastChild();
                return (r && (this.currentNode = r), r);
            }
            return (t && (this.currentNode = t), t);
        }
        if (!(this._walkerStack.length > 1)) return null;
        {
            this._walkerStack.shift();
            let e = this.previousNode();
            return (e && (this.currentNode = e), e);
        }
    }
    nextSibling() {
        return null;
    }
    previousSibling() {
        return null;
    }
    parentNode() {
        return null;
    }
}
var o = r(494112),
    s = r(478793),
    l = r(809297),
    u = r(67551),
    c = r(503372),
    d = r(811390),
    f = r(582128);
let p = f.createContext(null),
    h = "react-aria-focus-scope-restore",
    m = null;
function g(e) {
    var t, r, i, a, o, c, g, M, k, O;
    let I,
        D,
        N,
        L,
        { children: F, contain: j, restoreFocus: B, autoFocus: $ } = e,
        U = (0, f.useRef)(null),
        W = (0, f.useRef)(null),
        V = (0, f.useRef)([]),
        { parentNode: H } = (0, f.useContext)(p) || {},
        z = (0, f.useMemo)(() => new A({ scopeRef: V }), [V]);
    ((0, d.N)(() => {
        let e = H || R.root;
        if (R.getTreeNode(e.scopeRef) && m && !_(m, e.scopeRef)) {
            let t = R.getTreeNode(m);
            t && (e = t);
        }
        (e.addChild(z), R.addNode(z));
    }, [z, H]),
        (0, d.N)(() => {
            let e = R.getTreeNode(V);
            e && (e.contain = !!j);
        }, [j]),
        (0, d.N)(() => {
            let e = U.current?.nextSibling,
                t = [],
                r = (e) => e.stopPropagation();
            for (; e && e !== W.current;) (t.push(e), e.addEventListener(h, r), (e = e.nextSibling));
            return (
                (V.current = t),
                () => {
                    for (let e of t) e.removeEventListener(h, r);
                }
            );
        }, [F]),
        (t = V),
        (r = B),
        (i = j),
        (0, d.N)(() => {
            if (r || i) return;
            let e = t.current,
                a = (0, l.TW)(e ? e[0] : void 0),
                o = (e) => {
                    let r = (0, n.wt)(e);
                    b(r, t.current) ? (m = t) : w(r) || (m = null);
                };
            return (
                a.addEventListener("focusin", o, !1),
                e?.forEach((e) => e.addEventListener("focusin", o, !1)),
                () => {
                    (a.removeEventListener("focusin", o, !1),
                        e?.forEach((e) => e.removeEventListener("focusin", o, !1)));
                }
            );
        }, [t, r, i]),
        (a = V),
        (o = j),
        (I = (0, f.useRef)(void 0)),
        (D = (0, f.useRef)(void 0)),
        (0, d.N)(() => {
            let e = a.current;
            if (!o) {
                D.current && (cancelAnimationFrame(D.current), (D.current = void 0));
                return;
            }
            let t = (0, l.TW)(e ? e[0] : void 0),
                r = (e) => {
                    if ("Tab" !== e.key || e.altKey || e.ctrlKey || e.metaKey || !v(a) || e.isComposing) return;
                    let r = (0, n.bq)(t),
                        i = a.current;
                    if (!i || !b(r, i)) return;
                    let o = P(y(i), { tabbable: !0 }, i);
                    if (!r) return;
                    o.currentNode = r;
                    let s = e.shiftKey ? o.previousNode() : o.nextNode();
                    (s ||
                        ((o.currentNode = e.shiftKey
                            ? i[i.length - 1].nextElementSibling
                            : i[0].previousElementSibling),
                        (s = e.shiftKey ? o.previousNode() : o.nextNode())),
                        e.preventDefault(),
                        s && (E(s, !0), s instanceof (0, l.mD)(s).HTMLInputElement && s.select()));
                },
                i = (e) => {
                    (!m || _(m, a)) && b((0, n.wt)(e), a.current)
                        ? ((m = a), (I.current = (0, n.wt)(e)))
                        : v(a) && !w((0, n.wt)(e), a)
                          ? I.current
                              ? E(I.current)
                              : m && m.current && C(m.current)
                          : v(a) && (I.current = (0, n.wt)(e));
                },
                c = (e) => {
                    (D.current && cancelAnimationFrame(D.current),
                        (D.current = requestAnimationFrame(() => {
                            let r = (0, s.ME)(),
                                i = ("virtual" === r || null === r) && (0, u.m0)() && (0, u.H8)(),
                                o = (0, n.bq)(t);
                            if (!i && o && v(a) && !w(o, a)) {
                                m = a;
                                let t = (0, n.wt)(e);
                                t && t.isConnected ? ((I.current = t), E(I.current)) : m.current && C(m.current);
                            }
                        })));
                };
            return (
                t.addEventListener("keydown", r, !1),
                t.addEventListener("focusin", i, !1),
                e?.forEach((e) => e.addEventListener("focusin", i, !1)),
                e?.forEach((e) => e.addEventListener("focusout", c, !1)),
                () => {
                    (t.removeEventListener("keydown", r, !1),
                        t.removeEventListener("focusin", i, !1),
                        e?.forEach((e) => e.removeEventListener("focusin", i, !1)),
                        e?.forEach((e) => e.removeEventListener("focusout", c, !1)));
                }
            );
        }, [a, o]),
        (0, d.N)(
            () => () => {
                D.current && cancelAnimationFrame(D.current);
            },
            [D],
        ),
        (c = V),
        (g = B),
        (M = j),
        (N = (0, f.useRef)("u" > typeof document ? (0, n.bq)((0, l.TW)(c.current ? c.current[0] : void 0)) : null)),
        (0, d.N)(() => {
            let e = c.current,
                t = (0, l.TW)(e ? e[0] : void 0);
            if (!g || M) return;
            let r = () => {
                (!m || _(m, c)) && b((0, n.bq)(t), c.current) && (m = c);
            };
            return (
                t.addEventListener("focusin", r, !1),
                e?.forEach((e) => e.addEventListener("focusin", r, !1)),
                () => {
                    (t.removeEventListener("focusin", r, !1),
                        e?.forEach((e) => e.removeEventListener("focusin", r, !1)));
                }
            );
        }, [c, M]),
        (0, d.N)(() => {
            let e = (0, l.TW)(c.current ? c.current[0] : void 0);
            if (!g) return;
            let t = (t) => {
                if ("Tab" !== t.key || t.altKey || t.ctrlKey || t.metaKey || !v(c) || t.isComposing) return;
                let r = e.activeElement;
                if (!w(r, c) || !T(c)) return;
                let n = R.getTreeNode(c);
                if (!n) return;
                let i = n.nodeToRestore,
                    a = P(e.body, { tabbable: !0 });
                a.currentNode = r;
                let o = t.shiftKey ? a.previousNode() : a.nextNode();
                if (
                    ((i && i.isConnected && i !== e.body) || ((i = void 0), (n.nodeToRestore = void 0)),
                    (!o || !w(o, c)) && i)
                ) {
                    a.currentNode = i;
                    do o = t.shiftKey ? a.previousNode() : a.nextNode();
                    while (w(o, c));
                    (t.preventDefault(), t.stopPropagation(), o) ? E(o, !0) : w(i) ? E(i, !0) : r.blur();
                }
            };
            return (
                M || e.addEventListener("keydown", t, !0),
                () => {
                    M || e.removeEventListener("keydown", t, !0);
                }
            );
        }, [c, g, M]),
        (0, d.N)(() => {
            let e = (0, l.TW)(c.current ? c.current[0] : void 0);
            if (!g) return;
            let t = R.getTreeNode(c);
            if (t)
                return (
                    (t.nodeToRestore = N.current ?? void 0),
                    () => {
                        let t = R.getTreeNode(c);
                        if (!t) return;
                        let r = t.nodeToRestore,
                            i = (0, n.bq)(e);
                        if (g && r && ((i && w(i, c)) || (i === e.body && T(c)))) {
                            let t = R.clone();
                            requestAnimationFrame(() => {
                                if (e.activeElement === e.body) {
                                    let e = t.getTreeNode(c);
                                    for (; e;) {
                                        if (e.nodeToRestore && e.nodeToRestore.isConnected)
                                            return void S(e.nodeToRestore);
                                        e = e.parent;
                                    }
                                    for (e = t.getTreeNode(c); e;) {
                                        if (e.scopeRef && e.scopeRef.current && R.getTreeNode(e.scopeRef))
                                            return void S(x(e.scopeRef.current, !0));
                                        e = e.parent;
                                    }
                                }
                            });
                        }
                    }
                );
        }, [c, g]),
        (k = V),
        (O = $),
        (L = f.useRef(O)),
        (0, f.useEffect)(() => {
            if (L.current) {
                m = k;
                let e = (0, l.TW)(k.current ? k.current[0] : void 0);
                !b((0, n.bq)(e), m.current) && k.current && C(k.current);
            }
            L.current = !1;
        }, [k]),
        (0, f.useEffect)(() => {
            let e = (0, n.bq)((0, l.TW)(V.current ? V.current[0] : void 0)),
                t = null;
            if (b(e, V.current)) {
                for (let r of R.traverse()) r.scopeRef && b(e, r.scopeRef.current) && (t = r);
                t === R.getTreeNode(V) && (m = t.scopeRef);
            }
        }, [V]),
        (0, d.N)(
            () => () => {
                let e = R.getTreeNode(V)?.parent?.scopeRef ?? null;
                ((V === m || _(V, m)) && (!e || R.getTreeNode(e)) && (m = e), R.removeTreeNode(V));
            },
            [V],
        ));
    let K = (0, f.useMemo)(() => {
            var e;
            return (
                (e = V),
                {
                    focusNext() {
                        let t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
                            r = e.current,
                            { from: i, tabbable: a, wrap: o, accept: s } = t,
                            u = i || (0, n.bq)((0, l.TW)(r[0] ?? void 0)),
                            c = r[0].previousElementSibling,
                            d = P(y(r), { tabbable: a, accept: s }, r);
                        d.currentNode = b(u, r) ? u : c;
                        let f = d.nextNode();
                        return (!f && o && ((d.currentNode = c), (f = d.nextNode())), f && E(f, !0), f);
                    },
                    focusPrevious() {
                        let t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
                            r = e.current,
                            { from: i, tabbable: a, wrap: o, accept: s } = t,
                            u = i || (0, n.bq)((0, l.TW)(r[0] ?? void 0)),
                            c = r[r.length - 1].nextElementSibling,
                            d = P(y(r), { tabbable: a, accept: s }, r);
                        d.currentNode = b(u, r) ? u : c;
                        let f = d.previousNode();
                        return (!f && o && ((d.currentNode = c), (f = d.previousNode())), f && E(f, !0), f);
                    },
                    focusFirst() {
                        let t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
                            r = e.current,
                            { tabbable: n, accept: i } = t,
                            a = P(y(r), { tabbable: n, accept: i }, r);
                        a.currentNode = r[0].previousElementSibling;
                        let o = a.nextNode();
                        return (o && E(o, !0), o);
                    },
                    focusLast() {
                        let t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
                            r = e.current,
                            { tabbable: n, accept: i } = t,
                            a = P(y(r), { tabbable: n, accept: i }, r);
                        a.currentNode = r[r.length - 1].nextElementSibling;
                        let o = a.previousNode();
                        return (o && E(o, !0), o);
                    },
                }
            );
        }, []),
        Y = (0, f.useMemo)(() => ({ focusManager: K, parentNode: z }), [z, K]);
    return f.createElement(
        p.Provider,
        { value: Y },
        f.createElement("span", { "data-focus-scope-start": !0, hidden: !0, ref: U }),
        F,
        f.createElement("span", { "data-focus-scope-end": !0, hidden: !0, ref: W }),
    );
}
function y(e) {
    return e[0].parentElement;
}
function v(e) {
    let t = R.getTreeNode(m);
    for (; t && t.scopeRef !== e;) {
        if (t.contain) return !1;
        t = t.parent;
    }
    return !0;
}
function b(e, t) {
    return !!e && !!t && t.some((t) => (0, n.sD)(t, e));
}
function w(e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
    if (e instanceof Element && e.closest("[data-react-aria-top-layer]")) return !0;
    for (let { scopeRef: r } of R.traverse(R.getTreeNode(t))) if (r && b(e, r.current)) return !0;
    return !1;
}
function _(e, t) {
    let r = R.getTreeNode(t)?.parent;
    for (; r;) {
        if (r.scopeRef === e) return !0;
        r = r.parent;
    }
    return !1;
}
function E(e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
    if (null == e || t) {
        if (null != e)
            try {
                e.focus();
            } catch {}
    } else
        try {
            (0, o.l)(e);
        } catch {}
}
function x(e) {
    let t = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1],
        r = e[0].previousElementSibling,
        n = y(e),
        i = P(n, { tabbable: t }, e);
    i.currentNode = r;
    let a = i.nextNode();
    return (t && !a && (((i = P((n = y(e)), { tabbable: !1 }, e)).currentNode = r), (a = i.nextNode())), a);
}
function C(e) {
    let t = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1];
    E(x(e, t));
}
function T(e) {
    let t = R.getTreeNode(m);
    for (; t && t.scopeRef !== e;) {
        if (t.nodeToRestore) return !1;
        t = t.parent;
    }
    return t?.scopeRef === e;
}
function S(e) {
    e.dispatchEvent(new CustomEvent(h, { bubbles: !0, cancelable: !0 })) && E(e);
}
function P(e, t, r) {
    var o, s, u;
    let d = t?.tabbable ? c.A : c.t,
        f = e?.nodeType === Node.ELEMENT_NODE ? e : null,
        p = (0, l.TW)(f),
        h =
            ((o = e || p),
            (s = NodeFilter.SHOW_ELEMENT),
            (u = {
                acceptNode: (e) =>
                    (0, n.sD)(t?.from, e) ||
                    (t?.tabbable &&
                        "INPUT" === e.tagName &&
                        "radio" === e.getAttribute("type") &&
                        (!(function (e) {
                            if (e.checked) return !0;
                            let t = (function (e) {
                                if (!e.form)
                                    return Array.from(
                                        (0, l.TW)(e).querySelectorAll(
                                            `input[type="radio"][name="${CSS.escape(e.name)}"]`,
                                        ),
                                    ).filter((e) => !e.form);
                                let t = e.form.elements.namedItem(e.name),
                                    r = (0, l.mD)(e);
                                return t instanceof r.RadioNodeList
                                    ? Array.from(t).filter((e) => e instanceof r.HTMLInputElement)
                                    : t instanceof r.HTMLInputElement
                                      ? [t]
                                      : [];
                            })(e);
                            return t.length > 0 && !t.some((e) => e.checked);
                        })(e) ||
                            ("INPUT" === h.currentNode.tagName &&
                                "radio" === h.currentNode.type &&
                                h.currentNode.name === e.name)))
                        ? NodeFilter.FILTER_REJECT
                        : d(e) && (!r || b(e, r)) && (!t?.accept || t.accept(e))
                          ? NodeFilter.FILTER_ACCEPT
                          : NodeFilter.FILTER_SKIP,
            }),
            (0, i.Nf)() ? new a(p, o, s, u) : p.createTreeWalker(o, s, u));
    return (t?.from && (h.currentNode = t.from), h);
}
function M(e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
    return {
        focusNext() {
            let r = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
                i = e.current;
            if (!i) return null;
            let { from: a, tabbable: o = t.tabbable, wrap: s = t.wrap, accept: u = t.accept } = r,
                c = a || (0, n.bq)((0, l.TW)(i)),
                d = P(i, { tabbable: o, accept: u });
            (0, n.sD)(i, c) && (d.currentNode = c);
            let f = d.nextNode();
            return (!f && s && ((d.currentNode = i), (f = d.nextNode())), f && E(f, !0), f);
        },
        focusPrevious() {
            let r = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : t,
                i = e.current;
            if (!i) return null;
            let { from: a, tabbable: o = t.tabbable, wrap: s = t.wrap, accept: u = t.accept } = r,
                c = a || (0, n.bq)((0, l.TW)(i)),
                d = P(i, { tabbable: o, accept: u });
            if ((0, n.sD)(i, c)) d.currentNode = c;
            else {
                let e = k(d);
                return (e && E(e, !0), e ?? null);
            }
            let f = d.previousNode();
            if (!f && s) {
                d.currentNode = i;
                let e = k(d);
                if (!e) return null;
                f = e;
            }
            return (f && E(f, !0), f ?? null);
        },
        focusFirst() {
            let r = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : t,
                n = e.current;
            if (!n) return null;
            let { tabbable: i = t.tabbable, accept: a = t.accept } = r,
                o = P(n, { tabbable: i, accept: a }).nextNode();
            return (o && E(o, !0), o);
        },
        focusLast() {
            let r = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : t,
                n = e.current;
            if (!n) return null;
            let { tabbable: i = t.tabbable, accept: a = t.accept } = r,
                o = k(P(n, { tabbable: i, accept: a }));
            return (o && E(o, !0), o ?? null);
        },
    };
}
function k(e) {
    let t, r;
    do (t = e.lastChild()) && (r = t);
    while (t);
    return r;
}
class A {
    constructor(e) {
        ((this.children = new Set()), (this.contain = !1), (this.scopeRef = e.scopeRef));
    }
    addChild(e) {
        (this.children.add(e), (e.parent = this));
    }
    removeChild(e) {
        (this.children.delete(e), (e.parent = void 0));
    }
}
let R = new (class e {
    constructor() {
        ((this.fastMap = new Map()), (this.root = new A({ scopeRef: null })), this.fastMap.set(null, this.root));
    }
    get size() {
        return this.fastMap.size;
    }
    getTreeNode(e) {
        return this.fastMap.get(e);
    }
    addTreeNode(e, t, r) {
        let n = this.fastMap.get(t ?? null);
        if (!n) return;
        let i = new A({ scopeRef: e });
        (n.addChild(i), (i.parent = n), this.fastMap.set(e, i), r && (i.nodeToRestore = r));
    }
    addNode(e) {
        this.fastMap.set(e.scopeRef, e);
    }
    removeTreeNode(e) {
        if (null === e) return;
        let t = this.fastMap.get(e);
        if (!t) return;
        let r = t.parent;
        for (let e of this.traverse())
            e !== t &&
                t.nodeToRestore &&
                e.nodeToRestore &&
                t.scopeRef &&
                t.scopeRef.current &&
                b(e.nodeToRestore, t.scopeRef.current) &&
                (e.nodeToRestore = t.nodeToRestore);
        let n = t.children;
        (r && (r.removeChild(t), n.size > 0 && n.forEach((e) => r && r.addChild(e))), this.fastMap.delete(t.scopeRef));
    }
    *traverse() {
        let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.root;
        if ((null != e.scopeRef && (yield e), e.children.size > 0)) for (let t of e.children) yield* this.traverse(t);
    }
    clone() {
        let t = new e();
        for (let e of this.traverse()) t.addTreeNode(e.scopeRef, e.parent?.scopeRef ?? null, e.nodeToRestore);
        return t;
    }
})();
