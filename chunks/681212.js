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
        p = e === f,
        h = e === f ? 0 : u.top,
        m = e === f ? e.clientHeight : u.bottom,
        g = e === f ? 0 : u.left,
        y = e === f ? e.clientWidth : u.right,
        v = parseFloat(c.scrollMarginTop) || 0,
        b = parseFloat(c.scrollMarginBottom) || 0,
        w = parseFloat(c.scrollMarginLeft) || 0,
        _ = parseFloat(c.scrollMarginRight) || 0,
        E = parseFloat(d.scrollPaddingTop) || 0,
        C = parseFloat(d.scrollPaddingBottom) || 0,
        x = parseFloat(d.scrollPaddingLeft) || 0,
        T = parseFloat(d.scrollPaddingRight) || 0,
        S = parseFloat(d.borderTopWidth) || 0,
        P = parseFloat(d.borderBottomWidth) || 0,
        M = parseFloat(d.borderLeftWidth) || 0,
        k = parseFloat(d.borderRightWidth) || 0,
        A = l.top - v,
        R = l.bottom + b,
        O = l.left - w,
        I = l.right + _,
        D = e === f ? 0 : M + k,
        N = e === f ? 0 : S + P,
        L = e === f ? 0 : e.offsetWidth - e.clientWidth - D,
        F = e === f ? 0 : e.offsetHeight - e.clientHeight - N,
        j = h + (p ? 0 : S) + E,
        B = m - (p ? 0 : P) - C - F,
        $ = g + (p ? 0 : M) + x,
        U = y - (p ? 0 : k) - T;
    ((0, a.un)() && (0, a.Tc)()) || "ltr" === d.direction ? (U -= L) : "rtl" === d.direction && ($ += L);
    let W = A < j || R > B,
        V = O < $ || I > U;
    if (W && "start" === n) o += A - j;
    else if (W && "center" === n) o += (A + R) / 2 - (j + B) / 2;
    else if (W && "end" === n) o += R - B;
    else if (W && "nearest" === n) {
        let e = A - j,
            t = R - B;
        o += Math.abs(e) <= Math.abs(t) ? e : t;
    }
    if (V && "start" === i) s += O - $;
    else if (V && "center" === i) s += (O + I) / 2 - ($ + U) / 2;
    else if (V && "end" === i) s += I - U;
    else if (V && "nearest" === i) {
        let e = O - $,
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
