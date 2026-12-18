var a = t(732787),
    n = t(740391);
e.exports = function (e, r, t) {
    var o = !0,
        s = !0;
    if ("function" != typeof e) throw TypeError("Expected a function");
    return (
        n(t) && ((o = "leading" in t ? !!t.leading : o), (s = "trailing" in t ? !!t.trailing : s)),
        a(e, r, { leading: o, maxWait: r, trailing: s })
    );
};
