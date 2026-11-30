var o = e(491238),
    n = e(31034),
    c = e(956713),
    i = o ? o.toStringTag : void 0;
t.exports = function (t) {
    return null == t ? (void 0 === t ? "[object Undefined]" : "[object Null]") : i && i in Object(t) ? n(t) : c(t);
};
