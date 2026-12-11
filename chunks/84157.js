function r() {
    return "u" > typeof window;
}
function i(e) {
    return u(e) ? (e.nodeName || "").toLowerCase() : "#document";
}
function a(e) {
    var t;
    return (null == e || null == (t = e.ownerDocument) ? void 0 : t.defaultView) || window;
}
function o(e) {
    var t;
    return null == (t = (u(e) ? e.ownerDocument : e.document) || window.document) ? void 0 : t.documentElement;
}
function u(e) {
    return !!r() && (e instanceof Node || e instanceof a(e).Node);
}
function s(e) {
    return !!r() && (e instanceof Element || e instanceof a(e).Element);
}
function l(e) {
    return !!r() && (e instanceof HTMLElement || e instanceof a(e).HTMLElement);
}
function c(e) {
    return !(!r() || "u" < typeof ShadowRoot) && (e instanceof ShadowRoot || e instanceof a(e).ShadowRoot);
}
let f = new Set(["inline", "contents"]);
function d(e) {
    let { overflow: t, overflowX: n, overflowY: r, display: i } = x(e);
    return /auto|scroll|overlay|hidden|clip/.test(t + r + n) && !f.has(i);
}
let h = new Set(["table", "td", "th"]),
    p = [":popover-open", ":modal"];
function m(e) {
    return p.some((t) => {
        try {
            return e.matches(t);
        } catch (e) {
            return !1;
        }
    });
}
let y = ["transform", "translate", "scale", "rotate", "perspective"],
    v = ["transform", "translate", "scale", "rotate", "perspective", "filter"],
    g = ["paint", "layout", "strict", "content"];
function b(e) {
    let t = _(),
        n = s(e) ? x(e) : e;
    return (
        y.some((e) => !!n[e] && "none" !== n[e]) ||
        (!!n.containerType && "normal" !== n.containerType) ||
        (!t && !!n.backdropFilter && "none" !== n.backdropFilter) ||
        (!t && !!n.filter && "none" !== n.filter) ||
        v.some((e) => (n.willChange || "").includes(e)) ||
        g.some((e) => (n.contain || "").includes(e))
    );
}
function _() {
    return !("u" < typeof CSS) && !!CSS.supports && CSS.supports("-webkit-backdrop-filter", "none");
}
let w = new Set(["html", "body", "#document"]);
function k(e) {
    return w.has(i(e));
}
function x(e) {
    return a(e).getComputedStyle(e);
}
function S(e) {
    if ("html" === i(e)) return e;
    let t = e.assignedSlot || e.parentNode || (c(e) && e.host) || o(e);
    return c(t) ? t.host : t;
}
function O(e) {
    return e.parent && Object.getPrototypeOf(e.parent) ? e.frameElement : null;
}
n.d(
    t,
    {},
    {
        $4: S,
        CP: function (e) {
            return s(e)
                ? { scrollLeft: e.scrollLeft, scrollTop: e.scrollTop }
                : { scrollLeft: e.scrollX, scrollTop: e.scrollY };
        },
        L9: x,
        Ll: u,
        Lv: function (e) {
            return h.has(i(e));
        },
        Ng: c,
        Tc: _,
        Tf: m,
        ZU: d,
        _m: O,
        ep: o,
        eu: k,
        gJ: function (e) {
            let t = S(e);
            for (; l(t) && !k(t);) {
                if (b(t)) return t;
                if (m(t)) break;
                t = S(t);
            }
            return null;
        },
        mq: i,
        sQ: b,
        sb: l,
        v9: function e(t, n, r) {
            var i;
            (void 0 === n && (n = []), void 0 === r && (r = !0));
            let o = (function e(t) {
                    let n = S(t);
                    return k(n) ? (t.ownerDocument ? t.ownerDocument.body : t.body) : l(n) && d(n) ? n : e(n);
                })(t),
                u = o === (null == (i = t.ownerDocument) ? void 0 : i.body),
                s = a(o);
            if (u) {
                let t = O(s);
                return n.concat(s, s.visualViewport || [], d(o) ? o : [], t && r ? e(t) : []);
            }
            return n.concat(o, e(o, [], r));
        },
        vq: s,
        zk: a,
    },
);
