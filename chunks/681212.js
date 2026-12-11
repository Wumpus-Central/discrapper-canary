r.d(t, { R: () => o, o: () => s });
var n = r(46269);
function i(e, t) {
    let r = [],
        i = document.scrollingElement || document.documentElement;
    for (; e && ((0, n.o)(e, t) && r.push(e), e !== i);) e = e.parentElement;
    return r;
}
var a = r(67551);
function o(e, t) {
    let r = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        { block: n = "nearest", inline: i = "nearest" } = r;
    if (e === t) return;
    let o = e.scrollTop,
        s = e.scrollLeft,
        l = t.getBoundingClientRect(),
        u = e.getBoundingClientRect(),
        c = window.getComputedStyle(t),
        d = window.getComputedStyle(e),
        f = document.scrollingElement || document.documentElement,
        h = e === f,
        p = e === f ? 0 : u.top,
        m = e === f ? e.clientHeight : u.bottom,
        g = e === f ? 0 : u.left,
        y = e === f ? e.clientWidth : u.right,
        v = parseFloat(c.scrollMarginTop) || 0,
        b = parseFloat(c.scrollMarginBottom) || 0,
        _ = parseFloat(c.scrollMarginLeft) || 0,
        w = parseFloat(c.scrollMarginRight) || 0,
        E = parseFloat(d.scrollPaddingTop) || 0,
        x = parseFloat(d.scrollPaddingBottom) || 0,
        T = parseFloat(d.scrollPaddingLeft) || 0,
        C = parseFloat(d.scrollPaddingRight) || 0,
        P = parseFloat(d.borderTopWidth) || 0,
        S = parseFloat(d.borderBottomWidth) || 0,
        k = parseFloat(d.borderLeftWidth) || 0,
        A = parseFloat(d.borderRightWidth) || 0,
        M = l.top - v,
        R = l.bottom + b,
        O = l.left - _,
        I = l.right + w,
        D = e === f ? 0 : k + A,
        L = e === f ? 0 : P + S,
        N = e === f ? 0 : e.offsetWidth - e.clientWidth - D,
        F = e === f ? 0 : e.offsetHeight - e.clientHeight - L,
        j = p + (h ? 0 : P) + E,
        V = m - (h ? 0 : S) - x - F,
        B = g + (h ? 0 : k) + T,
        U = y - (h ? 0 : A) - C;
    ((0, a.un)() && (0, a.Tc)()) || "ltr" === d.direction ? (U -= N) : "rtl" === d.direction && (B += N);
    let $ = M < j || R > V,
        W = O < B || I > U;
    if ($ && "start" === n) o += M - j;
    else if ($ && "center" === n) o += (M + R) / 2 - (j + V) / 2;
    else if ($ && "end" === n) o += R - V;
    else if ($ && "nearest" === n) {
        let e = M - j,
            t = R - V;
        o += Math.abs(e) <= Math.abs(t) ? e : t;
    }
    if (W && "start" === i) s += O - B;
    else if (W && "center" === i) s += (O + I) / 2 - (B + U) / 2;
    else if (W && "end" === i) s += I - U;
    else if (W && "nearest" === i) {
        let e = O - B,
            t = I - U;
        s += Math.abs(e) <= Math.abs(t) ? e : t;
    }
    e.scrollTo({ left: s, top: o });
}
function s(e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        { containingElement: r } = t;
    if (e && e.isConnected) {
        let t = document.scrollingElement || document.documentElement;
        if ("hidden" === window.getComputedStyle(t).overflow) {
            let { left: t, top: n } = e.getBoundingClientRect(),
                a = i(e, !0);
            for (let t of a) o(t, e);
            let { left: s, top: l } = e.getBoundingClientRect();
            if (Math.abs(t - s) > 1 || Math.abs(n - l) > 1) {
                for (let e of (a = r ? i(r, !0) : [])) o(e, r, { block: "center", inline: "center" });
                for (let t of i(e, !0)) o(t, e);
            }
        } else {
            let { left: t, top: n } = e.getBoundingClientRect();
            e?.scrollIntoView?.({ block: "nearest" });
            let { left: i, top: a } = e.getBoundingClientRect();
            (Math.abs(t - i) > 1 || Math.abs(n - a) > 1) &&
                (r?.scrollIntoView?.({ block: "center", inline: "center" }), e.scrollIntoView?.({ block: "nearest" }));
        }
    }
}
