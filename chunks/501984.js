function t(e, t, r, n, i, a, o) {
    try {
        var s = e[a](o),
            l = s.value;
    } catch (e) {
        return void r(e);
    }
    s.done ? t(l) : Promise.resolve(l).then(n, i);
}
((e.exports = function (e) {
    return function () {
        var r = this,
            n = arguments;
        return new Promise(function (i, a) {
            var o = e.apply(r, n);
            function s(e) {
                t(o, i, a, s, l, "next", e);
            }
            function l(e) {
                t(o, i, a, s, l, "throw", e);
            }
            s(void 0);
        });
    };
}),
    (e.exports.__esModule = !0),
    (e.exports.default = e.exports));
