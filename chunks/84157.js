function r() {
    return "u" > typeof window;
}
function a(e) {
    return u(e) ? (e.nodeName || "").toLowerCase() : "#document";
}
function o(e) {
    var t;
    return (null == e || null == (t = e.ownerDocument) ? void 0 : t.defaultView) || window;
}
function i(e) {
    var t;
    return null == (t = (u(e) ? e.ownerDocument : e.document) || window.document) ? void 0 : t.documentElement;
}
function u(e) {
    return !!r() && (e instanceof Node || e instanceof o(e).Node);
}
function l(e) {
    return !!r() && (e instanceof Element || e instanceof o(e).Element);
}
function s(e) {
    return !!r() && (e instanceof HTMLElement || e instanceof o(e).HTMLElement);
}
function c(e) {
    return !(!r() || "u" < typeof ShadowRoot) && (e instanceof ShadowRoot || e instanceof o(e).ShadowRoot);
}
let f = new Set(["inline", "contents"]);
function d(e) {
    let { overflow: t, overflowX: n, overflowY: r, display: a } = x(e);
    return /auto|scroll|overlay|hidden|clip/.test(t + r + n) && !f.has(a);
}
let h = new Set(["table", "td", "th"]),
    p = [":popover-open", ":modal"];
function y(e) {
    return p.some((t) => {
        try {
            return e.matches(t);
        } catch (e) {
            return !1;
        }
    });
}
let m = ["transform", "translate", "scale", "rotate", "perspective"],
    v = ["transform", "translate", "scale", "rotate", "perspective", "filter"],
    g = ["paint", "layout", "strict", "content"];
function b(e) {
    let t = w(),
        n = l(e) ? x(e) : e;
    return (
        m.some((e) => !!n[e] && "none" !== n[e]) ||
        (!!n.containerType && "normal" !== n.containerType) ||
        (!t && !!n.backdropFilter && "none" !== n.backdropFilter) ||
        (!t && !!n.filter && "none" !== n.filter) ||
        v.some((e) => (n.willChange || "").includes(e)) ||
        g.some((e) => (n.contain || "").includes(e))
    );
}
function w() {
    return !("u" < typeof CSS) && !!CSS.supports && CSS.supports("-webkit-backdrop-filter", "none");
}
let _ = new Set(["html", "body", "#document"]);
function k(e) {
    return _.has(a(e));
}
function x(e) {
    return o(e).getComputedStyle(e);
}
function S(e) {
    if ("html" === a(e)) return e;
    let t = e.assignedSlot || e.parentNode || (c(e) && e.host) || i(e);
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
            return l(e)
                ? { scrollLeft: e.scrollLeft, scrollTop: e.scrollTop }
                : { scrollLeft: e.scrollX, scrollTop: e.scrollY };
        },
        L9: x,
        Ll: u,
        Lv: function (e) {
            return h.has(a(e));
        },
        Ng: c,
        Tc: w,
        Tf: y,
        ZU: d,
        _m: O,
        ep: i,
        eu: k,
        gJ: function (e) {
            let t = S(e);
            for (; s(t) && !k(t);) {
                if (b(t)) return t;
                if (y(t)) break;
                t = S(t);
            }
            return null;
        },
        mq: a,
        sQ: b,
        sb: s,
        v9: function e(t, n, r) {
            var a;
            (void 0 === n && (n = []), void 0 === r && (r = !0));
            let i = (function e(t) {
                    let n = S(t);
                    return k(n) ? (t.ownerDocument ? t.ownerDocument.body : t.body) : s(n) && d(n) ? n : e(n);
                })(t),
                u = i === (null == (a = t.ownerDocument) ? void 0 : a.body),
                l = o(i);
            if (u) {
                let t = O(l);
                return n.concat(l, l.visualViewport || [], d(i) ? i : [], t && r ? e(t) : []);
            }
            return n.concat(i, e(i, [], r));
        },
        vq: l,
        zk: o,
    },
);
