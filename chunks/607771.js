var r,
    i = n(530330),
    a = (r = /[^.]+$/.exec((i && i.keys && i.keys.IE_PROTO) || "")) ? "Symbol(src)_1." + r : "";
e.exports = function (e) {
    return !!a && a in e;
};
