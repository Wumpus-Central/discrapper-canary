var r = n(47331),
    i = n(607771),
    a = n(980320),
    o = n(273590),
    u = /^\[object .+?Constructor\]$/,
    s = Object.prototype,
    l = Function.prototype.toString,
    c = s.hasOwnProperty,
    f = RegExp(
        "^" +
            l
                .call(c)
                .replace(/[\\^$.*+?()[\]{}|]/g, "\\$&")
                .replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") +
            "$",
    );
e.exports = function (e) {
    return !(!a(e) || i(e)) && (r(e) ? f : u).test(o(e));
};
