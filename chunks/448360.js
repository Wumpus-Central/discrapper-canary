var t = Date.now;
r.exports = function (r) {
    var n = 0,
        e = 0;
    return function () {
        var a = t(),
            u = 16 - (a - e);
        if (((e = a), u > 0)) {
            if (++n >= 800) return arguments[0];
        } else n = 0;
        return r.apply(void 0, arguments);
    };
};
