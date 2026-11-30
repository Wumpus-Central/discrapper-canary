var r = n(364255),
    a = n(261277),
    o = n(285049),
    i = n(762479);
e.exports = function (e) {
    return function (t) {
        var n = a((t = i(t))) ? o(t) : void 0,
            u = n ? n[0] : t.charAt(0),
            l = n ? r(n, 1).join("") : t.slice(1);
        return u[e]() + l;
    };
};
