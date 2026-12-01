let n = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/".split(""),
    i = [];
for (let e = 0; e < n.length; e++) i[n[e].charCodeAt(0)] = e;
((i[45] = n.indexOf("+")),
    (i[95] = n.indexOf("/")),
    r.d(
        t,
        {},
        {
            A: function (e) {
                let t = (3 * e.length) / 4;
                "=" == e[e.length - 2] ? (t -= 2) : "=" == e[e.length - 1] && (t -= 1);
                let r = new Uint8Array(t),
                    n = 0,
                    a = 0,
                    o,
                    s = 0;
                for (let t = 0; t < e.length; t++) {
                    if (void 0 === (o = i[e.charCodeAt(t)]))
                        switch (e[t]) {
                            case "=":
                                a = 0;
                            case "\n":
                            case "\r":
                            case "	":
                            case " ":
                                continue;
                            default:
                                throw Error("invalid base64 string.");
                        }
                    switch (a) {
                        case 0:
                            ((s = o), (a = 1));
                            break;
                        case 1:
                            ((r[n++] = (s << 2) | ((48 & o) >> 4)), (s = o), (a = 2));
                            break;
                        case 2:
                            ((r[n++] = ((15 & s) << 4) | ((60 & o) >> 2)), (s = o), (a = 3));
                            break;
                        case 3:
                            ((r[n++] = ((3 & s) << 6) | o), (a = 0));
                    }
                }
                if (1 == a) throw Error("invalid base64 string.");
                return r.subarray(0, n);
            },
            C: function (e) {
                let t = "",
                    r = 0,
                    i,
                    a = 0;
                for (let o = 0; o < e.length; o++)
                    switch (((i = e[o]), r)) {
                        case 0:
                            ((t += n[i >> 2]), (a = (3 & i) << 4), (r = 1));
                            break;
                        case 1:
                            ((t += n[a | (i >> 4)]), (a = (15 & i) << 2), (r = 2));
                            break;
                        case 2:
                            ((t += n[a | (i >> 6)]), (t += n[63 & i]), (r = 0));
                    }
                return (r && ((t += n[a]), (t += "="), 1 == r && (t += "=")), t);
            },
        },
    ));
