var n = e(221015),
    o = e(93714),
    a = e(250594),
    i = e(503199),
    f = function (r) {
        var t = 1 === r;
        return function (e, f, p) {
            for (var y, u = a(e), c = o(u), s = i(c), d = n(f, p); s-- > 0;)
                if (d((y = c[s]), s, u))
                    switch (r) {
                        case 0:
                            return y;
                        case 1:
                            return s;
                    }
            return t ? -1 : void 0;
        };
    };
r.exports = { findLast: f(0), findLastIndex: f(1) };
