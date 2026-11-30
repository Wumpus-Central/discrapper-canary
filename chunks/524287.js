var r = n(980320),
    a = Object.create;
e.exports = (function () {
    function e() {}
    return function (t) {
        if (!r(t)) return {};
        if (a) return a(t);
        e.prototype = t;
        var n = new e();
        return ((e.prototype = void 0), n);
    };
})();
