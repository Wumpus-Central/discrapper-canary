var r = n(686094),
    i = n(292108),
    a = n(639360),
    o = n(789617),
    u = n(733076);
e.exports = function (e, t, n) {
    var s = e.constructor;
    switch (t) {
        case "[object ArrayBuffer]":
            return r(e);
        case "[object Boolean]":
        case "[object Date]":
            return new s(+e);
        case "[object DataView]":
            return i(e, n);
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
            return new s();
        case "[object Number]":
        case "[object String]":
            return new s(e);
        case "[object RegExp]":
            return a(e);
        case "[object Symbol]":
            return o(e);
    }
};
