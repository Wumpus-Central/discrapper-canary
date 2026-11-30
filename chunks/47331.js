var r = n(484847),
    a = n(980320);
e.exports = function (e) {
    if (!a(e)) return !1;
    var t = r(e);
    return (
        "[object Function]" == t ||
        "[object GeneratorFunction]" == t ||
        "[object AsyncFunction]" == t ||
        "[object Proxy]" == t
    );
};
