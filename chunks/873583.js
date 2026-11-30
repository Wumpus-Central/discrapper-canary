var o = e(491238),
    n = e(24011),
    c = e(377482),
    i = e(574151),
    p = o ? o.prototype : void 0,
    u = p ? p.toString : void 0;
t.exports = function t(r) {
    if ("string" == typeof r) return r;
    if (c(r)) return n(r, t) + "";
    if (i(r)) return u ? u.call(r) : "";
    var e = r + "";
    return "0" == e && 1 / r == -1 / 0 ? "-0" : e;
};
