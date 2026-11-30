var r = n(686094),
    a = n(292108),
    o = n(639360),
    i = n(789617),
    u = n(733076);
e.exports = function (e, t, n) {
    var l = e.constructor;
    switch (t) {
        case "[object ArrayBuffer]":
            return r(e);
        case "[object Boolean]":
        case "[object Date]":
            return new l(+e);
        case "[object DataView]":
            return a(e, n);
        case "[object Float32Array]":
        case "[object Float64Array]":
        case "[object Int8Array]":
        case "[object Int16Array]":
        case "[object Int32Array]":
        case "[object Uint8Array]":
        case "[object Uint8ClampedArray]":
        case "[object Uint16Array]":
        case "[object Uint32Array]":
            return u(e, n);
        case "[object Map]":
        case "[object Set]":
            return new l();
        case "[object Number]":
        case "[object String]":
            return new l(e);
        case "[object RegExp]":
            return o(e);
        case "[object Symbol]":
            return i(e);
    }
};
