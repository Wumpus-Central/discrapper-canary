var n = r(264572).hp;
!(function (e) {
    function t() {}
    function r(e, t) {
        if (((t = void 0 === t ? { fatal: !1 } : t), -1 === a.indexOf((e = void 0 === e ? "utf-8" : e).toLowerCase())))
            throw RangeError(
                "Failed to construct 'TextDecoder': The encoding label provided ('" + e + "') is invalid.",
            );
        if (t.fatal) throw Error("Failed to construct 'TextDecoder': the 'fatal' option is unsupported.");
    }
    function i(e) {
        for (var t = 0, r = Math.min(65536, e.length + 1), n = new Uint16Array(r), i = [], a = 0; ;) {
            var o = t < e.length;
            if (!o || a >= r - 1) {
                if ((i.push(String.fromCharCode.apply(null, n.subarray(0, a))), !o)) return i.join("");
                ((e = e.subarray(t)), (a = t = 0));
            }
            if (0 == (128 & (o = e[t++]))) n[a++] = o;
            else if (192 == (224 & o)) {
                var s = 63 & e[t++];
                n[a++] = ((31 & o) << 6) | s;
            } else if (224 == (240 & o)) {
                s = 63 & e[t++];
                var l = 63 & e[t++];
                n[a++] = ((31 & o) << 12) | (s << 6) | l;
            } else
                240 == (248 & o) &&
                    ((s = 63 & e[t++]),
                    65535 < (o = ((7 & o) << 18) | (s << 12) | ((l = 63 & e[t++]) << 6) | (63 & e[t++])) &&
                        ((o -= 65536), (n[a++] = ((o >>> 10) & 1023) | 55296), (o = 56320 | (1023 & o))),
                    (n[a++] = o));
        }
    }
    if (!e.TextEncoder || !e.TextDecoder) {
        var a = ["utf-8", "utf8", "unicode-1-1-utf-8"];
        (Object.defineProperty(t.prototype, "encoding", { value: "utf-8" }),
            (t.prototype.encode = function (e, t) {
                if ((t = void 0 === t ? { stream: !1 } : t).stream)
                    throw Error("Failed to encode: the 'stream' option is unsupported.");
                t = 0;
                for (
                    var r = e.length, n = 0, i = Math.max(32, r + (r >>> 1) + 7), a = new Uint8Array((i >>> 3) << 3);
                    t < r;
                ) {
                    var o = e.charCodeAt(t++);
                    if (55296 <= o && 56319 >= o) {
                        if (t < r) {
                            var s = e.charCodeAt(t);
                            56320 == (64512 & s) && (++t, (o = ((1023 & o) << 10) + (1023 & s) + 65536));
                        }
                        if (55296 <= o && 56319 >= o) continue;
                    }
                    if (
                        (n + 4 > a.length &&
                            ((i += 8),
                            (i *= 1 + (t / e.length) * 2),
                            (s = new Uint8Array((i = (i >>> 3) << 3))).set(a),
                            (a = s)),
                        0 == (0xffffff80 & o))
                    )
                        a[n++] = o;
                    else {
                        if (0 == (0xfffff800 & o)) a[n++] = ((o >>> 6) & 31) | 192;
                        else if (0 == (0xffff0000 & o))
                            ((a[n++] = ((o >>> 12) & 15) | 224), (a[n++] = ((o >>> 6) & 63) | 128));
                        else {
                            if (0 != (0xffe00000 & o)) continue;
                            ((a[n++] = ((o >>> 18) & 7) | 240),
                                (a[n++] = ((o >>> 12) & 63) | 128),
                                (a[n++] = ((o >>> 6) & 63) | 128));
                        }
                        a[n++] = (63 & o) | 128;
                    }
                }
                return a.slice ? a.slice(0, n) : a.subarray(0, n);
            }),
            Object.defineProperty(r.prototype, "encoding", { value: "utf-8" }),
            Object.defineProperty(r.prototype, "fatal", { value: !1 }),
            Object.defineProperty(r.prototype, "ignoreBOM", { value: !1 }));
        var o = i;
        ("function" == typeof n && n.from
            ? (o = function (e) {
                  return n.from(e.buffer, e.byteOffset, e.byteLength).toString("utf-8");
              })
            : "function" == typeof Blob &&
              "function" == typeof URL &&
              "function" == typeof URL.createObjectURL &&
              (o = function (e) {
                  var t = URL.createObjectURL(new Blob([e], { type: "text/plain;charset=UTF-8" }));
                  try {
                      var r = new XMLHttpRequest();
                      return (r.open("GET", t, !1), r.send(), r.responseText);
                  } catch (t) {
                      return i(e);
                  } finally {
                      URL.revokeObjectURL(t);
                  }
              }),
            (r.prototype.decode = function (e, t) {
                if ((t = void 0 === t ? { stream: !1 } : t).stream)
                    throw Error("Failed to decode: the 'stream' option is unsupported.");
                return (
                    (e = e instanceof Uint8Array ? e : new Uint8Array(e.buffer instanceof ArrayBuffer ? e.buffer : e)),
                    o(e)
                );
            }),
            (e.TextEncoder = t),
            (e.TextDecoder = r));
    }
})("u" > typeof window ? window : void 0 !== r.g ? r.g : this);
