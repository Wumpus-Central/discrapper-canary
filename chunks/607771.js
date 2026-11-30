var r,
    a = n(530330),
    o = (r = /[^.]+$/.exec((a && a.keys && a.keys.IE_PROTO) || "")) ? "Symbol(src)_1." + r : "";
e.exports = function (e) {
    return !!o && o in e;
};
