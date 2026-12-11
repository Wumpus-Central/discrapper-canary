var r = n(364255),
    i = n(261277),
    a = n(285049),
    o = n(762479);
e.exports = function (e) {
    return function (t) {
        var n = i((t = o(t))) ? a(t) : void 0,
            u = n ? n[0] : t.charAt(0),
            s = n ? r(n, 1).join("") : t.slice(1);
        return u[e]() + s;
    };
};
