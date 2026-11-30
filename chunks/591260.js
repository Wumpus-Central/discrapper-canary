var r = n(47331),
    a = n(607771),
    o = n(980320),
    i = n(273590),
    u = /^\[object .+?Constructor\]$/,
    l = Object.prototype,
    s = Function.prototype.toString,
    c = l.hasOwnProperty,
    f = RegExp(
        "^" +
            s
                .call(c)
                .replace(/[\\^$.*+?()[\]{}|]/g, "\\$&")
                .replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") +
            "$",
    );
e.exports = function (e) {
    return !(!o(e) || a(e)) && (r(e) ? f : u).test(i(e));
};
