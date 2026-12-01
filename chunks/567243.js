var n = r(89738);
function i() {
    ((this.protocol = null),
        (this.slashes = null),
        (this.auth = null),
        (this.host = null),
        (this.port = null),
        (this.hostname = null),
        (this.hash = null),
        (this.search = null),
        (this.query = null),
        (this.pathname = null),
        (this.path = null),
        (this.href = null));
}
var a = /^([a-z0-9.+-]+:)/i,
    o = /:[0-9]*$/,
    s = /^(\/\/?(?!\/)[^?\s]*)(\?[^\s]*)?$/,
    l = ["'"].concat(["{", "}", "|", "\\", "^", "`"].concat(["<", ">", '"', "`", " ", "\r", "\n", "	"])),
    u = ["%", "/", "?", ";", "#"].concat(l),
    c = ["/", "?", "#"],
    d = /^[+a-z0-9A-Z_-]{0,63}$/,
    f = /^([+a-z0-9A-Z_-]{0,63})(.*)$/,
    p = { javascript: !0, "javascript:": !0 },
    h = { javascript: !0, "javascript:": !0 },
    m = {
        http: !0,
        https: !0,
        ftp: !0,
        gopher: !0,
        file: !0,
        "http:": !0,
        "https:": !0,
        "ftp:": !0,
        "gopher:": !0,
        "file:": !0,
    },
    g = r(591560);
function y(e, t, r) {
    if (e && "object" == typeof e && e instanceof i) return e;
    var n = new i();
    return (n.parse(e, t, r), n);
}
((i.prototype.parse = function (e, t, r) {
    if ("string" != typeof e) throw TypeError("Parameter 'url' must be a string, not " + typeof e);
    var i = e.indexOf("?"),
        o = -1 !== i && i < e.indexOf("#") ? "?" : "#",
        y = e.split(o);
    y[0] = y[0].replace(/\\/g, "/");
    var v = (e = y.join(o));
    if (((v = v.trim()), !r && 1 === e.split("#").length)) {
        var b = s.exec(v);
        if (b)
            return (
                (this.path = v),
                (this.href = v),
                (this.pathname = b[1]),
                b[2]
                    ? ((this.search = b[2]),
                      t ? (this.query = g.parse(this.search.substr(1))) : (this.query = this.search.substr(1)))
                    : t && ((this.search = ""), (this.query = {})),
                this
            );
    }
    var w = a.exec(v);
    if (w) {
        var _ = (w = w[0]).toLowerCase();
        ((this.protocol = _), (v = v.substr(w.length)));
    }
    if (r || w || v.match(/^\/\/[^@/]+@[^@/]+/)) {
        var E = "//" === v.substr(0, 2);
        E && !(w && h[w]) && ((v = v.substr(2)), (this.slashes = !0));
    }
    if (!h[w] && (E || (w && !m[w]))) {
        for (var x, C, T = -1, S = 0; S < c.length; S++) {
            var P = v.indexOf(c[S]);
            -1 !== P && (-1 === T || P < T) && (T = P);
        }
        (-1 !== (C = -1 === T ? v.lastIndexOf("@") : v.lastIndexOf("@", T)) &&
            ((x = v.slice(0, C)), (v = v.slice(C + 1)), (this.auth = decodeURIComponent(x))),
            (T = -1));
        for (var S = 0; S < u.length; S++) {
            var P = v.indexOf(u[S]);
            -1 !== P && (-1 === T || P < T) && (T = P);
        }
        (-1 === T && (T = v.length),
            (this.host = v.slice(0, T)),
            (v = v.slice(T)),
            this.parseHost(),
            (this.hostname = this.hostname || ""));
        var M = "[" === this.hostname[0] && "]" === this.hostname[this.hostname.length - 1];
        if (!M)
            for (var k = this.hostname.split(/\./), S = 0, A = k.length; S < A; S++) {
                var R = k[S];
                if (R && !R.match(d)) {
                    for (var O = "", I = 0, D = R.length; I < D; I++) R.charCodeAt(I) > 127 ? (O += "x") : (O += R[I]);
                    if (!O.match(d)) {
                        var N = k.slice(0, S),
                            L = k.slice(S + 1),
                            F = R.match(f);
                        (F && (N.push(F[1]), L.unshift(F[2])),
                            L.length && (v = "/" + L.join(".") + v),
                            (this.hostname = N.join(".")));
                        break;
                    }
                }
            }
        (this.hostname.length > 255 ? (this.hostname = "") : (this.hostname = this.hostname.toLowerCase()),
            M || (this.hostname = n.toASCII(this.hostname)));
        var j = this.port ? ":" + this.port : "",
            B = this.hostname || "";
        ((this.host = B + j),
            (this.href += this.host),
            M && ((this.hostname = this.hostname.substr(1, this.hostname.length - 2)), "/" !== v[0] && (v = "/" + v)));
    }
    if (!p[_])
        for (var S = 0, A = l.length; S < A; S++) {
            var $ = l[S];
            if (-1 !== v.indexOf($)) {
                var U = encodeURIComponent($);
                (U === $ && (U = escape($)), (v = v.split($).join(U)));
            }
        }
    var W = v.indexOf("#");
    -1 !== W && ((this.hash = v.substr(W)), (v = v.slice(0, W)));
    var V = v.indexOf("?");
    if (
        (-1 !== V
            ? ((this.search = v.substr(V)),
              (this.query = v.substr(V + 1)),
              t && (this.query = g.parse(this.query)),
              (v = v.slice(0, V)))
            : t && ((this.search = ""), (this.query = {})),
        v && (this.pathname = v),
        m[_] && this.hostname && !this.pathname && (this.pathname = "/"),
        this.pathname || this.search)
    ) {
        var j = this.pathname || "",
            H = this.search || "";
        this.path = j + H;
    }
    return ((this.href = this.format()), this);
}),
    (i.prototype.format = function () {
        var e = this.auth || "";
        e && (e = (e = encodeURIComponent(e)).replace(/%3A/i, ":") + "@");
        var t = this.protocol || "",
            r = this.pathname || "",
            n = this.hash || "",
            i = !1,
            a = "";
        (this.host
            ? (i = e + this.host)
            : this.hostname &&
              ((i = e + (-1 === this.hostname.indexOf(":") ? this.hostname : "[" + this.hostname + "]")),
              this.port && (i += ":" + this.port)),
            this.query &&
                "object" == typeof this.query &&
                Object.keys(this.query).length &&
                (a = g.stringify(this.query, { arrayFormat: "repeat", addQueryPrefix: !1 })));
        var o = this.search || (a && "?" + a) || "";
        return (
            t && ":" !== t.substr(-1) && (t += ":"),
            this.slashes || ((!t || m[t]) && !1 !== i)
                ? ((i = "//" + (i || "")), r && "/" !== r.charAt(0) && (r = "/" + r))
                : i || (i = ""),
            n && "#" !== n.charAt(0) && (n = "#" + n),
            o && "?" !== o.charAt(0) && (o = "?" + o),
            t +
                i +
                (r = r.replace(/[?#]/g, function (e) {
                    return encodeURIComponent(e);
                })) +
                (o = o.replace("#", "%23")) +
                n
        );
    }),
    (i.prototype.resolve = function (e) {
        return this.resolveObject(y(e, !1, !0)).format();
    }),
    (i.prototype.resolveObject = function (e) {
        if ("string" == typeof e) {
            var t = new i();
            (t.parse(e, !1, !0), (e = t));
        }
        for (var r = new i(), n = Object.keys(this), a = 0; a < n.length; a++) {
            var o = n[a];
            r[o] = this[o];
        }
        if (((r.hash = e.hash), "" === e.href)) return ((r.href = r.format()), r);
        if (e.slashes && !e.protocol) {
            for (var s = Object.keys(e), l = 0; l < s.length; l++) {
                var u = s[l];
                "protocol" !== u && (r[u] = e[u]);
            }
            return (
                m[r.protocol] && r.hostname && !r.pathname && ((r.pathname = "/"), (r.path = r.pathname)),
                (r.href = r.format()),
                r
            );
        }
        if (e.protocol && e.protocol !== r.protocol) {
            if (!m[e.protocol]) {
                for (var c = Object.keys(e), d = 0; d < c.length; d++) {
                    var f = c[d];
                    r[f] = e[f];
                }
                return ((r.href = r.format()), r);
            }
            if (((r.protocol = e.protocol), e.host || h[e.protocol])) r.pathname = e.pathname;
            else {
                for (var p = (e.pathname || "").split("/"); p.length && !(e.host = p.shift()););
                (e.host || (e.host = ""),
                    e.hostname || (e.hostname = ""),
                    "" !== p[0] && p.unshift(""),
                    p.length < 2 && p.unshift(""),
                    (r.pathname = p.join("/")));
            }
            if (
                ((r.search = e.search),
                (r.query = e.query),
                (r.host = e.host || ""),
                (r.auth = e.auth),
                (r.hostname = e.hostname || e.host),
                (r.port = e.port),
                r.pathname || r.search)
            ) {
                var g = r.pathname || "",
                    y = r.search || "";
                r.path = g + y;
            }
            return ((r.slashes = r.slashes || e.slashes), (r.href = r.format()), r);
        }
        var v = r.pathname && "/" === r.pathname.charAt(0),
            b = e.host || (e.pathname && "/" === e.pathname.charAt(0)),
            w = b || v || (r.host && e.pathname),
            _ = w,
            E = (r.pathname && r.pathname.split("/")) || [],
            p = (e.pathname && e.pathname.split("/")) || [],
            x = r.protocol && !m[r.protocol];
        if (
            (x &&
                ((r.hostname = ""),
                (r.port = null),
                r.host && ("" === E[0] ? (E[0] = r.host) : E.unshift(r.host)),
                (r.host = ""),
                e.protocol &&
                    ((e.hostname = null),
                    (e.port = null),
                    e.host && ("" === p[0] ? (p[0] = e.host) : p.unshift(e.host)),
                    (e.host = null)),
                (w = w && ("" === p[0] || "" === E[0]))),
            b)
        )
            ((r.host = e.host || "" === e.host ? e.host : r.host),
                (r.hostname = e.hostname || "" === e.hostname ? e.hostname : r.hostname),
                (r.search = e.search),
                (r.query = e.query),
                (E = p));
        else if (p.length) (E || (E = []), E.pop(), (E = E.concat(p)), (r.search = e.search), (r.query = e.query));
        else if (null != e.search) {
            if (x) {
                ((r.host = E.shift()), (r.hostname = r.host));
                var C = !!(r.host && r.host.indexOf("@") > 0) && r.host.split("@");
                C && ((r.auth = C.shift()), (r.hostname = C.shift()), (r.host = r.hostname));
            }
            return (
                (r.search = e.search),
                (r.query = e.query),
                (null !== r.pathname || null !== r.search) &&
                    (r.path = (r.pathname ? r.pathname : "") + (r.search ? r.search : "")),
                (r.href = r.format()),
                r
            );
        }
        if (!E.length)
            return (
                (r.pathname = null), r.search ? (r.path = "/" + r.search) : (r.path = null), (r.href = r.format()), r
            );
        for (
            var T = E.slice(-1)[0],
                S = ((r.host || e.host || E.length > 1) && ("." === T || ".." === T)) || "" === T,
                P = 0,
                M = E.length;
            M >= 0;
            M--
        )
            "." === (T = E[M]) ? E.splice(M, 1) : ".." === T ? (E.splice(M, 1), P++) : P && (E.splice(M, 1), P--);
        if (!w && !_) for (; P--;) E.unshift("..");
        (w && "" !== E[0] && (!E[0] || "/" !== E[0].charAt(0)) && E.unshift(""),
            S && "/" !== E.join("/").substr(-1) && E.push(""));
        var k = "" === E[0] || (E[0] && "/" === E[0].charAt(0));
        if (x) {
            ((r.hostname = k ? "" : E.length ? E.shift() : ""), (r.host = r.hostname));
            var C = !!(r.host && r.host.indexOf("@") > 0) && r.host.split("@");
            C && ((r.auth = C.shift()), (r.hostname = C.shift()), (r.host = r.hostname));
        }
        return (
            (w = w || (r.host && E.length)) && !k && E.unshift(""),
            E.length > 0 ? (r.pathname = E.join("/")) : ((r.pathname = null), (r.path = null)),
            (null !== r.pathname || null !== r.search) &&
                (r.path = (r.pathname ? r.pathname : "") + (r.search ? r.search : "")),
            (r.auth = e.auth || r.auth),
            (r.slashes = r.slashes || e.slashes),
            (r.href = r.format()),
            r
        );
    }),
    (i.prototype.parseHost = function () {
        var e = this.host,
            t = o.exec(e);
        (t && (":" !== (t = t[0]) && (this.port = t.substr(1)), (e = e.substr(0, e.length - t.length))),
            e && (this.hostname = e));
    }),
    (t.qg = y),
    (t.GP = function (e) {
        return ("string" == typeof e && (e = y(e)), e instanceof i) ? e.format() : i.prototype.format.call(e);
    }));
