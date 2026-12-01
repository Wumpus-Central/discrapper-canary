function t(r, n, i, a) {
    var o = Object.defineProperty;
    try {
        o({}, "", {});
    } catch (e) {
        o = 0;
    }
    ((e.exports = t =
        function (e, r, n, i) {
            function a(r, n) {
                t(e, r, function (e) {
                    return this._invoke(r, n, e);
                });
            }
            r
                ? o
                    ? o(e, r, { value: n, enumerable: !i, configurable: !i, writable: !i })
                    : (e[r] = n)
                : (a("next", 0), a("throw", 1), a("return", 2));
        }),
        (e.exports.__esModule = !0),
        (e.exports.default = e.exports),
        t(r, n, i, a));
}
((e.exports = t), (e.exports.__esModule = !0), (e.exports.default = e.exports));
