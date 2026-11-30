var t = Date.now;
e.exports = function (e) {
    var n = 0,
        r = 0;
    return function () {
        var a = t(),
            o = 16 - (a - r);
        if (((r = a), o > 0)) {
            if (++n >= 800) return arguments[0];
        } else n = 0;
        return e.apply(void 0, arguments);
    };
};
